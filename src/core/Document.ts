import { type Block, type BlockType, createBlock, createEmptyBlock } from './Block';
import { type Resource, type ParseResult, parseHtml } from './HtmlParser';

type Listener = () => void;

export class DocumentModel {
  blocks: Block[] = [];
  resources: Resource[] = [];
  title = 'Untitled';
  private listeners: Set<Listener> = new Set();

  constructor() {
    this.blocks = [createEmptyBlock()];
  }

  subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    for (const fn of this.listeners) fn();
  }

  loadHtml(html: string) {
    const result: ParseResult = parseHtml(html);
    this.blocks = result.blocks.length ? result.blocks : [createEmptyBlock()];
    this.resources = result.resources;
    this.title = result.title;
    this.notify();
  }

  reset() {
    this.blocks = [createEmptyBlock()];
    this.resources = [];
    this.title = 'Untitled';
    this.notify();
  }

  addBlock(type: BlockType, source: string, afterId?: string): Block {
    const block = createBlock(type, source);
    if (afterId) {
      const idx = this.blocks.findIndex(b => b.id === afterId);
      this.blocks.splice(idx + 1, 0, block);
    } else {
      this.blocks.push(block);
    }
    this.notify();
    return block;
  }

  addEmptyBlock(afterId?: string): Block {
    return this.addBlock('element', '', afterId);
  }

  updateBlock(id: string, source: string) {
    const block = this.blocks.find(b => b.id === id);
    if (block) {
      block.source = source;
      this.notify();
    }
  }

  removeBlock(id: string): Block | null {
    const idx = this.blocks.findIndex(b => b.id === id);
    if (idx === -1) return null;

    const prev = idx > 0 ? this.blocks[idx - 1] : null;
    this.blocks.splice(idx, 1);

    if (this.blocks.length === 0) {
      this.blocks.push(createEmptyBlock());
    }
    this.notify();
    return prev;
  }

  getBlock(id: string): Block | undefined {
    return this.blocks.find(b => b.id === id);
  }

  getPrevBlock(id: string): Block | undefined {
    const idx = this.blocks.findIndex(b => b.id === id);
    return idx > 0 ? this.blocks[idx - 1] : undefined;
  }

  getNextBlock(id: string): Block | undefined {
    const idx = this.blocks.findIndex(b => b.id === id);
    return idx < this.blocks.length - 1 ? this.blocks[idx + 1] : undefined;
  }

  insertBlocksAfter(afterId: string | null, blocks: Block[]) {
    if (!blocks.length) return;
    const idx = afterId ? this.blocks.findIndex(b => b.id === afterId) : -1;
    this.blocks.splice(idx + 1, 0, ...blocks);
    this.notify();
  }

  exportHtml(): string {
    const parts: string[] = [];
    parts.push('<!DOCTYPE html>');
    parts.push('<html lang="en">');
    parts.push('<head>');
    parts.push('  <meta charset="UTF-8">');
    parts.push('  <meta name="viewport" content="width=device-width, initial-scale=1.0">');
    parts.push(`  <title>${this.escapeHtml(this.title)}</title>`);

    for (const r of this.resources) {
      if (r.type === 'link') {
        const attrs = Object.entries(r.attrs).map(([k, v]) => `${k}="${v}"`).join(' ');
        parts.push(`  <link ${attrs}>`);
      } else if (r.type === 'script-src') {
        const attrs = Object.entries(r.attrs).map(([k, v]) => `${k}="${v}"`).join(' ');
        parts.push(`  <script ${attrs}><\/script>`);
      }
    }

    const styleBlocks = this.blocks.filter(b => b.type === 'style');
    if (styleBlocks.length) {
      parts.push('  <style>');
      parts.push(styleBlocks.map(b => b.source).join('\n\n'));
      parts.push('  </style>');
    }

    parts.push('</head>');
    parts.push('<body>');

    for (const b of this.blocks) {
      if (b.type === 'element') {
        const cleaned = this.stripEditorButtons(b.source);
        if (b.styleConfig && Object.keys(b.styleConfig.overrides).length > 0) {
          const styleStr = this.buildInlineStyle(b.styleConfig.overrides as Record<string, string>);
          parts.push(`<div style="${styleStr}">${cleaned}</div>`);
        } else {
          parts.push(cleaned);
        }
      }
    }

    const scriptBlocks = this.blocks.filter(b => b.type === 'script');
    if (scriptBlocks.length) {
      parts.push('<script>');
      parts.push(scriptBlocks.map(b => b.source).join('\n\n'));
      parts.push('<\/script>');
    }

    parts.push('</body>');
    parts.push('</html>');
    return parts.join('\n');
  }

  getStyleContent(): string {
    return this.blocks
      .filter(b => b.type === 'style')
      .map(b => b.source)
      .join('\n\n');
  }

  private stripEditorButtons(html: string): string {
    const div = document.createElement('div');
    div.innerHTML = html;
    div.querySelectorAll('.hu-add-btn, .hu-remove-btn').forEach(el => el.remove());
    return div.innerHTML;
  }

  private buildInlineStyle(overrides: Record<string, string>): string {
    const map: Record<string, string> = {
      color: 'color',
      backgroundColor: 'background-color',
      fontFamily: 'font-family',
      fontSize: 'font-size',
      padding: 'padding',
      borderRadius: 'border-radius',
      boxShadow: 'box-shadow',
      border: 'border',
    };
    return Object.entries(overrides)
      .filter(([, v]) => v)
      .map(([k, v]) => `${map[k] || k}: ${v}`)
      .join('; ');
  }

  private escapeHtml(s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}
