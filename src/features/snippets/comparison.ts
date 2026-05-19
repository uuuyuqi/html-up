import type { Snippet } from '../SnippetLibrary';

export const comparisonSnippets: Snippet[] = [
  {
    id: 'side-by-side-cards',
    name: 'Side-by-Side Comparison',
    category: 'comparison',
    description: 'Two or three columns comparing approaches with pros/cons',
    html: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; padding: 1rem;">
  <div style="position: relative; background: var(--card-bg, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <button class="hu-remove-btn" title="Remove">×</button>
    <h3 style="margin: 0 0 0.75rem; color: var(--heading, #1e293b);">Option A</h3>
    <p style="color: var(--text-secondary, #64748b); margin: 0 0 1rem;">Description of the first approach.</p>
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <span style="position: relative; color: #16a34a; font-size: 0.875rem;">✓ Pro: Easy to implement<button class="hu-remove-btn" title="Remove">×</button></span>
      <span style="position: relative; color: #dc2626; font-size: 0.875rem;">✗ Con: Limited flexibility<button class="hu-remove-btn" title="Remove">×</button></span>
      <button class="hu-add-btn">+ Add row</button>
    </div>
  </div>
  <div style="position: relative; background: var(--card-bg, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 1.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <button class="hu-remove-btn" title="Remove">×</button>
    <h3 style="margin: 0 0 0.75rem; color: var(--heading, #1e293b);">Option B</h3>
    <p style="color: var(--text-secondary, #64748b); margin: 0 0 1rem;">Description of the second approach.</p>
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <span style="position: relative; color: #16a34a; font-size: 0.875rem;">✓ Pro: Highly flexible<button class="hu-remove-btn" title="Remove">×</button></span>
      <span style="position: relative; color: #dc2626; font-size: 0.875rem;">✗ Con: Extra dependency<button class="hu-remove-btn" title="Remove">×</button></span>
      <button class="hu-add-btn">+ Add row</button>
    </div>
  </div>
  <button class="hu-add-btn">+ Add column</button>
</div>`,
  },
  {
    id: 'tabs-panel',
    name: 'Tab Switcher',
    category: 'comparison',
    description: 'Tabbed panel for switching between content views',
    html: `<div class="hu-tabset">
  <div class="hu-tab-bar" style="display: flex; align-items: center; border-bottom: 2px solid #e2e8f0; margin-bottom: 0;">
    <div class="hu-tab-item hu-tab-active" data-tab="0" style="position: relative; padding: 0.75rem 1.5rem; cursor: pointer; font-weight: 600; color: #3b82f6; border-bottom: 2px solid #3b82f6; margin-bottom: -2px; user-select: none;">Tab 1<span class="hu-tab-close" style="margin-left: 0.5rem; font-size: 0.7rem; opacity: 0.5; cursor: pointer;">×</span></div>
    <div class="hu-tab-item" data-tab="1" style="position: relative; padding: 0.75rem 1.5rem; cursor: pointer; font-weight: 600; color: #64748b; border-bottom: 2px solid transparent; margin-bottom: -2px; user-select: none;">Tab 2<span class="hu-tab-close" style="margin-left: 0.5rem; font-size: 0.7rem; opacity: 0.5; cursor: pointer;">×</span></div>
    <div class="hu-tab-item" data-tab="2" style="position: relative; padding: 0.75rem 1.5rem; cursor: pointer; font-weight: 600; color: #64748b; border-bottom: 2px solid transparent; margin-bottom: -2px; user-select: none;">Tab 3<span class="hu-tab-close" style="margin-left: 0.5rem; font-size: 0.7rem; opacity: 0.5; cursor: pointer;">×</span></div>
    <button class="hu-tab-add" style="width: 28px; height: 28px; margin-left: 0.25rem; border: 1.5px dashed #cbd5e1; border-radius: 6px; background: transparent; color: #94a3b8; font-size: 1rem; cursor: pointer; align-items: center; justify-content: center;">+</button>
  </div>
  <div class="hu-tab-panels">
    <div class="hu-tab-panel" data-panel="0" style="padding: 1rem;">Content for tab 1 goes here.</div>
    <div class="hu-tab-panel" data-panel="1" style="padding: 1rem; display: none;">Content for tab 2 goes here.</div>
    <div class="hu-tab-panel" data-panel="2" style="padding: 1rem; display: none;">Content for tab 3 goes here.</div>
  </div>
</div>`,
  },
  {
    id: 'pros-cons-table',
    name: 'Pros & Cons Table',
    category: 'comparison',
    description: 'Color-coded comparison table with green pros and red cons',
    html: `<div>
<table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
  <thead>
    <tr>
      <th style="text-align: left; padding: 0.75rem 1rem; background: var(--bg-subtle, #f8fafc); border-bottom: 2px solid var(--border, #e2e8f0);">Aspect</th>
      <th style="text-align: center; padding: 0.75rem 1rem; background: #f0fdf4; border-bottom: 2px solid #bbf7d0; color: #16a34a;">Pros</th>
      <th style="text-align: center; padding: 0.75rem 1rem; background: #fef2f2; border-bottom: 2px solid #fecaca; color: #dc2626;">Cons</th>
    </tr>
  </thead>
  <tbody>
    <tr style="position: relative;">
      <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border, #e2e8f0); font-weight: 500;">Performance</td>
      <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border, #e2e8f0); color: #16a34a; text-align: center;">Fast cold start</td>
      <td style="position: relative; padding: 0.75rem 1rem; border-bottom: 1px solid var(--border, #e2e8f0); color: #dc2626; text-align: center;">High memory usage<button class="hu-remove-btn" title="Remove">×</button></td>
    </tr>
    <tr style="position: relative;">
      <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border, #e2e8f0); font-weight: 500;">Complexity</td>
      <td style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--border, #e2e8f0); color: #16a34a; text-align: center;">Simple API</td>
      <td style="position: relative; padding: 0.75rem 1rem; border-bottom: 1px solid var(--border, #e2e8f0); color: #dc2626; text-align: center;">Steep learning curve<button class="hu-remove-btn" title="Remove">×</button></td>
    </tr>
  </tbody>
</table>
<button class="hu-add-btn" data-target="tbody">+ Add row</button>
</div>`,
  },
];
