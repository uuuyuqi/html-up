# html-up

面向 AI 时代的 HTML 所见即所得编辑器。粘贴 AI 生成的 HTML 即可可视化编辑，或从零开始创作，享受 Typora 风格的实时渲染体验。

> The WYSIWYG HTML editor for the AI era. Paste AI-generated HTML and edit it visually, or create from scratch with Typora-style live rendering.

## Features

- **Typora-style Editing** — 编写 HTML 代码，实时渲染预览。点击编辑，失焦即渲染
- **Visual-first Mode** — 默认可视编辑，支持富文本格式化（加粗、斜体、标题、对齐等），点击 `</>` 切换源码模式
- **Smart Paste** — 粘贴来自 Claude / ChatGPT 的完整 HTML，自动拆分为可编辑的块
- **AI Snippet Library** — 输入 `/` 快速插入对比卡片、时间线、看板、手风琴等 18 种 AI 模式组件，支持直接增删子项
- **Style Presets** — 6 种块级样式预设（Modern / Dark / Glass / Colorful 等），支持自定义覆盖
- **Attribute Panel** — 点击任意渲染元素，可视化编辑 class、id、style 等属性
- **CDN Resources** — 一键引入外部 CSS/JS 资源
- **i18n** — 中英文界面切换
- **Export** — 导出为完整 HTML 文件，样式配置自动内联

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Tech Stack

- **TypeScript** + **Vite**
- **CodeMirror 6** — 源码编辑器
- **Native DOM API** — 无框架依赖，轻量高效
- **CSS Variables** — 主题系统

## Screenshots

### Welcome Page
![Welcome](docs/welcome.png)

### Visual Editing with Toolbar
![Editor](docs/editor.png)

### Snippet Library
![Snippets](docs/snippets.png)

## Project Structure

```
src/
├── core/           # Block model, Document model, HTML parser
├── editor/         # BlockView, EditorView, CodeMirror, Renderer
├── features/       # AttributePanel, StylePanel, SnippetLibrary, ResourceManager
│   └── snippets/   # 18 AI-pattern HTML snippet templates
├── toolbar/        # Top toolbar, file operations
├── styles/         # CSS modules (main, toolbar, editor, panels)
├── i18n.ts         # Internationalization (zh/en)
└── main.ts         # App entry point
```

## License

MIT
