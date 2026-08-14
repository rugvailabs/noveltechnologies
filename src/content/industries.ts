import type { IconName } from '@/components/ui/Icon'

export type Industry = {
  slug: string
  name: string
  icon: IconName
  summary: string
  /** The pressure the sector is actually under — sets up why we're relevant. */
  context: string
  challenges: string[]
  /** How our services apply here, in this sector's language. */
  capabilities: string[]
  /** Regulatory and compliance regimes we work within. */
  compliance: string[]
  /** Illustrative engagement — marked as representative, not a named client. */
  example: {
    title: string
    detail: string
    result: string
  }
  /** Service slugs most relevant to this sector. */
  services: string[]
}

export const industries: Industry[] = [
  {
    slug: 'banking-financial-services',
    name: 'Banking & Financial Services',
    icon: 'bank',
    summary:
      'Core modernisation, regulatory reporting and fraud analytics for institutions where downtime and error are both expensive.',
    context:
      'Banks and credit unions are carrying decades of accumulated systems while competing against products built in the last three years. The constraint is rarely ambition — it is that changing a core system safely, under regulatory scrutiny, is genuinely hard.',
    challenges: [
      'Core banking platforms too risky to change and too costly to keep',
      'Regulatory reporting assembled manually across disconnected systems',
      'Fraud and AML detection generating unmanageable false-positive volumes',
      'Digital channels bolted onto systems of record rather than integrated',
      'Audit requirements that make change slow even when it is necessary',
    ],
    capabilities: [
      'Incremental core modernisation using strangler patterns and parallel run',
      'Regulatory reporting pipelines with full lineage from source to submission',
      'Fraud and AML models tuned for precision alongside recall',
      'API layers exposing core capabilities to digital channels safely',
      'Evidence-generating pipelines that make audit a report rather than a project',
    ],
    compliance: ['SOX', 'PCI DSS', 'GLBA', 'BSA/AML', 'FFIEC guidance', 'SOC 2'],
    example: {
      title: 'Regulatory reporting consolidation',
      detail:
        'A regional institution assembling quarterly regulatory submissions across eleven source systems, largely by hand, with a five-week close cycle and recurring restatement risk.',
      result:
        'Consolidated pipeline with tested transformations and source-to-submission lineage. Close cycle reduced to eight days, with every figure traceable to its origin record.',
    },
    services: ['data-ai-analytics', 'digital-transformation', 'it-consulting'],
  },
  {
    slug: 'healthcare-life-sciences',
    name: 'Healthcare & Life Sciences',
    icon: 'health',
    summary:
      'Interoperability, clinical data platforms and compliant AI for providers, payers and life sciences organisations.',
    context:
      'Healthcare data is simultaneously abundant and unusable — trapped in formats and systems that were never designed to talk to each other, under privacy rules that punish carelessness severely and correctly.',
    challenges: [
      'Patient data fragmented across EHR, imaging, lab and claims systems',
      'Interoperability mandates requiring FHIR APIs over legacy interfaces',
      'Prior authorisation and claims processes that are still substantially manual',
      'Clinical AI ambitions constrained by validation and governance requirements',
      'PHI handling obligations that make ordinary integration work high-stakes',
    ],
    capabilities: [
      'FHIR and HL7 interoperability layers over existing clinical systems',
      'Clinical and claims data platforms with de-identification built in',
      'Document and prior-authorisation automation with human review paths',
      'Clinical decision support with validation protocols and audit trails',
      'HIPAA-aligned architecture, access control and retention design',
    ],
    compliance: ['HIPAA', 'HITECH', 'FDA 21 CFR Part 11', 'HITRUST', '21st Century Cures Act'],
    example: {
      title: 'Prior authorisation triage',
      detail:
        'A payer processing prior-authorisation requests arriving as faxes, portal uploads and structured feeds, with clinical staff spending most of their time on extraction rather than judgement.',
      result:
        'Document processing pipeline extracting structured data with confidence scoring; low-confidence cases route to clinical review. Median turnaround reduced from days to hours, with every automated decision auditable.',
    },
    services: ['data-ai-analytics', 'enterprise-software-development', 'digital-transformation'],
  },
  {
    slug: 'retail-ecommerce',
    name: 'Retail & E-commerce',
    icon: 'cart',
    summary:
      'Commerce platforms, inventory accuracy and demand forecasting for retailers operating across channels.',
    context:
      'Retail runs on margins thin enough that inventory accuracy and forecast quality are not analytics projects — they are the business. Most retailers have the data; few have it in a state they can act on within the hour.',
    challenges: [
      'Inventory positions differing between store, warehouse and online systems',
      'Forecasting that misses seasonality, promotion effects and local variation',
      'Commerce platforms that cannot absorb peak traffic without over-provisioning',
      'Customer data split across loyalty, transaction and marketing systems',
      'Fulfilment logic unable to optimise across a mixed store and DC network',
    ],
    capabilities: [
      'Real-time inventory visibility across channels and locations',
      'Demand forecasting at SKU and location granularity',
      'Commerce platform engineering built for peak elasticity',
      'Customer data unification with identity resolution',
      'Order orchestration and fulfilment optimisation',
    ],
    compliance: ['PCI DSS', 'CCPA/CPRA', 'GDPR', 'ADA/WCAG 2.2 AA'],
    example: {
      title: 'Peak-season platform resilience',
      detail:
        'A multi-channel retailer over-provisioning infrastructure year-round to survive a six-week peak, while still degrading under promotional traffic spikes.',
      result:
        'Re-architected to elastic services with load-tested autoscaling and graceful degradation paths. Peak handled without incident; off-peak infrastructure cost reduced by roughly a third.',
    },
    services: ['cloud-infrastructure', 'data-ai-analytics', 'enterprise-software-development'],
  },
  {
    slug: 'manufacturing-industrial',
    name: 'Manufacturing & Industrial',
    icon: 'factory',
    summary:
      'OT/IT convergence, predictive maintenance and production analytics for plants and industrial operations.',
    context:
      'Plant floors generate enormous quantities of data that never reaches anyone who could act on it. The gap is rarely sensors — it is that operational technology and business systems were built in different decades under different assumptions.',
    challenges: [
      'Machine data trapped in historians and never reaching business systems',
      'Maintenance run on fixed schedules rather than actual condition',
      'Quality issues detected at inspection instead of at the point of cause',
      'ERP and MES systems holding inconsistent views of the same production',
      'OT security constraints that make ordinary integration approaches unsafe',
    ],
    capabilities: [
      'OT/IT integration architecture with appropriate network segmentation',
      'Predictive maintenance models built on sensor and failure history',
      'Production and OEE analytics available to plant leadership in real time',
      'Computer vision for in-line quality inspection',
      'Supply chain visibility across suppliers and logistics partners',
    ],
    compliance: ['IEC 62443', 'NIST CSF', 'ISO 9001', 'ITAR (where applicable)'],
    example: {
      title: 'Condition-based maintenance',
      detail:
        'A manufacturer replacing components on fixed intervals — discarding serviceable parts while still experiencing unplanned failures between scheduled services.',
      result:
        'Sensor pipeline and failure models producing condition-based scheduling on the highest-cost asset classes. Unplanned downtime materially reduced and parts consumption fell against the fixed-interval baseline.',
    },
    services: ['data-ai-analytics', 'digital-transformation', 'cloud-infrastructure'],
  },
  {
    slug: 'insurance',
    name: 'Insurance',
    icon: 'shield',
    summary:
      'Claims automation, underwriting analytics and policy platform modernisation for carriers and brokers.',
    context:
      'Insurance is a document-and-decision business, which makes it unusually well suited to automation — and unusually exposed when that automation is opaque. Explainability is not optional in a regulated pricing decision.',
    challenges: [
      'Claims intake dominated by unstructured documents and manual keying',
      'Policy administration systems that make product changes take quarters',
      'Underwriting models that regulators require to be explainable',
      'Fraud detection generating alert volumes investigators cannot clear',
      'Broker and customer portals disconnected from core systems',
    ],
    capabilities: [
      'Document processing for claims intake with confidence-based routing',
      'Underwriting analytics using interpretable models by design',
      'Incremental policy administration modernisation',
      'Fraud detection tuned to investigator capacity, not just detection rate',
      'Portal development integrated with systems of record',
    ],
    compliance: ['NAIC model laws', 'State DOI requirements', 'SOC 2', 'GLBA'],
    example: {
      title: 'Claims intake automation',
      detail:
        'A carrier receiving first-notice-of-loss across phone, email, PDF and portal, with adjusters spending the first hour of each claim on data entry.',
      result:
        'Unified intake with structured extraction and confidence thresholds; uncertain fields route to human review. Adjuster time shifted decisively from entry toward assessment.',
    },
    services: ['data-ai-analytics', 'enterprise-software-development', 'digital-transformation'],
  },
  {
    slug: 'energy-utilities',
    name: 'Energy & Utilities',
    icon: 'bolt',
    summary:
      'Grid analytics, asset management and field operations for utilities and energy operators.',
    context:
      'Utilities are absorbing distributed generation, electrification and ageing infrastructure at the same time, with reliability obligations that leave very little room for experimentation on live systems.',
    challenges: [
      'Meter data arriving at volumes existing systems were never sized for',
      'Ageing assets needing prioritisation under constrained capital budgets',
      'Outage prediction and response still substantially reactive',
      'Field crews working from paper or disconnected mobile tools',
      'Regulatory reporting assembled manually across operational systems',
    ],
    capabilities: [
      'AMI data platforms built for meter-interval volumes',
      'Asset health scoring and capital prioritisation models',
      'Outage prediction using weather, load and asset condition signals',
      'Offline-capable field mobility applications',
      'Automated regulatory and reliability reporting',
    ],
    compliance: ['NERC CIP', 'FERC requirements', 'State PUC reporting', 'NIST CSF'],
    example: {
      title: 'Asset prioritisation under a fixed budget',
      detail:
        'A utility allocating replacement capital largely by asset age, with no consolidated view of condition, criticality or consequence of failure.',
      result:
        'Asset health model combining condition, load and failure consequence, producing a ranked replacement plan. Capital redirected toward assets whose failure carried the highest customer impact.',
    },
    services: ['data-ai-analytics', 'cloud-infrastructure', 'it-consulting'],
  },
  {
    slug: 'logistics-transportation',
    name: 'Logistics & Transportation',
    icon: 'truck',
    summary:
      'Route optimisation, fleet telematics and supply chain visibility for carriers and logistics operators.',
    context:
      'Margins in logistics are made and lost in routing, utilisation and exception handling. The operational data exists — the difficulty is acting on it inside the window where action still changes the outcome.',
    challenges: [
      'Routing decisions made on static assumptions rather than live conditions',
      'Fleet telematics collected but not connected to dispatch decisions',
      'Shipment visibility fragmented across carriers and partners',
      'Warehouse systems isolated from transport planning',
      'Exception handling that depends on individual dispatcher knowledge',
    ],
    capabilities: [
      'Route optimisation incorporating live traffic, capacity and constraints',
      'Telematics pipelines feeding dispatch and maintenance decisions',
      'Multi-party shipment visibility with partner integration',
      'Warehouse and transport system integration',
      'Exception detection with recommended actions surfaced to dispatchers',
    ],
    compliance: ['DOT/FMCSA', 'C-TPAT', 'Hazmat regulations', 'SOC 2'],
    example: {
      title: 'Dispatch exception handling',
      detail:
        'A regional carrier where delay exceptions surfaced only when a customer called, and resolution depended on which dispatcher happened to own the lane.',
      result:
        'Live exception detection against planned schedules with recommended recovery actions. Exceptions surfaced ahead of customer contact, and resolution consistency stopped depending on individual tenure.',
    },
    services: ['data-ai-analytics', 'enterprise-software-development', 'cloud-infrastructure'],
  },
  {
    slug: 'public-sector-education',
    name: 'Public Sector & Education',
    icon: 'building',
    summary:
      'Citizen services, accessibility compliance and system modernisation for government and education institutions.',
    context:
      'Public institutions carry an accessibility and equity obligation that commercial organisations often treat as optional. Systems here must work for everyone, on old devices and slow connections, under procurement rules that shape what is buildable.',
    challenges: [
      'Citizen-facing services built on systems from a different era of the web',
      'Accessibility obligations under Section 508 and WCAG that are frequently unmet',
      'Procurement cycles that make large fixed-scope programmes risky',
      'Data siloed across departments with no lawful sharing mechanism',
      'Legacy systems in languages the remaining workforce cannot maintain',
    ],
    capabilities: [
      'Accessible citizen services verified against WCAG 2.2 AA with assistive technology',
      'Legacy modernisation phased to fit procurement and budget cycles',
      'Cross-department integration with appropriate governance',
      'Student information and case management system modernisation',
      'Documentation and enablement for internal teams who will maintain the result',
    ],
    compliance: ['Section 508', 'WCAG 2.2 AA', 'FERPA', 'StateRAMP/FedRAMP', 'NIST 800-53'],
    example: {
      title: 'Accessible service redesign',
      detail:
        'A public agency whose primary benefits application failed screen-reader navigation and was effectively unusable on older mobile devices — precisely the population it served.',
      result:
        'Rebuilt to WCAG 2.2 AA, tested with screen-reader users rather than only automated tooling, and optimised for low-bandwidth devices. Application completion rate rose most among mobile users.',
    },
    services: ['digital-transformation', 'enterprise-software-development', 'it-consulting'],
  },
]

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug)
}
