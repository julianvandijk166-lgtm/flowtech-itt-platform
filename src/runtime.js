export function stylesLoaded(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.append(link);
}

export function section({ eyebrow, title, description, content = '', className = '' }) {
  const heading = eyebrow || title || description
    ? `<div class="section-heading">${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}${title ? `<h2>${title}</h2>` : ''}${description ? `<p>${description}</p>` : ''}</div>`
    : '';
  return `<section class="section ${className}">${heading}${content}</section>`;
}

export function pageHero(eyebrow, title, description, cta = '') {
  return `<section class="page-hero"><div class="hero-copy centered"><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${description}</p>${cta}</div></section>`;
}

export function featureCard(item) {
  return `<article class="feature-card"><div class="icon-chip">${item.icon}</div><h3>${item.title}</h3><p>${item.description}</p></article>`;
}

export function dashboardPreview(full = false) {
  const metrics = [
    ['Qualified pipeline', '$48.6M', '+18%'],
    ['Bid confidence', '86%', '+12 pts'],
    ['Risk exposure', 'Low', '-31%'],
    ['Review hours saved', '420', 'monthly'],
  ].map(([label, value, delta]) => `<div class="stat-card"><span>${label}</span><strong>${value}</strong><small>${delta}</small></div>`).join('');
  const signals = [['Strategic fit', 92], ['Delivery feasibility', 84], ['Margin potential', 78], ['Compliance readiness', 88]].map(([label, score]) => `<div><div class="signal-label"><span>${label}</span><strong>${score}%</strong></div><div class="progress"><span style="width:${score}%"></span></div></div>`).join('');
  const lots = [
    ['Lot 03', 'Network operations', '92', 'Low', 'High fit'],
    ['Lot 07', 'Cloud migration', '84', 'Medium', 'Partner review'],
    ['Lot 11', 'Security tooling', '76', 'Medium', 'Clarifications'],
    ['Lot 14', 'Service desk', '68', 'High', 'No-bid watch'],
  ].map((row) => `<div class="lot-row"><strong>${row[0]}</strong><span>${row[1]}</span><span class="score">${row[2]}</span><span>${row[3]}</span><span>${row[4]}</span></div>`).join('');
  const actions = full ? `<div class="panel wide-panel automation-panel"><span class="eyebrow">Workflow automation</span><h3>Next best actions</h3><div class="actions-list">${['Route compliance exceptions to legal', 'Create CRM opportunity with lot-level forecast', 'Request pricing validation from delivery ops', 'Generate executive bid/no-bid memo'].map((action) => `<div>✓ ${action}</div>`).join('')}</div></div>` : '';
  return `<div class="dashboard-preview ${full ? 'dashboard-full' : ''}"><div class="dashboard-topbar"><div><span class="status-dot"></span>AI Tender Command Center</div><button>Export board ↗</button></div><div class="metrics-grid">${metrics}</div><div class="dashboard-content"><div class="panel wide-panel"><div class="panel-header"><div><span class="eyebrow">Active opportunity</span><h3>Global logistics ITT — 14 lots</h3></div><span class="badge success">Bid recommended</span></div><div class="lot-table">${lots}</div></div><div class="panel"><span class="eyebrow">AI scoring signals</span><h3>Qualification model</h3><div class="signal-list">${signals}</div></div>${actions}</div></div>`;
}
