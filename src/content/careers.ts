import type { IconName } from '@/components/ui/Icon'

/**
 * Careers content for both halves of the dual tab:
 *  - `openRoles`      → Join Our Team (working at Novel Technologies)
 *  - `placementRoles` → Placement Opportunities (roles we place people into)
 *
 * PLACEHOLDER: all listings are illustrative. Wire to your ATS before launch.
 */

export type Role = {
  id: string
  title: string
  team: string
  location: string
  type: 'Full-time' | 'Contract' | 'Contract-to-hire'
  level: string
  summary: string
  responsibilities: string[]
  requirements: string[]
}

export const openRoles: Role[] = [
  {
    id: 'senior-cloud-engineer',
    title: 'Senior Cloud Engineer',
    team: 'Cloud & Infrastructure',
    location: 'Dallas, TX · Hybrid',
    type: 'Full-time',
    level: 'Senior',
    summary:
      'Lead migration and platform engagements for enterprise clients, and teach one DevOps cohort a year. Both are part of the role, not an optional extra.',
    responsibilities: [
      'Lead cloud migration and platform engineering engagements end to end',
      'Design landing zones, IaC modules and deployment pipelines',
      'Teach one DevOps cohort per year and contribute to curriculum',
      'Mentor engineers on client teams and internally',
    ],
    requirements: [
      '6+ years infrastructure engineering, 3+ in a major cloud',
      'Production Terraform and Kubernetes experience',
      'Ability to explain a technical decision to a non-technical sponsor',
      'Willingness to teach — we will help you get good at it',
    ],
  },
  {
    id: 'data-engineer',
    title: 'Data Engineer',
    team: 'Data, AI & Analytics',
    location: 'Remote (US)',
    type: 'Full-time',
    level: 'Mid to Senior',
    summary:
      'Build data platforms for clients across financial services, healthcare and manufacturing, with an emphasis on quality testing and lineage.',
    responsibilities: [
      'Build batch and streaming pipelines with quality tests built in',
      'Model warehouses and lakehouses for analytical use',
      'Implement lineage, cataloguing and access control',
      'Work directly with client analysts to agree metric definitions',
    ],
    requirements: [
      '4+ years data engineering with strong SQL and Python',
      'Production experience with dbt, Airflow or equivalent',
      'Dimensional modelling and a view on when to break the rules',
      'Comfort working directly with non-technical stakeholders',
    ],
  },
  {
    id: 'technical-instructor-java',
    title: 'Technical Instructor — Java Full Stack',
    team: 'Training',
    location: 'Dallas, TX · Hybrid',
    type: 'Full-time',
    level: 'Senior',
    summary:
      'Teach the Java full stack track and spend part of your time on client delivery. The delivery half is what keeps the teaching honest, so it is required.',
    responsibilities: [
      'Deliver live evening and weekend sessions to a cohort capped at 18',
      'Review assignments with the depth of a professional code review',
      'Keep curriculum current against what delivery work actually requires',
      'Spend roughly 40% of your time on client engineering work',
    ],
    requirements: [
      '7+ years building production Java systems',
      'Spring Boot, JPA and modern testing practice',
      'Demonstrated ability to explain hard things clearly',
      'Patience with people learning something genuinely difficult',
    ],
  },
  {
    id: 'placement-lead',
    title: 'Placement Lead',
    team: 'Training',
    location: 'Dallas, TX · Hybrid',
    type: 'Full-time',
    level: 'Mid',
    summary:
      'Own placement outcomes for two cohorts at a time — from résumé work through to signed offer, with no end date on the support.',
    responsibilities: [
      'Run résumé and profile sessions one to one',
      'Conduct and debrief recorded mock interviews',
      'Submit candidates into client requirements and manage the process',
      'Report placement outcomes honestly, including the ones that stall',
    ],
    requirements: [
      '3+ years in technical recruiting, placement or career coaching',
      'Enough technical literacy to represent a candidate credibly',
      'Willingness to give direct feedback candidates would rather not hear',
      'Genuine care about outcomes past the point of the fee',
    ],
  },
  {
    id: 'principal-consultant',
    title: 'Principal Consultant',
    team: 'IT Consulting',
    location: 'Dallas, TX or Remote (US)',
    type: 'Full-time',
    level: 'Principal',
    summary:
      'Lead assessment and advisory engagements for CIO-level clients. You will be in the scoping call and on the engagement — we do not separate those.',
    responsibilities: [
      'Lead technology assessments, architecture reviews and roadmaps',
      'Present findings to executive sponsors, including unwelcome ones',
      'Shape delivery approach for follow-on engagements',
      'Act as fractional technical leadership where clients need it',
    ],
    requirements: [
      '10+ years engineering with time in an architecture or leadership role',
      'Track record of shipping systems of the kind you would advise on',
      'Written communication that an executive can act on without translation',
      'Comfort recommending that a client does nothing, when that is right',
    ],
  },
]

export type PlacementRole = {
  id: string
  title: string
  stack: string[]
  location: string
  type: string
  experience: string
  summary: string
  track?: string
}

export const placementRoles: PlacementRole[] = [
  {
    id: 'java-developer-fs',
    title: 'Java Full Stack Developer',
    stack: ['Java 21', 'Spring Boot', 'React', 'PostgreSQL'],
    location: 'Dallas, TX · Hybrid',
    type: 'Contract-to-hire',
    experience: 'Entry to mid',
    summary:
      'Financial services client building internal servicing applications. Strong mentoring culture and a genuine review process.',
    track: 'Java Full Stack',
  },
  {
    id: 'qa-automation',
    title: 'QA Automation Engineer',
    stack: ['Playwright', 'TypeScript', 'CI/CD', 'API testing'],
    location: 'Remote (US)',
    type: 'Contract',
    experience: 'Entry to mid',
    summary:
      'Healthcare technology client establishing an automation practice from a largely manual baseline.',
    track: 'QA Automation',
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    stack: ['AWS', 'Terraform', 'Kubernetes', 'GitHub Actions'],
    location: 'Austin, TX · Hybrid',
    type: 'Contract-to-hire',
    experience: 'Mid',
    summary:
      'Retail client building an internal platform team. Paved-path work rather than ticket-driven operations.',
    track: 'DevOps',
  },
  {
    id: 'data-engineer-placement',
    title: 'Data Engineer',
    stack: ['SQL', 'Python', 'dbt', 'Snowflake'],
    location: 'Remote (US)',
    type: 'Contract',
    experience: 'Entry to mid',
    summary:
      'Insurance client consolidating reporting pipelines. Well-scoped work with clear ownership — a good first data role.',
    track: 'Data Engineering',
  },
  {
    id: 'dotnet-developer',
    title: '.NET Developer',
    stack: ['C#', '.NET 8', 'Azure', 'SQL Server'],
    location: 'Plano, TX · On-site',
    type: 'Contract-to-hire',
    experience: 'Mid',
    summary:
      'Manufacturing client modernising internal operations systems. Incremental modernisation, not a rewrite.',
    track: '.NET Full Stack',
  },
  {
    id: 'business-analyst',
    title: 'Technical Business Analyst',
    stack: ['SQL', 'Requirements', 'Process modelling', 'Agile'],
    location: 'Remote (US)',
    type: 'Contract',
    experience: 'Entry to mid',
    summary:
      'Logistics client running a multi-system integration programme. Heavy stakeholder contact and real ownership.',
    track: 'Business Analysis',
  },
]

export type Benefit = {
  title: string
  description: string
  icon: IconName
}

export const benefits: Benefit[] = [
  {
    title: 'Delivery and teaching, both',
    description:
      'Most technical roles here include teaching a cohort. It is the mechanism that keeps our curriculum honest, and it makes you a markedly better engineer.',
    icon: 'cap',
  },
  {
    title: 'Small senior teams',
    description:
      'Engagement teams are two to five people. You will be in the client conversation, not receiving instructions from someone who was.',
    icon: 'users',
  },
  // Deliberately qualitative. These are terms a candidate would rely on when
  // deciding, so nothing here states a figure until the real plan documents
  // are confirmed. Specifics belong in the offer conversation, not on a
  // marketing page.
  {
    title: 'Learning budget that gets used',
    description:
      'An annual budget and dedicated days to spend it. The time is the part most companies leave out, and the reason most budgets go unspent.',
    icon: 'briefcase',
  },
  {
    title: 'Health, dental and vision',
    description:
      'Employer-contributed cover for employees and dependants, with an HSA option. Exact contributions are confirmed in the offer.',
    icon: 'health',
  },
  {
    title: 'Retirement matching',
    description:
      'Employer match with immediate vesting. No cliff, because a vesting cliff is a retention mechanism rather than a benefit.',
    icon: 'shield-check',
  },
  {
    title: 'Genuinely flexible hours',
    description:
      'Evening teaching means unconventional schedules are normal here rather than tolerated. Remote and hybrid both fully supported.',
    icon: 'clock',
  },
]

export const hiringProcess = [
  {
    title: 'Application review',
    description:
      'Read by an engineer on the relevant team, not filtered by keyword. You get an answer either way within a week.',
  },
  {
    title: 'Introductory call',
    description:
      'Thirty minutes on what you have built and what you want next. Bring questions — this runs in both directions.',
  },
  {
    title: 'Technical conversation',
    description:
      'Ninety minutes discussing your work and working through a realistic problem together. No whiteboard algorithms, no take-home longer than two hours.',
  },
  {
    title: 'Team conversation',
    description:
      'Meet the people you would work with, including someone from a different practice. For teaching roles, this includes a short teaching sample.',
  },
  {
    title: 'Offer',
    description:
      'Within three business days of the final conversation, with the salary band stated. We do not negotiate against other candidates.',
  },
]
