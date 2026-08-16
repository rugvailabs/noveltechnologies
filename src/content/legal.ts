/**
 * Legal page content.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * NOT LEGAL ADVICE. This is a structurally complete, plain-English starting
 * point covering the disclosures a US-based training and consulting business
 * typically needs. It has not been reviewed by a lawyer and does not account
 * for your specific data flows, sub-processors, state-law obligations or
 * contractual commitments. Have counsel review and adapt both documents
 * before launch.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type LegalSection = {
  id: string
  heading: string
  paragraphs?: string[]
  list?: string[]
}

/**
 * Bumped when the substance changes, not when wording is tidied. Terms were
 * amended on this date to remove a placement-support commitment the business
 * no longer offers, and two accuracy clauses that disclaimed published outcome
 * figures and composite case examples the site no longer carries.
 */
export const legalUpdated = '2026-08-16'

export const privacySections: LegalSection[] = [
  {
    id: 'overview',
    heading: 'Overview',
    paragraphs: [
      'This policy explains what personal information Novel Technologies LLC collects, why we collect it, how we use it, and the choices you have. It applies to this website and to the training, consulting and staffing services we provide.',
      'We collect the minimum we need to deliver a service or answer an enquiry. We do not sell personal information, and we do not share it with advertising networks.',
    ],
  },
  {
    id: 'information-we-collect',
    heading: 'Information we collect',
    paragraphs: [
      'We collect information you give us directly, and a limited amount of technical information collected automatically when you use the site.',
    ],
    list: [
      'Contact details you submit — name, email address, telephone number, organisation and the content of your message',
      'Application and enrolment information — background, work authorisation status, résumé and assessment results, where you apply to a programme or role',
      'Engagement information — the business contact details and project details necessary to deliver a client engagement',
      'Technical information — IP address, browser type, pages visited and referring page, collected in server logs',
      'Communications — records of correspondence with us, so we can maintain continuity of service',
    ],
  },
  {
    id: 'how-we-use-it',
    heading: 'How we use information',
    list: [
      'To respond to enquiries and provide the services you have asked for',
      'To assess applications to our training programmes and to open roles',
      'To represent candidates to prospective employers, with their knowledge and agreement',
      'To administer contracts, invoicing and payroll obligations',
      'To maintain the security and reliability of our systems',
      'To meet legal, tax, regulatory and audit obligations',
      'To improve our services, using aggregated information that does not identify individuals',
    ],
  },
  {
    id: 'candidate-information',
    heading: 'Candidate and participant information',
    paragraphs: [
      'If you apply to a training programme or ask us to represent you for a role, we handle your information with specific commitments.',
    ],
    list: [
      'We do not submit your details to any employer without telling you which employer and obtaining your agreement first',
      'We disclose to prospective employers when a candidate has completed one of our training programmes',
      'We do not charge candidates any fee for placement services',
      'You may ask us to stop representing you at any time, and we will cease new submissions immediately',
      'We retain application records for the period described below so we can contact you about suitable future opportunities, unless you ask us not to',
    ],
  },
  {
    id: 'sharing',
    heading: 'When we share information',
    paragraphs: [
      'We share personal information only in the circumstances below, and only to the extent necessary.',
    ],
    list: [
      'With prospective employers, where you have asked us to represent you and agreed to the specific submission',
      'With service providers who process information on our behalf — hosting, email delivery, applicant tracking, payroll and accounting — under contracts requiring them to protect it',
      'With client organisations, where necessary to deliver a contracted engagement',
      'Where required by law, regulation, subpoena or other legal process',
      'In connection with a merger, acquisition or sale of assets, subject to the acquirer honouring this policy',
    ],
  },
  {
    id: 'cookies',
    heading: 'Cookies and analytics',
    paragraphs: [
      'This website uses only cookies that are strictly necessary for the site to function. We do not use advertising cookies or third-party tracking pixels, and we do not build advertising profiles.',
      'If we introduce analytics in future, we will update this policy and, where required, request consent before any non-essential cookie is set.',
    ],
  },
  {
    id: 'retention',
    heading: 'How long we keep information',
    list: [
      'Enquiry correspondence — 24 months from the last contact',
      'Candidate and application records — 36 months from the last activity, or until you ask us to delete them',
      'Engagement and contract records — 7 years, to meet tax, audit and professional obligations',
      'Server logs — 90 days',
    ],
  },
  {
    id: 'your-rights',
    heading: 'Your rights and choices',
    paragraphs: [
      'Depending on where you live, you may have rights to access, correct, delete, or obtain a portable copy of your personal information, and to object to or restrict certain processing. Residents of California, Colorado, Connecticut, Texas, Virginia and other states with comprehensive privacy laws have specific statutory rights.',
      'We honour these requests regardless of where you live. To make a request, email us using the details below. We will verify your identity before acting and respond within the period required by applicable law — normally within 45 days.',
      'We do not sell or share personal information for cross-context behavioural advertising, so there is nothing to opt out of in that respect. We will not discriminate against you for exercising any privacy right.',
    ],
  },
  {
    id: 'security',
    heading: 'Security',
    paragraphs: [
      'We use encryption in transit, access controls limiting information to staff who need it, logging and monitoring, and regular review of our security posture. No system is perfectly secure, and we will notify affected individuals and regulators of any breach as required by law.',
    ],
  },
  {
    id: 'children',
    heading: "Children's privacy",
    paragraphs: [
      'Our services are intended for adults. We do not knowingly collect personal information from anyone under 16. If you believe a child has provided us with information, contact us and we will delete it.',
    ],
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    paragraphs: [
      'We will post any changes on this page and update the date shown above. Where changes are material, we will provide additional notice — by email where we hold your address for that purpose.',
    ],
  },
]

export const termsSections: LegalSection[] = [
  {
    id: 'agreement',
    heading: 'Agreement to these terms',
    paragraphs: [
      'These terms govern your use of the Novel Technologies website. By using the site you agree to them. If you do not agree, please do not use the site.',
      'Separate written agreements govern our training programmes, consulting engagements and staffing services. Where a signed agreement conflicts with these terms, the signed agreement takes precedence for that service.',
    ],
  },
  {
    id: 'use-of-site',
    heading: 'Permitted use',
    paragraphs: [
      'You may use this site for lawful purposes, to learn about our services and to contact us. You agree not to:',
    ],
    list: [
      'Use the site in a way that breaches any applicable law or regulation',
      'Attempt to gain unauthorised access to any part of the site or its infrastructure',
      'Introduce malicious code, or interfere with the operation of the site',
      'Scrape or systematically extract content for commercial purposes without written permission',
      'Misrepresent your identity or affiliation when contacting us',
    ],
  },
  {
    id: 'intellectual-property',
    heading: 'Intellectual property',
    paragraphs: [
      'The content of this site — text, design, graphics, logos and code — is owned by Novel Technologies LLC or its licensors and is protected by copyright and trademark law. You may view and print pages for your own reference. You may not republish, sell or redistribute site content without written permission.',
      'This does not affect ownership of work we deliver under an engagement. Where we build software for a client, ownership of that work transfers to the client as set out in the engagement agreement — source, documentation and intellectual property.',
    ],
  },
  {
    id: 'information-accuracy',
    heading: 'Accuracy of information',
    paragraphs: [
      'We make a genuine effort to keep this site accurate and current, including programme details and pricing indications. Content is provided for general information and may change without notice.',
      'Where this site describes durations, formats, cohort sizes or scope, those describe what we offer and are not commitments to any individual outcome. Hiring outcomes in particular depend on market conditions, individual performance and factors outside our control.',
    ],
  },
  {
    id: 'no-guarantee',
    heading: 'No guarantee of employment',
    paragraphs: [
      'Our training programmes do not include job placement, interview coaching or résumé services. We do not guarantee employment, a particular salary, or any hiring outcome. Any statement to the contrary, from any source, is not authorised by us.',
    ],
  },
  {
    id: 'third-party-links',
    heading: 'Third-party links',
    paragraphs: [
      'This site may link to third-party websites. We do not control them and are not responsible for their content, accuracy or privacy practices. A link is not an endorsement.',
    ],
  },
  {
    id: 'disclaimers',
    heading: 'Disclaimers',
    paragraphs: [
      'This site is provided "as is" and "as available" without warranties of any kind, express or implied, including implied warranties of merchantability, fitness for a particular purpose and non-infringement. We do not warrant that the site will be uninterrupted, error-free or free of harmful components.',
      'Nothing on this site constitutes professional, legal, financial or career advice. Engagement-specific advice is provided only under a written agreement.',
    ],
  },
  {
    id: 'liability',
    heading: 'Limitation of liability',
    paragraphs: [
      'To the fullest extent permitted by law, Novel Technologies LLC and its officers, employees and agents will not be liable for any indirect, incidental, special, consequential or punitive damages, or any loss of profits, revenue, data or goodwill, arising from your use of this site.',
      'Some jurisdictions do not allow the exclusion of certain warranties or the limitation of certain liabilities, so some of the above may not apply to you.',
    ],
  },
  {
    id: 'indemnity',
    heading: 'Indemnity',
    paragraphs: [
      'You agree to indemnify Novel Technologies LLC against claims, losses and reasonable legal costs arising from your misuse of this site or your breach of these terms.',
    ],
  },
  {
    id: 'governing-law',
    heading: 'Governing law',
    paragraphs: [
      'These terms are governed by the laws of the State of Texas, without regard to its conflict-of-law rules. The state and federal courts located in Dallas County, Texas have exclusive jurisdiction over any dispute arising from these terms or your use of this site.',
    ],
  },
  {
    id: 'changes-to-terms',
    heading: 'Changes to these terms',
    paragraphs: [
      'We may update these terms from time to time. Changes take effect when posted on this page with a revised date. Continued use of the site after a change constitutes acceptance of the revised terms.',
    ],
  },
]
