// Site content for the inner pages. Short lines written for busy C-level readers.
// Solutions, audiences and case studies follow the client's "Empowrd Website V2" document.
// Articles, reports, guides and jobs are still SAMPLE content until Empowrd supplies the real ones.

export const icon = (name: string) => `pages/icons/${name}.svg`

export type Service = {
  slug: string; icon: string; title: string; line: string
  hero: [top: string, accent: string]; body: string; help: string[]; cta: string
  photo: string; alt: string; caseSlug: string
}

export const services: Service[] = [
  {
    slug: 'enterprise-ai', icon: '01a9411064633d1a.svg', title: 'Enterprise AI Transformation',
    line: 'Organizational adoption and governance.',
    hero: ['Turn AI ambition into', 'practical organizational capability.'],
    body: 'Many enterprises have invested in AI tools, but widespread, safe, and productive adoption remains low. Empowrd helps enterprise leaders move from fragmented experiments to structured enablement.',
    help: ['AI Readiness & Risk Assessment', 'Role-Specific Enablement Workshops', 'Governance & Data Privacy Guardrails', 'Enterprise Champions Network Deployment'],
    cta: 'Discuss Enterprise AI Priorities', photo: 'who/enterprise.webp', alt: 'Two colleagues in tailored suits leaning back against a canyon wall', caseSlug: 'enterprise-enablement',
  },
  {
    slug: 'workflow', icon: 'c4af4d1c02b8a6a8.svg', title: 'Workflow & Operational Transformation',
    line: 'Redesigning business processes.',
    hero: ['Connect the way work flows', 'across your organization.'],
    body: 'A delay in one process affects an entire team. Disconnected tools create repeated work. Unclear responsibilities leave key decisions dependent on a few people. We look across the workflow to eliminate friction.',
    help: ['End-to-End Workflow Mapping', 'Bottleneck & Friction Diagnosis', 'Custom AI Tool & Template Integration', 'Delivery Standardization'],
    cta: 'Map Your Workflows', photo: 'pages/sketch.jpg', alt: 'A colleague sketching out a workflow', caseSlug: 'tghr',
  },
  {
    slug: 'growth', icon: 'edbe90cbfb370a79.svg', title: 'Professional Services Growth',
    line: 'Capacity and founder bottleneck relief.',
    hero: ['Hand over the work', 'without handing over your standard.'],
    body: "You've built a business around expertise and delivery quality. But as you grow, more operations depend on you: client work, proposals, approvals, and decisions all compete for limited hours. Empowrd builds systems to increase capacity while protecting your standard.",
    help: ['Founder Bottleneck Extraction', 'Method Standardization & Prompt Libraries', 'Paid Diagnostic Blueprints ($2.5k / £2k)', 'Capacity Accelerator Implementation'],
    cta: 'Book a Diagnostic Blueprint', photo: 'who/firms.webp', alt: 'Two colleagues sitting side by side on a mossy rock', caseSlug: 'ahr',
  },
]

export const audiences = [
  {
    id: 'enterprise', title: 'Enterprise Leaders', photo: 'who/enterprise.webp', alt: 'Two colleagues in tailored suits leaning back against a canyon wall',
    line: 'Train staff to use AI safely on real work with auditable metrics.', short: 'Explore Enterprise Enablement',
    headline: 'Enable your workforce to use AI safely on the work they do every day.',
    listTitle: 'Challenges we address',
    list: ['Shadow AI usage without governance', 'Low return on expensive enterprise AI licenses', 'Employee anxiety and lack of role-specific training'],
    answerTitle: 'Our approach',
    answer: 'We establish guardrails, train teams on their actual weekly deliverables, and build an internal Champions Network to sustain long-term adoption.',
    cta: 'Discuss Enterprise Enablement', solution: 'enterprise-ai',
  },
  {
    id: 'firms', title: 'Founder-Led Professional Services Firms', photo: 'who/firms.webp', alt: 'The same two colleagues sitting side by side on a mossy rock',
    line: 'Hand off delivery grunt work, get your life back, and build predictable revenue.', short: 'Explore Consultancy Solutions',
    headline: "You built your business around your expertise. It shouldn't depend on you for everything.",
    listTitle: 'Growth creates a distinct set of tensions',
    list: ['You want more clients, but have zero capacity to deliver.', 'You want to delegate, but cannot compromise your standards.', 'You want to grow, but every decision still runs through your desk.'],
    answerTitle: 'Create a business that works beyond you',
    answer: 'We capture the method in your head, build custom AI tools around your templates, and establish delivery systems so your team delivers to your exact standard.',
    cta: 'Book a Diagnostic Blueprint', solution: 'growth',
  },
]

// The five case studies from the V2 document. Photos are brand photos, not the clients.
export type CaseStudy = {
  slug: string; industry: string; image: string; alt: string; client: string; title: string
  metrics: [string, string][]; challenge: string; outcome: string
}

export const cases: CaseStudy[] = [
  {
    slug: 'ahr', industry: 'hr', image: 'pages/group.jpg', alt: 'The Empowrd team together in branded shirts', client: 'AHR',
    title: 'Handbook build cut from 30 hours to 9',
    challenge: 'A founder working 50+ hours a week, 30 hours per handbook, and 10+ inboxes.',
    outcome: 'Handbook build cut to 9 hours, 192 admin hours freed a year, and delivery capacity restored.',
    metrics: [['9h', 'Per handbook'], ['192h', 'Freed a year']],
  },
  {
    slug: 'tghr', industry: 'hr', image: 'pages/sketch.jpg', alt: 'A colleague sketching out a workflow', client: 'TGHR',
    title: '614 manual hours a year, automated',
    challenge: '$52.8k a year wasted on ineffective marketing and bots.',
    outcome: 'Wasted $52.8k spend eliminated, and 614 hours a year of manual delivery automated across 10 systems.',
    metrics: [['614h', 'Automated a year'], ['$52.8k', 'Waste removed'], ['10', 'Systems']],
  },
  {
    slug: 'enterprise-enablement', industry: 'enterprise', image: 'pages/desk.jpg', alt: 'Colleagues working on laptops at a shared table', client: 'Enterprise Enablement',
    title: '4.2 hours saved per user, every week',
    challenge: 'An enterprise team with low Copilot adoption and uncoordinated usage.',
    outcome: '250+ employees trained on daily tasks, with 4.2 hours per user per week saved and verified.',
    metrics: [['4.2h', 'Saved a week'], ['250+', 'People trained']],
  },
  {
    slug: 'forge-point-hr', industry: 'hr', image: 'pages/cafe.jpg', alt: 'A consultant in headphones working on a laptop at a café', client: 'Forge Point HR',
    title: 'Handbook drafting down to 1 hour of review',
    challenge: 'Manual handbook and compliance audit delivery consuming founder weekend hours.',
    outcome: 'Handbook drafting reduced from 50 to 60 hours down to 1 hour of AI-assisted review.',
    metrics: [['50-60h', 'Before'], ['1h', 'After']],
  },
  {
    slug: 'nsa', industry: 'audit', image: 'pages/street.jpg', alt: 'A colleague walking down a city street in an Empowrd jacket', client: 'NSA',
    title: 'One CRM tracker and a steady flow of leads',
    challenge: '35 years of experience, 100% dependent on warm referrals, with scattered notes.',
    outcome: 'Single CRM tracker deployed, audits standardized, and steady lead generation.',
    metrics: [['1', 'CRM tracker deployed']],
  },
]

// Case studies by industry (Our Work). The V2 document has no industry names: these group the five cases by
// what it says about them, so the names need the client's check. A new industry only needs a line here and cases that use it.
export const industries = [
  { slug: 'hr', name: 'HR consultancies', line: 'Handbooks, admin and manual delivery cut by hundreds of hours a year.' },
  { slug: 'enterprise', name: 'Enterprise teams', line: '250+ employees trained, with 4.2 hours saved per person every week.' },
  { slug: 'audit', name: 'Audit and compliance', line: 'Standardized audits, one CRM tracker and a steady flow of leads.' },
].map((industry) => ({ ...industry, cases: cases.filter((c) => c.industry === industry.slug) }))

// The row under the Our Work hero. Each figure is one client's measured result from the V2 document, never a sum.
export const workMetrics: { value: string; unit: string; label: string }[] = [
  { value: '614', unit: 'h', label: 'of manual work automated a year for one client' },
  { value: '192', unit: 'h', label: 'of admin freed a year for one founder' },
  { value: '4.2', unit: 'h', label: 'saved per person, every week' },
  { value: '250', unit: '+', label: 'employees trained on daily tasks' },
]

export type Resource = { slug: string; kind: 'Article' | 'Report' | 'Guide'; title: string; meta: string; image: string; line: string }

export const resources: Resource[] = [
  { slug: 'why-ai-projects-stall', kind: 'Article', title: 'Why AI projects stall', meta: '8 min read', image: 'pages/group.jpg', line: 'Most pilots start with the tool. The ones that scale start with the work.' },
  { slug: 'human-by-design-in-practice', kind: 'Article', title: 'Human by design, in practice', meta: '6 min read', image: 'pages/desk.jpg', line: 'Where judgement must stay human, and how to design for it.' },
  { slug: 'handoffs-in-finance', kind: 'Article', title: 'The hidden handoffs in a finance process', meta: '5 min read', image: 'pages/cafe.jpg', line: 'Why the slowest part of the close is the time between steps.' },
  { slug: 'adoption-that-lasts', kind: 'Article', title: 'A CHRO’s guide to adoption that lasts', meta: '7 min read', image: 'pages/outdoor.jpg', line: 'People adopt change they helped to shape.' },
  { slug: 'beyond-the-founder', kind: 'Article', title: 'Growing a firm beyond its founder', meta: '9 min read', image: 'pages/street.jpg', line: 'Turning expertise into systems a team can run.' },
  { slug: 'baseline-first', kind: 'Article', title: 'Set the baseline before you build', meta: '4 min read', image: 'pages/sketch.jpg', line: 'You cannot prove progress you did not measure.' },
  { slug: 'ai-readiness-benchmark', kind: 'Report', title: 'AI readiness benchmark for HR and talent businesses', meta: 'Report · 24 pages', image: 'pages/group.jpg', line: 'How ready firms really are, and where they start.' },
  { slug: 'workflow-diagnostic-playbook', kind: 'Report', title: 'The workflow diagnostic playbook', meta: 'Playbook · 16 pages', image: 'pages/sketch.jpg', line: 'The method we use to map a workflow in a week.' },
  { slug: 'map-your-priority-workflow', kind: 'Guide', title: 'Map your priority workflow in 60 minutes', meta: 'Live session · Online', image: 'pages/outdoor.jpg', line: 'A working session for leadership teams.' },
  { slug: 'ai-operating-model', kind: 'Guide', title: 'An AI operating model your people trust', meta: 'Guide · Self-paced', image: 'pages/leader.jpg', line: 'Ownership, decision rights and governance, step by step.' },
  { slug: 'founder-led-to-firm-led', kind: 'Guide', title: 'From founder-led to firm-led', meta: 'Masterclass · Online', image: 'pages/street.jpg', line: 'A masterclass for founders of professional services firms.' },
]

export const jobs: [title: string, team: string, place: string, type: string][] = [
  ['Senior Workflow Consultant', 'Consulting', 'London or remote', 'Full time'],
  ['AI Solutions Engineer', 'Engineering', 'Remote', 'Full time'],
  ['Change & Adoption Lead', 'Consulting', 'London or remote', 'Full time'],
  ['Operations Coordinator', 'Operations', 'Remote', 'Part time'],
]

// Company details in the footer. Null means not confirmed by the client yet, and the footer leaves it out.
export const company: { email: string | null; place: { name: string; zone: string } | null; registration: string | null; line: string; linkedin: string } = {
  email: 'info@empowrd.com',
  place: null, // For example { name: 'City, Country', zone: 'Europe/London' }. The zone sets the local time.
  registration: null, // Company name, registration number and registered address. Replaces the line below.
  line: 'Business growth and implementation partner combining operations, workflow redesign, and custom AI.',
  linkedin: 'https://www.linkedin.com/company/empowrd/',
}
