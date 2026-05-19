import type { DocumentModel } from '../core/Document';
import type { Resource } from '../core/HtmlParser';
import { loadResources } from '../editor/Renderer';

const CDN_PRESETS: { name: string; resource: Resource }[] = [
  { name: 'Google Fonts — Inter', resource: { type: 'link', attrs: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap' } } },
  { name: 'Tailwind CSS CDN', resource: { type: 'script-src', attrs: { src: 'https://cdn.tailwindcss.com' } } },
  { name: 'Chart.js', resource: { type: 'script-src', attrs: { src: 'https://cdn.jsdelivr.net/npm/chart.js' } } },
  { name: 'Lucide Icons', resource: { type: 'script-src', attrs: { src: 'https://unpkg.com/lucide@latest' } } },
];

export class ResourceManager {
  readonly el: HTMLElement;
  private doc: DocumentModel;

  constructor(doc: DocumentModel) {
    this.doc = doc;
    this.el = document.createElement('div');
    this.el.className = 'resource-panel';
    this.el.style.display = 'none';
  }

  toggle() {
    this.el.style.display = this.el.style.display === 'none' ? 'block' : 'none';
    if (this.el.style.display === 'block') this.buildUI();
  }

  hide() {
    this.el.style.display = 'none';
  }

  private buildUI() {
    this.el.innerHTML = `
      <div class="resource-panel-header">
        <span>CDN Resources</span>
        <button class="resource-close-btn">&times;</button>
      </div>
      <div class="resource-panel-body">
        <div class="resource-active-list">
          ${this.doc.resources.map((r, i) => `
            <div class="resource-item" data-idx="${i}">
              <span class="resource-item-label">${this.resourceLabel(r)}</span>
              <button class="resource-remove-btn" data-idx="${i}">&times;</button>
            </div>
          `).join('')}
          ${this.doc.resources.length === 0 ? '<div class="resource-empty">No external resources loaded</div>' : ''}
        </div>
        <div class="resource-presets">
          <div class="resource-presets-label">Quick Add</div>
          ${CDN_PRESETS.map((p, i) => `
            <button class="resource-preset-btn" data-preset="${i}">${p.name}</button>
          `).join('')}
        </div>
        <div class="resource-custom">
          <input type="text" class="resource-custom-input" placeholder="Paste a CDN URL...">
          <button class="resource-custom-add">Add</button>
        </div>
      </div>
    `;

    this.el.querySelector('.resource-close-btn')?.addEventListener('click', () => this.hide());

    this.el.querySelectorAll('.resource-remove-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt((btn as HTMLElement).dataset.idx!);
        this.doc.resources.splice(idx, 1);
        loadResources(this.doc.resources);
        this.buildUI();
      });
    });

    this.el.querySelectorAll('.resource-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt((btn as HTMLElement).dataset.preset!);
        const preset = CDN_PRESETS[idx];
        const exists = this.doc.resources.some(r =>
          JSON.stringify(r.attrs) === JSON.stringify(preset.resource.attrs)
        );
        if (!exists) {
          this.doc.resources.push({ ...preset.resource });
          loadResources(this.doc.resources);
          this.buildUI();
        }
      });
    });

    const customInput = this.el.querySelector('.resource-custom-input') as HTMLInputElement;
    const customAdd = this.el.querySelector('.resource-custom-add');
    customAdd?.addEventListener('click', () => {
      const url = customInput?.value.trim();
      if (!url) return;
      const r: Resource = url.endsWith('.css') || url.includes('fonts.googleapis')
        ? { type: 'link', attrs: { rel: 'stylesheet', href: url } }
        : { type: 'script-src', attrs: { src: url } };
      this.doc.resources.push(r);
      loadResources(this.doc.resources);
      this.buildUI();
    });
  }

  private resourceLabel(r: Resource): string {
    if (r.type === 'link') return r.attrs.href ?? 'Link';
    if (r.type === 'script-src') return r.attrs.src ?? 'Script';
    return JSON.stringify(r.attrs);
  }
}
