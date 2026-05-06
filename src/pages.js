import { dashboardPreview, featureCard, pageHero, section } from './runtime.js';

export const navigation = [
  { label: 'Platform', path: '/platform' },
  { label: 'AI Automation', path: '/automation' },
  { label: 'Dashboard Demo', path: '/dashboard' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const workflow = [
  { title: 'Ingest ITT packages', description: 'Upload tender documents, commercial terms, lot matrices, supplier requirements, and Q&A logs.', icon: '⌕' },
  { title: 'Normalize opportunity data', description: 'AI extracts structured fields, flags missing evidence, and maps each requirement to business owners.', icon: '▦' },
  { title: 'Score fit, risk, and effort', description: 'Qualification models calculate strategic fit, delivery complexity, compliance exposure, and margin risk.', icon: '◉' },
  { title: 'Route decisions automatically', description: 'Workflow automations push recommendations, tasks, and approvals into CRM and operational systems.', icon: '↬' },
];

const platform = [
  { title: 'Lot intelligence', description: 'Compare lots by scope, incumbent signals, dependencies, contract value, and delivery constraints.', icon: '▤' },
  { title: 'AI qualification scoring', description: 'Create transparent bid / no-bid scores with explainable drivers for every stakeholder.', icon: '✦' },
  { title: 'Tender control center', description: 'Track decisions, owner actions, deadlines, document versions, and confidence levels in one place.', icon: '▧' },
  { title: 'Enterprise governance', description: 'Role-based access, audit trails, approval paths, and secure deployment options for regulated teams.', icon: '◆' },
];

const services = [
  { title: 'AI workflow automation', description: 'Design autonomous workflows that classify requests, extract facts, trigger approvals, and update systems.', icon: '⛓' },
  { title: 'n8n integration architecture', description: 'Connect CRMs, tender portals, spreadsheets, inboxes, Slack, ERP tools, and internal databases.', icon: '↯' },
  { title: 'CRM and operational systems', description: 'Build clean pipelines, lifecycle automations, account intelligence, and executive reporting layers.', icon: '◎' },
  { title: 'AI process copilots', description: 'Launch role-specific copilots for sales ops, procurement response, legal review, and delivery planning.', icon: '◌' },
];

const cardGrid = (items) => `<div class="card-grid four">${items.map(featureCard).join('')}</div>`;

function Home() {
  return `<section class="hero-section"><div class="hero-copy"><span class="eyebrow">✦ AI Tender Qualification Platform</span><h1>Qualify complex ITT opportunities with enterprise-grade AI.</h1><p>FlowTech turns tender packs, lot data, CRM context, and operational constraints into clear bid / no-bid recommendations, risk signals, and automated workflows.</p><div class="hero-actions"><a class="button" href="/contact" data-link>Book a strategy call →</a><a class="button secondary" href="/platform" data-link>Explore platform</a></div><div class="hero-proof"><span>✓ Lot-level scoring</span><span>✓ CRM-ready outputs</span><span>✓ n8n automation</span></div></div>${dashboardPreview()}</section>`
    + section({ eyebrow: 'Problem / solution', title: 'Tender qualification is too slow for modern B2B teams.', description: 'FlowTech replaces fragmented spreadsheets, manual document review, and unclear ownership with an AI operating layer for opportunity decisions.', content: `<div class="split-grid"><div class="problem-card"><h3>Before FlowTech</h3><ul><li>Tender requirements hidden across PDFs and spreadsheets.</li><li>Lot attractiveness assessed manually and inconsistently.</li><li>CRM updates happen after decisions, not during qualification.</li><li>Risk, margin, and delivery feasibility are debated without evidence.</li></ul></div><div class="solution-card"><h3>With FlowTech</h3><ul><li>AI extracts, normalizes, and prioritizes ITT requirements.</li><li>Each lot receives transparent strategic, operational, and risk scores.</li><li>Automations route actions into CRM, n8n, and operational systems.</li><li>Executives get a board-ready recommendation in days, not weeks.</li></ul></div></div>` })
    + section({ eyebrow: 'Tender qualification workflow', title: 'From raw ITT to accountable decision path.', description: 'A repeatable workflow for commercial, procurement, legal, delivery, and executive stakeholders.', content: cardGrid(workflow) })
    + section({ eyebrow: 'Lot analysis + AI scoring', title: 'Understand which lots deserve focus — and why.', description: 'FlowTech scores lot attractiveness, delivery feasibility, compliance readiness, and commercial upside with explainable AI signals.', content: cardGrid(platform) })
    + section({ eyebrow: 'Dashboard preview', title: 'A command center for tender decisions.', className: 'no-top-padding', content: dashboardPreview(true) })
    + section({ eyebrow: 'FlowTech ecosystem', title: 'One AI operating layer across the tender lifecycle.', description: 'The platform is structured to scale from qualification into CRM intelligence, operational automation, and executive decision systems.', content: `<div class="ecosystem-map">${['Tender qualification engine', 'Lot analysis workspace', 'CRM intelligence layer', 'n8n automation hub', 'Executive decision dashboards', 'Secure AI knowledge base'].map((item, i) => `<div style="--i:${i}">${item}</div>`).join('')}</div>` })
    + `<section class="cta-band"><span class="eyebrow">Enterprise AI SaaS</span><h2>Build your AI tender qualification engine with FlowTech.</h2><p>Start with a focused platform demo, then expand into workflow automation and operational AI systems.</p><a class="button" href="/contact" data-link>Schedule demo →</a></section>`;
}

function Platform() {
  return pageHero('AI Tender Qualification Platform', 'A structured AI platform for ITT intake, lot analysis, and bid decisions.', 'FlowTech gives enterprise teams a secure qualification workspace that converts tender complexity into confident decisions and operational tasks.', '<a class="button" href="/dashboard" data-link>Open dashboard demo →</a>')
    + section({ eyebrow: 'Platform modules', title: 'Everything needed to qualify the right opportunities.', content: cardGrid(platform) })
    + section({ eyebrow: 'Operating model', title: 'A decision workflow teams can trust.', content: `<div class="timeline">${workflow.map((step, index) => `<article><span>${String(index + 1).padStart(2, '0')}</span><h3>${step.title}</h3><p>${step.description}</p></article>`).join('')}</div>` })
    + section({ eyebrow: 'Decision cockpit', title: 'Lot-level intelligence built for leadership reviews.', content: dashboardPreview(true) })
    + section({ className: 'compact-section', content: `<div class="checklist-card"><div><span class="eyebrow">Enterprise ready</span><h2>Designed for regulated, multi-stakeholder qualification.</h2></div><div class="check-grid">${['Explainable scoring', 'Audit trails', 'Role-based review', 'CRM handoff', 'Secure knowledge base', 'Workflow routing'].map((item) => `<span>✓ ${item}</span>`).join('')}</div></div>` });
}

function Automation() {
  return pageHero('AI automation services', 'From isolated AI experiments to connected operational workflows.', 'FlowTech designs and implements AI workflow automation, CRM intelligence, operational systems, and n8n integration layers for B2B teams.', '<a class="button" href="/contact" data-link>Design my automation roadmap →</a>')
    + section({ eyebrow: 'Services', title: 'Automation architecture for revenue and operations teams.', content: cardGrid(services) })
    + section({ eyebrow: 'Delivery approach', title: 'We turn business process maps into durable AI systems.', content: `<div class="process-grid">${[['01', 'Discover', 'Map manual workflows, data sources, stakeholder decisions, and measurable automation goals.'], ['02', 'Architect', 'Define AI models, rules, n8n flows, integration contracts, and governance requirements.'], ['03', 'Launch', 'Deploy production workflows with monitoring, human-in-the-loop controls, and adoption playbooks.']].map(([num, title, body]) => `<article><span>${num}</span><h3>${title}</h3><p>${body}</p></article>`).join('')}</div>` })
    + `<section class="cta-band"><span class="eyebrow">n8n + AI + CRM</span><h2>Connect tender intelligence to the systems your team already uses.</h2><p>Automate intake, scoring, handoffs, approvals, CRM updates, and executive reporting.</p><a class="button" href="/contact" data-link>Talk to FlowTech →</a></section>`;
}

function Dashboard() {
  return pageHero('Dashboard demo', 'Experience the FlowTech tender qualification command center.', 'A visual demo of how teams monitor qualified pipeline, compare lots, review AI scoring signals, and automate next actions.')
    + section({ className: 'dashboard-demo-section', content: dashboardPreview(true) });
}

function About() {
  return pageHero('About FlowTech', 'We build enterprise AI systems for teams that make high-stakes B2B decisions.', 'FlowTech combines tender qualification expertise, operational automation, CRM architecture, and AI product design to help companies scale decision quality.')
    + section({ eyebrow: 'Why FlowTech', title: 'Product thinking for AI transformation.', content: cardGrid([{ title: 'Built for complex B2B qualification', description: 'FlowTech helps teams reason over tenders where legal, commercial, delivery, and CRM data all matter.', icon: '✦' }, { title: 'Automation beyond dashboards', description: 'Insights become tasks, CRM updates, review routes, and operating rhythms — not static reports.', icon: '↬' }, { title: 'Secure enterprise foundation', description: 'Designed around governance, traceability, permissions, and controlled AI adoption from day one.', icon: '◆' }, { title: 'Clear decision accountability', description: 'Every score, recommendation, and decision path can be explained to sales, delivery, finance, and leadership.', icon: '✓' }]) })
    + section({ eyebrow: 'Principles', title: 'How we design durable AI SaaS experiences.', content: `<div class="split-grid"><div class="solution-card"><h3>Enterprise UX first</h3><p>Interfaces are designed for adoption by executives, operators, sales teams, delivery leaders, and compliance owners.</p></div><div class="solution-card"><h3>Automation with accountability</h3><p>AI recommendations are paired with explanations, owners, system updates, and auditable decision history.</p></div></div>` });
}

function Contact() {
  return pageHero('Contact', 'Plan your AI tender qualification roadmap.', 'Tell us about your ITT process, CRM stack, automation goals, and the systems FlowTech should connect.')
    + section({ className: 'contact-section', content: `<div class="contact-grid"><form class="contact-form"><label>Work email<input type="email" placeholder="you@company.com"></label><label>Company<input type="text" placeholder="Company name"></label><label>Primary goal<select><option selected disabled>Select an option</option><option>AI Tender Qualification Platform</option><option>AI workflow automation</option><option>CRM and operational systems</option><option>n8n integrations</option></select></label><label>Message<textarea rows="5" placeholder="Describe your tender process, automation goals, or demo request."></textarea></label><button class="button" type="button">Request consultation</button></form><div class="contact-panel"><h3>What happens next?</h3><p>FlowTech will review your process, identify automation opportunities, and propose a focused implementation path.</p><div>✉ hello@flowtech.ai</div><div>▣ Strategy call and platform walkthrough</div><div>◎ Remote-first delivery for global B2B teams</div></div></div>` });
}

export const pages = { '/': Home, '/platform': Platform, '/automation': Automation, '/dashboard': Dashboard, '/about': About, '/contact': Contact };
