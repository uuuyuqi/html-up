import type { DocumentModel } from '../core/Document';
import { openFile, saveFile, copyAllHtml } from './FileOps';
import { ResourceManager } from '../features/ResourceManager';
import { t, getLocale, toggleLocale, onLocaleChange } from '../i18n';

export class Toolbar {
  readonly el: HTMLElement;
  private doc: DocumentModel;
  private resourceManager: ResourceManager;
  private toast: HTMLElement;

  constructor(doc: DocumentModel) {
    this.doc = doc;
    this.resourceManager = new ResourceManager(doc);

    this.el = document.createElement('header');
    this.el.className = 'toolbar';

    this.toast = document.createElement('div');
    this.toast.className = 'toast';
    this.toast.style.display = 'none';

    this.buildToolbar();

    this.el.appendChild(this.resourceManager.el);
    this.el.appendChild(this.toast);

    this.bindEvents();
    this.bindKeyboardShortcuts();

    onLocaleChange(() => this.rebuildToolbar());
  }

  private buildToolbar() {
    const langIcon = getLocale() === 'zh' ? 'EN' : '中';
    this.el.innerHTML = `
      <div class="toolbar-left">
        <div class="toolbar-brand">
          <span class="toolbar-logo">&lt;/&gt;</span>
          <span class="toolbar-title">html-up</span>
        </div>
      </div>
      <div class="toolbar-center">
        <button class="toolbar-btn" data-action="new" title="${t('toolbar.new.title')}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 2h7l3 3v9H3V2z"/><path d="M10 2v3h3"/></svg>
          <span>${t('toolbar.new')}</span>
        </button>
        <button class="toolbar-btn" data-action="open" title="${t('toolbar.open.title')}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 13V5h4l2 2h6v6H2z"/></svg>
          <span>${t('toolbar.open')}</span>
        </button>
        <button class="toolbar-btn" data-action="save" title="${t('toolbar.save.title')}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 14H4a1 1 0 01-1-1V3a1 1 0 011-1h6l3 3v8a1 1 0 01-1 1z"/><path d="M10 2v3h3M6 9h4"/></svg>
          <span>${t('toolbar.save')}</span>
        </button>
        <div class="toolbar-separator"></div>
        <button class="toolbar-btn" data-action="copy" title="${t('toolbar.copyAll.title')}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="5" width="8" height="8" rx="1"/><path d="M3 11V3h8"/></svg>
          <span>${t('toolbar.copyAll')}</span>
        </button>
        <button class="toolbar-btn" data-action="resources" title="${t('toolbar.cdn.title')}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2a10 10 0 014 6 10 10 0 01-4 6 10 10 0 01-4-6A10 10 0 018 2z"/></svg>
          <span>${t('toolbar.cdn')}</span>
        </button>
        <div class="toolbar-separator"></div>
        <button class="toolbar-btn" data-action="theme" title="${t('toolbar.theme.title')}">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="4"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.5 3.5l1.5 1.5M11 11l1.5 1.5M3.5 12.5l1.5-1.5M11 5L12.5 3.5"/></svg>
          <span>${t('toolbar.theme')}</span>
        </button>
      </div>
      <div class="toolbar-right">
        <button class="toolbar-btn toolbar-lang-btn" data-action="lang" title="切换语言 / Switch Language">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M2 6h12M2 10h12"/><ellipse cx="8" cy="8" rx="3" ry="6"/></svg>
          <span>${langIcon}</span>
        </button>
      </div>
    `;
  }

  private rebuildToolbar() {
    const rm = this.resourceManager.el;
    const toast = this.toast;
    rm.remove();
    toast.remove();

    this.buildToolbar();
    this.el.appendChild(rm);
    this.el.appendChild(toast);
    this.bindEvents();
  }

  private bindEvents() {
    this.el.querySelectorAll('.toolbar-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = (btn as HTMLElement).dataset.action;
        this.handleAction(action!);
      });
    });
  }

  private async handleAction(action: string) {
    switch (action) {
      case 'new':
        this.doc.reset();
        break;
      case 'open':
        await openFile(this.doc);
        break;
      case 'save':
        await saveFile(this.doc);
        break;
      case 'copy': {
        const len = await copyAllHtml(this.doc);
        this.showToast(t('toolbar.copied', len));
        break;
      }
      case 'resources':
        this.resourceManager.toggle();
        break;
      case 'theme':
        document.documentElement.classList.toggle('dark');
        break;
      case 'lang':
        toggleLocale();
        break;
    }
  }

  private bindKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key === 'n') { e.preventDefault(); this.handleAction('new'); }
      if (mod && e.key === 'o') { e.preventDefault(); this.handleAction('open'); }
      if (mod && e.key === 's') { e.preventDefault(); this.handleAction('save'); }
      if (mod && e.shiftKey && e.key === 'C') { e.preventDefault(); this.handleAction('copy'); }
    });
  }

  private showToast(msg: string) {
    this.toast.textContent = msg;
    this.toast.style.display = 'block';
    this.toast.classList.add('toast-show');
    setTimeout(() => {
      this.toast.classList.remove('toast-show');
      setTimeout(() => { this.toast.style.display = 'none'; }, 300);
    }, 2000);
  }
}
