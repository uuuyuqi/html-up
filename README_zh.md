<div align="center">

<img src="docs/welcome.png" alt="html-up 欢迎页" width="720" />

# html-up

**面向 AI 时代的 HTML 所见即所得编辑器**

粘贴 AI 生成的 HTML 即可可视化编辑，或从零开始创作，享受 Typora 风格的实时渲染体验。

[English](./README.md)

</div>

---

## 功能特性

- **Typora 风格编辑** — 编写 HTML 代码，实时渲染预览。点击编辑，失焦即渲染。
- **可视优先模式** — 默认进入富文本编辑（加粗、斜体、标题、对齐等），点击 `</>` 切换源码模式。
- **智能粘贴** — 粘贴来自 Claude / ChatGPT 的完整 HTML，自动拆分为可编辑的块。
- **AI 代码片段库** — 输入 `/` 快速插入 18 种 AI 模式组件：对比卡片、时间线、标签页、手风琴等，支持直接增删子项。
- **样式预设** — 6 种块级样式预设（Modern / Dark / Glass / Colorful 等），支持自定义覆盖。
- **属性面板** — 点击任意渲染元素，可视化编辑 class、id、style 等属性。
- **CDN 资源** — 一键引入外部 CSS/JS 资源。
- **国际化** — 支持中英文界面切换。
- **导出** — 导出为完整 HTML 文件，样式配置自动内联。

## 截图

<table>
<tr>
<td width="50%">

**可视编辑 + 浮动工具栏**

<img src="docs/editor.png" alt="可视编辑" width="100%" />

</td>
<td width="50%">

**欢迎页**

<img src="docs/welcome.png" alt="欢迎页" width="100%" />

</td>
</tr>
</table>

## 快速开始

### 环境要求

- [Node.js](https://nodejs.org/) >= 18
- npm（随 Node.js 一起安装）

### 安装并运行

```bash
git clone https://github.com/uuuyuqi/html-up.git
cd html-up
npm install
npm run dev
```

运行 `npm run dev` 后，Vite 会启动本地开发服务器。打开浏览器访问：

```
http://localhost:5173
```

> 如果 5173 端口已被占用，Vite 会自动选择下一个可用端口（如 5174）。请查看终端输出中的实际地址。

### 构建生产版本

```bash
npm run build
npm run preview    # 本地预览生产构建
```

## 使用方法

1. **开始编写** — 在欢迎页点击「开始编写」创建新文档。
2. **粘贴 AI 代码** — 点击「粘贴 AI 代码」，然后粘贴 ChatGPT / Claude / 任何 LLM 生成的 HTML。
3. **可视编辑** — 点击任意渲染块进入可视编辑模式，使用浮动工具栏进行格式化（H1-H3、加粗、斜体、对齐等）。
4. **源码编辑** — 点击工具栏中的 `</>` 切换到 HTML 源码编辑模式（CodeMirror 编辑器）。
5. **插入片段** — 在源码模式下输入 `/`，打开 AI 代码片段库，从 18 种预置组件中选择。
6. **样式设置** — 点击工具栏中的 🎨 应用样式预设或自定义 CSS 属性。
7. **导出** — 点击「保存」导出为完整的 `.html` 文件。

## 技术栈

| 技术 | 用途 |
|---|---|
| **TypeScript** + **Vite** | 开发语言 & 构建工具 |
| **CodeMirror 6** | 源码编辑器 |
| **原生 DOM API** | 无框架依赖，轻量高效 |
| **CSS Variables** | 主题系统 |

## 项目结构

```
src/
├── core/           # Block 模型、Document 模型、HTML 解析器
├── editor/         # BlockView、EditorView、CodeMirror、Renderer
├── features/       # 属性面板、样式面板、代码片段库、资源管理器
│   └── snippets/   # 18 种 AI 模式 HTML 片段模板
├── toolbar/        # 顶部工具栏、文件操作
├── styles/         # CSS 模块（主题、工具栏、编辑器、面板）
├── i18n.ts         # 国际化（中/英）
└── main.ts         # 应用入口
```

## 开源协议

MIT
