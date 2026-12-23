// Site content for the inner pages. Short lines written for busy C-level readers.
// Client names, figures, roles, articles and dates are SAMPLE content until Empowrd supplies the real ones.

export const icon = (name: string) => `pages/icons/${name}.svg`

export type Service = {
  slug: string; icon: string; title: string; line: string; audience: string[]; outcomes: string[]
  hero: [top: string, accent: string, sub: string]
  stalls: [string, string][]; baseline: [string, string, string][]; covers: [string, string][]; faq: [string, string][]
  photo: string; caseSlug: string
}

export const services: Service[] = [
  {
    slug: 'enterprise-ai', icon: '01a9411064633d1a.svg', title: 'Enterprise AI Transformation',
    line: 'For organisations ready to tie AI spend to operating performance.',
    audience: ['CEOs and COOs', 'CHROs', 'Transformation leaders'],
    outcomes: ['AI opportunity map', 'Operating model and governance', 'Adoption your people own'],
    hero: ['Connect AI to', 'business performance.', 'We help leadership teams move AI from pilots into daily operations, with clear owners and measures.'],
    stalls: [['Pilots that never scale', 'The experiment works, but the workflow around it stays the same.'], ['Tools without owners', 'Systems arrive without a sponsor, a measure or an adoption plan.'], ['People left behind', 'Teams resist change they were never part of.']],
    baseline: [['Manual handoffs', '14', '4'], ['Duplicate systems', '3', '1'], ['Cycle time', '9 days', '3 days'], ['Admin hours a week', '22', '8']],
    covers: [['AI opportunity map', 'Where AI creates value, ranked by impact and effort.'], ['Operating model', 'Ownership, decision rights and AI governance.'], ['Workflow redesign', 'Rebuild the work around people, then add tools.'], ['Implementation', 'Build, integrate and launch systems that fit.'], ['Adoption and capability', 'Training and support so new habits stick.'], ['Measurement', 'Track the numbers that matter after launch.']],
    faq: [['How long does an engagement take?', 'Most start with a short diagnostic, then a blueprint and a phased rollout. You get a timeline before we begin.'], ['Do we need to change our existing tools?', 'Rarely. We start with what you own and only add where the work needs it.'], ['Who on our side needs to be involved?', 'An executive sponsor, the owner of the workflow and the people who do the work every day.'], ['How do you measure success?', 'We agree the baseline and the target numbers before anything is built, then report against them.']],
    photo: 'pages/leader.jpg', caseSlug: 'claims-triage',
  },
  {
    slug: 'workflow', icon: 'c4af4d1c02b8a6a8.svg', title: 'Workflow & Operational Transformation',
    line: 'Redesign HR, finance and operations workflows so people and systems work as one.',
    audience: ['HR', 'Finance', 'Operations'],
    outcomes: ['Workflow diagnostics', 'Automation and integration', 'Measured performance gains'],
    hero: ['Fix the work', 'behind the work.', 'We redesign the workflows that connect your people, systems and results, then automate what should never be manual.'],
    stalls: [['Handoffs everywhere', 'Work waits in inboxes between teams and tools.'], ['Data typed twice', 'The same facts live in several systems that never agree.'], ['Nobody owns the flow', 'Each team owns a step. No one owns the outcome.']],
    baseline: [['Steps in the process', '31', '12'], ['Systems touched', '6', '2'], ['Time to complete', '11 days', '2 days'], ['Rework rate', '18%', '4%']],
    covers: [['Workflow diagnostic', 'Map how the work really runs, step by step.'], ['Process redesign', 'Remove steps, handoffs and duplicate data.'], ['Automation', 'Automate the repeatable, keep judgement human.'], ['Integration', 'Connect the systems your teams already use.'], ['Team enablement', 'Train the people who run the new flow.'], ['Performance tracking', 'Dashboards that show the change in the work.']],
    faq: [['Which workflows do you start with?', 'The one that costs the most time or risk today. One workflow done well beats ten started.'], ['Will this replace people?', 'No. The aim is to give people back time for the work that needs them.'], ['Which systems do you work with?', 'Most HR, finance, CRM and collaboration platforms. We fit around your stack.'], ['How soon will we see a change?', 'Usually within the first phase, because we pick a workflow where change is visible.']],
    photo: 'pages/sketch.jpg', caseSlug: 'month-end-close',
  },
  {
    slug: 'growth', icon: 'edbe90cbfb370a79.svg', title: 'Professional Services Growth',
    line: 'For founder-led firms that need more delivery capacity without adding headcount.',
    audience: ['HR consultancies', 'Recruitment', 'Legal and accounting'],
    outcomes: ['Delivery capacity design', 'Less dependence on the founder', 'Connected growth systems'],
    hero: ['Grow beyond', 'the founder.', 'We help professional services firms deliver more, win more and run without every decision landing on one desk.'],
    stalls: [['The founder bottleneck', 'Every proposal, review and decision waits for one person.'], ['Knowledge in heads', 'How the firm delivers lives in a few people, not in systems.'], ['Growth means hiring', 'More clients always means more people and thinner margins.']],
    baseline: [['Proposal turnaround', '5 days', '1 day'], ['Founder hours on delivery', '30', '10'], ['Reusable templates', '0', '24'], ['Win rate', '22%', '30%']],
    covers: [['Capacity review', 'See where delivery time really goes.'], ['Knowledge capture', 'Turn how you work into shared playbooks.'], ['Proposal engine', 'Faster, sharper proposals from your own past work.'], ['Delivery systems', 'Tools that help teams deliver to your standard.'], ['Client experience', 'Keep the personal touch as the firm grows.'], ['Growth tracking', 'Measures for capacity, margin and win rate.']],
    faq: [['Are we too small for this?', 'If the founder is the bottleneck, you are the right size. We scale the work to the firm.'], ['Will clients notice a change?', 'They should notice faster, more consistent work. The relationship stays with your people.'], ['Do we need technical staff?', 'No. We build, train and hand over systems your team can run.'], ['What does it cost?', 'Every engagement is scoped after the diagnostic, so you know the cost before you commit.']],
    photo: 'pages/cafe.jpg', caseSlug: 'proposals',
  },
]

export const audiences = [
  {
    id: 'enterprise', title: 'Enterprise Leaders', photo: 'pages/leader.jpg', alt: 'A business leader thinking at his desk by a window',
    line: 'CEOs, COOs, CHROs and CFOs accountable for transformation results.',
    body: 'You have the budget and the tools. What you need is AI that shows up in operating numbers, with teams that adopt it and governance the board trusts.',
    needs: ['A clear view of where AI pays back', 'An operating model with real owners', 'Adoption that lasts beyond launch'],
    solution: 'enterprise-ai',
  },
  {
    id: 'firms', title: 'Professional Services Firms', photo: 'pages/desk.jpg', alt: 'Colleagues working on laptops at a shared table',
    line: 'Founders of HR, recruitment, legal and accounting firms who want the business to run beyond them.',
    body: 'Your expertise built the firm. Now growth depends on the founder’s time. We turn how you work into systems your team can run.',
    needs: ['More delivery capacity without more hires', 'Less dependence on the founder', 'Proposals and delivery to one standard'],
    solution: 'growth',
  },
]

export const roles: [icon: string, title: string, body: string][] = [
  ['af35e5ca211036fb.svg', 'Operations leaders', 'Fewer handoffs, shorter cycle times and processes that scale.'],
  ['about/pixel-person.svg', 'People and HR leaders', 'Adoption plans, new roles and teams that trust the change.'],
  ['6c1a2708a715fb23.svg', 'Finance leaders', 'Faster closes, cleaner data and returns you can report.'],
  [icon('code'), 'Technology leaders', 'Systems that fit the stack, with clear ownership and governance.'],
]

export type CaseStudy = {
  slug: string; image: string; alt: string; client: string; sector: string; title: string; story: string
  metrics: [string, string][]; challenge: string; steps: [string, string][]; quote: [string, string]
}

export const cases: CaseStudy[] = [
  {
    slug: 'claims-triage', image: 'pages/group.jpg', alt: 'The Empowrd team together in branded shirts', client: 'Northfield Mutual', sector: 'Insurance',
    title: 'Claims triage cut from four days to four hours',
    story: 'Adjusters sorted every claim by hand before work could start. We rebuilt triage around an AI model with clear sign-off rules, then trained 140 staff to run it.',
    metrics: [['4h', 'Triage time'], ['−62%', 'Manual work'], ['$3.4M', 'Annual savings']],
    challenge: 'Every new claim sat in a queue until an adjuster could read it, sort it and route it. Backlogs grew every quarter and customers waited days to hear anything.',
    steps: [['Diagnose', 'We mapped triage across three regions and found most claims followed a handful of patterns.'], ['Blueprint', 'We designed an AI-assisted triage flow with clear rules for when a person signs off.'], ['Implement & Evolve', 'We launched region by region, trained 140 staff and tuned the model on their feedback.']],
    quote: ['Our adjusters now start the day on real cases, not on sorting.', 'Head of Claims, Northfield Mutual'],
  },
  {
    slug: 'month-end-close', image: 'pages/street.jpg', alt: 'A colleague walking down a city street in an Empowrd jacket', client: 'Halden Group', sector: 'Manufacturing',
    title: 'Month-end close in three days, not nine',
    story: 'Finance pulled data from six plants into spreadsheets every month. We automated reconciliation and kept controllers in charge of every exception.',
    metrics: [['3 days', 'Close time'], ['85%', 'Automated'], ['0', 'Audit findings']],
    challenge: 'Six plants reported in six formats. Controllers spent the first week of every month copying data before any real review could begin.',
    steps: [['Diagnose', 'We traced every source of data and every manual check in the close.'], ['Blueprint', 'We set one data model, automated matching and an exception queue for controllers.'], ['Implement & Evolve', 'We ran the new close beside the old one for two cycles, then switched over.']],
    quote: ['We close faster and we trust the numbers more.', 'CFO, Halden Group'],
  },
  {
    slug: 'proposals', image: 'pages/cafe.jpg', alt: 'A consultant in headphones working on a laptop at a café', client: 'Carrow & Pike', sector: 'Professional services',
    title: 'Proposals out in a day, win rate up by a third',
    story: 'Partners spent evenings rebuilding proposals from old files. We built an assistant on the firm’s own past work and pricing, with a partner sign-off on every draft.',
    metrics: [['1 day', 'Turnaround'], ['+34%', 'Win rate'], ['1,900', 'Hours saved']],
    challenge: 'Every proposal started from a blank page. Partners searched old files at night, and good opportunities slipped while drafts waited.',
    steps: [['Diagnose', 'We studied two years of proposals and found what the winning ones shared.'], ['Blueprint', 'We designed an assistant that drafts from the firm’s own work, pricing and tone.'], ['Implement & Evolve', 'Partners review and sign off every draft. The assistant learns from each edit.']],
    quote: ['Our partners are back with clients, not with old files.', 'Managing Partner, Carrow & Pike'],
  },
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
