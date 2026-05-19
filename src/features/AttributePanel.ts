import type { Block } from '../core/Block';
import type { DocumentModel } from '../core/Document';

export class AttributePanel {
  readonly el: HTMLElement;
  private doc: DocumentModel;
  private onUpdate: () => void;
  private currentBlock: Block | null = null;
  private currentTarget: HTMLElement | null = null;

  constructor(doc: DocumentModel, onUpdate: () => void) {
    this.doc = doc;
    this.onUpdate = onUpdate;
    this.el = document.createElement('div');
    this.el.className = 'attribute-panel';
    this.el.style.display = 'none';

    document.addEventListener('click', (e) => {
      if (!this.el.contains(e.target as Node) && this.el.style.display !== 'none') {
        if (!(e.target as HTMLElement).closest('.attr-edit-btn')) {
          this.hide();
        }
      }
    });
  }

  show(target: HTMLElement, block: Block) {
    this.currentBlock = block;
    this.currentTarget = target;
    this.el.style.display = 'block';
    this.buildUI(target);
    this.position(target);
  }

  hide() {
    this.el.style.display = 'none';
    this.currentBlock = null;
    this.currentTarget = null;
  }

  private position(target: HTMLElement) {
    const rect = target.getBoundingClientRect();
    const panelWidth = 320;
    let left = rect.right + 8;
    if (left + panelWidth > window.innerWidth) {
      left = rect.left - panelWidth - 8;
    }
    this.el.style.left = `${Math.max(8, left)}px`;
    this.el.style.top = `${Math.max(8, rect.top)}px`;
  }

  private buildUI(target: HTMLElement) {
    const tagName = target.tagName.toLowerCase();
    const attrs = this.getAttrs(target);

    this.el.innerHTML = `
      <div class="attr-panel-header">
        <span class="attr-tag">&lt;${tagName}&gt;</span>
        <button class="attr-close-btn" title="Close">&times;</button>
      </div>
      <div class="attr-panel-body">
        <div class="attr-group">
          <label>id</label>
          <input type="text" class="attr-input" data-attr="id" value="${this.esc(attrs.id || '')}">
        </div>
        <div class="attr-group">
          <label>class</label>
          <div class="class-tags">
            ${(attrs.class || '').split(/\s+/).filter(Boolean).map(c =>
              `<span class="class-tag">${this.esc(c)}<button class="class-remove" data-class="${this.esc(c)}">&times;</button></span>`
            ).join('')}
            <input type="text" class="class-add-input" placeholder="+ add class">
          </div>
        </div>
        <div class="attr-group">
          <label>style</label>
          <div class="style-pairs">
            ${this.parseInlineStyle(attrs.style || '').map(([k, v]) =>
              `<div class="style-pair">
                <input type="text" class="style-key" value="${this.esc(k)}">
                <input type="text" class="style-value" value="${this.esc(v)}">
                <button class="style-remove">&times;</button>
              </div>`
            ).join('')}
            <button class="style-add-btn">+ add style</button>
          </div>
        </div>
        <div class="attr-group">
          <label>attributes</label>
          <div class="custom-attrs">
            ${Object.entries(attrs).filter(([k]) => !['id', 'class', 'style'].includes(k)).map(([k, v]) =>
              `<div class="custom-attr-pair">
                <input type="text" class="custom-attr-key" value="${this.esc(k)}">
                <input type="text" class="custom-attr-value" value="${this.esc(v)}">
                <button class="custom-attr-remove">&times;</button>
              </div>`
            ).join('')}
            <button class="custom-attr-add-btn">+ add attribute</button>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(target);
  }

  private bindEvents(target: HTMLElement) {
    this.el.querySelector('.attr-close-btn')?.addEventListener('click', () => this.hide());

    this.el.querySelector('[data-attr="id"]')?.addEventListener('input', (e) => {
      const val = (e.target as HTMLInputElement).value;
      target.id = val;
      this.syncToSource();
    });

    this.el.querySelectorAll('.class-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const cls = (btn as HTMLElement).dataset.class!;
        target.classList.remove(cls);
        this.syncToSource();
        if (this.currentBlock) this.buildUI(target);
      });
    });

    const classInput = this.el.querySelector('.class-add-input') as HTMLInputElement;
    classInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && classInput.value.trim()) {
        target.classList.add(classInput.value.trim());
        this.syncToSource();
        this.buildUI(target);
      }
    });

    this.el.querySelectorAll('.style-key, .style-value').forEach(input => {
      input.addEventListener('change', () => this.syncStyleFromUI(target));
    });

    this.el.querySelectorAll('.style-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        (btn as HTMLElement).parentElement?.remove();
        this.syncStyleFromUI(target);
      });
    });

    this.el.querySelector('.style-add-btn')?.addEventListener('click', () => {
      const container = this.el.querySelector('.style-pairs')!;
      const pair = document.createElement('div');
      pair.className = 'style-pair';
      pair.innerHTML = `
        <input type="text" class="style-key" placeholder="property">
        <input type="text" class="style-value" placeholder="value">
        <button class="style-remove">&times;</button>
      `;
      container.insertBefore(pair, container.querySelector('.style-add-btn'));
      pair.querySelectorAll('input').forEach(i => i.addEventListener('change', () => this.syncStyleFromUI(target)));
      pair.querySelector('.style-remove')?.addEventListener('click', () => { pair.remove(); this.syncStyleFromUI(target); });
    });

    this.el.querySelectorAll('.custom-attr-key, .custom-attr-value').forEach(input => {
      input.addEventListener('change', () => this.syncCustomAttrsFromUI(target));
    });

    this.el.querySelectorAll('.custom-attr-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        (btn as HTMLElement).parentElement?.remove();
        this.syncCustomAttrsFromUI(target);
      });
    });

    this.el.querySelector('.custom-attr-add-btn')?.addEventListener('click', () => {
      const container = this.el.querySelector('.custom-attrs')!;
      const pair = document.createElement('div');
      pair.className = 'custom-attr-pair';
      pair.innerHTML = `
        <input type="text" class="custom-attr-key" placeholder="name">
        <input type="text" class="custom-attr-value" placeholder="value">
        <button class="custom-attr-remove">&times;</button>
      `;
      container.insertBefore(pair, container.querySelector('.custom-attr-add-btn'));
      pair.querySelectorAll('input').forEach(i => i.addEventListener('change', () => this.syncCustomAttrsFromUI(target)));
      pair.querySelector('.custom-attr-remove')?.addEventListener('click', () => { pair.remove(); this.syncCustomAttrsFromUI(target); });
    });
  }

  private syncStyleFromUI(target: HTMLElement) {
    const pairs = this.el.querySelectorAll('.style-pair');
    const parts: string[] = [];
    pairs.forEach(pair => {
      const key = (pair.querySelector('.style-key') as HTMLInputElement)?.value.trim();
      const val = (pair.querySelector('.style-value') as HTMLInputElement)?.value.trim();
      if (key && val) parts.push(`${key}: ${val}`);
    });
    target.setAttribute('style', parts.join('; '));
    this.syncToSource();
  }

  private syncCustomAttrsFromUI(target: HTMLElement) {
    const oldCustom = this.getAttrs(target);
    for (const k of Object.keys(oldCustom)) {
      if (!['id', 'class', 'style'].includes(k)) target.removeAttribute(k);
    }
    this.el.querySelectorAll('.custom-attr-pair').forEach(pair => {
      const key = (pair.querySelector('.custom-attr-key') as HTMLInputElement)?.value.trim();
      const val = (pair.querySelector('.custom-attr-value') as HTMLInputElement)?.value.trim();
      if (key) target.setAttribute(key, val);
    });
    this.syncToSource();
  }

  private syncToSource() {
    if (!this.currentBlock || !this.currentTarget) return;
    const wrapper = this.currentTarget.closest('.block-rendered');
    if (wrapper) {
      const btn = wrapper.querySelector('.attr-edit-btn');
      btn?.remove();
      this.currentBlock.source = wrapper.innerHTML;
      this.doc.updateBlock(this.currentBlock.id, this.currentBlock.source);
      if (btn) wrapper.appendChild(btn);
    }
    this.onUpdate();
  }

  private getAttrs(el: HTMLElement): Record<string, string> {
    const attrs: Record<string, string> = {};
    for (const attr of el.attributes) {
      attrs[attr.name] = attr.value;
    }
    return attrs;
  }

  private parseInlineStyle(style: string): [string, string][] {
    if (!style.trim()) return [];
    return style.split(';').map(s => s.trim()).filter(Boolean).map(s => {
      const idx = s.indexOf(':');
      if (idx === -1) return [s, ''] as [string, string];
      return [s.slice(0, idx).trim(), s.slice(idx + 1).trim()] as [string, string];
    });
  }

  private esc(s: string): string {
    return s.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}
