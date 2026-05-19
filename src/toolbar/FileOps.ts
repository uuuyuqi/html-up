import type { DocumentModel } from '../core/Document';

export async function openFile(doc: DocumentModel) {
  try {
    const [fileHandle] = await (window as any).showOpenFilePicker({
      types: [{ description: 'HTML Files', accept: { 'text/html': ['.html', '.htm'] } }],
    });
    const file = await fileHandle.getFile();
    const text = await file.text();
    doc.loadHtml(text);
    if (file.name) doc.title = file.name.replace(/\.[^.]+$/, '');
  } catch (e: any) {
    if (e.name !== 'AbortError') console.error('Open file failed:', e);
  }
}

export async function saveFile(doc: DocumentModel) {
  try {
    const handle = await (window as any).showSaveFilePicker({
      suggestedName: `${doc.title}.html`,
      types: [{ description: 'HTML Files', accept: { 'text/html': ['.html'] } }],
    });
    const writable = await handle.createWritable();
    await writable.write(doc.exportHtml());
    await writable.close();
  } catch (e: any) {
    if (e.name !== 'AbortError') console.error('Save file failed:', e);
  }
}

export async function copyAllHtml(doc: DocumentModel) {
  const html = doc.exportHtml();
  await navigator.clipboard.writeText(html);
  return html.length;
}
