import './styles/main.css';
import './styles/toolbar.css';
import './styles/editor.css';
import './styles/panels.css';

import { DocumentModel } from './core/Document';
import { Toolbar } from './toolbar/Toolbar';
import { EditorViewManager } from './editor/EditorView';
import { openFile } from './toolbar/FileOps';
import { t, onLocaleChange } from './i18n';

const app = document.getElementById('app')!;
const doc = new DocumentModel();

const toolbar = new Toolbar(doc);
app.appendChild(toolbar.el);

const editorContainer = document.createElement('main');
editorContainer.className = 'editor-area';
app.appendChild(editorContainer);

let editorManager: EditorViewManager | null = null;
let welcomeShown = true;

function showWelcome() {
  welcomeShown = true;
  editorContainer.innerHTML = `
    <div class="welcome-screen">
      <div class="welcome-logo">&lt;/&gt;</div>
      <h1 class="welcome-title">html-up</h1>
      <p class="welcome-subtitle">${t('welcome.subtitle')}</p>
      <div class="welcome-actions">
        <button class="welcome-btn welcome-btn-primary" id="welcome-start">${t('welcome.start')}</button>
        <button class="welcome-btn welcome-btn-secondary" id="welcome-open">${t('welcome.openFile')}</button>
        <button class="welcome-btn welcome-btn-secondary" id="welcome-paste">${t('welcome.paste')}</button>
      </div>
      <div class="welcome-features">
        <div class="welcome-feature">
          <div class="welcome-feature-icon">&#x270D;</div>
          <div class="welcome-feature-title">${t('welcome.feat1.title')}</div>
          <div class="welcome-feature-desc">${t('welcome.feat1.desc')}</div>
        </div>
        <div class="welcome-feature">
          <div class="welcome-feature-icon">&#x1F4CB;</div>
          <div class="welcome-feature-title">${t('welcome.feat2.title')}</div>
          <div class="welcome-feature-desc">${t('welcome.feat2.desc')}</div>
        </div>
        <div class="welcome-feature">
          <div class="welcome-feature-icon">&#x2699;</div>
          <div class="welcome-feature-title">${t('welcome.feat3.title')}</div>
          <div class="welcome-feature-desc">${t('welcome.feat3.desc')}</div>
        </div>
        <div class="welcome-feature">
          <div class="welcome-feature-icon">&#x26A1;</div>
          <div class="welcome-feature-title">${t('welcome.feat4.title')}</div>
          <div class="welcome-feature-desc">${t('welcome.feat4.desc')}</div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('welcome-start')?.addEventListener('click', () => startEditor());
  document.getElementById('welcome-open')?.addEventListener('click', async () => {
    await openFile(doc);
    startEditor();
  });
  document.getElementById('welcome-paste')?.addEventListener('click', () => {
    startEditor();
    const firstBlock = doc.blocks[0];
    if (firstBlock && editorManager) {
      editorManager.focusBlock(firstBlock.id);
    }
  });
}

function startEditor() {
  if (!welcomeShown && editorManager) return;
  welcomeShown = false;
  editorContainer.innerHTML = '';
  editorManager = new EditorViewManager(editorContainer, doc);
}

doc.subscribe(() => {
  if (welcomeShown && doc.blocks.some(b => b.source.trim())) {
    startEditor();
  }
});

onLocaleChange(() => {
  if (welcomeShown) {
    showWelcome();
  } else if (editorManager) {
    editorContainer.innerHTML = '';
    editorManager = new EditorViewManager(editorContainer, doc);
  }
});

showWelcome();
