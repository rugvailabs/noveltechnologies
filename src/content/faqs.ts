import type { FaqItem } from '@/components/ui/Accordion'

/** Contact-page FAQ. Split by audience so each visitor reads a short list. */

export const individualFaqs: FaqItem[] = [
  {
    question: 'How do I know which programme is right for me?',
    answer:
      'Book an admissions call. We will review your background, ask what you want to be doing in two years, and recommend a track — or tell you plainly that the timing is wrong and what to do first. That conversation is free and carries no obligation.',
  },
  {
    question: 'Do you offer payment plans?',
    answer:
      'Yes. Tuition can be paid in interest-free instalments across the programme duration. We publish the full cost before you enrol and we do not use income-share agreements, because we would rather you owned the decision outright.',
  },
  {
    question: 'What if I am already working full-time?',
    answer:
      'Most participants are. Sessions run evenings and weekends, and the expected commitment is 12 to 15 hours a week including assignment work. It is demanding, and it is the normal case rather than the exception.',
  },
  {
    question: 'Who decides what goes into the curriculum?',
    answer:
      'The instructors, and they are constrained by the work. Every instructor spends roughly 40% of their time on live client delivery, and the curriculum is reviewed against what that delivery actually required each quarter. When something stops appearing in real projects it comes out, even if it is comfortable to teach and popular with candidates.',
  },
  {
    question: 'Can I speak to someone who completed the programme?',
    answer:
      'Ask on your admissions call. Once cohorts are running we will connect you with people from your track — including, if you ask, someone who found it harder than they expected.',
  },
]

export const enterpriseFaqs: FaqItem[] = [
  {
    question: 'How quickly can you start?',
    answer:
      'Advisory engagements typically start within two to three weeks. Staffing shortlists take five to eight business days. Delivery teams depend on size and skill mix — usually three to five weeks for a standard pod.',
  },
  {
    question: 'What is the smallest engagement you take?',
    answer:
      'A two-week architecture review or assessment. We would rather do a small piece of well-scoped work that proves useful than take on something large before either side knows whether the fit is right.',
  },
  {
    question: 'Do you work with our existing vendors and internal teams?',
    answer:
      'Routinely, and it is usually the better arrangement. Blended teams are our default for delivery work, and we frequently operate alongside an incumbent partner. We will tell you if we think a vendor arrangement is not serving you, but we will not manufacture a reason to replace someone.',
  },
  {
    question: 'How do you price engagements?',
    answer:
      'Fixed price where scope is genuinely well understood, time and materials where the work involves real discovery. We will tell you which one your project is, and we do not fixed-price discovery work — that only produces padded estimates or a change-order argument later.',
  },
  {
    question: 'Do you sign NDAs and work under our contracts?',
    answer:
      'Yes to both. We can work under your master services agreement or provide ours. We carry professional liability and cyber coverage, and can supply certificates and security documentation during procurement.',
  },
  {
    question: 'What happens to the code and documentation at the end?',
    answer:
      'It is yours, without qualification — source, documentation, infrastructure definitions and IP. We retain no licences or reuse rights over work you paid for, and this is written into every contract we sign.',
  },
]

/** Shown on the home page — the questions both audiences ask first. */
export const homeFaqs: FaqItem[] = [
  {
    question: 'Are you a training company or a consulting firm?',
    answer:
      'Both, by design. Consulting and applied AI is the primary business; the training exists because a curriculum with no delivery work behind it drifts, and delivery advice nobody has to teach gets sloppy. The same engineers do both, which is the mechanism rather than the marketing.',
  },
  {
    // Restated as a policy rather than a practice. The previous version
    // described how alumni submissions are handled, which asserts alumni.
    question: 'Would you put someone you trained into one of your own client engagements?',
    answer:
      'If it happens, the submission will say so. Presenting someone we trained as an independently sourced candidate would compromise the screening that is the actual product.',
  },
  {
    question: 'Where are you located and where do you work?',
    answer:
      'Our registered office is in Dover, Delaware, and we deliver across the United States. Training is live online, so participants join from anywhere in the country. Enterprise engagements are hybrid or remote depending on what the work requires.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Individuals should book an admissions call. Organisations should start with a scoping conversation — ninety minutes, no charge, and you leave with a written problem statement whether or not you engage us. Both start from the contact page.',
  },
]
