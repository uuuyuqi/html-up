import type { DocumentModel } from '../core/Document';
import { parseHtml } from '../core/HtmlParser';
import { BlockView } from './BlockView';
import { injectUserStyles, executeScript, loadResources } from './Renderer';
import { AttributePanel } from '../features/AttributePanel';
import { SnippetPalette } from '../features/SnippetLibrary';
import { StylePanel } from '../features/StylePanel';
import { t } from '../i18n';

export class EditorViewManager {
  private container: HTMLElement;
  private doc: DocumentModel;
  private blockViews: Map<string, BlockView> = new Map();
  private activeBlockId: string | null = null;
  private lastBlockIds: string = '';
  private attrPanel: AttributePanel;
  private snippetPalette: SnippetPalette;
  private stylePanel: StylePanel;
  private addBlockBtn: HTMLElement;

  constructor(container: HTMLElement, doc: DocumentModel) {
    this.container = container;
    this.doc = doc;
    this.attrPanel = new AttributePanel(doc, () => this.refresh());
    this.snippetPalette = new SnippetPalette((html: string, blockId: string) => {
      this.insertSnippet(html, blockId);
    });
    this.stylePanel = new StylePanel(doc, (blockId: string) => {
      const view = this.blockViews.get(blockId);
      if (view) {
        view.applyStyleConfig();
        if (view.getMode() === 'render') this.refresh();
      }
    });

    this.addBlockBtn = document.createElement('button');
    this.addBlockBtn.className = 'add-block-btn';
    this.addBlockBtn.innerHTML = `<span>+</span> ${t('editor.addBlock')}`;
    this.addBlockBtn.addEventListener('click', () => {
      const lastBlock = this.doc.blocks[this.doc.blocks.length - 1];
      const newBlock = this.doc.addEmptyBlock(lastBlock?.id);
      this.refresh();
      this.focusBlock(newBlock.id);
    });

    this.setupPasteHandler();
    this.setupClickOutsideHandler();

    this.lastBlockIds = this.doc.blocks.map(b => b.id).join(',');

    this.doc.subscribe(() => {
      const currentIds = this.doc.blocks.map(b => b.id).join(',');
      if (currentIds !== this.lastBlockIds) {
        this.lastBlockIds = currentIds;
        this.activeBlockId = null;
        this.refresh();
      }
      this.syncStyles();
      this.runScripts();
    });

    this.render();
  }

  private setupClickOutsideHandler() {
    document.addEventListener('mousedown', (e) => {
      if (!this.activeBlockId) return;
      const target = e.target as HTMLElement;
      const activeView = this.blockViews.get(this.activeBlockId);
      if (!activeView?.isActive()) return;

      if (activeView.el.contains(target)) return;
      if (target.closest('.snippet-palette') || target.closest('.attribute-panel') || target.closest('.style-panel')) return;

      if (activeView.isEditing()) {
        activeView.exitSourceMode(true);
      } else {
        activeView.exitVisualMode();
      }
      this.activeBlockId = null;
    });
  }

  private setupPasteHandler() {
    this.container.addEventListener('paste', (e: ClipboardEvent) => {
      const text = e.clipboardData?.getData('text/plain') ?? '';
      const htmlData = e.clipboardData?.getData('text/html') ?? '';

      const toParse = htmlData || text;
      if (!toParse.trim()) return;

      const looksLikeHtml = /<[a-z][\s\S]*>/i.test(toParse);
      if (!looksLikeHtml) return;

      const isMultiElement = /<!doctype|<html|<head|<body|<style|<script/i.test(toParse)
        || (toParse.match(/<[a-z][^>]*>/gi)?.length ?? 0) > 1;

      if (!isMultiElement) return;

      e.preventDefault();
      e.stopPropagation();

      const result = parseHtml(toParse);

      if (result.resources.length) {
        this.doc.resources.push(...result.resources);
        loadResources(this.doc.resources);
      }

      if (result.title !== 'Untitled') {
        this.doc.title = result.title;
      }

      const currentBlock = this.activeBlockId ? this.doc.getBlock(this.activeBlockId) : null;
      if (currentBlock && !currentBlock.source.trim()) {
        this.doc.removeBlock(currentBlock.id);
      }

      const lastBlock = this.doc.blocks[this.doc.blocks.length - 1];
      this.doc.insertBlocksAfter(lastBlock?.id ?? null, result.blocks);
      this.refresh();
    });
  }

  private insertSnippet(html: string, blockId: string) {
    const view = this.blockViews.get(blockId);
    if (view?.isEditing()) {
      view.exitSourceMode(true);
    } else if (view?.isActive()) {
      view.exitVisualMode();
    }

    const block = this.doc.getBlock(blockId);
    if (block) {
      block.source = html;
      this.doc.updateBlock(blockId, html);
    }

    this.activeBlockId = null;
    this.refresh();
  }

  focusBlock(blockId: string) {
    if (this.activeBlockId && this.activeBlockId !== blockId) {
      const prev = this.blockViews.get(this.activeBlockId);
      if (prev?.isEditing()) prev.exitSourceMode(true);
      else if (prev?.isActive()) prev.exitVisualMode();
    }
    this.activeBlockId = blockId;
    const view = this.blockViews.get(blockId);
    if (view) view.focus();
  }

  private createBlockCallbacks() {
    return {
      onRequestFocus: (id: string) => this.focusBlock(id),
      onExitVisual: (_id: string) => {
        this.activeBlockId = null;
      },
      onDeleteBlock: (id: string) => {
        const prev = this.doc.getPrevBlock(id);
        this.doc.removeBlock(id);
        this.activeBlockId = null;
        this.refresh();
        if (prev) this.focusBlock(prev.id);
      },
      onSnippetTrigger: (id: string) => {
        const view = this.blockViews.get(id);
        if (view) this.snippetPalette.show(view.el, id);
      },
      onAttrEdit: (id: string, target: HTMLElement) => {
        const block = this.doc.getBlock(id);
        if (block) this.attrPanel.show(target, block);
      },
      onStylePanel: (id: string, anchor: HTMLElement) => {
        const block = this.doc.getBlock(id);
        if (block) this.stylePanel.show(anchor, block);
      },
    };
  }

  private render() {
    this.container.innerHTML = '';
    this.blockViews.clear();

    const blocksContainer = document.createElement('div');
    blocksContainer.className = 'blocks-container';

    const callbacks = this.createBlockCallbacks();
    for (const block of this.doc.blocks) {
      const bv = new BlockView(block, this.doc, callbacks);
      this.blockViews.set(block.id, bv);
      blocksContainer.appendChild(bv.el);
    }

    this.container.appendChild(blocksContainer);
    this.container.appendChild(this.addBlockBtn);
    this.container.appendChild(this.attrPanel.el);
    this.container.appendChild(this.snippetPalette.el);
    this.container.appendChild(this.stylePanel.el);

    this.syncStyles();
    loadResources(this.doc.resources);
  }

  refresh() {
    const existingIds = new Set(this.doc.blocks.map(b => b.id));

    for (const [id, view] of this.blockViews) {
      if (!existingIds.has(id)) {
        view.destroy();
        this.blockViews.delete(id);
      }
    }

    const blocksContainer = this.container.querySelector('.blocks-container')!;
    blocksContainer.innerHTML = '';

    const callbacks = this.createBlockCallbacks();
    for (const block of this.doc.blocks) {
      let bv = this.blockViews.get(block.id);
      if (bv) {
        bv.updateBlock(block);
      } else {
        bv = new BlockView(block, this.doc, callbacks);
        this.blockViews.set(block.id, bv);
      }
      blocksContainer.appendChild(bv.el);
    }

    this.syncStyles();
  }

  private syncStyles() {
    injectUserStyles(this.doc.getStyleContent());
  }

  private runScripts() {
    for (const block of this.doc.blocks) {
      if (block.type === 'script' && block.source.trim()) {
        const error = executeScript(block.source);
        if (error) {
          const view = this.blockViews.get(block.id);
          if (view) {
            let errEl = view.el.querySelector('.script-error');
            if (!errEl) {
              errEl = document.createElement('div');
              errEl.className = 'script-error';
              view.el.appendChild(errEl);
            }
            errEl.textContent = `Error: ${error}`;
          }
        }
      }
    }
  }
}
