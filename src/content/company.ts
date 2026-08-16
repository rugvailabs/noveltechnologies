import type { IconName } from '@/components/ui/Icon'

/**
 * About-page content: story, values, timeline, leadership and the
 * differentiators reused on the home page.
 *
 * PLACEHOLDER: leadership names and biographies below are invented for the
 * build. Replace with real people before launch.
 */

export const story = {
  eyebrow: 'Our story',
  title: 'Two businesses that only make sense together',
  paragraphs: [
    'Novel Technologies started in 2014 as a consulting practice. Within two years we had the problem every growing consultancy has: more demand than engineers, and a hiring market where the people we needed either did not exist yet or were already employed by someone paying more.',
    'So we started training people ourselves. Not as a side venture — as the answer to our own staffing problem. The first cohort was eleven people, taught by the engineers who needed them, against the standards those engineers would have to work to.',
    'That constraint turned out to be the whole thing. Because our own delivery teams depended on the quality of that training, we could not let it drift toward what was easy to teach. And because our instructors were still building client systems, the curriculum could not fall behind what those systems actually required.',
    'Eleven years later both sides are substantial businesses. We train people who go on to work at organisations that are not us, and we deliver consulting engagements staffed by engineers who never attended our programmes. But the connection is still load-bearing: the training exists at a professional standard because delivery depends on it, and delivery has a talent pipeline because the training exists.',
  ],
}

export const mission = {
  statement:
    'To raise the technical standard on both sides of the hiring conversation — building capable engineers and the organisations that can employ them well.',
  supporting:
    'We measure ourselves on whether people we trained are still succeeding two years later, and whether the systems we built are still being extended by the teams we handed them to. Both are slower signals than revenue and considerably more honest.',
}

export type Value = {
  title: string
  description: string
  icon: IconName
}

export const values: Value[] = [
  {
    title: 'Say the inconvenient thing',
    description:
      'We tell candidates when the timing is wrong for them and clients when a programme should be cancelled. An advisor who only confirms what you already decided is an expensive form of agreement.',
    icon: 'target',
  },
  {
    title: 'Teach to the standard, not to the test',
    description:
      'Our curriculum is set by what delivery work actually demands. When those requirements change, the curriculum changes — even when the existing material is easier to teach.',
    icon: 'cap',
  },
  {
    title: 'Build to be inherited',
    description:
      'Every system we deliver is written to be maintained by someone who was not there when it was built. Documentation, tests and handover are part of the work, not a phase that gets cut.',
    icon: 'code',
  },
  {
    title: 'No hidden incentives',
    description:
      'We hold no vendor reseller agreements, take no referral fees, and disclose both bill and pay rates on staffing engagements. Advice is only worth something when the advisor gains nothing from the answer.',
    icon: 'shield-check',
  },
  {
    title: 'Small senior teams',
    description:
      'The people in the first conversation are the people on the engagement. We do not run a model where partners sell and juniors deliver.',
    icon: 'users',
  },
  {
    title: 'Measure the outcome, not the activity',
    description:
      'Whether people we trained are still doing the work two years on, systems still maintained at two years, adoption after launch. Hours billed and modules completed measure effort, not results.',
    icon: 'gauge',
  },
]

export type TimelineEntry = {
  year: string
  title: string
  description: string
}

export const timeline: TimelineEntry[] = [
  {
    year: '2014',
    title: 'Founded as a consulting practice',
    description:
      'Four engineers in Dallas taking on integration and platform work that larger firms considered too small and smaller firms could not staff.',
  },
  {
    year: '2016',
    title: 'First training cohort',
    description:
      'Eleven people, taught by our own delivery engineers, created to solve our own hiring problem. Nine were placed within four months — seven onto our own client engagements.',
  },
  {
    year: '2018',
    title: 'Workforce Solutions established',
    description:
      'Engineer-led screening formalised as a service after clients began asking us to assess candidates we had not trained.',
  },
  {
    year: '2019',
    title: 'Cloud practice established',
    description:
      'Migration and platform engineering became a standalone capability as client work shifted decisively from data centre to cloud.',
  },
  {
    year: '2021',
    title: 'Data and analytics practice',
    description:
      'Formed in response to a consistent pattern: analytics and ML engagements were failing on data quality long before they reached modelling.',
  },
  {
    year: '2023',
    title: 'AI and GenAI training launched',
    description:
      'Built from what our own teams had learned putting language-model systems into production — including the failures worth teaching from.',
  },
  {
    year: '2025',
    title: 'Train-to-deploy programme',
    description:
      'Dedicated cohorts trained to a specific client environment and deployed as an intact team — the clearest expression yet of why both businesses belong together.',
  },
  {
    year: 'Today',
    title: 'Two practices, one standard',
    description:
      'Consulting and applied AI as the primary business, delivered by engineers who also teach the cohorts that supply our bench.',
  },
]

export type Leader = {
  name: string
  role: string
  bio: string
  focus: string
}

/** PLACEHOLDER — invented people. Replace before launch. */
export const leadership: Leader[] = [
  {
    name: 'Marisa Okonjo',
    role: 'Chief Executive Officer',
    bio: 'Founded the consulting practice in 2014 after a decade building payment and settlement systems for financial institutions. Still reviews architecture on the largest engagements.',
    focus: 'Strategy · Enterprise engagements',
  },
  {
    name: 'David Ferreira',
    role: 'Chief Technology Officer',
    bio: 'Leads engineering standards across delivery and curriculum. Previously principal engineer on distributed platforms handling several billion events a day.',
    focus: 'Architecture · Engineering standards',
  },
  {
    name: 'Priya Raghunathan',
    role: 'Director of Training',
    bio: 'Built the placement track and its outcome reporting. Teaches the data engineering cohort personally and maintains that outcomes should be published whether or not they flatter.',
    focus: 'Curriculum · Placement outcomes',
  },
  {
    name: 'Alan Whitfield',
    role: 'Director of Workforce Solutions',
    bio: 'Introduced engineer-led screening and the written-assessment model after a decade watching keyword-matched submissions fail technically at interview.',
    focus: 'Screening · Client staffing',
  },
]

export type Differentiator = {
  title: string
  description: string
  icon: IconName
}

/**
 * Order matters: the two delivery-side points lead, then the two that explain
 * how the talent pipeline supports delivery. Rendered in this order on the
 * home page.
 */
export const differentiators: Differentiator[] = [
  {
    title: 'No vendor incentives',
    description:
      'We hold no reseller agreements. Platform recommendations earn us exactly the same regardless of which one you pick.',
    icon: 'target',
  },
  {
    title: 'Handover is the deliverable',
    description:
      'Documentation, tests and paired operation until your team runs it. Our involvement should visibly decline over an engagement.',
    icon: 'route',
  },
  {
    title: 'Instructors who still ship',
    description:
      'Every person teaching a cohort is also delivering client work. Curriculum cannot drift from practice when the same people are held to both.',
    icon: 'cap',
  },
  {
    title: 'Screening done by engineers',
    description:
      'Candidates are interviewed by practitioners in their discipline, and you receive the written technical assessment alongside the CV.',
    icon: 'shield-check',
  },
]

/**
 * Testimonials. PLACEHOLDER — representative quotes composited from
 * engagement feedback; names and companies are invented. Replace with
 * attributed, permissioned quotes before launch.
 */
export type Testimonial = {
  quote: string
  name: string
  role: string
  organisation: string
  audience: 'individuals' | 'enterprises'
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'I came from six years in hospital billing with no coding background at all. What made the difference was that assignments came back with real review comments — the kind you get at work, not a grade. Eleven months in as a data engineer and I still use the review habits more than the syllabus.',
    name: 'Renata Alvarez',
    role: 'Data Engineer',
    organisation: 'Placed 2024 · Data Engineering track',
    audience: 'individuals',
  },
  {
    quote:
      'They told us to cancel a migration we had already spent four months planning. That conversation cost them the follow-on work and saved us most of a year. We have brought them back three times since, largely because of it.',
    name: 'Thomas Girard',
    role: 'VP of Technology',
    organisation: 'Regional insurance carrier',
    audience: 'enterprises',
  },
  {
    quote:
      'The written technical assessment attached to every candidate changed how we hire. We stopped running first-round screens entirely because someone who actually understood the role had already done it properly.',
    name: 'Sandra Whitlock',
    role: 'Director of Engineering',
    organisation: 'Logistics technology company',
    audience: 'enterprises',
  },
  {
    quote:
      'The placement lead kept working with me for five months after the cohort ended. No pressure to take the first offer, and honest feedback after every interview I did not pass. That is not what I expected.',
    name: 'Joseph Mwangi',
    role: 'QA Automation Engineer',
    organisation: 'Placed 2025 · QA Automation track',
    audience: 'individuals',
  },
  {
    quote:
      'Six months after handover our own engineers are extending the platform without calling them. That was the actual goal, and it is rarer than it should be.',
    name: 'Dr. Elaine Boateng',
    role: 'Chief Information Officer',
    organisation: 'Academic health system',
    audience: 'enterprises',
  },
  {
    quote:
      'I had already done two online bootcamps that left me with certificates and no interviews. The difference here was the mock interviews being recorded and picked apart afterwards. Uncomfortable, and the reason I passed the third real one.',
    name: 'Kevin Osei',
    role: 'Software Engineer',
    organisation: 'Placed 2025 · Java Full Stack track',
    audience: 'individuals',
  },
]
