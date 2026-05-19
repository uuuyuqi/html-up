import type { Snippet } from '../SnippetLibrary';

export const interactiveSnippets: Snippet[] = [
  {
    id: 'slide-deck',
    name: 'Arrow-Key Slide Deck',
    category: 'interactive',
    description: 'Minimal presentation slides navigated with arrow keys',
    html: `<div style="border: 1px solid var(--border, #e2e8f0); border-radius: 12px; overflow: hidden; max-width: 720px;">
  <div id="slides-container" style="position: relative; aspect-ratio: 16/9; background: #1e293b; color: #f1f5f9; overflow: hidden;">
    <div class="slide" style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; text-align: center;">
      <h2 style="font-size: 2rem; margin: 0 0 0.5rem;">Slide 1: Title</h2>
      <p style="opacity: 0.7; font-size: 1.1rem; margin: 0;">Your presentation subtitle</p>
    </div>
    <div class="slide" style="position: absolute; inset: 0; display: none; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; text-align: center;">
      <h2 style="font-size: 1.5rem; margin: 0 0 1rem;">Slide 2: Key Point</h2>
      <p style="opacity: 0.7; max-width: 480px; margin: 0;">Explain your main idea here.</p>
    </div>
    <div class="slide" style="position: absolute; inset: 0; display: none; flex-direction: column; align-items: center; justify-content: center; padding: 2rem; text-align: center;">
      <h2 style="font-size: 1.5rem; margin: 0 0 1rem;">Slide 3: Conclusion</h2>
      <p style="opacity: 0.7; max-width: 480px; margin: 0;">Summary and next steps.</p>
    </div>
  </div>
  <div style="display: flex; justify-content: center; gap: 1rem; padding: 0.75rem; background: var(--bg-subtle, #f8fafc); border-top: 1px solid var(--border, #e2e8f0);">
    <button onclick="(function(){var s=document.querySelectorAll('.slide'),c=0;s.forEach(function(el,i){if(el.style.display!=='none')c=i});if(c>0){s[c].style.display='none';s[c-1].style.display='flex'}})()" style="padding: 0.4rem 1rem; border: 1px solid var(--border, #e2e8f0); border-radius: 6px; background: #fff; cursor: pointer;">← Prev</button>
    <button onclick="(function(){var s=document.querySelectorAll('.slide'),c=0;s.forEach(function(el,i){if(el.style.display!=='none')c=i});if(c<s.length-1){s[c].style.display='none';s[c+1].style.display='flex'}})()" style="padding: 0.4rem 1rem; border: 1px solid var(--border, #e2e8f0); border-radius: 6px; background: #fff; cursor: pointer;">Next →</button>
  </div>
</div>`,
  },
  {
    id: 'kanban-board',
    name: 'Kanban Board',
    category: 'interactive',
    description: 'Three-column board (Now / Next / Later) for task triage',
    html: `<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; min-height: 300px;">
  <div style="position: relative; background: var(--bg-subtle, #f8fafc); border-radius: 12px; padding: 1rem;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <h3 style="margin: 0 0 1rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: #16a34a; display: flex; align-items: center; gap: 0.5rem;"><span style="width: 8px; height: 8px; background: #16a34a; border-radius: 50%; display: inline-block;"></span>Now</h3>
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <div style="position: relative; background: #fff; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; padding: 0.75rem; font-size: 0.9rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">Set up project structure<button class="hu-remove-btn" title="Remove">×</button></div>
      <div style="position: relative; background: #fff; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; padding: 0.75rem; font-size: 0.9rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">Implement core API<button class="hu-remove-btn" title="Remove">×</button></div>
      <button class="hu-add-btn">+ Add task</button>
    </div>
  </div>
  <div style="position: relative; background: var(--bg-subtle, #f8fafc); border-radius: 12px; padding: 1rem;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <h3 style="margin: 0 0 1rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: #f59e0b; display: flex; align-items: center; gap: 0.5rem;"><span style="width: 8px; height: 8px; background: #f59e0b; border-radius: 50%; display: inline-block;"></span>Next</h3>
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <div style="position: relative; background: #fff; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; padding: 0.75rem; font-size: 0.9rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">Add authentication<button class="hu-remove-btn" title="Remove">×</button></div>
      <div style="position: relative; background: #fff; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; padding: 0.75rem; font-size: 0.9rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">Write tests<button class="hu-remove-btn" title="Remove">×</button></div>
      <button class="hu-add-btn">+ Add task</button>
    </div>
  </div>
  <div style="position: relative; background: var(--bg-subtle, #f8fafc); border-radius: 12px; padding: 1rem;">
    <button class="hu-remove-btn" title="Remove">×</button>
    <h3 style="margin: 0 0 1rem; font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: #6b7280; display: flex; align-items: center; gap: 0.5rem;"><span style="width: 8px; height: 8px; background: #6b7280; border-radius: 50%; display: inline-block;"></span>Later</h3>
    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
      <div style="position: relative; background: #fff; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; padding: 0.75rem; font-size: 0.9rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">Performance optimization<button class="hu-remove-btn" title="Remove">×</button></div>
      <div style="position: relative; background: #fff; border: 1px solid var(--border, #e2e8f0); border-radius: 8px; padding: 0.75rem; font-size: 0.9rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">Documentation<button class="hu-remove-btn" title="Remove">×</button></div>
      <button class="hu-add-btn">+ Add task</button>
    </div>
  </div>
</div>`,
  },
];
