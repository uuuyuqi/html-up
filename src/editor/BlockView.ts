import type { EditorView as CMView } from '@codemirror/view';
import type { Block } from '../core/Block';
import type { DocumentModel } from '../core/Document';
import { createCodeEditor } from './CodeEditor';
import {
  renderStyleBlock,
  renderScriptBlock,
  renderElementBlock,
  renderEmptyBlock,
} from './Renderer';
import { t } from '../i18n';

export type BlockViewMode = 'render' | 'visual' | 'source';

const HU_CSS_VARS = ['--hu-color', '--hu-bg', '--hu-font', '--hu-font-size', '--hu-padding', '--hu-radius', '--hu-shadow', '--hu-border'];

export interface BlockViewCallbacks {
  onRequestFocus: (blockId: string) => void;
  onExitVisual: (blockId: string) => void;
  onDeleteBlock: (blockId: string) => void;
  onSnippetTrigger: (blockId: string) => void;
  onAttrEdit: (blockId: string, target: HTMLElement) => void;
  onStylePanel: (blockId: string, anchor: HTMLElement) => void;
}

export class BlockView {
  readonly el: HTMLElement;
  block: Block;
  private doc: DocumentModel;
  private mode: BlockViewMode = 'render';
  private cmView: CMView | null = null;
  private contentEl: HTMLElement;
  private toolbarEl: HTMLElement | null = null;
  private callbacks: BlockViewCallbacks;

  constructor(block: Block, doc: DocumentModel, callbacks: BlockViewCallbacks) {
    this.block = block;
    this.doc = doc;
    this.callbacks = callbacks;

    this.el = document.createElement('div');
    this.el.className = 'block-view';
    this.el.dataset.blockId = block.id;
    this.el.dataset.blockType = block.type;

    this.contentEl = document.createElement('div');
    this.contentEl.className = 'block-content';
    this.el.appendChild(this.contentEl);

    this.el.addEventListener('click', (e) => {
      if (this.mode !== 'render') return;
      const target = e.target as HTMLElement;

      if (target.closest('.attr-edit-btn')) {
        const rendered = target.closest('.block-rendered')?.querySelector(':scope > *') as HTMLElement;
        if (rendered) this.callbacks.onAttrEdit(this.block.id, rendered);
        return;
      }

      if (target.closest('.block-hover-delete')) return;
      if (target.closest('.hu-tl-color') || target.closest('.hu-tl-dot')) return;
      if (target.closest('summary')) return;

      if (target.closest('.hu-tab-close')) {
        this.handleTabRemove(target.closest('.hu-tab-close') as HTMLElement);
        return;
      }
      if (target.closest('.hu-tab-add')) {
        this.handleTabAdd(target.closest('.hu-tab-add') as HTMLElement);
        return;
      }
      if (target.closest('.hu-tab-item')) {
        this.handleTabSwitch(target.closest('.hu-tab-item') as HTMLElement);
        return;
      }

      const addBtn = target.closest('.hu-add-btn') as HTMLElement | null;
      if (addBtn) {
        this.handleRepeatAdd(addBtn);
        return;
      }

      const rmBtn = target.closest('.hu-remove-btn') as HTMLElement | null;
      if (rmBtn) {
        e.preventDefault();
        e.stopPropagation();
        this.handleRepeatRemove(rmBtn);
        return;
      }

      this.callbacks.onRequestFocus(this.block.id);
    });

    this.renderContent();
  }

  enterVisualMode() {
    if (this.mode === 'visual') return;
    if (this.mode === 'source') this.exitSourceMode(false);

    this.mode = 'visual';
    this.el.classList.add('visual-editing');
    this.el.classList.remove('editing');
    this.renderVisualContent();
  }

  enterSourceMode() {
    if (this.mode === 'source') return;
    if (this.mode === 'visual') this.syncVisualToSource();

    this.mode = 'source';
    this.el.classList.add('editing');
    this.el.classList.remove('visual-editing');
    this.removeToolbar();
    this.contentEl.innerHTML = '';

    this.cmView = createCodeEditor({
      parent: this.contentEl,
      content: this.block.source,
      type: this.block.type,
      onChange: (content) => {
        this.block.source = content;
        this.doc.updateBlock(this.block.id, content);
      },
      onBlur: () => this.exitSourceMode(true),
      onSlashCommand: () => this.callbacks.onSnippetTrigger(this.block.id),
      onEnterNewBlock: () => {
        const newBlock = this.doc.addEmptyBlock(this.block.id);
        this.callbacks.onRequestFocus(newBlock.id);
      },
      onBackspaceEmpty: () => {
        const prev = this.doc.getPrevBlock(this.block.id);
        this.doc.removeBlock(this.block.id);
        if (prev) this.callbacks.onRequestFocus(prev.id);
      },
    });

    requestAnimationFrame(() => this.cmView?.focus());
  }

  exitVisualMode() {
    if (this.mode !== 'visual') return;
    this.syncVisualToSource();
    this.mode = 'render';
    this.el.classList.remove('visual-editing');
    this.removeToolbar();
    this.renderContent();
    this.callbacks.onExitVisual(this.block.id);
  }

  exitSourceMode(switchToRender: boolean) {
    if (this.mode !== 'source') return;
    this.el.classList.remove('editing');

    if (this.cmView) {
      this.block.source = this.cmView.state.doc.toString();
      this.doc.updateBlock(this.block.id, this.block.source);
      this.cmView.destroy();
      this.cmView = null;
    }

    if (switchToRender) {
      this.mode = 'render';
      this.renderContent();
    }
  }

  focus() {
    if (this.block.type !== 'element' || !this.block.source.trim()) {
      this.enterSourceMode();
    } else {
      this.enterVisualMode();
    }
  }

  private renderVisualContent() {
    this.contentEl.innerHTML = '';

    const rendered = renderElementBlock(this.block.source);
    rendered.setAttribute('contenteditable', 'true');
    rendered.classList.add('visual-editable');
    rendered.addEventListener('input', () => this.onVisualInput(rendered));

    rendered.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && this.isVisualContentEmpty(rendered)) {
        e.preventDefault();
        this.callbacks.onDeleteBlock(this.block.id);
      }
    });

    this.applyStyleConfig(rendered);
    this.contentEl.appendChild(rendered);
    this.showToolbar();

    requestAnimationFrame(() => {
      rendered.focus();
      const sel = window.getSelection();
      if (sel && rendered.childNodes.length) {
        sel.collapse(rendered.childNodes[0], 0);
      }
    });
  }

  private syncVisualToSource() {
    const editable = this.contentEl.querySelector('.visual-editable') as HTMLElement;
    if (!editable) return;

    const clone = editable.cloneNode(true) as HTMLElement;
    clone.querySelector('.block-toolbar')?.remove();
    clone.querySelector('.attr-edit-btn')?.remove();
    clone.removeAttribute('contenteditable');
    clone.classList.remove('visual-editable', 'hover-highlight', 'block-rendered');
    clone.removeAttribute('data-style-preset');
    for (const v of HU_CSS_VARS) clone.style.removeProperty(v);

    this.block.source = clone.innerHTML;
    this.doc.updateBlock(this.block.id, this.block.source);
  }

  private onVisualInput(el: HTMLElement) {
    const clone = el.cloneNode(true) as HTMLElement;
    clone.querySelector('.block-toolbar')?.remove();
    clone.querySelector('.attr-edit-btn')?.remove();
    clone.removeAttribute('contenteditable');
    clone.classList.remove('visual-editable', 'hover-highlight', 'block-rendered');
    clone.removeAttribute('data-style-preset');
    for (const v of HU_CSS_VARS) clone.style.removeProperty(v);
    this.block.source = clone.innerHTML;
    this.doc.updateBlock(this.block.id, this.block.source);
  }

  private showToolbar() {
    this.removeToolbar();

    const tb = document.createElement('div');
    tb.className = 'block-toolbar';

    tb.innerHTML = `
      <div class="bt-group">
        <button class="bt-btn bt-heading-btn" data-block="H1" title="${t('bt.h1')}">H1</button>
        <button class="bt-btn bt-heading-btn" data-block="H2" title="${t('bt.h2')}">H2</button>
        <button class="bt-btn bt-heading-btn" data-block="H3" title="${t('bt.h3')}">H3</button>
        <button class="bt-btn bt-heading-btn" data-block="P" title="${t('bt.p')}">P</button>
      </div>
      <span class="bt-sep"></span>
      <button class="bt-btn" data-cmd="bold" title="${t('bt.bold')}"><b>B</b></button>
      <button class="bt-btn" data-cmd="italic" title="${t('bt.italic')}"><i>I</i></button>
      <button class="bt-btn" data-cmd="underline" title="${t('bt.underline')}"><u>U</u></button>
      <span class="bt-sep"></span>
      <button class="bt-btn bt-align-btn" data-cmd="justifyLeft" title="${t('bt.alignLeft')}"><svg width="14" height="14" viewBox="0 0 14 14"><line x1="1" y1="3" x2="13" y2="3" stroke="currentColor" stroke-width="1.5"/><line x1="1" y1="7" x2="9" y2="7" stroke="currentColor" stroke-width="1.5"/><line x1="1" y1="11" x2="11" y2="11" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <button class="bt-btn bt-align-btn" data-cmd="justifyCenter" title="${t('bt.alignCenter')}"><svg width="14" height="14" viewBox="0 0 14 14"><line x1="1" y1="3" x2="13" y2="3" stroke="currentColor" stroke-width="1.5"/><line x1="3" y1="7" x2="11" y2="7" stroke="currentColor" stroke-width="1.5"/><line x1="2" y1="11" x2="12" y2="11" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <button class="bt-btn bt-align-btn" data-cmd="justifyRight" title="${t('bt.alignRight')}"><svg width="14" height="14" viewBox="0 0 14 14"><line x1="1" y1="3" x2="13" y2="3" stroke="currentColor" stroke-width="1.5"/><line x1="5" y1="7" x2="13" y2="7" stroke="currentColor" stroke-width="1.5"/><line x1="3" y1="11" x2="13" y2="11" stroke="currentColor" stroke-width="1.5"/></svg></button>
      <span class="bt-sep"></span>
      <button class="bt-btn bt-style-btn" title="${t('bt.style')}">&#x1F3A8;</button>
      <span class="bt-sep"></span>
      <button class="bt-btn bt-source-btn" title="${t('bt.source')}">&lt;/&gt;</button>
      <span class="bt-sep"></span>
      <button class="bt-btn bt-delete-btn" title="${t('bt.delete')}">&#x1F5D1;</button>
    `;

    const ensureFocus = () => {
      const editable = this.contentEl.querySelector('.visual-editable') as HTMLElement;
      if (!editable) return;
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0 && editable.contains(sel.anchorNode)) return;
      editable.focus();
      if (sel && (!sel.rangeCount || !editable.contains(sel.anchorNode))) {
        const range = document.createRange();
        range.selectNodeContents(editable);
        range.collapse(false);
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    };

    tb.querySelectorAll('[data-cmd]').forEach(btn => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        ensureFocus();
        document.execCommand((btn as HTMLElement).dataset.cmd!, false);
      });
    });

    const HEADING_STYLES: Record<string, [string, string]> = {
      h1: ['2em', '700'], h2: ['1.5em', '700'], h3: ['1.17em', '600'], p: ['1em', '400'],
    };

    tb.querySelectorAll('[data-block]').forEach(btn => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        ensureFocus();
        const tag = (btn as HTMLElement).dataset.block!.toLowerCase();
        const sel = window.getSelection();
        const anchor = sel?.anchorNode;
        const inStructural = anchor && (anchor instanceof Element ? anchor : anchor.parentElement)
          ?.closest('summary, td, th, li, a, nav, details > div, .hu-tab-panel');
        if (inStructural) {
          const [size, weight] = HEADING_STYLES[tag] ?? ['1em', '400'];
          const range = sel?.getRangeAt(0);
          if (!range) return;
          if (range.collapsed) {
            const block = (anchor instanceof Element ? anchor : anchor.parentElement)?.closest('summary, td, th, li, p, div, span') as HTMLElement;
            if (block) {
              block.style.fontSize = size;
              block.style.fontWeight = weight;
            }
          } else {
            const span = document.createElement('span');
            span.style.fontSize = size;
            span.style.fontWeight = weight;
            range.surroundContents(span);
          }
        } else {
          document.execCommand('formatBlock', false, `<${tag}>`);
        }
      });
    });

    tb.querySelector('.bt-source-btn')?.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.syncVisualToSource();
      this.mode = 'render';
      this.el.classList.remove('visual-editing');
      this.removeToolbar();
      this.enterSourceMode();
    });

    tb.querySelector('.bt-style-btn')?.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.callbacks.onStylePanel(this.block.id, this.el);
    });

    tb.querySelector('.bt-delete-btn')?.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.callbacks.onDeleteBlock(this.block.id);
    });

    tb.addEventListener('mousedown', (e) => {
      if ((e.target as HTMLElement).closest('.bt-btn')) return;
      e.preventDefault();
    });

    this.toolbarEl = tb;
    this.el.insertBefore(tb, this.contentEl);
  }

  private removeToolbar() {
    if (this.toolbarEl) {
      this.toolbarEl.remove();
      this.toolbarEl = null;
    }
  }

  applyStyleConfig(target?: HTMLElement) {
    const el = target ?? this.contentEl.querySelector('.block-rendered') as HTMLElement;
    if (!el) return;

    for (const v of HU_CSS_VARS) el.style.removeProperty(v);

    const cfg = this.block.styleConfig;
    if (!cfg || cfg.preset === 'default') {
      el.removeAttribute('data-style-preset');
      if (!cfg || Object.keys(cfg.overrides).length === 0) return;
    }

    if (cfg.preset !== 'default') {
      el.setAttribute('data-style-preset', cfg.preset);
    }

    const ov = cfg.overrides;
    if (ov.color) el.style.setProperty('--hu-color', ov.color);
    if (ov.backgroundColor) el.style.setProperty('--hu-bg', ov.backgroundColor);
    if (ov.fontFamily) el.style.setProperty('--hu-font', ov.fontFamily);
    if (ov.fontSize) el.style.setProperty('--hu-font-size', ov.fontSize);
    if (ov.padding) el.style.setProperty('--hu-padding', ov.padding);
    if (ov.borderRadius) el.style.setProperty('--hu-radius', ov.borderRadius);
    if (ov.boxShadow) el.style.setProperty('--hu-shadow', ov.boxShadow);
    if (ov.border) el.style.setProperty('--hu-border', ov.border);
  }

  private renderContent() {
    this.contentEl.innerHTML = '';

    if (this.block.type === 'style') {
      if (this.block.source.trim()) {
        const el = renderStyleBlock(this.block.source);
        this.addDeleteOverlay(el);
        this.contentEl.appendChild(el);
      } else {
        this.contentEl.appendChild(renderEmptyBlock());
      }
    } else if (this.block.type === 'script') {
      if (this.block.source.trim()) {
        const el = renderScriptBlock(this.block.source);
        this.addDeleteOverlay(el);
        this.contentEl.appendChild(el);
      } else {
        this.contentEl.appendChild(renderEmptyBlock());
      }
    } else {
      if (this.block.source.trim()) {
        const rendered = renderElementBlock(this.block.source);
        this.applyStyleConfig(rendered);
        this.addHoverOverlay(rendered);
        this.contentEl.appendChild(rendered);
      } else {
        this.contentEl.appendChild(renderEmptyBlock());
      }
    }
  }

  private addHoverOverlay(rendered: HTMLElement) {
    rendered.addEventListener('mouseenter', () => rendered.classList.add('hover-highlight'));
    rendered.addEventListener('mouseleave', () => rendered.classList.remove('hover-highlight'));
    rendered.style.position = 'relative';

    const attrBtn = document.createElement('button');
    attrBtn.className = 'attr-edit-btn';
    attrBtn.title = t('attr.editTitle');
    attrBtn.textContent = '{}';
    rendered.appendChild(attrBtn);

    const delBtn = document.createElement('button');
    delBtn.className = 'block-hover-delete';
    delBtn.title = t('hover.delete');
    delBtn.innerHTML = '&#x2715;';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.callbacks.onDeleteBlock(this.block.id);
    });
    rendered.appendChild(delBtn);
  }

  private addDeleteOverlay(el: HTMLElement) {
    el.style.position = 'relative';
    const delBtn = document.createElement('button');
    delBtn.className = 'block-hover-delete';
    delBtn.title = t('hover.delete');
    delBtn.innerHTML = '&#x2715;';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.callbacks.onDeleteBlock(this.block.id);
    });
    el.appendChild(delBtn);
  }

  private handleTabSwitch(tab: HTMLElement) {
    const tabset = tab.closest('.hu-tabset');
    if (!tabset) return;
    const idx = tab.dataset.tab;
    tabset.querySelectorAll('.hu-tab-item').forEach(t => {
      const el = t as HTMLElement;
      el.classList.remove('hu-tab-active');
      el.style.color = '#64748b';
      el.style.borderBottomColor = 'transparent';
    });
    tab.classList.add('hu-tab-active');
    tab.style.color = '#3b82f6';
    tab.style.borderBottomColor = '#3b82f6';
    tabset.querySelectorAll('.hu-tab-panel').forEach(p => {
      (p as HTMLElement).style.display = (p as HTMLElement).dataset.panel === idx ? '' : 'none';
    });
  }

  private handleTabAdd(btn: HTMLElement) {
    const tabset = btn.closest('.hu-tabset');
    if (!tabset) return;
    const bar = tabset.querySelector('.hu-tab-bar');
    const panels = tabset.querySelector('.hu-tab-panels');
    if (!bar || !panels) return;
    const existing = bar.querySelectorAll('.hu-tab-item');
    const newIdx = String(Date.now());
    const newTab = document.createElement('div');
    newTab.className = 'hu-tab-item';
    newTab.dataset.tab = newIdx;
    newTab.setAttribute('style', 'position: relative; padding: 0.75rem 1.5rem; cursor: pointer; font-weight: 600; color: #64748b; border-bottom: 2px solid transparent; margin-bottom: -2px; user-select: none;');
    newTab.innerHTML = `Tab ${existing.length + 1}<span class="hu-tab-close" style="margin-left: 0.5rem; font-size: 0.7rem; opacity: 0.5; cursor: pointer;">×</span>`;
    bar.insertBefore(newTab, btn);
    const newPanel = document.createElement('div');
    newPanel.className = 'hu-tab-panel';
    newPanel.dataset.panel = newIdx;
    newPanel.setAttribute('style', 'padding: 1rem; display: none;');
    newPanel.textContent = `Content for tab ${existing.length + 1} goes here.`;
    panels.appendChild(newPanel);
    this.handleTabSwitch(newTab);
    this.syncRenderedToSource();
  }

  private handleTabRemove(closeBtn: HTMLElement) {
    const tab = closeBtn.closest('.hu-tab-item') as HTMLElement;
    if (!tab) return;
    const tabset = tab.closest('.hu-tabset');
    if (!tabset) return;
    const allTabs = tabset.querySelectorAll('.hu-tab-item');
    if (allTabs.length <= 1) return;
    const idx = tab.dataset.tab;
    const wasActive = tab.classList.contains('hu-tab-active');
    tab.remove();
    const panel = tabset.querySelector(`.hu-tab-panel[data-panel="${idx}"]`);
    panel?.remove();
    if (wasActive) {
      const first = tabset.querySelector('.hu-tab-item') as HTMLElement;
      if (first) this.handleTabSwitch(first);
    }
    this.syncRenderedToSource();
  }

  private handleRepeatAdd(btn: HTMLElement) {
    const targetSel = btn.dataset.target;
    let container: HTMLElement;
    let itemToClone: HTMLElement | null;

    if (targetSel) {
      const root = this.contentEl.querySelector('.block-rendered') as HTMLElement;
      container = root?.querySelector(targetSel) as HTMLElement;
      if (!container) return;
      const children = Array.from(container.children).filter(
        c => !c.classList.contains('hu-add-btn')
      ) as HTMLElement[];
      itemToClone = children[children.length - 1] ?? null;
    } else {
      let prev = btn.previousElementSibling as HTMLElement | null;
      while (prev && (prev.classList.contains('hu-add-btn') || prev.classList.contains('hu-remove-btn'))) {
        prev = prev.previousElementSibling as HTMLElement | null;
      }
      if (!prev) return;
      itemToClone = prev;
      container = btn.parentElement!;
    }

    if (!itemToClone) return;
    const clone = itemToClone.cloneNode(true) as HTMLElement;
    if (targetSel) {
      container.appendChild(clone);
    } else {
      container.insertBefore(clone, btn);
    }
    this.syncRenderedToSource();
  }

  private handleRepeatRemove(btn: HTMLElement) {
    let item = btn.parentElement;
    if (!item) return;
    // If inside a <summary>, target the parent <details> instead
    if (item.tagName === 'SUMMARY') {
      item = item.parentElement;
      if (!item) return;
    }
    const container = item.parentElement;
    if (!container) return;
    const siblings = Array.from(container.children).filter(
      c => !c.classList.contains('hu-add-btn') && !c.classList.contains('hu-remove-btn')
    );
    if (siblings.length <= 1) return;
    item.remove();
    this.syncRenderedToSource();
  }

  private syncRenderedToSource() {
    const rendered = this.contentEl.querySelector('.block-rendered') as HTMLElement;
    if (!rendered) return;
    const clone = rendered.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.attr-edit-btn, .block-hover-delete').forEach(el => el.remove());
    clone.classList.remove('block-rendered', 'hover-highlight');
    this.block.source = clone.innerHTML;
    this.doc.updateBlock(this.block.id, this.block.source);
    this.renderContent();
  }

  private isVisualContentEmpty(el: HTMLElement): boolean {
    const text = el.textContent?.trim() ?? '';
    if (text) return false;
    const imgs = el.querySelectorAll('img, video, canvas, svg, iframe');
    return imgs.length === 0;
  }

  updateBlock(block: Block) {
    this.block = block;
    this.el.dataset.blockType = block.type;
    if (this.mode === 'render') {
      this.renderContent();
    }
  }

  getMode(): BlockViewMode {
    return this.mode;
  }

  isEditing(): boolean {
    return this.mode === 'source';
  }

  isActive(): boolean {
    return this.mode !== 'render';
  }

  destroy() {
    if (this.cmView) {
      this.cmView.destroy();
      this.cmView = null;
    }
    this.removeToolbar();
    this.el.remove();
  }
}
