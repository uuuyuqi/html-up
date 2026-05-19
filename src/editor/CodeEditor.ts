import { EditorView, keymap, placeholder } from '@codemirror/view';
import { EditorState, Prec } from '@codemirror/state';
import { defaultKeymap, indentWithTab } from '@codemirror/commands';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { basicSetup } from 'codemirror';
import { EditorView as ThemeView } from '@codemirror/view';
import type { BlockType } from '../core/Block';
import { t } from '../i18n';

function langExtension(type: BlockType) {
  switch (type) {
    case 'style': return css();
    case 'script': return javascript();
    default: return html();
  }
}

function placeholderText(type: BlockType) {
  switch (type) {
    case 'style': return t('editor.placeholder.css');
    case 'script': return t('editor.placeholder.js');
    default: return t('editor.placeholder.html');
  }
}

export interface CodeEditorOptions {
  parent: HTMLElement;
  content: string;
  type: BlockType;
  onChange: (content: string) => void;
  onBlur: () => void;
  onSlashCommand?: () => void;
  onEnterNewBlock?: () => void;
  onBackspaceEmpty?: () => void;
}

export function createCodeEditor(opts: CodeEditorOptions): EditorView {
  const { parent, content, type, onChange, onBlur, onSlashCommand, onEnterNewBlock, onBackspaceEmpty } = opts;

  const highPriorityKeymap = Prec.highest(keymap.of([
    {
      key: 'Escape',
      run: () => { onBlur(); return true; },
    },
  ]));

  const customKeymap = keymap.of([
    {
      key: 'Enter',
      run: (view) => {
        const doc = view.state.doc;
        const sel = view.state.selection.main;
        if (onEnterNewBlock && sel.from === doc.length) {
          const lastLine = doc.lineAt(doc.length);
          if (lastLine.text.trim() === '') {
            onEnterNewBlock();
            return true;
          }
        }
        return false;
      },
    },
    {
      key: 'Backspace',
      run: (view) => {
        if (onBackspaceEmpty && view.state.doc.length === 0) {
          onBackspaceEmpty();
          return true;
        }
        return false;
      },
    },
  ]);

  const slashHandler = EditorView.updateListener.of((update) => {
    if (!update.docChanged) return;
    const doc = update.state.doc.toString();
    onChange(doc);

    if (onSlashCommand && type === 'element' && doc.trim() === '/') {
      onSlashCommand();
    }
  });

  const blurHandler = EditorView.domEventHandlers({
    blur: (_event, view) => {
      setTimeout(() => {
        const activeEl = document.activeElement;
        if (!activeEl) { onBlur(); return; }
        const panel = document.querySelector('.attribute-panel');
        const snippet = document.querySelector('.snippet-palette');
        if (panel?.contains(activeEl)) return;
        if (snippet?.contains(activeEl)) return;
        if (view.dom.contains(activeEl)) return;
        onBlur();
      }, 150);
      return false;
    },
  });

  const state = EditorState.create({
    doc: content,
    extensions: [
      highPriorityKeymap,
      basicSetup,
      customKeymap,
      keymap.of([indentWithTab]),
      keymap.of(defaultKeymap),
      langExtension(type),
      ThemeView.theme({
        '&': { backgroundColor: '#ffffff' },
        '.cm-gutters': { backgroundColor: '#f8fafc', color: '#94a3b8', borderRight: '1px solid #e2e8f0' },
        '.cm-activeLineGutter': { backgroundColor: '#f1f5f9' },
        '.cm-activeLine': { backgroundColor: '#f8fafc' },
        '.cm-selectionBackground': { backgroundColor: '#dbeafe !important' },
        '&.cm-focused .cm-selectionBackground': { backgroundColor: '#bfdbfe !important' },
        '.cm-cursor': { borderLeftColor: '#3b82f6' },
      }),
      placeholder(placeholderText(type)),
      slashHandler,
      blurHandler,
      EditorView.lineWrapping,
    ],
  });

  const view = new EditorView({ state, parent });
  return view;
}
