export type Locale = 'zh' | 'en';

const translations: Record<Locale, Record<string, string>> = {
  zh: {
    // Toolbar
    'toolbar.new': '新建',
    'toolbar.open': '打开',
    'toolbar.save': '保存',
    'toolbar.copyAll': '复制全部',
    'toolbar.cdn': 'CDN',
    'toolbar.theme': '主题',
    'toolbar.new.title': '新建 (Ctrl+N)',
    'toolbar.open.title': '打开 (Ctrl+O)',
    'toolbar.save.title': '保存 (Ctrl+S)',
    'toolbar.copyAll.title': '复制 HTML (Ctrl+Shift+C)',
    'toolbar.cdn.title': 'CDN 资源',
    'toolbar.theme.title': '切换主题',
    'toolbar.copied': '已复制 {0} 个字符到剪贴板',

    // Block toolbar
    'bt.h1': '标题1',
    'bt.h2': '标题2',
    'bt.h3': '标题3',
    'bt.p': '正文',
    'bt.bold': '加粗 (Ctrl+B)',
    'bt.italic': '斜体 (Ctrl+I)',
    'bt.underline': '下划线 (Ctrl+U)',
    'bt.alignLeft': '左对齐',
    'bt.alignCenter': '居中对齐',
    'bt.alignRight': '右对齐',
    'bt.style': '样式预设',
    'bt.source': '编辑源代码',
    'bt.delete': '删除此块',

    // Renderer / Editor
    'block.css': 'CSS — {0} 行',
    'block.js': 'JavaScript — {0} 行',
    'block.clickToEdit': '点击编辑',
    'block.empty': '点击开始编写 HTML，或输入 <kbd>/</kbd> 插入代码片段',
    'editor.addBlock': '添加块',
    'editor.placeholder.css': '在此编写 CSS...',
    'editor.placeholder.js': '在此编写 JavaScript...',
    'editor.placeholder.html': '在此编写 HTML...（输入 / 插入片段）',
    'attr.editTitle': '编辑属性',
    'hover.delete': '删除此块',

    // Style panel
    'sp.title': '块样式',
    'sp.presetTheme': '预设主题',
    'sp.customOverrides': '自定义样式',
    'sp.color': '文字颜色',
    'sp.background': '背景颜色',
    'sp.font': '字体',
    'sp.fontSize': '字号',
    'sp.padding': '内边距',
    'sp.borderRadius': '圆角',
    'sp.reset': '恢复默认',

    // Welcome
    'welcome.subtitle': '面向 AI 时代的 HTML 编辑器。粘贴 AI 生成的 HTML 即可可视化编辑，或从零开始创作，享受 Typora 风格的实时渲染。',
    'welcome.start': '开始编写',
    'welcome.openFile': '打开 HTML 文件',
    'welcome.paste': '粘贴 AI 代码',
    'welcome.feat1.title': 'Typora 风格编辑',
    'welcome.feat1.desc': '编写 HTML 代码，实时渲染预览。点击编辑，失焦即渲染。',
    'welcome.feat2.title': '智能粘贴',
    'welcome.feat2.desc': '粘贴来自 Claude 或 ChatGPT 的完整 HTML，自动拆分为可编辑的块。',
    'welcome.feat3.title': '属性面板',
    'welcome.feat3.desc': '点击任意渲染元素，可视化编辑 class、id、style 等属性。',
    'welcome.feat4.title': 'AI 代码片段',
    'welcome.feat4.desc': '输入 <kbd class="welcome-kbd">/</kbd> 快速插入对比卡片、时间线、标签页等 AI 模式。',

    // Snippet palette UI
    'snippet.search': '搜索代码片段...',
    'snippet.empty': '没有匹配的片段',
    'snippet.cat.comparison': '对比',
    'snippet.cat.info': '信息展示',
    'snippet.cat.layout': '布局',
    'snippet.cat.interactive': '交互',
    'snippet.cat.text': '文本与媒体',

    // Snippet names & descriptions
    'snippet.side-by-side-cards.name': '并排对比卡片',
    'snippet.side-by-side-cards.desc': '两到三列并排对比方案的优缺点',
    'snippet.tabs-panel.name': '标签页切换',
    'snippet.tabs-panel.desc': '通过选项卡切换不同内容视图',
    'snippet.pros-cons-table.name': '优缺点表格',
    'snippet.pros-cons-table.desc': '绿色优点 / 红色缺点的对比表格',
    'snippet.accordion.name': '手风琴 / 折叠面板',
    'snippet.accordion.desc': '可展开的 FAQ 或文档章节',
    'snippet.timeline.name': '时间线',
    'snippet.timeline.desc': '适用于事件、计划或更新日志的纵向时间线',
    'snippet.metric-cards.name': '指标卡片',
    'snippet.metric-cards.desc': '带有数字、标签和趋势指示的仪表板卡片',
    'snippet.annotated-diff.name': '带注释的代码差异',
    'snippet.annotated-diff.desc': '代码评审风格的差异展示，含行高亮和侧边注释',
    'snippet.card-grid.name': '响应式卡片网格',
    'snippet.card-grid.desc': '使用 CSS Grid 自动适配的卡片网格',
    'snippet.hero-section.name': '首屏大图区',
    'snippet.hero-section.desc': '大标题 + 描述 + 行动按钮，渐变背景',
    'snippet.sidebar-layout.name': '侧边栏 + 内容',
    'snippet.sidebar-layout.desc': '经典的两栏布局：固定侧边栏 + 内容区',
    'snippet.footer.name': '多列页脚',
    'snippet.footer.desc': '包含多个链接列和版权信息的页脚',
    'snippet.slide-deck.name': '幻灯片演示',
    'snippet.slide-deck.desc': '用箭头键切换的简约演示幻灯片',
    'snippet.kanban-board.name': '看板',
    'snippet.kanban-board.desc': '三列任务面板（进行中 / 待办 / 稍后）',
    'snippet.code-block.name': '代码块（带复制）',
    'snippet.code-block.desc': '带复制按钮的样式化代码块',
    'snippet.figure-image.name': '图片 + 说明',
    'snippet.figure-image.desc': '响应式图片，带 figcaption 说明文字',
    'snippet.callout-box.name': '提示框 / 告警框',
    'snippet.callout-box.desc': '信息、警告或成功提示框',
    'snippet.heading-group.name': '标题 + 副标题',
    'snippet.heading-group.desc': '章节标题，附带副标题说明',
    'snippet.nav-bar.name': '导航栏',
    'snippet.nav-bar.desc': '简单的顶部导航，含 Logo 和链接',

    // Lang toggle
    'lang.label': '中/EN',
  },
  en: {
    'toolbar.new': 'New',
    'toolbar.open': 'Open',
    'toolbar.save': 'Save',
    'toolbar.copyAll': 'Copy All',
    'toolbar.cdn': 'CDN',
    'toolbar.theme': 'Theme',
    'toolbar.new.title': 'New (Ctrl+N)',
    'toolbar.open.title': 'Open (Ctrl+O)',
    'toolbar.save.title': 'Save (Ctrl+S)',
    'toolbar.copyAll.title': 'Copy HTML (Ctrl+Shift+C)',
    'toolbar.cdn.title': 'CDN Resources',
    'toolbar.theme.title': 'Toggle Theme',
    'toolbar.copied': 'Copied {0} characters to clipboard',

    'bt.h1': 'Heading 1',
    'bt.h2': 'Heading 2',
    'bt.h3': 'Heading 3',
    'bt.p': 'Paragraph',
    'bt.bold': 'Bold (Ctrl+B)',
    'bt.italic': 'Italic (Ctrl+I)',
    'bt.underline': 'Underline (Ctrl+U)',
    'bt.alignLeft': 'Align Left',
    'bt.alignCenter': 'Center',
    'bt.alignRight': 'Align Right',
    'bt.style': 'Style presets',
    'bt.source': 'Edit source code',
    'bt.delete': 'Delete block',

    'block.css': 'CSS — {0} line(s)',
    'block.js': 'JavaScript — {0} line(s)',
    'block.clickToEdit': 'click to edit',
    'block.empty': 'Click to start writing HTML, or type <kbd>/</kbd> for snippets',
    'editor.addBlock': 'Add block',
    'editor.placeholder.css': 'Write CSS here...',
    'editor.placeholder.js': 'Write JavaScript here...',
    'editor.placeholder.html': 'Write HTML here... (type / for snippets)',
    'attr.editTitle': 'Edit attributes',
    'hover.delete': 'Delete block',

    'sp.title': 'Block Style',
    'sp.presetTheme': 'Preset Theme',
    'sp.customOverrides': 'Custom Overrides',
    'sp.color': 'Color',
    'sp.background': 'Background',
    'sp.font': 'Font',
    'sp.fontSize': 'Font Size',
    'sp.padding': 'Padding',
    'sp.borderRadius': 'Border Radius',
    'sp.reset': 'Reset to default',

    'welcome.subtitle': 'The HTML editor for the AI era. Paste AI-generated HTML and edit it visually, or create from scratch with Typora-style live rendering.',
    'welcome.start': 'Start Writing',
    'welcome.openFile': 'Open HTML File',
    'welcome.paste': 'Paste from AI',
    'welcome.feat1.title': 'Typora-style Editing',
    'welcome.feat1.desc': 'Write HTML code, see it rendered live. Click to edit, blur to render.',
    'welcome.feat2.title': 'Smart Paste',
    'welcome.feat2.desc': 'Paste full HTML from Claude or ChatGPT — auto-splits into editable blocks.',
    'welcome.feat3.title': 'Attribute Panel',
    'welcome.feat3.desc': 'Click any rendered element to edit its class, id, style and attributes visually.',
    'welcome.feat4.title': 'AI Snippets',
    'welcome.feat4.desc': 'Type <kbd class="welcome-kbd">/</kbd> for comparison cards, timelines, tabs and more AI patterns.',

    // Snippet palette UI
    'snippet.search': 'Search snippets...',
    'snippet.empty': 'No matching snippets',
    'snippet.cat.comparison': 'Comparison',
    'snippet.cat.info': 'Info & Display',
    'snippet.cat.layout': 'Layout',
    'snippet.cat.interactive': 'Interactive',
    'snippet.cat.text': 'Text & Media',

    // Snippet names & descriptions (en just repeats the originals for consistency)
    'snippet.side-by-side-cards.name': 'Side-by-Side Comparison',
    'snippet.side-by-side-cards.desc': 'Two or three columns comparing approaches with pros/cons',
    'snippet.tabs-panel.name': 'Tab Switcher',
    'snippet.tabs-panel.desc': 'Tabbed panel for switching between content views',
    'snippet.pros-cons-table.name': 'Pros & Cons Table',
    'snippet.pros-cons-table.desc': 'Color-coded comparison table with green pros and red cons',
    'snippet.accordion.name': 'Accordion / Collapsible',
    'snippet.accordion.desc': 'Expandable sections for FAQs or documentation',
    'snippet.timeline.name': 'Timeline',
    'snippet.timeline.desc': 'Vertical timeline for events, plans, or changelogs',
    'snippet.metric-cards.name': 'Metric Cards',
    'snippet.metric-cards.desc': 'Dashboard-style cards with numbers, labels, and trend indicators',
    'snippet.annotated-diff.name': 'Annotated Code Diff',
    'snippet.annotated-diff.desc': 'Code review style diff with line highlights and margin notes',
    'snippet.card-grid.name': 'Responsive Card Grid',
    'snippet.card-grid.desc': 'Auto-fitting grid of cards using CSS Grid',
    'snippet.hero-section.name': 'Hero Section',
    'snippet.hero-section.desc': 'Large heading + description + CTA button, gradient background',
    'snippet.sidebar-layout.name': 'Sidebar + Content',
    'snippet.sidebar-layout.desc': 'Classic two-column layout with fixed sidebar',
    'snippet.footer.name': 'Multi-Column Footer',
    'snippet.footer.desc': 'Footer with multiple link columns and copyright',
    'snippet.slide-deck.name': 'Arrow-Key Slide Deck',
    'snippet.slide-deck.desc': 'Minimal presentation slides navigated with arrow keys',
    'snippet.kanban-board.name': 'Kanban Board',
    'snippet.kanban-board.desc': 'Three-column board (Now / Next / Later) for task triage',
    'snippet.code-block.name': 'Code Block with Copy',
    'snippet.code-block.desc': 'Styled code block with a copy-to-clipboard button',
    'snippet.figure-image.name': 'Image with Caption',
    'snippet.figure-image.desc': 'Responsive image wrapped in figure with figcaption',
    'snippet.callout-box.name': 'Callout / Alert Box',
    'snippet.callout-box.desc': 'Info, warning, or success callout boxes',
    'snippet.heading-group.name': 'Heading + Subheading',
    'snippet.heading-group.desc': 'Section heading with subtitle text',
    'snippet.nav-bar.name': 'Navigation Bar',
    'snippet.nav-bar.desc': 'Simple top navigation with logo and links',

    'lang.label': '中/EN',
  },
};

type Listener = () => void;
const listeners: Listener[] = [];

let current: Locale = (localStorage.getItem('htmlup-lang') as Locale) || 'zh';

export function t(key: string, ...args: (string | number)[]): string {
  let text = translations[current][key] ?? key;
  args.forEach((arg, i) => { text = text.replace(`{${i}}`, String(arg)); });
  return text;
}

export function getLocale(): Locale {
  return current;
}

export function setLocale(locale: Locale) {
  current = locale;
  localStorage.setItem('htmlup-lang', locale);
  listeners.forEach(fn => fn());
}

export function toggleLocale() {
  setLocale(current === 'zh' ? 'en' : 'zh');
}

export function onLocaleChange(fn: Listener) {
  listeners.push(fn);
  return () => {
    const idx = listeners.indexOf(fn);
    if (idx >= 0) listeners.splice(idx, 1);
  };
}
