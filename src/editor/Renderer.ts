import { t } from '../i18n';

export function renderStyleBlock(css: string): HTMLElement {
  const el = document.createElement('div');
  el.className = 'block-collapsed style-block-collapsed';
  const lines = css.split('\n').length;
  el.innerHTML = `
    <span class="collapsed-icon">🎨</span>
    <span class="collapsed-label">${t('block.css', lines)}</span>
    <span class="collapsed-hint">${t('block.clickToEdit')}</span>
  `;
  return el;
}

export function renderScriptBlock(js: string): HTMLElement {
  const el = document.createElement('div');
  el.className = 'block-collapsed script-block-collapsed';
  const lines = js.split('\n').length;
  el.innerHTML = `
    <span class="collapsed-icon">⚡</span>
    <span class="collapsed-label">${t('block.js', lines)}</span>
    <span class="collapsed-hint">${t('block.clickToEdit')}</span>
  `;
  return el;
}

export function renderElementBlock(html: string): HTMLElement {
  const el = document.createElement('div');
  el.className = 'block-rendered';
  el.innerHTML = html;
  return el;
}

export function renderEmptyBlock(): HTMLElement {
  const el = document.createElement('div');
  el.className = 'block-empty-placeholder';
  el.innerHTML = `<span class="empty-hint">${t('block.empty')}</span>`;
  return el;
}

export function injectUserStyles(css: string) {
  let styleEl = document.getElementById('user-css') as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'user-css';
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = css;
}

export function executeScript(js: string): string | null {
  try {
    new Function(js)();
    return null;
  } catch (e) {
    return e instanceof Error ? e.message : String(e);
  }
}

export function loadResources(resources: Array<{ type: string; attrs: Record<string, string> }>) {
  const existing = document.querySelectorAll('[data-htmlup-resource]');
  existing.forEach(el => el.remove());

  for (const r of resources) {
    if (r.type === 'link') {
      const link = document.createElement('link');
      link.setAttribute('data-htmlup-resource', 'true');
      for (const [k, v] of Object.entries(r.attrs)) link.setAttribute(k, v);
      document.head.appendChild(link);
    } else if (r.type === 'script-src') {
      const script = document.createElement('script');
      script.setAttribute('data-htmlup-resource', 'true');
      for (const [k, v] of Object.entries(r.attrs)) script.setAttribute(k, v);
      document.head.appendChild(script);
    }
  }
}
