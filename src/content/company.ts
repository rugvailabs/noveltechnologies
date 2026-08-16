import type { IconName } from '@/components/ui/Icon'

/**
 * About-page content: approach, mission, values and the differentiators
 * reused on the home page.
 *
 * EVERYTHING HERE IS PRESENT TENSE, AND THAT IS LOAD-BEARING. This is a new
 * company with no completed engagements and no past cohorts, so any sentence
 * describing what has already happened is a false claim. Copy states what the
 * business is designed to do and what it commits to — never what it has done.
 * A vaguer version of a false claim ("years of experience", "proven track
 * record") is the same problem, not a softer one.
 *
 * PLACEHOLDER: leadership names and biographies below are invented for the
 * build. They are not rendered anywhere. Replace with real people before any
 * section reinstates them.
 */

export const story = {
  eyebrow: 'Our approach',
  title: 'Two businesses that only make sense together',
  paragraphs: [
    'Novel Technologies is built as two practices — consulting and applied-AI delivery, and instructor-led training — because neither is entirely trustworthy on its own. A consultancy that never teaches loses the habit of explaining its decisions. A training business with no delivery work behind it has nothing to correct its curriculum against.',
    'So the two are deliberately coupled. The standard the curriculum is taught to is the standard delivery work demands, and when that work changes the curriculum changes with it. The people who teach are the people who build, which is what makes the coupling real rather than stated.',
    'That constraint is the whole design. It costs us teaching capacity and it makes hiring harder, and we accept both, because the alternative is a curriculum drifting toward whatever is easiest to teach and delivery advice nobody has to stand behind.',
  ],
}

export const mission = {
  statement:
    'To raise the technical standard on both sides of the hiring conversation — building capable engineers and the organisations that can employ them well.',
  supporting:
    'We intend to be measured on whether the people we train are still doing the work years later, and whether the systems we build are still being extended by the teams we hand them to. Both are slower signals than revenue and considerably more honest.',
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
      'We will tell a candidate when the timing is wrong for them, and a client when a programme should be cancelled. An advisor who only confirms what you already decided is an expensive form of agreement.',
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
      'Whether the people we train are still doing the work years on, whether the systems we build are still maintained, whether anyone adopted them after launch. Hours billed and modules completed measure effort, not results.',
    icon: 'gauge',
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
