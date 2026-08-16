import type { IconName } from '@/components/ui/Icon'

/**
 * The eight services, grouped into three categories.
 *
 * `audience` drives the dual-mission colour coding and nav grouping across
 * the site. Everything a service detail page renders lives here, so a new
 * service is a data change rather than a new template.
 */

export type Audience = 'individuals' | 'enterprises'

export type ServiceCategory = {
  id: string
  label: string
  audience: Audience
  description: string
  icon: IconName
}

/**
 * Order is the business hierarchy, and it is load-bearing: this array drives
 * the header flyout columns, the mobile menu and the section order on the
 * services overview page. Consulting leads, applied AI and engineering
 * follow, and training sits last as the secondary offering.
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: 'advisory',
    label: 'Consulting & Talent',
    audience: 'enterprises',
    description:
      'Senior advisory and vetted engineering capacity for organisations that need a clear technology direction and the people to execute it.',
    icon: 'compass',
  },
  {
    id: 'engineering',
    label: 'AI, Data & Engineering',
    audience: 'enterprises',
    description:
      'Delivery teams that modernise the platforms your business runs on — applied AI, data, custom software and cloud.',
    icon: 'layers',
  },
  {
    id: 'training',
    label: 'Training',
    audience: 'individuals',
    description:
      'Instructor-led programmes for people moving into engineering roles, built and taught by the same engineers who deliver our client work — which is what keeps the curriculum honest.',
    icon: 'cap',
  },
]

export type ProcessStep = {
  title: string
  description: string
}

export type Offering = {
  title: string
  description: string
  icon: IconName
}

export type Service = {
  slug: string
  title: string
  categoryId: string
  audience: Audience
  icon: IconName
  /** One line, used on the services page and in nav flyouts. */
  summary: string
  /**
   * Tighter one-liner for the four-up grid on the homepage. Not redundant with
   * `summary`: at 285px wide, `summary` runs to three lines and eight cards
   * become a wall of text. This is card copy; `summary` is page copy.
   */
  cardSummary: string
  /** Hero paragraph on the detail page. */
  intro: string
  /** Short qualifier chips under the hero. */
  facts: { label: string; value: string }[]
  offerings: Offering[]
  processTitle: string
  process: ProcessStep[]
  outcomesTitle: string
  outcomes: string[]
  /** Named capabilities, technologies or curriculum modules. */
  stackTitle: string
  stack: { group: string; items: string[] }[]
  faqs: { question: string; answer: string }[]
  related: string[]
  ctaTitle: string
  ctaDescription: string
}

/**
 * Definitions stay grouped by category for readability. Display order is set
 * separately, below — see DISPLAY_ORDER.
 */
const serviceDefinitions: Service[] = [
  // ==========================================================================
  // 1. IT Training
  // ==========================================================================
  //
  // Placement was removed from this service in the 2026 repositioning. The
  // page now has to stand on the training itself, which means the honest
  // claims got stronger rather than the promises getting vaguer: the
  // instructor-delivery constraint and the real toolchain were both true
  // before and were buried under placement copy.
  //
  // Do not backfill the space placement left with employment outcomes. The
  // programme ends at demonstrable capability and the page says so.
  {
    slug: 'it-training',
    title: 'IT Training',
    categoryId: 'training',
    audience: 'individuals',
    icon: 'cap',
    summary:
      'Instructor-led training in the engineering skills employers hire for, taught by engineers still building the systems it draws from.',
    cardSummary:
      'Instructor-led training in the stack employers hire for, taught by engineers who still build.',
    intro:
      'Most training programmes are written once and taught until the market moves past them. Ours is taught by engineers who spend most of their week on client delivery, so the work corrects the curriculum. You learn a role-aligned stack, build in the toolchain a professional team uses, and have every assignment reviewed as a pull request.',
    facts: [
      { label: 'Format', value: 'Live online, evenings & weekends' },
      { label: 'Duration', value: '16–22 weeks by track' },
      { label: 'Cohort size', value: 'Capped at 18' },
      { label: 'Tracks', value: 'Six, each mapped to a role' },
    ],
    offerings: [
      {
        title: 'Role-aligned tracks',
        description:
          'Six tracks — Java full stack, .NET, QA automation, DevOps, data engineering and business analysis — each mapped to a specific job title rather than a general subject area.',
        icon: 'route',
      },
      {
        title: 'Live instruction, not recordings',
        description:
          'Every session is taught live by a practising engineer. Recordings exist for revision, but the teaching itself is synchronous so questions get answered while they matter.',
        icon: 'users',
      },
      {
        title: 'Code review from working engineers',
        description:
          'Assignments are reviewed the way a pull request is reviewed at work — with comments on structure, naming, tests and edge cases, not just a pass mark.',
        icon: 'code',
      },
      {
        title: 'The real toolchain, not a sandbox',
        description:
          'Git with branches and pull requests, a CI pipeline that will fail your build, a ticket board, a review queue. Nothing is handed in as a zip file.',
        icon: 'refresh',
      },
      {
        title: 'Instructors who are still shipping',
        description:
          'Every instructor spends roughly 40% of their time on live client delivery. It costs us teaching capacity and makes hiring harder, and it is why the curriculum changes when the work does.',
        icon: 'target',
      },
      {
        title: 'Alumni office hours, permanently',
        description:
          'Weekly office hours and the alumni channel stay open after your cohort ends, at no further cost. Most questions asked there come from people already in work.',
        icon: 'clock',
      },
    ],
    processTitle: 'How the programme runs',
    process: [
      {
        title: 'Assessment and track selection',
        description:
          'A 45-minute conversation and a short technical baseline. We recommend a track based on your background and target role — and tell you plainly if we think the timing is wrong for you.',
      },
      {
        title: 'Foundations',
        description:
          'Four to six weeks establishing language fundamentals, version control, testing discipline and how professional teams actually work day to day.',
      },
      {
        title: 'Core track',
        description:
          'Eight to twelve weeks of role-specific engineering, delivered as a sequence of building projects that accumulate into a portfolio.',
      },
      {
        title: 'Capstone under review',
        description:
          'A three-week build against a written specification, reviewed at checkpoints by an engineer who does not teach your cohort — a deliberately unfamiliar reader.',
      },
      {
        title: 'Capability review',
        description:
          'A written assessment against your track’s competency list once the capstone is marked: what you can do unsupervised, what you can do with review, and what you cannot do yet. We do not soften the last one.',
      },
    ],
    outcomesTitle: 'What you leave with',
    outcomes: [
      'A portfolio of four to six reviewed projects with source history you can walk an interviewer through',
      'Working familiarity with the tools of a professional team — Git, CI, ticketing, code review, stand-ups',
      'A written capability review against your track’s competency list, including where it says you are not ready',
      'A development environment you configured yourself and can rebuild from scratch',
      'The habit of working in small reviewed increments, which is what survives a change of stack',
      'Alumni access to office hours and the community channel, permanently',
    ],
    stackTitle: 'Tracks and curriculum',
    stack: [
      {
        group: 'Java Full Stack',
        items: ['Java 21', 'Spring Boot', 'JPA & Hibernate', 'React', 'REST & OpenAPI', 'JUnit', 'PostgreSQL'],
      },
      {
        group: '.NET Full Stack',
        items: ['C#', '.NET 8', 'ASP.NET Core', 'Entity Framework', 'Blazor or React', 'xUnit', 'SQL Server'],
      },
      {
        group: 'QA Automation',
        items: ['Selenium', 'Playwright', 'TestNG', 'API testing', 'CI pipelines', 'Performance basics'],
      },
      {
        group: 'DevOps',
        items: ['Linux', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'AWS or Azure', 'Observability'],
      },
      {
        group: 'Data Engineering',
        items: ['SQL', 'Python', 'Airflow', 'dbt', 'Spark', 'Snowflake or Databricks', 'Dimensional modelling'],
      },
      {
        group: 'Business Analysis',
        items: ['Requirements elicitation', 'User stories', 'Process modelling', 'SQL for analysts', 'Agile ceremonies', 'Stakeholder reporting'],
      },
    ],
    faqs: [
      {
        question: 'Do I need a computer science degree?',
        answer:
          'No. Roughly half of each cohort comes from outside computing — accounting, healthcare, logistics, teaching and the military are all well represented. What the assessment looks for is comfort with structured problem-solving and the time to commit, not prior credentials.',
      },
      {
        question: 'How much time does it take each week?',
        answer:
          'Plan for 12 to 15 hours: two or three live sessions of two hours each, plus assignment work. Most participants keep a full-time job throughout, which is why sessions run evenings and weekends.',
      },
      {
        question: 'What does the programme deliberately not cover?',
        answer:
          'Three things, and better to hear them now. It does not include job placement, interview coaching or résumé work — we train, and do not run a placement service. It does not make you a senior engineer: sixteen to twenty-two weeks produces someone who can be trusted with supervised work on a real team, which is a smaller claim than the industry usually makes. And it does not reach specialisms outside your track, because covering those shallowly would cost the track its depth.',
      },
      {
        question: 'What does it cost?',
        answer:
          'Tuition varies by track. We publish the full figure before you enrol, offer interest-free instalments over the programme duration, and do not use income-share agreements. Tuition is the only money the programme takes: no deferred fee, no share of what you earn later, nothing contingent on where you work.',
      },
      {
        question: 'Can you sponsor a work visa?',
        answer:
          'Not for training participants. Enrolling confers no immigration status and we cannot sponsor anyone attending a programme. If your status restricts what you may do while studying, check before you enrol.',
      },
    ],
    related: ['ai-genai-training', 'workforce-solutions'],
    ctaTitle: 'Talk to an admissions advisor',
    ctaDescription:
      'A 30-minute call to review your background, recommend a track, and say plainly whether this is the right year for it.',
  },

  // ==========================================================================
  // 2. AI & GenAI Training
  // ==========================================================================
  {
    slug: 'ai-genai-training',
    title: 'AI & GenAI Training',
    categoryId: 'training',
    audience: 'individuals',
    icon: 'spark',
    summary:
      'Applied training in machine learning and generative AI engineering — building and evaluating real systems, not prompt tips.',
    cardSummary:
      'Applied ML and generative AI engineering — retrieval, evaluation and production, not prompt tips.',
    intro:
      'There is a large gap between using an AI tool and engineering an AI system. This programme is about the second one: retrieval pipelines that return the right context, evaluations that catch regressions before users do, and the operational discipline to run all of it in production without surprises.',
    facts: [
      { label: 'Format', value: 'Live online, evenings & weekends' },
      { label: 'Duration', value: '14 weeks' },
      { label: 'Prerequisite', value: 'Working Python or equivalent' },
      { label: 'Cohort size', value: 'Capped at 14' },
    ],
    offerings: [
      {
        title: 'Foundations that hold up',
        description:
          'Embeddings, tokenisation, context windows, sampling and cost mechanics — enough of the underlying model behaviour to debug a system rather than guess at it.',
        icon: 'layers',
      },
      {
        title: 'Retrieval-augmented generation',
        description:
          'Chunking strategies, hybrid search, reranking, and the failure modes each one introduces. Built end to end against a document corpus that is deliberately messy.',
        icon: 'database',
      },
      {
        title: 'Evaluation and regression testing',
        description:
          'Building an evaluation set before building the feature. Offline scoring, LLM-as-judge and its known biases, and wiring evaluations into CI so quality changes are visible.',
        icon: 'gauge',
      },
      {
        title: 'Agents and tool use',
        description:
          'Structured tool calling, multi-step orchestration, and the practical limits of autonomy — including when a deterministic pipeline is the better engineering answer.',
        icon: 'route',
      },
      {
        title: 'Classical ML where it fits',
        description:
          'Regression, classification and gradient boosting on tabular data. A meaningful share of "AI projects" are correctly solved this way, and knowing when is part of the skill.',
        icon: 'chart',
      },
      {
        title: 'Safety, cost and governance',
        description:
          'Prompt injection, data leakage, PII handling, token economics and the documentation an enterprise review board will ask you for.',
        icon: 'shield-check',
      },
    ],
    processTitle: 'How the programme runs',
    process: [
      {
        title: 'Technical screen',
        description:
          'A short exercise in Python to confirm the prerequisite. This programme moves quickly and assumes you can already write and debug code without support.',
      },
      {
        title: 'Model and data foundations',
        description:
          'Three weeks on how these models behave, how to measure them, and how to prepare data — including the unglamorous work of cleaning a real corpus.',
      },
      {
        title: 'Build a retrieval system',
        description:
          'Four weeks constructing a production-shaped RAG service: ingestion, indexing, retrieval, generation, caching and an evaluation harness that runs on every change.',
      },
      {
        title: 'Agents and orchestration',
        description:
          'Three weeks extending the system with tool use and multi-step workflows, then deliberately breaking it to study the failure modes.',
      },
      {
        title: 'Capstone and review',
        description:
          'Four weeks building your own system against a specification, presented to a review panel that asks the questions a staff engineer would ask.',
      },
    ],
    outcomesTitle: 'What you leave with',
    outcomes: [
      'A deployed retrieval-augmented system with an evaluation suite and documented performance characteristics',
      'A capstone project of your own design, defended in front of practising engineers',
      'Working knowledge of the current model APIs and the trade-offs between them',
      'The ability to size, cost and scope an AI feature honestly before committing to it',
      'A written framework for AI risk review you can bring to your own organisation',
      'Alumni access to office hours and the community channel, permanently',
    ],
    stackTitle: 'Tools and platforms covered',
    stack: [
      {
        group: 'Models & APIs',
        items: ['Anthropic Claude', 'OpenAI', 'Open-weight models', 'Local inference', 'Structured outputs', 'Tool calling'],
      },
      {
        group: 'Retrieval',
        items: ['pgvector', 'Elasticsearch', 'Hybrid search', 'Reranking', 'Chunking strategies', 'Metadata filtering'],
      },
      {
        group: 'Engineering',
        items: ['Python', 'FastAPI', 'Async patterns', 'Docker', 'Streaming responses', 'Caching layers'],
      },
      {
        group: 'Evaluation & ops',
        items: ['Golden datasets', 'LLM-as-judge', 'Regression suites', 'Tracing', 'Cost monitoring', 'Guardrails'],
      },
      {
        group: 'Classical ML',
        items: ['scikit-learn', 'XGBoost', 'Feature engineering', 'Cross-validation', 'Model interpretability'],
      },
    ],
    faqs: [
      {
        question: 'How much programming do I need?',
        answer:
          'You should be able to write a Python script that reads data, transforms it and calls an API without following a tutorial. If you are not there yet, the Data Engineering track in our IT Training programme is the better starting point, and you can move across afterwards.',
      },
      {
        question: 'Does this cover prompt engineering?',
        answer:
          'It covers prompting as one component of a system — structured outputs, context construction, evaluation. It is not a prompt-tips course. Prompts change with every model release; system design and evaluation discipline do not.',
      },
      {
        question: 'Which model provider do you teach?',
        answer:
          'Several, deliberately. The engineering concerns — retrieval quality, evaluation, cost control, failure handling — transfer across providers, and being locked to one vendor is a liability in a market moving this fast.',
      },
      {
        question: 'Is this useful if I am not an engineer?',
        answer:
          'Partly. Technical leads, analysts and product managers get real value from the evaluation, cost and governance modules. The build weeks assume you are writing the code yourself, so a non-engineer will get less from roughly half the programme.',
      },
    ],
    related: ['it-training', 'data-ai-analytics'],
    ctaTitle: 'Check whether this programme fits',
    ctaDescription:
      'Send us your background and we will tell you honestly whether to start here or build foundations first.',
  },

  // ==========================================================================
  // 3. IT Consulting
  // ==========================================================================
  {
    slug: 'it-consulting',
    title: 'IT Consulting',
    categoryId: 'advisory',
    audience: 'enterprises',
    icon: 'compass',
    summary:
      'Technology strategy, architecture review and delivery assurance from senior practitioners who still build systems.',
    cardSummary:
      'Strategy, architecture review and delivery assurance from practitioners who still build systems.',
    intro:
      'Advisory work is only worth what it changes. We do assessments that produce decisions, architecture that survives contact with a delivery team, and roadmaps sequenced by dependency and risk rather than by wishful quarter. Every engagement is led by someone who has personally shipped the kind of system under discussion.',
    facts: [
      { label: 'Typical engagement', value: '4–16 weeks' },
      { label: 'Team shape', value: 'Principal + 1–3 specialists' },
      { label: 'Engagement model', value: 'Fixed-scope or retained' },
      { label: 'Deliverable', value: 'Decisions, not slideware' },
    ],
    offerings: [
      {
        title: 'Technology assessment',
        description:
          'A structured review of architecture, delivery practice, infrastructure cost and operational risk, ending in a prioritised findings register with owners and effort estimates.',
        icon: 'search',
      },
      {
        title: 'Architecture and design review',
        description:
          'Independent review of a proposed or in-flight design, stress-tested against scale, failure modes, cost and the team that has to operate it.',
        icon: 'layers',
      },
      {
        title: 'Modernisation roadmap',
        description:
          'A sequenced plan that ties each phase to a business outcome, with the dependencies and decision points made explicit rather than buried.',
        icon: 'route',
      },
      {
        title: 'Vendor and platform selection',
        description:
          'Requirements definition, structured evaluation against weighted criteria, reference checks and commercial review. We hold no reseller agreements, so the recommendation carries no margin for us.',
        icon: 'target',
      },
      {
        title: 'Delivery assurance',
        description:
          'Independent oversight of a major programme — schedule realism, quality signals, risk surfacing — reporting to the sponsor rather than to the delivery team.',
        icon: 'gauge',
      },
      {
        title: 'Fractional technical leadership',
        description:
          'A principal engineer or interim CTO embedded part-time to hold architectural direction while you recruit permanently.',
        icon: 'briefcase',
      },
    ],
    processTitle: 'How we engage',
    process: [
      {
        title: 'Scoping conversation',
        description:
          'Ninety minutes with the people who own the problem. We leave with a written problem statement, or we tell you the engagement is not worth running.',
      },
      {
        title: 'Discovery',
        description:
          'Interviews, code and infrastructure review, cost analysis and data gathering. We talk to the engineers doing the work, not only to management.',
      },
      {
        title: 'Findings and options',
        description:
          'A working session presenting what we found and two or three viable paths, each with honest cost, risk and time implications — including the option of doing nothing.',
      },
      {
        title: 'Recommendation',
        description:
          'A written recommendation with a sequenced plan, effort estimates, and the assumptions it depends on stated plainly so they can be challenged.',
      },
      {
        title: 'Execution support',
        description:
          'Optional. We can stand up the delivery team, embed alongside yours, or hand over and step away entirely. All three are normal outcomes.',
      },
    ],
    outcomesTitle: 'What you receive',
    outcomes: [
      'A prioritised findings register with severity, effort and named owners',
      'Target-state architecture with the reasoning behind each decision recorded',
      'A phased roadmap sequenced by dependency and risk, costed by phase',
      'Total cost of ownership modelling for each option considered',
      'A risk register with mitigations and early-warning indicators',
      'An executive briefing your board can act on without translation',
    ],
    stackTitle: 'Areas of depth',
    stack: [
      {
        group: 'Architecture',
        items: ['Distributed systems', 'Event-driven design', 'API strategy', 'Monolith decomposition', 'Integration patterns'],
      },
      {
        group: 'Delivery',
        items: ['Team topologies', 'CI/CD maturity', 'Test strategy', 'Release engineering', 'DORA metrics'],
      },
      {
        group: 'Infrastructure',
        items: ['Cloud economics', 'Multi-region design', 'Disaster recovery', 'Observability', 'Platform engineering'],
      },
      {
        group: 'Governance',
        items: ['Security posture', 'Regulatory alignment', 'Data governance', 'Vendor risk', 'Technical due diligence'],
      },
    ],
    faqs: [
      {
        question: 'Do you resell the platforms you recommend?',
        answer:
          'No. We hold no reseller or referral agreements with cloud or software vendors. When we recommend a platform, our revenue is identical whichever one you choose — which is the only structure under which vendor selection advice is worth anything.',
      },
      {
        question: 'Will you tell us something we do not want to hear?',
        answer:
          'Frequently. Assessments that conclude everything is fine are rarely worth commissioning. We have recommended that clients cancel in-flight programmes, keep systems they were planning to replace, and delay migrations by a year. The recommendation follows the evidence.',
      },
      {
        question: 'Can you deliver what you recommend?',
        answer:
          'Yes, and we are explicit about the conflict that creates. Findings are presented with options that include doing nothing and using another partner. If we scope delivery work, it is priced separately and you are free to take the roadmap elsewhere.',
      },
      {
        question: 'How senior are the people who actually do the work?',
        answer:
          'The person in the scoping call is on the engagement. We do not run a model where partners sell and juniors deliver — engagement teams are small, senior and named in the proposal.',
      },
    ],
    related: ['digital-transformation', 'workforce-solutions', 'cloud-infrastructure'],
    ctaTitle: 'Start with a scoping conversation',
    ctaDescription:
      'Ninety minutes, no charge, no obligation. You leave with a written problem statement whether or not you engage us.',
  },

  // ==========================================================================
  // 4. Workforce Solutions
  // ==========================================================================
  {
    slug: 'workforce-solutions',
    title: 'Workforce Solutions',
    categoryId: 'advisory',
    audience: 'enterprises',
    icon: 'users',
    summary:
      'Vetted engineers, delivered as individual placements or complete teams — screened by engineers, not by keyword match.',
    cardSummary:
      'Vetted engineers and complete delivery teams, screened by engineers rather than by keyword match.',
    intro:
      'Most staffing failures are screening failures: a résumé matched a keyword and nobody technical checked. Every candidate we present has been interviewed by an engineer who works in that discipline, and you receive that engineer’s written assessment alongside the CV.',
    facts: [
      { label: 'Time to shortlist', value: '5–8 business days' },
      { label: 'Screening', value: 'Engineer-led, written assessment' },
      { label: 'Models', value: 'Contract, contract-to-hire, direct' },
      { label: 'Replacement period', value: '30 days, no charge' },
    ],
    offerings: [
      {
        title: 'Staff augmentation',
        description:
          'Individual engineers embedded in your teams under your management, for capacity gaps or specialist skills you do not need permanently.',
        icon: 'users',
      },
      {
        title: 'Managed delivery teams',
        description:
          'A complete pod — engineers, QA and a delivery lead — accountable for an outcome rather than for hours. We manage performance; you manage priorities.',
        icon: 'layers',
      },
      {
        title: 'Contract-to-hire',
        description:
          'Work with someone for three to six months before converting. Conversion fees are agreed at the outset and taper to zero, so the incentive to keep people on contract disappears.',
        icon: 'refresh',
      },
      {
        title: 'Direct placement',
        description:
          'Permanent hiring for roles where you want ownership from day one, with the same engineer-led screening applied.',
        icon: 'briefcase',
      },
      {
        title: 'Train-to-deploy cohorts',
        description:
          'For volume needs in a specific stack, we train a dedicated cohort to your standards and environment, then deploy them as a unit. This is where our two businesses genuinely connect.',
        icon: 'cap',
      },
      {
        title: 'Payroll and compliance',
        description:
          'Employer-of-record services, classification review, timekeeping and compliance administration for contingent workers.',
        icon: 'shield-check',
      },
    ],
    processTitle: 'How placement works',
    process: [
      {
        title: 'Requirement definition',
        description:
          'A technical conversation, not a form. We establish what the person will actually do, which skills are genuinely required versus nice to have, and what "good" looks like in your environment.',
      },
      {
        title: 'Sourcing',
        description:
          'We search our bench, alumni network and market simultaneously. Alumni are identified as such — you always know when a candidate trained with us.',
      },
      {
        title: 'Engineer-led screening',
        description:
          'A practising engineer in the relevant discipline conducts a technical interview and writes an assessment covering strengths, gaps and suitability for your specific context.',
      },
      {
        title: 'Shortlist',
        description:
          'Three to five candidates with the written assessments attached. We would rather present three strong candidates than ten filtered by keyword.',
      },
      {
        title: 'Onboarding and check-ins',
        description:
          'We handle contracting and compliance, then check in at day 7, day 30 and quarterly. If a placement is not working, we say so before you have to.',
      },
    ],
    outcomesTitle: 'How we are different',
    outcomes: [
      'Every candidate technically interviewed by an engineer in that discipline',
      'Written technical assessments provided with every submission',
      'Three to five candidates per shortlist, not volume submissions',
      'Rate transparency — you see the bill rate and the pay rate',
      '30-day no-charge replacement on every placement',
      'Alumni candidates clearly identified, never disguised as independent sourcing',
    ],
    stackTitle: 'Roles we place',
    stack: [
      {
        group: 'Engineering',
        items: ['Backend (Java, .NET, Python, Go)', 'Frontend (React, Angular, Vue)', 'Full stack', 'Mobile', 'Embedded'],
      },
      {
        group: 'Platform & operations',
        items: ['DevOps', 'Site reliability', 'Cloud architects', 'Network engineers', 'Security engineers'],
      },
      {
        group: 'Data',
        items: ['Data engineers', 'Analytics engineers', 'ML engineers', 'Data scientists', 'BI developers'],
      },
      {
        group: 'Delivery & quality',
        items: ['QA automation', 'Business analysts', 'Scrum masters', 'Technical project managers', 'Product owners'],
      },
    ],
    faqs: [
      {
        question: 'Are you just placing your own training graduates?',
        answer:
          'No. Alumni are one source among several, and they are always flagged as alumni in the submission. For senior requirements the majority of placements come from the open market, because a sixteen-week programme does not produce a principal engineer and we will not pretend otherwise.',
      },
      {
        question: 'What are your rates?',
        answer:
          'Markup varies by role type and volume, and we disclose both bill rate and pay rate on every placement. Opaque markup is how the staffing industry earned its reputation; we would rather compete on screening quality.',
      },
      {
        question: 'What happens if a placement does not work out?',
        answer:
          'Within the first 30 days we replace the person at no charge. Beyond that we work the problem with you — sometimes the fix is coaching or a scope change rather than a replacement, and we will say so if that is what we think.',
      },
      {
        question: 'Can you support work authorisation?',
        answer:
          'We employ contractors on our own payroll including sponsored visa holders where the role permits it, and we handle the associated compliance. Requirements with citizenship or clearance constraints are screened for those constraints upfront.',
      },
    ],
    related: ['it-consulting', 'it-training'],
    ctaTitle: 'Describe the role you need to fill',
    ctaDescription:
      'Tell us what the person will actually be doing and we will come back with a shortlist in five to eight business days.',
  },

  // ==========================================================================
  // 5. Digital Transformation
  // ==========================================================================
  {
    slug: 'digital-transformation',
    title: 'Digital Transformation',
    categoryId: 'engineering',
    audience: 'enterprises',
    icon: 'transform',
    summary:
      'Modernising the processes and platforms a business runs on — sequenced so value arrives early and the organisation can absorb it.',
    cardSummary:
      'Modernisation sequenced in slices, so something usable ships inside the first 90 days.',
    intro:
      'Transformation programmes fail for organisational reasons far more often than technical ones. We run them in slices: each phase ships something usable, proves its value, and funds confidence in the next. No eighteen-month build before anyone sees a result.',
    facts: [
      { label: 'First value', value: 'Within 90 days' },
      { label: 'Programme shape', value: 'Sequenced slices' },
      { label: 'Team', value: 'Blended with your staff' },
      { label: 'Handover', value: 'Your team operates it' },
    ],
    offerings: [
      {
        title: 'Process digitisation',
        description:
          'Replacing manual, spreadsheet-bound and paper processes with systems people will actually use — designed with the people who do the work today.',
        icon: 'refresh',
      },
      {
        title: 'Legacy application modernisation',
        description:
          'Incremental replacement of systems that have become too risky or too expensive to change, using strangler-fig patterns rather than big-bang rewrites.',
        icon: 'transform',
      },
      {
        title: 'Workflow automation',
        description:
          'Automating the handoffs between systems and teams where work currently queues, waits and gets re-keyed.',
        icon: 'route',
      },
      {
        title: 'Customer experience platforms',
        description:
          'Portals, self-service and digital channels built on your existing systems of record instead of alongside them.',
        icon: 'signal',
      },
      {
        title: 'Integration architecture',
        description:
          'API layers and event backbones that let systems exchange data reliably, replacing point-to-point connections and overnight batch files.',
        icon: 'layers',
      },
      {
        title: 'Change enablement',
        description:
          'Training, documentation and adoption measurement. A system nobody uses is a failed programme regardless of its engineering quality.',
        icon: 'cap',
      },
    ],
    processTitle: 'How we run programmes',
    process: [
      {
        title: 'Current state and value mapping',
        description:
          'Four to six weeks mapping how work actually flows today — including the workarounds — and quantifying where time and money are lost.',
      },
      {
        title: 'Target state and sequencing',
        description:
          'Designing the destination, then working backwards into slices that each stand alone. Sequencing is by dependency and risk, not by which system is most annoying.',
      },
      {
        title: 'First slice delivery',
        description:
          'A production-quality slice in the first 90 days, chosen to be genuinely useful and technically representative so it de-risks the rest.',
      },
      {
        title: 'Scaled delivery',
        description:
          'Subsequent slices delivered on a regular cadence by a team blended with your own staff, so capability transfers as you go.',
      },
      {
        title: 'Handover and operation',
        description:
          'Documentation, runbooks and paired operation until your team is running it. Our involvement should decline visibly over the programme.',
      },
    ],
    outcomesTitle: 'What changes',
    outcomes: [
      'Manual handoffs eliminated and cycle times measurably reduced',
      'Legacy systems retired incrementally, without a big-bang cutover',
      'Integration through documented APIs and events rather than batch files',
      'Adoption measured and reported, not assumed',
      'Your own engineers able to extend what was built',
      'A costed, sequenced roadmap for the phases still ahead',
    ],
    stackTitle: 'Capabilities involved',
    stack: [
      {
        group: 'Modernisation patterns',
        items: ['Strangler fig', 'Anti-corruption layers', 'Event interception', 'Branch by abstraction', 'Parallel run'],
      },
      {
        group: 'Integration',
        items: ['REST & GraphQL', 'Event streaming', 'API gateways', 'iPaaS platforms', 'Change data capture'],
      },
      {
        group: 'Automation',
        items: ['Workflow engines', 'Business rules engines', 'Document processing', 'Robotic process automation'],
      },
      {
        group: 'Experience',
        items: ['Design systems', 'Accessibility (WCAG 2.2 AA)', 'Service design', 'Usability testing'],
      },
    ],
    faqs: [
      {
        question: 'Our last transformation programme failed. Why would this be different?',
        answer:
          'Ask us what we would do differently and hold us to the answer. Common causes we design against explicitly: too long before anything shipped, requirements gathered from managers rather than practitioners, no adoption plan, and a delivery team that left with all the knowledge. Each of those is addressed structurally in how we sequence and staff the work.',
      },
      {
        question: 'Do we have to replace our core systems?',
        answer:
          'Usually not, and we will push back if that is the opening assumption. A great deal of value comes from integration, automation and interface work around a core system that is functionally adequate but poorly connected. Core replacement is the most expensive and riskiest option and should be the last one considered.',
      },
      {
        question: 'How do you work with our internal team?',
        answer:
          'Blended teams by default. Your engineers work alongside ours in the same repositories and ceremonies. It is slower in the first month and considerably better by month six, because capability stays with you when we leave.',
      },
      {
        question: 'How do you measure success?',
        answer:
          'On business metrics agreed before we start — cycle time, error rate, cost per transaction, adoption. We report against them monthly, including when the numbers are disappointing.',
      },
    ],
    related: ['it-consulting', 'enterprise-software-development', 'cloud-infrastructure'],
    ctaTitle: 'Talk through your programme',
    ctaDescription:
      'Bring us a stalled initiative or one you are about to start. We will give you a candid read on the risks.',
  },

  // ==========================================================================
  // 6. Cloud & Infrastructure
  // ==========================================================================
  {
    slug: 'cloud-infrastructure',
    title: 'Cloud & Infrastructure',
    categoryId: 'engineering',
    audience: 'enterprises',
    icon: 'cloud',
    summary:
      'Cloud migration, platform engineering and cost optimisation — infrastructure that is reproducible, observable and affordable.',
    cardSummary:
      'Migration, platform engineering and cost control — infrastructure that is reproducible and observable.',
    intro:
      'Cloud programmes go wrong in two predictable ways: lifting workloads unchanged and being surprised by the bill, or rebuilding everything at once and never finishing. We assess each workload on its merits, migrate in waves, and treat cost as an engineering constraint from the first design session.',
    facts: [
      { label: 'Platforms', value: 'AWS, Azure, GCP' },
      { label: 'Approach', value: 'Wave-based migration' },
      { label: 'Everything', value: 'Infrastructure as code' },
      { label: 'Cost modelling', value: 'Before and after, per workload' },
    ],
    offerings: [
      {
        title: 'Migration assessment',
        description:
          'Workload-by-workload analysis producing a disposition for each — rehost, replatform, refactor, retain or retire — with cost modelling behind every call.',
        icon: 'search',
      },
      {
        title: 'Cloud migration',
        description:
          'Wave-based execution with rollback plans, parallel running where risk demands it, and cutover runbooks rehearsed before the night they matter.',
        icon: 'cloud',
      },
      {
        title: 'Platform engineering',
        description:
          'Internal platforms that give product teams paved paths — provisioning, deployment, secrets and observability available by default rather than by ticket.',
        icon: 'layers',
      },
      {
        title: 'Infrastructure as code',
        description:
          'Every environment reproducible from version control. No configuration that exists only in a console and only in one person’s memory.',
        icon: 'code',
      },
      {
        title: 'Cost optimisation (FinOps)',
        description:
          'Rightsizing, commitment planning, storage tiering, and per-team cost attribution so spend becomes a number people can act on.',
        icon: 'gauge',
      },
      {
        title: 'Reliability and observability',
        description:
          'SLOs tied to user-visible behaviour, structured logging, distributed tracing, and alerting that pages a human only when a human is needed.',
        icon: 'signal',
      },
    ],
    processTitle: 'How migrations run',
    process: [
      {
        title: 'Discovery and dependency mapping',
        description:
          'Inventory every workload and map the dependencies between them — including the ones nobody documented. This is where most migration surprises are found or missed.',
      },
      {
        title: 'Disposition and business case',
        description:
          'A disposition per workload with modelled cost, effort and risk. Some workloads should not move at all, and the analysis says so.',
      },
      {
        title: 'Landing zone',
        description:
          'Accounts, networking, identity, guardrails and baseline observability built as code before the first workload moves.',
      },
      {
        title: 'Wave migration',
        description:
          'Workloads move in waves grouped by dependency, starting with low-risk candidates to prove the runbook. Each wave has a tested rollback path.',
      },
      {
        title: 'Optimise and operate',
        description:
          'Post-migration rightsizing, commitment purchasing and reliability tuning, then handover to your team with runbooks and paired on-call.',
      },
    ],
    outcomesTitle: 'What good looks like',
    outcomes: [
      'Every environment reproducible from version control',
      'Cost attributed per team and per service, reviewed monthly',
      'SLOs defined against user-visible behaviour, with error budgets',
      'Deployment frequency up and change failure rate down, measured',
      'Disaster recovery tested rather than documented',
      'Your team operating the platform without us',
    ],
    stackTitle: 'Technologies',
    stack: [
      {
        group: 'Cloud platforms',
        items: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Hybrid and co-location', 'Multi-region design'],
      },
      {
        group: 'Provisioning',
        items: ['Terraform', 'OpenTofu', 'Bicep', 'CloudFormation', 'Ansible', 'Crossplane'],
      },
      {
        group: 'Runtime',
        items: ['Kubernetes', 'ECS & Fargate', 'Serverless', 'Service mesh', 'Container registries'],
      },
      {
        group: 'Operations',
        items: ['Prometheus & Grafana', 'OpenTelemetry', 'Datadog', 'PagerDuty', 'Chaos testing'],
      },
    ],
    faqs: [
      {
        question: 'Will moving to cloud reduce our costs?',
        answer:
          'Not automatically, and anyone promising it will should be treated with suspicion. A lift-and-shift with no rightsizing usually costs more than the data centre it replaced. Savings come from rightsizing, commitment planning, retiring workloads and elasticity — all of which take deliberate engineering. Our assessments model both outcomes so you can see the difference.',
      },
      {
        question: 'Should we be multi-cloud?',
        answer:
          'Usually no. Multi-cloud roughly doubles platform complexity and rarely delivers the leverage people expect. Good reasons exist — regulatory requirements, acquisition history, a specific service only one provider offers — but "avoiding lock-in" on its own generally is not one.',
      },
      {
        question: 'Do we need Kubernetes?',
        answer:
          'Often not. Kubernetes is excellent when you have many services and a team to operate it. For a handful of services, managed container platforms or serverless deliver the same outcome at a fraction of the operational cost. We size the platform to your team, not to the industry conversation.',
      },
      {
        question: 'Can you work with our existing cloud team?',
        answer:
          'Yes, and it is the preferred arrangement. We frequently work as an embedded capability alongside an internal platform team, focusing on the areas where they lack depth or bandwidth rather than replacing them.',
      },
    ],
    related: ['digital-transformation', 'enterprise-software-development', 'it-consulting'],
    ctaTitle: 'Get a migration assessment',
    ctaDescription:
      'A workload-level disposition and cost model, typically four to six weeks, delivered as a decision document.',
  },

  // ==========================================================================
  // 7. Enterprise Software Development
  // ==========================================================================
  {
    slug: 'enterprise-software-development',
    title: 'Enterprise Software Development',
    categoryId: 'engineering',
    audience: 'enterprises',
    icon: 'code',
    summary:
      'Custom platforms and applications built to be maintained — tested, documented and handed over to your team.',
    cardSummary:
      'Custom platforms built to be maintained: tested, documented and handed over to your team.',
    intro:
      'We build the systems that are too specific to buy. The engineering standard is the one we would want to inherit: meaningful test coverage, documented decisions, deployable by anyone on the team, and no dependency on the people who wrote it.',
    facts: [
      { label: 'Cadence', value: 'Working software every 2 weeks' },
      { label: 'Ownership', value: 'You own the code outright' },
      { label: 'Testing', value: 'Automated, in CI, from week one' },
      { label: 'Accessibility', value: 'WCAG 2.2 AA baseline' },
    ],
    offerings: [
      {
        title: 'Custom business applications',
        description:
          'Line-of-business systems built around how your organisation actually operates, where configuring a package would mean distorting the process to fit it.',
        icon: 'building',
      },
      {
        title: 'Platform and API development',
        description:
          'Backend platforms, service architectures and public or partner APIs designed for versioning, throughput and a long operational life.',
        icon: 'layers',
      },
      {
        title: 'System integration',
        description:
          'Connecting ERP, CRM, finance and operational systems so data moves reliably and reconciliation stops being a monthly project.',
        icon: 'route',
      },
      {
        title: 'Web and mobile front ends',
        description:
          'Accessible, fast interfaces built on a design system, tested against real assistive technology rather than an automated checker alone.',
        icon: 'signal',
      },
      {
        title: 'Application rescue',
        description:
          'Taking over a project that has stalled — stabilise, get it under test, establish a release cadence, then resume feature work.',
        icon: 'shield',
      },
      {
        title: 'Quality engineering',
        description:
          'Test strategy, automation frameworks and CI pipelines, either as part of a build or as a standalone engagement on your existing codebase.',
        icon: 'shield-check',
      },
    ],
    processTitle: 'How we build',
    process: [
      {
        title: 'Discovery and shaping',
        description:
          'Two to four weeks understanding the domain and shaping scope into something deliverable. We write down what we are not building as carefully as what we are.',
      },
      {
        title: 'Architecture and walking skeleton',
        description:
          'A thin end-to-end slice deployed to a real environment in the first fortnight, so the pipeline, environments and integration points are proven before feature work scales up.',
      },
      {
        title: 'Iterative delivery',
        description:
          'Two-week iterations, each ending with working software in a live environment. Priorities are reviewed every iteration and you can change them.',
      },
      {
        title: 'Hardening',
        description:
          'Performance testing, security review, accessibility audit and operational readiness — planned as work, not discovered as a delay before launch.',
      },
      {
        title: 'Launch and handover',
        description:
          'Phased release, documentation, runbooks and paired support until your team is comfortable operating and extending it.',
      },
    ],
    outcomesTitle: 'Engineering standards we hold',
    outcomes: [
      'Automated tests running in CI from the first week, not retrofitted',
      'Architecture decision records explaining why, not just what',
      'Every environment reproducible from code',
      'WCAG 2.2 AA verified with assistive technology, not only automated tools',
      'Security review and dependency scanning in the pipeline',
      'Full source, documentation and IP transferred to you — always',
    ],
    stackTitle: 'Technologies we work in',
    stack: [
      {
        group: 'Backend',
        items: ['Java & Spring Boot', '.NET', 'Node & TypeScript', 'Python', 'Go', 'PostgreSQL', 'SQL Server'],
      },
      {
        group: 'Frontend',
        items: ['React & Next.js', 'Angular', 'Vue', 'TypeScript', 'Design systems', 'Web accessibility'],
      },
      {
        group: 'Mobile',
        items: ['React Native', 'Swift', 'Kotlin', 'Offline-first patterns', 'App store operations'],
      },
      {
        group: 'Quality & delivery',
        items: ['Playwright', 'JUnit & xUnit', 'Contract testing', 'GitHub Actions', 'Trunk-based development'],
      },
    ],
    faqs: [
      {
        question: 'Who owns the code?',
        answer:
          'You do, without qualification. Source, documentation, infrastructure definitions and IP transfer to you, and we do not retain licences or reuse rights over work you paid for. It is in every contract we sign.',
      },
      {
        question: 'Fixed price or time and materials?',
        answer:
          'Both, depending on how well the problem is understood. Well-defined scope with stable requirements suits fixed price. Genuine discovery work does not, and fixed-pricing it usually produces either padded estimates or a change-order argument. We will tell you which one your project is.',
      },
      {
        question: 'What happens when we want to take it in-house?',
        answer:
          'That is the intended end state. We document as we go, and towards the end of an engagement we deliberately move your engineers to the keyboard while ours move to review. A clean handover is the deliverable, not a lost account.',
      },
      {
        question: 'Can you take over an existing codebase?',
        answer:
          'Yes. We start with a two-week assessment covering test coverage, dependency health, security posture and architecture, then propose a stabilisation plan before any feature work. Inheriting a codebase without that assessment is how a rescue becomes a second failure.',
      },
    ],
    related: ['digital-transformation', 'cloud-infrastructure', 'data-ai-analytics'],
    ctaTitle: 'Scope your build',
    ctaDescription:
      'Tell us what you need built and we will come back with an approach, a shape and an honest range.',
  },

  // ==========================================================================
  // 8. Data, AI & Analytics
  // ==========================================================================
  {
    slug: 'data-ai-analytics',
    title: 'Data, AI & Analytics',
    categoryId: 'engineering',
    audience: 'enterprises',
    icon: 'chart',
    summary:
      'Data platforms, analytics and production AI systems — built on foundations trustworthy enough to make decisions from.',
    cardSummary:
      'Data platforms and production AI on foundations solid enough to make decisions from.',
    intro:
      'AI projects fail on data quality far more often than on model choice. We start by making the data trustworthy — pipelines that are tested, lineage that is traceable, definitions that are agreed — and then build analytics and AI on top of a foundation that will hold.',
    facts: [
      { label: 'Starting point', value: 'Data quality, always' },
      { label: 'Evaluation', value: 'Built before the feature' },
      { label: 'Governance', value: 'Lineage and access by default' },
      { label: 'Deployment', value: 'Production, not pilot' },
    ],
    offerings: [
      {
        title: 'Data platform engineering',
        description:
          'Warehouses and lakehouses with tested transformations, documented models and lineage — built so an analyst can trust a number without tracing it by hand.',
        icon: 'database',
      },
      {
        title: 'Pipeline development',
        description:
          'Batch and streaming ingestion with data quality tests, schema-change handling and alerting that fires before the dashboard is wrong.',
        icon: 'route',
      },
      {
        title: 'Business intelligence',
        description:
          'Semantic layers and dashboards built on agreed definitions, so two teams asking the same question get the same answer.',
        icon: 'chart',
      },
      {
        title: 'Machine learning in production',
        description:
          'Forecasting, classification, recommendation and anomaly detection — deployed with monitoring, retraining and drift detection rather than left in a notebook.',
        icon: 'gauge',
      },
      {
        title: 'Generative AI systems',
        description:
          'Retrieval-augmented assistants, document processing and content workflows, each with an evaluation harness and a defined human review path.',
        icon: 'spark',
      },
      {
        title: 'Data governance',
        description:
          'Catalogues, lineage, access control, retention and privacy controls that satisfy audit without making the data unusable.',
        icon: 'shield-check',
      },
    ],
    processTitle: 'How we approach data work',
    process: [
      {
        title: 'Data and use-case assessment',
        description:
          'What data exists, what condition it is in, and which questions the business actually needs answered. Frequently the highest-value finding is that a proposed AI use case needs data you do not yet collect.',
      },
      {
        title: 'Foundations first',
        description:
          'Ingestion, modelling and quality testing for the domains in scope. Unglamorous, and the single largest determinant of whether everything downstream works.',
      },
      {
        title: 'Analytics layer',
        description:
          'A semantic layer with agreed definitions, then dashboards and self-service access built on it rather than on ad-hoc queries.',
      },
      {
        title: 'Models and AI features',
        description:
          'Baseline first — often a simple model or a rule — then increase sophistication only where it measurably beats the baseline.',
      },
      {
        title: 'Productionise and monitor',
        description:
          'Deployment with drift detection, quality monitoring, cost tracking and retraining paths, plus a defined human escalation route for AI-assisted decisions.',
      },
    ],
    outcomesTitle: 'What you get',
    outcomes: [
      'A tested, documented data platform with traceable lineage',
      'Agreed metric definitions in a semantic layer, not scattered across reports',
      'Data quality monitored with alerting ahead of consumers',
      'Models deployed with monitoring, drift detection and retraining paths',
      'AI features with evaluation suites that run on every change',
      'Governance that satisfies audit without blocking legitimate access',
    ],
    stackTitle: 'Platforms and tooling',
    stack: [
      {
        group: 'Platforms',
        items: ['Snowflake', 'Databricks', 'BigQuery', 'Redshift', 'Microsoft Fabric', 'PostgreSQL'],
      },
      {
        group: 'Pipelines',
        items: ['dbt', 'Airflow', 'Dagster', 'Kafka', 'Spark', 'Change data capture', 'Great Expectations'],
      },
      {
        group: 'Analytics',
        items: ['Power BI', 'Tableau', 'Looker', 'Semantic layers', 'Metric stores'],
      },
      {
        group: 'ML & AI',
        items: ['Python', 'scikit-learn', 'PyTorch', 'MLflow', 'Vector databases', 'Anthropic Claude', 'Model evaluation'],
      },
    ],
    faqs: [
      {
        question: 'We want to start with an AI feature. Do we really need a data platform first?',
        answer:
          'Not always a full platform — but you do need the specific data the feature depends on to be reliable, accessible and understood. We scope the minimum foundation the use case actually requires rather than defaulting to a two-year platform programme. Sometimes that minimum is genuinely small.',
      },
      {
        question: 'How do you decide between classical ML and generative AI?',
        answer:
          'By the shape of the problem. Structured prediction on tabular data — churn, demand, fraud, pricing — is usually better served by gradient boosting: cheaper, faster, more accurate and far easier to explain. Generative models earn their place on unstructured language and content tasks. Choosing by problem rather than by trend is most of the value here.',
      },
      {
        question: 'How do you handle AI accuracy and hallucination?',
        answer:
          'With evaluation suites built before the feature ships, retrieval grounding with citation back to source, confidence thresholds that route uncertain cases to a human, and monitoring in production. We also refuse use cases where the error cost is high and no human review step is acceptable — that is a design constraint, not a technology gap.',
      },
      {
        question: 'Can you work with our existing warehouse?',
        answer:
          'Yes. Most engagements build on what is already there. Recommending a platform migration is a serious call and we make it only when the current platform genuinely cannot meet the requirement, not as a matter of preference.',
      },
    ],
    related: ['ai-genai-training', 'cloud-infrastructure', 'enterprise-software-development'],
    ctaTitle: 'Talk about your data',
    ctaDescription:
      'Whether you are starting a platform or trying to get an AI pilot into production, we will give you a realistic read.',
  },
]

/**
 * Display order, primary business first.
 *
 * Novel leads as an IT consulting and applied-AI company; the two training
 * programmes are a secondary offering that supplies the delivery bench. This
 * order drives the homepage grid, the nav flyout, the services overview page
 * and the sitemap.
 *
 * Kept as an explicit slug list rather than by physically reordering the
 * definitions above, so the ordering decision is reviewable on its own
 * instead of appearing as a thousand-line move in the diff.
 */
const DISPLAY_ORDER = [
  'it-consulting',
  'data-ai-analytics',
  'enterprise-software-development',
  'cloud-infrastructure',
  'digital-transformation',
  'workforce-solutions',
  // Secondary offering — the talent pipeline, not a co-equal business line.
  'it-training',
  'ai-genai-training',
] as const

export const services: Service[] = DISPLAY_ORDER.map((slug) => {
  const service = serviceDefinitions.find((s) => s.slug === slug)
  // Fails the build rather than silently dropping a service from every
  // surface if a slug is renamed on one side only.
  if (!service) throw new Error(`DISPLAY_ORDER references unknown slug: ${slug}`)
  return service
})

if (services.length !== serviceDefinitions.length) {
  throw new Error('DISPLAY_ORDER is missing one or more services')
}

// --- Lookups ---------------------------------------------------------------

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

export function getCategory(id: string): ServiceCategory | undefined {
  return serviceCategories.find((c) => c.id === id)
}

export function servicesByCategory(id: string): Service[] {
  return services.filter((s) => s.categoryId === id)
}

export function servicesByAudience(audience: Audience): Service[] {
  return services.filter((s) => s.audience === audience)
}
