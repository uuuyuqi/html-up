import type { Block, StyleOverrides } from '../core/Block';
import type { DocumentModel } from '../core/Document';
import { t } from '../i18n';

export interface StylePreset {
  id: string;
  name: string;
  preview: string;
  css: Partial<StyleOverrides>;
}

const PRESETS: StylePreset[] = [
  {
    id: 'default',
    name: 'Default',
    preview: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
    css: {},
  },
  {
    id: 'modern',
    name: 'Modern',
    preview: 'linear-gradient(135deg, #ffffff, #f0f9ff)',
    css: {
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
      padding: '2rem',
      border: '1px solid #e2e8f0',
    },
  },
  {
    id: 'minimal',
    name: 'Minimal',
    preview: 'linear-gradient(135deg, #fafafa, #f5f5f5)',
    css: {
      backgroundColor: 'transparent',
      borderRadius: '0',
      boxShadow: 'none',
      padding: '1.5rem 0',
      border: 'none',
    },
  },
  {
    id: 'dark',
    name: 'Dark',
    preview: 'linear-gradient(135deg, #1e293b, #0f172a)',
    css: {
      backgroundColor: '#1e293b',
      color: '#f1f5f9',
      borderRadius: '12px',
      boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
      padding: '2rem',
      border: '1px solid #334155',
    },
  },
  {
    id: 'colorful',
    name: 'Colorful',
    preview: 'linear-gradient(135deg, #a78bfa, #60a5fa)',
    css: {
      backgroundColor: '#ede9fe',
      color: '#4c1d95',
      borderRadius: '16px',
      boxShadow: '0 4px 24px rgba(139,92,246,0.15)',
      padding: '2rem',
      border: '2px solid #c4b5fd',
    },
  },
  {
    id: 'glass',
    name: 'Glass',
    preview: 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.3))',
    css: {
      backgroundColor: 'rgba(255,255,255,0.7)',
      borderRadius: '16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
      padding: '2rem',
      border: '1px solid rgba(255,255,255,0.5)',
    },
  },
];

export class StylePanel {
  readonly el: HTMLElement;
  private onApply: (blockId: string) => void;
  private currentBlock: Block | null = null;

  constructor(_doc: DocumentModel, onApply: (blockId: string) => void) {
    this.onApply = onApply;

    this.el = document.createElement('div');
    this.el.className = 'style-panel';
    this.el.style.display = 'none';

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.el.style.display !== 'none') this.hide();
    });

    document.addEventListener('mousedown', (e) => {
      if (this.el.style.display !== 'none' && !this.el.contains(e.target as Node)) {
        this.hide();
      }
    });
  }

  show(anchor: HTMLElement, block: Block) {
    this.currentBlock = block;
    this.el.style.display = 'flex';
    this.buildUI();
    this.position(anchor);
  }

  hide() {
    this.el.style.display = 'none';
    this.currentBlock = null;
  }

  private position(anchor: HTMLElement) {
    const rect = anchor.getBoundingClientRect();
    const panelWidth = 340;
    let left = rect.right + 8;
    let top = rect.top;

    if (left + panelWidth > window.innerWidth) {
      left = rect.left - panelWidth - 8;
    }
    if (left < 8) left = 8;
    if (top + 500 > window.innerHeight) top = Math.max(8, window.innerHeight - 500);

    this.el.style.left = `${left}px`;
    this.el.style.top = `${top}px`;
  }

  private buildUI() {
    if (!this.currentBlock) return;
    const cfg = this.currentBlock.styleConfig ?? { preset: 'default', overrides: {} };

    this.el.innerHTML = `
      <div class="sp-header">
        <span class="sp-title">${t('sp.title')}</span>
        <button class="sp-close">&times;</button>
      </div>
      <div class="sp-body">
        <div class="sp-section">
          <label class="sp-label">${t('sp.presetTheme')}</label>
          <div class="sp-presets">
            ${PRESETS.map(p => `
              <button class="sp-preset ${cfg.preset === p.id ? 'sp-preset-active' : ''}"
                      data-preset="${p.id}"
                      title="${p.name}">
                <span class="sp-preset-swatch" style="background: ${p.preview};"></span>
                <span class="sp-preset-name">${p.name}</span>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="sp-section">
          <label class="sp-label">${t('sp.customOverrides')}</label>
          <div class="sp-overrides">
            ${this.buildOverrideRow(t('sp.color'), 'color', cfg.overrides.color ?? '', 'color')}
            ${this.buildOverrideRow(t('sp.background'), 'backgroundColor', cfg.overrides.backgroundColor ?? '', 'color')}
            ${this.buildOverrideRow(t('sp.font'), 'fontFamily', cfg.overrides.fontFamily ?? '', 'text')}
            ${this.buildOverrideRow(t('sp.fontSize'), 'fontSize', cfg.overrides.fontSize ?? '', 'text')}
            ${this.buildOverrideRow(t('sp.padding'), 'padding', cfg.overrides.padding ?? '', 'text')}
            ${this.buildOverrideRow(t('sp.borderRadius'), 'borderRadius', cfg.overrides.borderRadius ?? '', 'text')}
          </div>
        </div>
        <div class="sp-section">
          <button class="sp-reset-btn">${t('sp.reset')}</button>
        </div>
      </div>
    `;

    this.el.querySelector('.sp-close')?.addEventListener('click', () => this.hide());

    this.el.querySelectorAll('.sp-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        const presetId = (btn as HTMLElement).dataset.preset!;
        this.applyPreset(presetId);
      });
    });

    this.el.querySelectorAll('.sp-override-input').forEach(input => {
      const inp = input as HTMLInputElement;
      const handler = () => {
        const key = inp.dataset.key as keyof StyleOverrides;
        this.applyOverride(key, inp.value);
      };
      inp.addEventListener('change', handler);
      inp.addEventListener('input', handler);
    });

    this.el.querySelector('.sp-reset-btn')?.addEventListener('click', () => {
      if (!this.currentBlock) return;
      delete this.currentBlock.styleConfig;
      this.onApply(this.currentBlock.id);
      this.buildUI();
    });
  }

  private buildOverrideRow(label: string, key: string, value: string, type: 'color' | 'text'): string {
    return `
      <div class="sp-override-row">
        <span class="sp-override-label">${label}</span>
        <input class="sp-override-input" data-key="${key}" type="${type}" value="${this.escapeAttr(value)}"
               placeholder="${type === 'color' ? '' : 'auto'}">
      </div>
    `;
  }

  private applyPreset(presetId: string) {
    if (!this.currentBlock) return;
    const preset = PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    if (presetId === 'default') {
      delete this.currentBlock.styleConfig;
    } else {
      const overrides: StyleOverrides = {};
      for (const [k, v] of Object.entries(preset.css)) {
        if (v) (overrides as Record<string, string>)[k] = v;
      }
      this.currentBlock.styleConfig = { preset: presetId, overrides };
    }

    this.onApply(this.currentBlock.id);
    this.buildUI();
  }

  private applyOverride(key: keyof StyleOverrides, value: string) {
    if (!this.currentBlock) return;

    if (!this.currentBlock.styleConfig) {
      this.currentBlock.styleConfig = { preset: 'default', overrides: {} };
    }

    if (value.trim()) {
      this.currentBlock.styleConfig.overrides[key] = value;
    } else {
      delete this.currentBlock.styleConfig.overrides[key];
    }

    this.onApply(this.currentBlock.id);
  }

  private escapeAttr(s: string): string {
    return s.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
}
