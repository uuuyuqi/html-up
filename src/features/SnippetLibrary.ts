import { comparisonSnippets } from './snippets/comparison';
import { infoDisplaySnippets } from './snippets/info-display';
import { layoutSnippets } from './snippets/layout';
import { interactiveSnippets } from './snippets/interactive';
import { textMediaSnippets } from './snippets/text-media';
import { t } from '../i18n';

export interface Snippet {
  id: string;
  name: string;
  category: string;
  description: string;
  html: string;
}

const ALL_SNIPPETS: Snippet[] = [
  ...comparisonSnippets,
  ...infoDisplaySnippets,
  ...layoutSnippets,
  ...interactiveSnippets,
  ...textMediaSnippets,
];

const CATEGORY_KEYS: Record<string, string> = {
  comparison: 'snippet.cat.comparison',
  info: 'snippet.cat.info',
  layout: 'snippet.cat.layout',
  interactive: 'snippet.cat.interactive',
  text: 'snippet.cat.text',
};

function snippetName(s: Snippet): string {
  return t(`snippet.${s.id}.name`) || s.name;
}

function snippetDesc(s: Snippet): string {
  return t(`snippet.${s.id}.desc`) || s.description;
}

export class SnippetPalette {
  readonly el: HTMLElement;
  private onInsert: (html: string, blockId: string) => void;
  private currentBlockId: string | null = null;
  private searchInput: HTMLInputElement | null = null;

  constructor(onInsert: (html: string, blockId: string) => void) {
    this.onInsert = onInsert;
    this.el = document.createElement('div');
    this.el.className = 'snippet-palette';
    this.el.style.display = 'none';

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.el.style.display !== 'none') {
        this.hide();
      }
    });

    document.addEventListener('click', (e) => {
      if (this.el.style.display !== 'none' && !this.el.contains(e.target as Node)) {
        this.hide();
      }
    });
  }

  show(anchorEl: HTMLElement, blockId: string) {
    this.currentBlockId = blockId;
    this.el.style.display = 'flex';
    this.buildUI('');
    this.position(anchorEl);
    requestAnimationFrame(() => this.searchInput?.focus());
  }

  hide() {
    this.el.style.display = 'none';
    this.currentBlockId = null;
  }

  private position(anchor: HTMLElement) {
    const rect = anchor.getBoundingClientRect();
    const paletteWidth = 400;
    const paletteHeight = 480;

    let left = rect.left;
    let top = rect.bottom + 4;

    if (left + paletteWidth > window.innerWidth) left = window.innerWidth - paletteWidth - 16;
    if (top + paletteHeight > window.innerHeight) top = rect.top - paletteHeight - 4;

    this.el.style.left = `${Math.max(8, left)}px`;
    this.el.style.top = `${Math.max(8, top)}px`;
  }

  private buildUI(query: string) {
    const filtered = query
      ? ALL_SNIPPETS.filter(s => {
          const name = snippetName(s).toLowerCase();
          const desc = snippetDesc(s).toLowerCase();
          const cat = (t(CATEGORY_KEYS[s.category] ?? '') || s.category).toLowerCase();
          return name.includes(query) || desc.includes(query) || cat.includes(query);
        })
      : ALL_SNIPPETS;

    const grouped = new Map<string, Snippet[]>();
    for (const s of filtered) {
      const list = grouped.get(s.category) || [];
      list.push(s);
      grouped.set(s.category, list);
    }

    this.el.innerHTML = `
      <div class="snippet-search">
        <input type="text" class="snippet-search-input" placeholder="${t('snippet.search')}" value="${query}">
      </div>
      <div class="snippet-list">
        ${Array.from(grouped.entries()).map(([cat, snippets]) => `
          <div class="snippet-category">
            <div class="snippet-category-label">${t(CATEGORY_KEYS[cat] ?? '') || cat}</div>
            ${snippets.map(s => `
              <button class="snippet-item" data-snippet-id="${s.id}">
                <div class="snippet-item-name">${this.highlight(snippetName(s), query)}</div>
                <div class="snippet-item-desc">${this.highlight(snippetDesc(s), query)}</div>
              </button>
            `).join('')}
          </div>
        `).join('')}
        ${filtered.length === 0 ? `<div class="snippet-empty">${t('snippet.empty')}</div>` : ''}
      </div>
    `;

    this.searchInput = this.el.querySelector('.snippet-search-input');
    this.searchInput?.addEventListener('input', () => {
      this.buildUI(this.searchInput!.value.toLowerCase());
    });

    this.el.querySelectorAll('.snippet-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLElement).dataset.snippetId!;
        const snippet = ALL_SNIPPETS.find(s => s.id === id);
        if (snippet && this.currentBlockId) {
          this.onInsert(snippet.html, this.currentBlockId);
          this.hide();
        }
      });
    });
  }

  private highlight(text: string, query: string): string {
    if (!query) return text;
    const idx = text.toLowerCase().indexOf(query);
    if (idx === -1) return text;
    return text.slice(0, idx) + '<mark>' + text.slice(idx, idx + query.length) + '</mark>' + text.slice(idx + query.length);
  }
}
