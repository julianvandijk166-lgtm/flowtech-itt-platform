import { stylesLoaded } from './runtime.js';
import { pages, navigation } from './pages.js';

stylesLoaded('/src/styles.css');

const root = document.querySelector('#root');

function shell(page) {
  return `
    <div class="app-shell">
      <header class="site-header">
        <a class="brand" href="/" data-link><span class="brand-mark">F</span><span><strong>FlowTech</strong><small>AI SaaS</small></span></a>
        <nav class="desktop-nav" aria-label="Primary navigation">
          ${navigation.map((item) => `<a href="${item.path}" data-link class="${location.pathname === item.path ? 'active' : ''}">${item.label}</a>`).join('')}
        </nav>
        <div class="header-actions"><a class="ghost-link" href="/dashboard" data-link>View demo</a><a class="button button-sm" href="/contact" data-link>Book a strategy call →</a><button class="menu-button" aria-label="Open menu">☰</button></div>
      </header>
      <main>${page}</main>
      <footer class="site-footer"><div><a class="brand footer-brand" href="/" data-link><span class="brand-mark">F</span><span><strong>FlowTech</strong><small>AI Tender Qualification Platform</small></span></a><p>Enterprise AI systems for ITT qualification, lot analysis, CRM operations, and workflow automation.</p></div><div class="footer-grid"><div><h4>Product</h4><a href="/platform" data-link>ITT Platform</a><a href="/dashboard" data-link>Dashboard demo</a><a href="/automation" data-link>AI automation</a></div><div><h4>Company</h4><a href="/about" data-link>About</a><a href="/contact" data-link>Contact</a></div><div><h4>Signals</h4><span>✦ AI scoring</span><span>Lot intelligence</span><span>n8n integrations</span></div></div></footer>
    </div>`;
}

function render() {
  const page = pages[location.pathname] || pages['/'];
  root.innerHTML = shell(page());
  document.title = `${page.title || 'FlowTech'} | FlowTech`;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-link]');
  if (!link) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin) return;
  event.preventDefault();
  history.pushState({}, '', url.pathname);
  render();
});

window.addEventListener('popstate', render);
render();
