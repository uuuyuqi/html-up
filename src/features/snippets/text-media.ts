import type { Snippet } from '../SnippetLibrary';

export const textMediaSnippets: Snippet[] = [
  {
    id: 'code-block',
    name: 'Code Block with Copy',
    category: 'text',
    description: 'Styled code block with a copy-to-clipboard button',
    html: `<div style="position: relative; border-radius: 8px; overflow: hidden; font-family: 'SF Mono', 'Fira Code', monospace;">
  <div style="display: flex; justify-content: space-between; align-items: center; background: #1e293b; padding: 0.5rem 1rem;">
    <span style="font-size: 0.75rem; color: #94a3b8;">index.ts</span>
    <button onclick="navigator.clipboard.writeText(this.parentElement.nextElementSibling.textContent).then(()=>{this.textContent='Copied!';setTimeout(()=>this.textContent='Copy',1500)})" style="font-size: 0.75rem; color: #94a3b8; background: none; border: 1px solid #334155; border-radius: 4px; padding: 0.2rem 0.5rem; cursor: pointer;">Copy</button>
  </div>
  <pre style="margin: 0; padding: 1rem; background: #0f172a; color: #e2e8f0; overflow-x: auto; font-size: 0.875rem; line-height: 1.7;"><code>import { createApp } from './app';

const app = createApp({
  port: 3000,
  database: process.env.DATABASE_URL,
});

app.listen();</code></pre>
</div>`,
  },
  {
    id: 'figure-image',
    name: 'Image with Caption',
    category: 'text',
    description: 'Responsive image wrapped in figure with figcaption',
    html: `<figure style="margin: 1rem 0; text-align: center;">
  <img src="https://placehold.co/800x400/e2e8f0/64748b?text=Your+Image+Here" alt="Description of the image" style="max-width: 100%; height: auto; border-radius: 8px; border: 1px solid var(--border, #e2e8f0);">
  <figcaption style="margin-top: 0.75rem; font-size: 0.875rem; color: var(--text-secondary, #64748b); font-style: italic;">Figure 1: A description of what this image shows.</figcaption>
</figure>`,
  },
  {
    id: 'callout-box',
    name: 'Callout / Alert Box',
    category: 'text',
    description: 'Info, warning, or success callout boxes',
    html: `<div style="display: flex; flex-direction: column; gap: 1rem;">
  <div style="position: relative; padding: 1rem 1.25rem; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; border-left: 4px solid #3b82f6;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <div style="font-weight: 600; color: #1e40af; margin-bottom: 0.25rem;">ℹ️ Info</div>
    <div style="color: #1e40af; font-size: 0.95rem;">This is an informational callout for tips and helpful context.</div>
  </div>
  <div style="position: relative; padding: 1rem 1.25rem; background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; border-left: 4px solid #f59e0b;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <div style="font-weight: 600; color: #92400e; margin-bottom: 0.25rem;">⚠️ Warning</div>
    <div style="color: #92400e; font-size: 0.95rem;">This is a warning callout for potential issues or caveats.</div>
  </div>
  <div style="position: relative; padding: 1rem 1.25rem; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; border-left: 4px solid #16a34a;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <div style="font-weight: 600; color: #166534; margin-bottom: 0.25rem;">✅ Success</div>
    <div style="color: #166534; font-size: 0.95rem;">This is a success callout for confirmations and good news.</div>
  </div>
  <button class="hu-add-btn">+ Add callout</button>
</div>`,
  },
  {
    id: 'heading-group',
    name: 'Heading + Subheading',
    category: 'text',
    description: 'Section heading with subtitle text',
    html: `<div style="margin-bottom: 2rem;">
  <h2 style="margin: 0 0 0.5rem; font-size: 1.75rem; font-weight: 700; color: var(--heading, #1e293b); letter-spacing: -0.02em;">Section Title Here</h2>
  <p style="margin: 0; font-size: 1.1rem; color: var(--text-secondary, #64748b); max-width: 640px; line-height: 1.6;">A brief description or introduction for this section that gives context to the reader.</p>
</div>`,
  },
  {
    id: 'nav-bar',
    name: 'Navigation Bar',
    category: 'text',
    description: 'Simple top navigation with logo and links',
    html: `<nav style="display: flex; align-items: center; justify-content: space-between; padding: 1rem 2rem; background: var(--card-bg, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 12px;">
  <div style="font-size: 1.25rem; font-weight: 800; color: var(--heading, #1e293b);">Logo</div>
  <div style="display: flex; gap: 2rem;">
    <a href="#" style="color: var(--text-secondary, #475569); text-decoration: none; font-size: 0.95rem; font-weight: 500;">Home</a>
    <a href="#" style="color: var(--text-secondary, #475569); text-decoration: none; font-size: 0.95rem; font-weight: 500;">Features</a>
    <a href="#" style="color: var(--text-secondary, #475569); text-decoration: none; font-size: 0.95rem; font-weight: 500;">Pricing</a>
    <a href="#" style="color: #3b82f6; text-decoration: none; font-size: 0.95rem; font-weight: 600;">Sign Up</a>
  </div>
</nav>`,
  },
];
