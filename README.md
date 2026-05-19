<div align="center">

<img src="docs/welcome.png" alt="html-up welcome" width="720" />

# html-up

**面向 AI 时代的 HTML 所见即所得编辑器**

粘贴 AI 生成的 HTML 即可可视化编辑，或从零开始创作，享受 Typora 风格的实时渲染体验。

The WYSIWYG HTML editor for the AI era. Paste AI-generated HTML and edit visually, or create from scratch with Typora-style live rendering.

</div>

---

## Features

- **Typora-style Editing** — Write HTML, see it rendered live. Click to edit, blur to render.
- **Visual-first Mode** — Rich-text editing by default (bold, italic, headings, alignment). Click `</>` to switch to source mode.
- **Smart Paste** — Paste full HTML from Claude / ChatGPT — auto-splits into editable blocks.
- **AI Snippet Library** — Type `/` to insert 18 AI-pattern components: comparison cards, timelines, tabs, accordions, and more. Add/remove sub-items directly.
- **Style Presets** — 6 block-level style presets (Modern / Dark / Glass / Colorful, etc.) with custom overrides.
- **Attribute Panel** — Click any rendered element to visually edit class, id, style, and other attributes.
- **CDN Resources** — One-click external CSS/JS resource injection.
- **i18n** — Chinese / English interface toggle.
- **Export** — Export as a complete HTML file with inline styles.

## Screenshots

<table>
<tr>
<td width="50%">

**Visual Editing with Toolbar**

<img src="docs/editor.png" alt="Visual editing" width="100%" />

</td>
<td width="50%">

**Welcome Page**

<img src="docs/welcome.png" alt="Welcome page" width="100%" />

</td>
</tr>
</table>

## Quick Start

```bash
git clone https://github.com/uuuyuqi/html-up.git
cd html-up
npm install
npm run dev
```

## Tech Stack

| Technology | Purpose |
|---|---|
| **TypeScript** + **Vite** | Language & build tool |
| **CodeMirror 6** | Source code editor |
| **Native DOM API** | No framework dependency, lightweight |
| **CSS Variables** | Theming system |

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
