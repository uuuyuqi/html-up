import type { Snippet } from '../SnippetLibrary';

export const infoDisplaySnippets: Snippet[] = [
  {
    id: 'accordion',
    name: 'Accordion / Collapsible',
    category: 'info',
    description: 'Expandable sections for FAQs or documentation',
    html: `<style>.hu-accordion summary::-webkit-details-marker{display:none}.hu-accordion summary::marker{display:none;content:""}.hu-accordion .hu-arrow{transition:transform 0.2s;display:inline-block}.hu-accordion details[open] .hu-arrow{transform:rotate(90deg)}</style>
<div class="hu-accordion" style="max-width: 640px; display: flex; flex-direction: column; gap: 0.5rem;">
  <details open style="position: relative; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; overflow: hidden;">
    <summary style="position: relative; padding: 1rem 1.25rem; cursor: pointer; font-weight: 600; background: var(--bg-subtle, #f8fafc); list-style: none; display: flex; justify-content: space-between; align-items: center;">Section 1: Getting Started<span class="hu-arrow">▶</span><button class="hu-remove-btn" title="Remove">×</button></summary>
    <div style="padding: 1rem 1.25rem; color: var(--text-secondary, #475569);">
      <p>Content for the first section. This is expanded by default.</p>
    </div>
  </details>
  <details style="position: relative; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; overflow: hidden;">
    <summary style="position: relative; padding: 1rem 1.25rem; cursor: pointer; font-weight: 600; background: var(--bg-subtle, #f8fafc); list-style: none; display: flex; justify-content: space-between; align-items: center;">Section 2: Configuration<span class="hu-arrow">▶</span><button class="hu-remove-btn" title="Remove">×</button></summary>
    <div style="padding: 1rem 1.25rem; color: var(--text-secondary, #475569);">
      <p>Content for the second section.</p>
    </div>
  </details>
  <details style="position: relative; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; overflow: hidden;">
    <summary style="position: relative; padding: 1rem 1.25rem; cursor: pointer; font-weight: 600; background: var(--bg-subtle, #f8fafc); list-style: none; display: flex; justify-content: space-between; align-items: center;">Section 3: Advanced Usage<span class="hu-arrow">▶</span><button class="hu-remove-btn" title="Remove">×</button></summary>
    <div style="padding: 1rem 1.25rem; color: var(--text-secondary, #475569);">
      <p>Content for the third section.</p>
    </div>
  </details>
  <button class="hu-add-btn">+ Add section</button>
</div>`,
  },
  {
    id: 'timeline',
    name: 'Timeline',
    category: 'info',
    description: 'Vertical timeline for events, plans, or changelogs',
    html: `<style>.hu-tl-dot{position:absolute;left:-1.75rem;top:0.25rem;width:12px;height:12px;border-radius:50%;border:2px solid #fff;cursor:pointer}.hu-tl-dot:hover{transform:scale(1.4)}.hu-tl-color{position:absolute;opacity:0;width:12px;height:12px;cursor:pointer;left:-1.75rem;top:0.25rem}</style>
<div style="position: relative; padding-left: 2rem; max-width: 600px;">
  <div style="position: absolute; left: 0.5rem; top: 0; bottom: 0; width: 2px; background: var(--border, #e2e8f0);"></div>
  <div style="position: relative; padding-bottom: 2rem;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <input type="color" class="hu-tl-color" value="#3b82f6" onchange="var d=this.nextElementSibling;d.style.background=this.value;d.style.boxShadow='0 0 0 2px '+this.value">
    <div class="hu-tl-dot" style="background: #3b82f6; box-shadow: 0 0 0 2px #3b82f6;" onclick="this.previousElementSibling.click()"></div>
    <div style="font-size: 0.8rem; color: var(--text-secondary, #64748b); margin-bottom: 0.25rem;">Phase 1 — Week 1-2</div>
    <h4 style="margin: 0 0 0.5rem; color: var(--heading, #1e293b);">Foundation</h4>
    <p style="margin: 0; color: var(--text-secondary, #475569); font-size: 0.95rem;">Set up project structure, core data models, and basic layout.</p>
  </div>
  <div style="position: relative; padding-bottom: 2rem;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <input type="color" class="hu-tl-color" value="#a855f7" onchange="var d=this.nextElementSibling;d.style.background=this.value;d.style.boxShadow='0 0 0 2px '+this.value">
    <div class="hu-tl-dot" style="background: #a855f7; box-shadow: 0 0 0 2px #a855f7;" onclick="this.previousElementSibling.click()"></div>
    <div style="font-size: 0.8rem; color: var(--text-secondary, #64748b); margin-bottom: 0.25rem;">Phase 2 — Week 3-4</div>
    <h4 style="margin: 0 0 0.5rem; color: var(--heading, #1e293b);">Core Features</h4>
    <p style="margin: 0; color: var(--text-secondary, #475569); font-size: 0.95rem;">Implement main functionality and integrate key services.</p>
  </div>
  <div style="position: relative;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <input type="color" class="hu-tl-color" value="#6b7280" onchange="var d=this.nextElementSibling;d.style.background=this.value;d.style.boxShadow='0 0 0 2px '+this.value">
    <div class="hu-tl-dot" style="background: #6b7280; box-shadow: 0 0 0 2px #6b7280;" onclick="this.previousElementSibling.click()"></div>
    <div style="font-size: 0.8rem; color: var(--text-secondary, #64748b); margin-bottom: 0.25rem;">Phase 3 — Week 5-6</div>
    <h4 style="margin: 0 0 0.5rem; color: var(--heading, #1e293b);">Polish & Launch</h4>
    <p style="margin: 0; color: var(--text-secondary, #475569); font-size: 0.95rem;">Testing, performance optimization, and production deployment.</p>
  </div>
  <button class="hu-add-btn">+ Add phase</button>
</div>`,
  },
  {
    id: 'metric-cards',
    name: 'Metric Cards',
    category: 'info',
    description: 'Dashboard-style cards with numbers, labels, and trend indicators',
    html: `<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
  <div style="position: relative; background: var(--card-bg, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 1.25rem;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary, #64748b); margin-bottom: 0.5rem;">Total Users</div>
    <div style="font-size: 2rem; font-weight: 700; color: var(--heading, #1e293b);">12,847</div>
    <div style="font-size: 0.85rem; color: #16a34a; margin-top: 0.5rem;">↑ 12.5% from last month</div>
  </div>
  <div style="position: relative; background: var(--card-bg, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 1.25rem;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary, #64748b); margin-bottom: 0.5rem;">Revenue</div>
    <div style="font-size: 2rem; font-weight: 700; color: var(--heading, #1e293b);">$48.2K</div>
    <div style="font-size: 0.85rem; color: #16a34a; margin-top: 0.5rem;">↑ 8.1% from last month</div>
  </div>
  <div style="position: relative; background: var(--card-bg, #fff); border: 1px solid var(--border, #e2e8f0); border-radius: 12px; padding: 1.25rem;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary, #64748b); margin-bottom: 0.5rem;">Error Rate</div>
    <div style="font-size: 2rem; font-weight: 700; color: var(--heading, #1e293b);">0.12%</div>
    <div style="font-size: 0.85rem; color: #dc2626; margin-top: 0.5rem;">↑ 0.03% from last month</div>
  </div>
  <button class="hu-add-btn">+ Add card</button>
</div>`,
  },
  {
    id: 'annotated-diff',
    name: 'Annotated Code Diff',
    category: 'info',
    description: 'Code review style diff with line highlights and margin notes',
    html: `<div style="font-family: 'SF Mono', 'Fira Code', monospace; font-size: 0.85rem; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; overflow: hidden;">
  <div style="background: var(--bg-subtle, #f8fafc); padding: 0.75rem 1rem; border-bottom: 1px solid var(--border, #e2e8f0); font-weight: 600;">src/utils/auth.ts</div>
  <div style="display: flex; flex-direction: column;">
    <div style="position: relative; background: #fef2f2; padding: 0.25rem 1rem; color: #991b1b; border-left: 3px solid #dc2626;">
      <code>- const token = localStorage.getItem('token');</code><button class="hu-remove-btn" title="Remove">×</button>
    </div>
    <div style="position: relative; background: #f0fdf4; padding: 0.25rem 1rem; color: #166534; border-left: 3px solid #16a34a;">
      <code>+ const token = await secureStorage.get('token');</code><button class="hu-remove-btn" title="Remove">×</button>
    </div>
    <div style="position: relative; padding: 0.5rem 1rem; background: #fffbeb; border-left: 3px solid #f59e0b; font-size: 0.8rem; color: #92400e;">
      ⚠️ Security: Migrated from localStorage to encrypted storage to prevent XSS token theft.<button class="hu-remove-btn" title="Remove">×</button>
    </div>
    <div style="position: relative; padding: 0.25rem 1rem; color: var(--text-secondary, #475569);">
      <code>  if (!token) {</code><button class="hu-remove-btn" title="Remove">×</button>
    </div>
    <div style="position: relative; padding: 0.25rem 1rem; color: var(--text-secondary, #475569);">
      <code>    redirect('/login');</code><button class="hu-remove-btn" title="Remove">×</button>
    </div>
    <div style="position: relative; padding: 0.25rem 1rem; color: var(--text-secondary, #475569);">
      <code>  }</code><button class="hu-remove-btn" title="Remove">×</button>
    </div>
    <button class="hu-add-btn">+ Add line</button>
  </div>
</div>`,
  },
];
