import { type Block, createBlock } from './Block';

export interface Resource {
  type: 'link' | 'meta' | 'script-src';
  attrs: Record<string, string>;
}

export interface ParseResult {
  blocks: Block[];
  resources: Resource[];
  title: string;
}

function isFullDocument(html: string): boolean {
  const trimmed = html.trimStart().toLowerCase();
  return trimmed.startsWith('<!doctype') || trimmed.startsWith('<html');
}

function extractAttrs(el: Element): Record<string, string> {
  const attrs: Record<string, string> = {};
  for (const attr of el.attributes) {
    attrs[attr.name] = attr.value;
  }
  return attrs;
}

function outerHTML(node: Node): string {
  if (node instanceof Element) return node.outerHTML;
  return node.textContent ?? '';
}

function isBlankText(node: Node): boolean {
  return node.nodeType === Node.TEXT_NODE && !node.textContent?.trim();
}

export function parseHtml(html: string): ParseResult {
  const resources: Resource[] = [];
  let title = 'Untitled';

  if (!isFullDocument(html)) {
    return { blocks: parseFragment(html), resources, title };
  }

  const doc = new DOMParser().parseFromString(html, 'text/html');

  const titleEl = doc.querySelector('title');
  if (titleEl?.textContent) title = titleEl.textContent;

  for (const link of doc.querySelectorAll('head link')) {
    resources.push({ type: 'link', attrs: extractAttrs(link) });
  }
  for (const meta of doc.querySelectorAll('head meta')) {
    const name = meta.getAttribute('name') || meta.getAttribute('property');
    if (name) resources.push({ type: 'meta', attrs: extractAttrs(meta) });
  }

  const blocks: Block[] = [];

  for (const style of doc.querySelectorAll('head style')) {
    const css = style.textContent?.trim();
    if (css) blocks.push(createBlock('style', css));
  }

  const body = doc.body;
  for (const child of body.childNodes) {
    if (isBlankText(child)) continue;

    if (child instanceof HTMLStyleElement) {
      const css = child.textContent?.trim();
      if (css) blocks.push(createBlock('style', css));
    } else if (child instanceof HTMLScriptElement) {
      if (child.src) {
        resources.push({ type: 'script-src', attrs: extractAttrs(child) });
      } else {
        const js = child.textContent?.trim();
        if (js) blocks.push(createBlock('script', js));
      }
    } else {
      const src = outerHTML(child).trim();
      if (src) blocks.push(createBlock('element', src));
    }
  }

  return { blocks, resources, title };
}

function parseFragment(html: string): Block[] {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = html;
  const blocks: Block[] = [];

  for (const child of wrapper.childNodes) {
    if (isBlankText(child)) continue;

    if (child instanceof HTMLStyleElement) {
      const css = child.textContent?.trim();
      if (css) blocks.push(createBlock('style', css));
    } else if (child instanceof HTMLScriptElement) {
      const js = child.textContent?.trim();
      if (js) blocks.push(createBlock('script', js));
    } else {
      const src = outerHTML(child).trim();
      if (src) blocks.push(createBlock('element', src));
    }
  }

  return blocks;
}
