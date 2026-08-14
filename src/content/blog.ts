/**
 * Blog content.
 *
 * Article bodies are modelled as typed blocks rather than MDX. For three
 * articles authored in-repo this avoids an MDX toolchain entirely while
 * keeping the rendering fully typed, and headings carry explicit ids so the
 * table of contents and deep links stay stable if copy is edited.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id: string }
  | { type: 'h3'; text: string; id: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'callout'; title: string; text: string }

export type Post = {
  slug: string
  title: string
  description: string
  category: 'Career' | 'AI & Data' | 'Cloud' | 'Engineering'
  audience: 'individuals' | 'enterprises' | 'both'
  author: string
  authorRole: string
  published: string
  words: number
  featured?: boolean
  /** Opening paragraph shown on the listing and used as the meta description. */
  excerpt: string
  body: Block[]
  related: string[]
}

export const categories = ['All', 'Career', 'AI & Data', 'Cloud', 'Engineering'] as const

export const posts: Post[] = [
  // ==========================================================================
  // 1. Career advice
  // ==========================================================================
  {
    slug: 'first-technical-role-without-a-cs-degree',
    title: 'Landing your first technical role without a CS degree',
    description:
      'What actually moves the needle when you are changing careers into technology â€” and which widely-repeated advice quietly wastes your time.',
    category: 'Career',
    audience: 'individuals',
    author: 'Novel Technologies',
    authorRole: 'Training practice',
    published: '2026-06-24',
    words: 1680,
    featured: true,
    excerpt:
      'Roughly half of every cohort we teach comes from outside computing. Watching several hundred of those transitions succeed or stall has made the difference between advice that works and advice that merely circulates unusually clear.',
    body: [
      {
        type: 'p',
        text: 'Roughly half of every cohort we teach comes from outside computing â€” accounting, nursing, logistics, teaching, the military. Having watched several hundred of those transitions either succeed or stall, the difference between advice that works and advice that merely circulates has become unusually clear.',
      },
      {
        type: 'p',
        text: 'What follows is what we tell people in the admissions conversation, including the parts that are less encouraging than they would like.',
      },
      {
        type: 'h2',
        id: 'the-portfolio-problem',
        text: 'Your portfolio is probably working against you',
      },
      {
        type: 'p',
        text: 'Almost every career changer arrives with the same portfolio: a to-do app, a weather dashboard, and a clone of a well-known product. These are what tutorials produce, and every hiring manager reviewing junior applications has seen several hundred of them.',
      },
      {
        type: 'p',
        text: 'The problem is not that the projects are simple. It is that they demonstrate you can follow instructions, which is not the question being asked. The question is whether you can make engineering decisions when nobody has told you the answer.',
      },
      {
        type: 'p',
        text: 'One project that shows judgement outperforms five that show completion. Judgement is visible in specific, unglamorous places:',
      },
      {
        type: 'ul',
        items: [
          'A README that explains why you chose an approach, and what you rejected',
          'Tests that cover the cases you thought were risky â€” and a note on why those',
          'Commit history showing the work progressing, not one commit called "initial commit"',
          'Error handling for the failure you actually hit while building it',
          'An honest limitations section describing what it does not do',
        ],
      },
      {
        type: 'p',
        text: 'The most effective portfolio project we see repeatedly is something built for a real person with a real problem â€” often from the applicantâ€™s previous industry. A scheduling tool for the clinic you used to work at. A reconciliation script for the finance team you left. It is domain knowledge nobody else applying has, and it demonstrates you can work from an ambiguous requirement rather than a specification.',
      },
      {
        type: 'callout',
        title: 'A practical test',
        text: 'Could you talk for ten minutes about one decision in this project and why you made it that way? If not, it is a tutorial, not a portfolio piece.',
      },
      {
        type: 'h2',
        id: 'the-experience-paradox',
        text: 'The experience paradox is real, and mostly navigable',
      },
      {
        type: 'p',
        text: 'Junior postings asking for three years of experience are a genuine phenomenon and a genuine obstacle. They are also less binding than they appear. Those requirements are frequently written by copying a previous posting, and hiring managers routinely interview people who meet perhaps two-thirds of the listed criteria.',
      },
      {
        type: 'p',
        text: 'What actually filters applications at that stage is not years. It is whether the rÃ©sumÃ© provides evidence for anything it claims.',
      },
      {
        type: 'p',
        text: 'Compare these two lines from real rÃ©sumÃ©s we have helped rewrite:',
      },
      {
        type: 'quote',
        text: 'Proficient in Python, SQL, and data analysis with strong problem-solving skills.',
      },
      {
        type: 'quote',
        text: 'Built a Python pipeline that replaced a weekly four-hour manual reconciliation at my previous employer; ran in production for eight months and processed about 12,000 records a week.',
      },
      {
        type: 'p',
        text: 'The second is not a more impressive project. It is the same class of work, described in a way that can be verified and asked about. The first is unfalsifiable, which makes it worthless as a signal â€” and experienced reviewers read it as noise.',
      },
      {
        type: 'h2',
        id: 'what-to-learn',
        text: 'Choose depth over coverage, and choose by job posting',
      },
      {
        type: 'p',
        text: 'Career changers consistently over-index on breadth. It feels like progress to add another language, and it is the wrong optimisation. Employers hiring juniors are not looking for range; they are looking for evidence that you can go deep enough on one thing to be genuinely useful in it.',
      },
      {
        type: 'p',
        text: 'A concrete method: find fifteen job postings you would actually accept, in your actual geography, and tabulate what they require. You will typically find one dominant stack, one or two common secondaries, and a long tail of things mentioned once. Learn the dominant stack properly. Ignore the tail entirely.',
      },
      {
        type: 'p',
        text: 'This is unglamorous and works better than following what is being discussed online, which is optimised for engagement rather than for what regional employers are hiring.',
      },
      {
        type: 'h3',
        id: 'the-fundamentals-that-transfer',
        text: 'The parts that transfer between stacks',
      },
      {
        type: 'p',
        text: 'Some skills survive every framework cycle and are worth disproportionate investment:',
      },
      {
        type: 'ul',
        items: [
          'SQL â€” used in nearly every technical role and rarely taught properly',
          'Version control beyond commit and push â€” branching, rebasing, resolving conflicts, reading history',
          'Testing as a design activity, not a compliance step performed afterwards',
          'Reading unfamiliar code â€” the actual daily activity of professional engineering',
          'Debugging methodically rather than by changing things until symptoms move',
        ],
      },
      {
        type: 'p',
        text: 'Of these, reading unfamiliar code is the most underrated. New engineers are consistently surprised by how little time is spent writing code from scratch and how much is spent understanding what already exists.',
      },
      {
        type: 'h2',
        id: 'interviews',
        text: 'Interview preparation, in priority order',
      },
      {
        type: 'p',
        text: 'Candidates over-prepare for algorithm puzzles and under-prepare for everything else. Outside a handful of large technology employers, the failure modes we see in mock interviews are rarely algorithmic.',
      },
      {
        type: 'ol',
        items: [
          'Talking through your own projects under questioning â€” by far the most common failure, and entirely preventable',
          'Explaining a technical decision to someone non-technical, which most roles require weekly',
          'Basic system design at a realistic level â€” how would you structure this, where would it break',
          'Debugging live in front of someone without freezing',
          'Algorithm questions, which matter mainly at large technology companies',
        ],
      },
      {
        type: 'p',
        text: 'Record yourself answering "walk me through this project" and watch it back. Nearly everyone discovers they describe what the project does and never mention a single decision, trade-off, or thing that went wrong. Interviewers are listening specifically for those.',
      },
      {
        type: 'callout',
        title: 'On rejection',
        text: 'Most successful transitions we see involve somewhere between forty and a hundred applications and multiple final-round rejections. That is the normal shape of the process, not evidence that it is not working. It is worth knowing this in advance, because the people who stall are usually the ones who concluded too early that the outcome was already decided.',
      },
      {
        type: 'h2',
        id: 'timeline',
        text: 'A realistic timeline',
      },
      {
        type: 'p',
        text: 'Programmes advertising a job in twelve weeks are describing the best case as though it were the median. For someone studying part-time around existing work, the realistic shape is six to nine months from starting seriously to accepting an offer, with the last two to three months spent entirely on applications and interviews.',
      },
      {
        type: 'p',
        text: 'That number varies with the market, your location, your work authorisation and how much time you can genuinely commit each week. But planning for nine months and finishing in six is a considerably better position than the reverse â€” and the people who plan for twelve weeks are the ones most likely to stop at month four.',
      },
      {
        type: 'h2',
        id: 'the-honest-part',
        text: 'The part most programmes leave out',
      },
      {
        type: 'p',
        text: 'This transition is difficult, the market moves, and effort does not guarantee an outcome. Anyone guaranteeing you a job is either not counting honestly or is transferring the risk to you through an income-share agreement.',
      },
      {
        type: 'p',
        text: 'What is reliably true is that the people who succeed are rarely the ones who started with the strongest technical aptitude. They are the ones who kept a consistent schedule for months, sought out feedback that was uncomfortable, and treated rejection as information rather than as verdict. That is a less exciting message than most marketing in this industry, and it matches what we observe.',
      },
    ],
    related: ['evaluating-ai-projects-before-they-start', 'cloud-certifications-worth-your-time'],
  },

  // ==========================================================================
  // 2. AI trends
  // ==========================================================================
  {
    slug: 'evaluating-ai-projects-before-they-start',
    title: 'How to evaluate an AI project before you fund it',
    description:
      'Six questions that separate AI initiatives which reach production from the pilots that quietly stall â€” asked before the budget is committed.',
    category: 'AI & Data',
    audience: 'enterprises',
    author: 'Novel Technologies',
    authorRole: 'Engineering practice',
    published: '2026-07-15',
    words: 1740,
    featured: true,
    excerpt:
      'The pattern is consistent enough to be predictable. A pilot demonstrates well, gets funded, and then spends eighteen months not quite reaching production. The causes are almost always visible before anyone writes code.',
    body: [
      {
        type: 'p',
        text: 'The pattern has become consistent enough to be predictable. A pilot demonstrates well in a controlled setting, secures funding, and then spends the next eighteen months not quite reaching production. Nobody cancels it; it simply stops being mentioned.',
      },
      {
        type: 'p',
        text: 'Having reviewed a good number of these â€” some our own â€” the causes are almost always identifiable before any code is written. These are the six questions we ask in assessment, and the answers we have learned to be sceptical of.',
      },
      {
        type: 'h2',
        id: 'question-one',
        text: '1. What decision does this change, and who makes it today?',
      },
      {
        type: 'p',
        text: 'If a system produces an output that no identified person acts on, it will not survive its first budget review regardless of accuracy. "Improve customer insight" is not a decision. "Route this claim to the right adjuster queue" is.',
      },
      {
        type: 'p',
        text: 'The strongest signal is a named person who currently makes the decision manually. That person can tell you what information they use, what makes a case difficult, and â€” critically â€” what a wrong answer costs. That last point determines almost everything about the design.',
      },
      {
        type: 'p',
        text: 'When the answer is "leadership wants AI in this area", the project is a solution seeking a problem. That happens more than anyone likes to acknowledge, and it is far cheaper to name it in week one than in month twelve.',
      },
      {
        type: 'h2',
        id: 'question-two',
        text: '2. Does the data exist, and is it any good?',
      },
      {
        type: 'p',
        text: 'This is where the largest share of AI projects actually fail, and it is rarely the failure that gets reported. The model performs adequately; the data feeding it does not.',
      },
      {
        type: 'p',
        text: 'Specific things worth checking before committing budget:',
      },
      {
        type: 'ul',
        items: [
          'Does the data contain the outcome you want to predict, historically and labelled?',
          'Is it available at prediction time, or only after the fact? This distinction kills more models than any other.',
          'How consistently has it been captured â€” did the definition or the form change three years ago?',
          'What proportion of the critical fields are null, defaulted, or entered as free text?',
          'Can you legally use it for this purpose, given how it was collected?',
        ],
      },
      {
        type: 'p',
        text: 'The second point deserves emphasis. We have seen models built on features that are only populated after the event being predicted has already occurred. They perform superbly in evaluation and are useless in production. This is common enough to be worth checking explicitly on every project.',
      },
      {
        type: 'callout',
        title: 'A useful heuristic',
        text: 'If nobody can currently produce a reliable report on the thing you want to predict, you are not ready to model it. Reporting is a much lower bar than prediction, and failing it indicates the data foundation is not there.',
      },
      {
        type: 'h2',
        id: 'question-three',
        text: '3. What is the cost of being wrong?',
      },
      {
        type: 'p',
        text: 'This determines the entire architecture, and it is frequently not asked until late.',
      },
      {
        type: 'p',
        text: 'A recommendation engine that suggests a suboptimal product has a low error cost â€” the user ignores it. A system that denies a benefits claim has a high error cost with regulatory and human consequences. These require fundamentally different designs, not the same design with different accuracy thresholds.',
      },
      {
        type: 'p',
        text: 'High error cost implies confidence thresholds, human review paths for uncertain cases, decision audit trails, and the ability to explain any individual outcome. Those requirements should shape the system from the first design session. Retrofitting them is expensive and usually done badly.',
      },
      {
        type: 'p',
        text: 'Some use cases fail this question outright. If the error cost is high and no human review step is acceptable operationally, the correct answer may be that the project should not proceed. That is a legitimate conclusion.',
      },
      {
        type: 'h2',
        id: 'question-four',
        text: '4. Would a simpler approach work?',
      },
      {
        type: 'p',
        text: 'A meaningful share of "AI projects" are correctly solved by a SQL query, a rules engine, or a gradient-boosted model on tabular data. These are cheaper, faster, easier to explain to a regulator, and considerably easier to operate.',
      },
      {
        type: 'p',
        text: 'A reasonable ordering, from simplest:',
      },
      {
        type: 'ol',
        items: [
          'A query or report â€” the answer already exists in the data',
          'Deterministic rules â€” the logic is known and stable',
          'Classical ML â€” structured prediction on tabular data, which is where gradient boosting still dominates',
          'Retrieval over language models â€” unstructured text where the answer exists in documents',
          'Generative systems with tool use â€” genuinely open-ended tasks',
        ],
      },
      {
        type: 'p',
        text: 'Start at the top and move down only when the level above demonstrably fails. Teams that start at the bottom because that is where the interest is spend a lot of money rediscovering that churn prediction is a gradient boosting problem.',
      },
      {
        type: 'h2',
        id: 'question-five',
        text: '5. How will you know if it is working?',
      },
      {
        type: 'p',
        text: 'Build the evaluation set before building the feature. This single practice separates AI systems that improve over time from those that drift silently.',
      },
      {
        type: 'p',
        text: 'A workable evaluation approach needs a fixed set of representative cases with known good answers, including hard and adversarial ones; a scoring method appropriate to the task; the ability to run the whole thing automatically on every change; and production monitoring, because offline evaluation and live behaviour diverge.',
      },
      {
        type: 'p',
        text: 'Without this, quality assessment reduces to someone trying a few examples and forming an impression. That approach cannot detect a change that improves nine cases and breaks one â€” which is exactly the change that reaches production and causes an incident.',
      },
      {
        type: 'quote',
        text: 'If you cannot describe how you would detect a regression, you do not have a system. You have a demonstration.',
      },
      {
        type: 'h2',
        id: 'question-six',
        text: '6. Who operates this in two years?',
      },
      {
        type: 'p',
        text: 'AI systems require more ongoing attention than conventional software, not less. Models drift as the world changes. Providers deprecate versions. Costs move with usage patterns. Retrieval quality degrades as document corpora grow.',
      },
      {
        type: 'p',
        text: 'Before funding, establish who monitors quality in production, who owns retraining, what happens when the provider deprecates the model version you built on, and what the budget looks like at ten times current volume. Token economics that are trivial in a pilot are occasionally alarming at scale.',
      },
      {
        type: 'p',
        text: 'If the answer to all of these is "the vendor", you have a dependency you should price accordingly.',
      },
      {
        type: 'h2',
        id: 'what-this-adds-up-to',
        text: 'What this adds up to',
      },
      {
        type: 'p',
        text: 'None of these questions are about model architecture, and that is the point. The projects that reach production are distinguished by clarity on the decision being changed, honesty about data quality, appropriate design for the error cost, and a plan for operating the result.',
      },
      {
        type: 'p',
        text: 'The technology is genuinely capable and improving quickly. The failures we see are almost never capability failures. They are projects that started without an answer to question one, and everything downstream inherited that ambiguity.',
      },
    ],
    related: ['cloud-certifications-worth-your-time', 'first-technical-role-without-a-cs-degree'],
  },

  // ==========================================================================
  // 3. Cloud certifications
  // ==========================================================================
  {
    slug: 'cloud-certifications-worth-your-time',
    title: 'Which cloud certifications are actually worth your time',
    description:
      'An honest assessment of what cloud certifications do and do not do for your career, and how to choose between them.',
    category: 'Cloud',
    audience: 'individuals',
    author: 'Novel Technologies',
    authorRole: 'Workforce practice',
    published: '2026-05-08',
    words: 1520,
    excerpt:
      'Having reviewed several thousand submissions and sat on both sides of the hiring conversation, the honest answer about certifications is more nuanced than either "they are essential" or "nobody cares".',
    body: [
      {
        type: 'p',
        text: 'Certifications occupy an odd position. Job postings list them, recruiters filter on them, and a substantial number of engineers will tell you they are worthless. Having reviewed several thousand candidate submissions and sat on both sides of the hiring conversation, the honest answer is more nuanced than either position.',
      },
      {
        type: 'h2',
        id: 'what-they-do',
        text: 'What certifications actually do',
      },
      {
        type: 'p',
        text: 'They do three things reliably, and it is worth being precise about them because they are frequently oversold.',
      },
      {
        type: 'p',
        text: 'First, they get you through automated and recruiter screening. This is the largest practical benefit and it is unglamorous. For contract roles in particular, a client requirement often specifies a certification, and without it your submission does not reach a technical reviewer at all.',
      },
      {
        type: 'p',
        text: 'Second, they force breadth. Left alone, most engineers learn the fifteen percent of a platform their current work touches. Certification study forces exposure to services you would not otherwise encounter, and knowing that something exists is often the entire value â€” you cannot choose a tool you have never heard of.',
      },
      {
        type: 'p',
        text: 'Third, at the associate level and above they signal that you completed something structured. Modest, but not nothing, especially for career changers with no employment history in the field.',
      },
      {
        type: 'h2',
        id: 'what-they-dont',
        text: 'What they do not do',
      },
      {
        type: 'p',
        text: 'They do not demonstrate you can build anything. This is where expectations most commonly break. A certification demonstrates recall of platform concepts under exam conditions. It does not demonstrate you have debugged a failing deployment at eleven at night, or made a sensible architectural trade-off under a real budget constraint.',
      },
      {
        type: 'p',
        text: 'Every experienced hiring manager knows this. It is precisely why the technical interview exists, and why a certification with no accompanying practical work is a recognisable pattern that reviewers treat with caution.',
      },
      {
        type: 'callout',
        title: 'The pattern hiring managers notice',
        text: 'Multiple associate-level certifications across three different cloud providers, with no project work in any of them. This reads as exam collection rather than capability, and it is usually a negative signal rather than a neutral one.',
      },
      {
        type: 'h2',
        id: 'which-ones',
        text: 'Choosing between them',
      },
      {
        type: 'p',
        text: 'Choose the provider your target employers actually use, not the one with the largest market share nationally. Regional markets vary considerably â€” some metros are heavily Azure because of enterprise Microsoft relationships, others lean AWS. Fifteen job postings in your actual area will tell you more than any national statistic.',
      },
      {
        type: 'h3',
        id: 'starting-out',
        text: 'If you are starting out',
      },
      {
        type: 'p',
        text: 'Go directly to the associate-level architect or developer certification for your chosen provider. The foundational tier â€” Cloud Practitioner, AZ-900 and equivalents â€” is genuinely useful for non-technical roles in sales, project management or procurement, but for an engineering role it carries little weight and the associate exam is reachable with a few additional weeks of study.',
      },
      {
        type: 'h3',
        id: 'already-working',
        text: 'If you are already working in cloud',
      },
      {
        type: 'p',
        text: 'Professional and specialty certifications are where the return improves. The professional-level architect and DevOps engineer exams are difficult enough that passing them means something, and specialty certifications in security, networking or data map onto genuinely distinct and well-paid roles.',
      },
      {
        type: 'p',
        text: 'Kubernetes certifications deserve particular mention. The CKA and CKAD are performance-based â€” you are given a live cluster and a set of tasks with a time limit. You cannot pass by recognising answers, and reviewers know that. They carry more weight per hour of study than most multiple-choice exams.',
      },
      {
        type: 'h3',
        id: 'diminishing-returns',
        text: 'Where returns diminish',
      },
      {
        type: 'ul',
        items: [
          'A second foundational certification on a different provider â€” repeats effort without adding depth',
          'More than two certifications from the same provider at the same level',
          'Certifications in platforms you have no route to using in the next year',
          'Vendor certifications for products with narrow regional adoption, unless a specific employer requires it',
        ],
      },
      {
        type: 'h2',
        id: 'how-to-study',
        text: 'How to study so it is not wasted',
      },
      {
        type: 'p',
        text: 'The failure mode is passing an exam and retaining nothing. It happens when study consists of practice questions until the pass rate looks safe.',
      },
      {
        type: 'p',
        text: 'What works better: build something small in each major service area as you study it. Not a production system â€” an hour of hands-on work that makes the concept concrete. Deploy a container, configure a load balancer, set up a VPC with private subnets, break the permissions and fix them.',
      },
      {
        type: 'p',
        text: 'This roughly doubles study time and produces the thing certifications otherwise lack: something to talk about in an interview. "I passed the architect exam" is weak. "I passed it, and while studying I built a three-tier deployment where I got the NAT gateway configuration wrong twice â€” here is what I learned about private subnet routing" is a genuine conversation.',
      },
      {
        type: 'h2',
        id: 'renewal',
        text: 'On renewal',
      },
      {
        type: 'p',
        text: 'Most cloud certifications expire in two to three years. Whether to renew depends entirely on whether it is doing work for you. If you are in contract roles where client requirements list it, renew â€” it directly affects which requirements you can be submitted for. If you are permanently employed and your recent project history speaks for itself, an expired certification matters very little.',
      },
      {
        type: 'p',
        text: 'Nobody has ever been rejected from a senior role for an expired certification alongside four years of relevant delivery experience.',
      },
      {
        type: 'h2',
        id: 'the-summary',
        text: 'The short version',
      },
      {
        type: 'p',
        text: 'Get one associate-level certification in the provider your target market uses. Build things while studying for it. Add a professional or specialty certification once you have real experience to attach to it. Then stop, and spend the time on project work instead â€” because past the second certification, that is where the return is.',
      },
    ],
    related: ['evaluating-ai-projects-before-they-start', 'first-technical-role-without-a-cs-degree'],
  },
]

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}

export function postsByCategory(category: string): Post[] {
  if (category === 'All') return posts
  return posts.filter((p) => p.category === category)
}

/** "AI & Data" â†’ "ai-data". Used for the static category routes. */
export function categorySlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, ' ')
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Reverse of `categorySlug`, excluding the synthetic "All" entry. */
export function categoryFromSlug(slug: string): string | undefined {
  return categories
    .filter((c) => c !== 'All')
    .find((c) => categorySlug(c) === slug)
}
