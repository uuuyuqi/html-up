import type { Snippet } from '../SnippetLibrary';

export const layoutSnippets: Snippet[] = [
  {
    id: 'card-grid',
    name: 'Responsive Card Grid',
    category: 'layout',
    description: 'Auto-fitting grid of cards using CSS Grid',
    html: `<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.5rem; padding: 1rem;">
  <div style="position: relative; background: var(--card-bg, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.08);">
    <button class="hu-remove-btn" title="Remove">×</button>
    <h3 style="margin: 0 0 0.5rem; font-size: 1.1rem;">Card Title</h3>
    <p style="margin: 0; color: var(--text-secondary, #64748b); font-size: 0.95rem;">Card description goes here with a brief summary.</p>
  </div>
  <div style="position: relative; background: var(--card-bg, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.08);">
    <button class="hu-remove-btn" title="Remove">×</button>
    <h3 style="margin: 0 0 0.5rem; font-size: 1.1rem;">Card Title</h3>
    <p style="margin: 0; color: var(--text-secondary, #64748b); font-size: 0.95rem;">Card description goes here with a brief summary.</p>
  </div>
  <div style="position: relative; background: var(--card-bg, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.08);">
    <button class="hu-remove-btn" title="Remove">×</button>
    <h3 style="margin: 0 0 0.5rem; font-size: 1.1rem;">Card Title</h3>
    <p style="margin: 0; color: var(--text-secondary, #64748b); font-size: 0.95rem;">Card description goes here with a brief summary.</p>
  </div>
  <button class="hu-add-btn">+ Add card</button>
</div>`,
  },
  {
    id: 'hero-section',
    name: 'Hero Section',
    category: 'layout',
    description: 'Large heading + description + CTA button, gradient background',
    html: `<section style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: #fff; padding: 4rem 2rem; text-align: center; border-radius: 12px;">
  <h1 style="font-size: 2.5rem; font-weight: 800; margin: 0 0 1rem; letter-spacing: -0.02em;">Build Something Amazing</h1>
  <p style="font-size: 1.2rem; opacity: 0.9; max-width: 600px; margin: 0 auto 2rem; line-height: 1.6;">A brief description of your project or product. Explain the value proposition in one or two sentences.</p>
  <a href="#" style="display: inline-block; background: #fff; color: #764ba2; padding: 0.875rem 2rem; border-radius: 8px; font-weight: 700; text-decoration: none; font-size: 1rem; box-shadow: 0 4px 14px rgba(0,0,0,0.15);">Get Started →</a>
</section>`,
  },
  {
    id: 'sidebar-layout',
    name: 'Sidebar + Content',
    category: 'layout',
    description: 'Classic two-column layout with fixed sidebar',
    html: `<div style="display: grid; grid-template-columns: 240px 1fr; gap: 0; min-height: 400px; border: 1px solid var(--border, #e2e8f0); border-radius: 12px; overflow: hidden;">
  <aside style="background: var(--bg-subtle, #f8fafc); padding: 1.5rem; border-right: 1px solid var(--border, #e2e8f0);">
    <h3 style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary, #64748b); margin: 0 0 1rem;">Navigation</h3>
    <nav style="display: flex; flex-direction: column; gap: 0.25rem;">
      <a href="#" style="position: relative; padding: 0.5rem 0.75rem; border-radius: 6px; color: #fff; background: #3b82f6; text-decoration: none; font-size: 0.9rem; display: block;">Dashboard<button class="hu-remove-btn" title="Remove">×</button></a>
      <a href="#" style="position: relative; padding: 0.5rem 0.75rem; border-radius: 6px; color: var(--text-secondary, #475569); text-decoration: none; font-size: 0.9rem; display: block;">Settings<button class="hu-remove-btn" title="Remove">×</button></a>
      <a href="#" style="position: relative; padding: 0.5rem 0.75rem; border-radius: 6px; color: var(--text-secondary, #475569); text-decoration: none; font-size: 0.9rem; display: block;">Reports<button class="hu-remove-btn" title="Remove">×</button></a>
      <button class="hu-add-btn">+ Add item</button>
    </nav>
  </aside>
  <main style="padding: 2rem;">
    <h2 style="margin: 0 0 1rem; font-size: 1.5rem;">Dashboard</h2>
    <p style="color: var(--text-secondary, #475569);">Main content area. Replace with your content.</p>
  </main>
</div>`,
  },
  {
    id: 'footer',
    name: 'Multi-Column Footer',
    category: 'layout',
    description: 'Footer with multiple link columns and copyright',
    html: `<footer style="background: var(--bg-subtle, #1e293b); color: #94a3b8; padding: 3rem 2rem 1.5rem; border-radius: 12px;">
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 2rem; max-width: 960px; margin: 0 auto 2rem;">
    <div style="position: relative;">
      <button class="hu-remove-btn" title="Remove">×</button>
      <h4 style="color: #f1f5f9; margin: 0 0 1rem; font-size: 0.9rem;">Product</h4>
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.875rem;">Features</a>
        <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.875rem;">Pricing</a>
        <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.875rem;">Changelog</a>
      </div>
    </div>
    <div style="position: relative;">
      <button class="hu-remove-btn" title="Remove">×</button>
      <h4 style="color: #f1f5f9; margin: 0 0 1rem; font-size: 0.9rem;">Company</h4>
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.875rem;">About</a>
        <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.875rem;">Blog</a>
        <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.875rem;">Careers</a>
      </div>
    </div>
    <div style="position: relative;">
      <button class="hu-remove-btn" title="Remove">×</button>
      <h4 style="color: #f1f5f9; margin: 0 0 1rem; font-size: 0.9rem;">Support</h4>
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.875rem;">Documentation</a>
        <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.875rem;">Contact</a>
        <a href="#" style="color: #94a3b8; text-decoration: none; font-size: 0.875rem;">Status</a>
      </div>
    </div>
    <button class="hu-add-btn">+ Add column</button>
  </div>
  <div style="border-top: 1px solid #334155; padding-top: 1.5rem; text-align: center; font-size: 0.8rem;">
    © 2026 Your Company. All rights reserved.
  </div>
</footer>`,
  },
];
