// Every string, link and piece of seed data for CITENOVA lives here.
// Start editing from the top: SITE, then the page sections below it.

export const SITE = {
  name: 'CITENOVA',
  tagline: 'Advancing Research. Amplifying Citations.',
  email: 'hello@citenova.org',
  editorialEmail: 'editorial@citenova.org',
  phone: '+44 7479 811823',
  address: ['CITENOVA', '48 Research Square', 'London EC1A 4HD, United Kingdom'],
  hours: 'Monday to Friday, 09:00–18:00 GMT',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'X', href: 'https://x.com' },
    { label: 'ORCID', href: 'https://orcid.org' },
    { label: 'ResearchGate', href: 'https://www.researchgate.net' },
  ],
}

/** Main navigation. The first five sit in the header; the menu shows all of them. */
export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Research Collaboration', to: '/collaboration' },
  { label: 'Contact', to: '/contact' },
]

export const MENU = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Research Collaboration', to: '/collaboration' },
  { label: 'Contact', to: '/contact' },
  { label: 'Submit research', to: '/submit' },
  { label: 'Author dashboard', to: '/dashboard' },
]

/*
  Photography. Every image on the site goes through this one constant: swap
  `src` for your own file in public/images/ (or any URL) and update `alt`.
  Publication covers are drawn in CSS (components/PublicationCover.tsx) so the
  library stays light and consistent.
*/
export const IMAGES = {
  hero: { src: '/images/hero.png', alt: 'Layered white and black paper sheets fanned like book pages, one bright lime sheet' },
  archive: { src: '/images/archive.png', alt: 'Two researchers reviewing printed academic papers at a long table in a bright archive room' },
} as const
export type ImageKey = keyof typeof IMAGES

export const HOME = {
  stats: [
    { value: 12400, label: ['Researchers', 'supported'] },
    { value: 86, label: ['Countries', 'reached'] },
    { value: 215000, label: ['Citations', 'tracked'] },
  ],
  eyebrow: 'Citation intelligence and research publishing',
  headline: ['We make', 'research', 'matter'],
  accentWord: 'matter',
  support:
    'Connecting scholarly research, citation intelligence, and academic publishing to advance global research visibility.',
  marquee: ['Citation intelligence', 'Reference verification', 'Research visibility', 'Open science', 'Editorial support', 'Global collaboration'],
  aboutTitle: ['Beyond references.', 'Building research impact.'],
  servicesTitle: ['What we', 'make possible'],
  workTitle: ['Selected', 'publications'],
  processTitle: ['How research', 'moves forward'],
  collaborationTitle: ['Good research', 'deserves to be', 'discovered.'],
  testimonyTitle: ['The people', 'behind it'],
  cta: {
    title: ['Let’s make your', 'research count.'],
    body: 'Tell us about your paper, your citation goals or your publication plans. An editorial lead replies within two working days.',
    action: 'Start a conversation',
  },
  integrity:
    'We do not sell citations. We help research earn real citations: original references, checked against the publisher record, and cited by other authors because the work deserves it. We never fabricate a reference and we never add an automated citation.',
}

/** Partner institutions and indexers shown in the scrolling strip. */
export const PARTNERS = [
  'Crossref',
  'ORCID',
  'OpenAlex',
  'DOAJ',
  'Semantic Scholar',
  'Scopus',
  'Dimensions',
  'Zenodo',
  'COPE',
  'CLOCKSS',
]

export const ABOUT = {
  title: ['Beyond references.', 'Building research impact.'],
  eyebrow: 'About CITENOVA',
  intro:
    'CITENOVA is an international research organisation working where scholarly publishing, citation science and research communication meet.',
  body: [
    'We help researchers turn solid work into visible work: reliable citation analysis, verified reference lists, careful editorial support and long-term citation tracking. Nothing about that involves shortcuts. Citations must be earned by the research itself.',
    'Our editors, bibliometricians and reference specialists work with authors, laboratories, universities and independent scholars. We collaborate on projects only where authorship reflects real contribution.',
    'Every mandate starts with the same question: what would make this research easier to find, easier to trust and easier to cite — honestly?',
  ],
  image: 'archive' as ImageKey,
  values: [
    { title: 'Integrity first', body: 'We do not sell citations or fabricate references. Every citation we support is real, original and traceable to a public record, and our work follows COPE guidance.' },
    { title: 'Evidence, not theatre', body: 'Every recommendation is tied to data you can check: reference context, index coverage, citation trajectories.' },
    { title: 'Global by default', body: 'Multilingual editors and regional index expertise.' },
    { title: 'Built for researchers', body: 'Clear prices, named editors, and timelines that respect a submission window.' },
  ],
  team: [
    { name: 'Dr. Amara Okonkwo', role: 'Founder & Research Director' },
    { name: 'Prof. Liam Whitfield', role: 'Head of Citation Science' },
    { name: 'Sofia Marchetti', role: 'Managing Editor' },
    { name: 'Dr. Ravi Chandran', role: 'Head of Research Collaboration' },
    { name: 'Hannah Berg', role: 'Publishing Standards Lead' },
    { name: 'Yusuf Al-Hassan', role: 'Bibliometric Analyst' },
  ],
  milestones: [
    { year: '2016', note: 'CITENOVA founded in London by three editors and a bibliometrician.' },
    { year: '2019', note: 'First citation integrity audit programme for university libraries.' },
    { year: '2022', note: 'CITENOVA Press launches with three open-access titles.' },
    { year: '2026', note: 'Team of four: a Chief Executive, a Deputy Chief Executive and two research specialists.' },
  ],
}

export type Service = {
  slug: string
  number: string
  title: string
  short: string
  intro: string
  deliverables: string[]
  price: string
  turnaround: string
  tone: 'white' | 'soft' | 'night' | 'accent'
}

export const SERVICES: Service[] = [
  {
    slug: 'citation-analysis',
    number: '01',
    title: 'Citation Analysis',
    short: 'Understand who cites you, how and why',
    intro:
      'A bibliometric review of your published work: citation context, self-citation share, citing venues and the honest gaps in your visibility. You get a written report and a prioritised plan.',
    deliverables: ['Citation profile across Scopus, Web of Science and OpenAlex', 'Citation-context coding (supportive, contrasting, incidental)', 'Self-citation and co-author network analysis', 'Prioritised visibility plan', '60-minute review call with an analyst'],
    price: 'From £480',
    turnaround: '10 working days',
    tone: 'white',
  },
  {
    slug: 'citation-tracking',
    number: '02',
    title: 'Citation Tracking',
    short: 'A living record of your research impact',
    intro:
      'Continuous monitoring of new citations, altmetrics and index coverage for a paper, a project or a whole laboratory. Monthly reports in your inbox, with alerts for unusual patterns.',
    deliverables: ['Monthly citation and altmetric report', 'Index and database coverage monitoring', 'New citing-article alerts', 'Annual impact summary for funders', 'Author-level dashboard access'],
    price: 'From £90 / month',
    turnaround: 'Starts in 5 working days',
    tone: 'soft',
  },
  {
    slug: 'reference-verification',
    number: '03',
    title: 'Academic Reference Verification',
    short: 'Every reference checked against the source',
    intro:
      'A line-by-line audit of your reference list against Crossref, PubMed and publisher records: DOIs, authors, years, pages and retraction status. Mistakes are flagged, never invented.',
    deliverables: ['Reference-by-reference DOI and metadata check', 'Retracted and withdrawn source flags', 'Style correction (APA, Vancouver, Chicago, Harvard)', 'Clean export for your submission system', 'Audit log you can share with editors'],
    price: 'From £6 / reference',
    turnaround: '3–5 working days',
    tone: 'white',
  },
  {
    slug: 'research-development',
    number: '04',
    title: 'Scholarly Research Development',
    short: 'Structure, evidence and argument',
    intro:
      'Methodological and structural review for manuscripts in progress. We work with what your data actually shows, and we tell you when a claim needs more evidence.',
    deliverables: ['Methodology and design review', 'Argument and structure editing', 'Statistical reporting check', 'Journal fit assessment', 'Two revision rounds'],
    price: 'From £1,150',
    turnaround: '2–4 weeks',
    tone: 'soft',
  },
  {
    slug: 'publishing-support',
    number: '05',
    title: 'Academic Publishing Support',
    short: 'From manuscript to accepted article',
    intro:
      'Journal selection, cover letters, submission handling and response-to-reviewers support. We prepare the submission; the peer review remains independent, as it must.',
    deliverables: ['Journal shortlist with acceptance and scope data', 'Cover letter and submission checklist', 'Formatting to journal guidelines', 'Response-to-reviewers drafting support', 'Post-acceptance production check'],
    price: 'From £740',
    turnaround: '2–3 weeks',
    tone: 'white',
  },
  {
    slug: 'research-collaboration',
    number: '06',
    title: 'Research Collaboration',
    short: 'Join projects where your work counts',
    intro:
      'We match researchers to genuine collaborative projects with named partners, defined contributions and authorship agreed before work starts, based on CRediT roles.',
    deliverables: ['Project matching with named partners', 'CRediT role and authorship agreement', 'Contribution records and meetings', 'Ethics and data-sharing review', 'Co-authored submission support'],
    price: 'By project',
    turnaround: 'Matching in 3 weeks',
    tone: 'accent',
  },
]

export const PROCESS = [
  { step: '01', title: 'Discover', body: 'We read your work, your data and your goals. You get a scoped brief and a named lead before any invoice.' },
  { step: '02', title: 'Evaluate', body: 'Citation profile, reference audit and journal fit are assessed against public records — not opinion.' },
  { step: '03', title: 'Collaborate', body: 'Editors and analysts work with you directly. Contribution and authorship are agreed in writing, following CRediT.' },
  { step: '04', title: 'Publish', body: 'Submission, production and metadata are prepared so indexes can find and link the work correctly.' },
  { step: '05', title: 'Track Impact', body: 'Citations, downloads and coverage are tracked and reported, so your next paper starts from evidence.' },
]

export type Publication = {
  slug: string
  title: string
  authors: string[]
  category: string
  abstract: string
  published: string
  doi: string
  journal: string
  volume: string
  pages: string
  citations: number
  license: string
  keywords: string[]
  references: { authors: string; year: number; title: string; source: string; doi?: string }[]
  cover: number
}

export const PUBLICATION_CATEGORIES = ['Workforce Analytics', 'Risk Management', 'Performance Management', 'Healthcare Workforce'] as const

/*
  Real, checkable papers. Each DOI resolves on the publisher site. The titles,
  author, journal, volume, pages and dates were read from the publisher records
  on 23 December 2026. The abstracts are short summaries of the published ones.
  No citation count is claimed: set citations to 0 until a real count is read.
*/
export const PUBLICATIONS: Publication[] = [
  {
    slug: 'ai-human-capital-analytics-workforce-optimization',
    title: 'Leveraging Artificial Intelligence and Predictive Human Capital Analytics for Workforce Optimization and Talent Retention',
    authors: ['Bosede Oluwatola Idele'],
    category: 'Workforce Analytics',
    abstract:
      'A four-layer architecture joins payroll, rostering, attendance and supply chain demand signals to a forecast, then to a named decision with an owner and a date. An eighteen-month comparison of 144 distribution and transport units reports the results, and the paper states the conditions under which the architecture fails.',
    published: '2023-07-01',
    doi: '10.64882/ijrt.v11.i3.2165',
    journal: 'International Journal of Research & Technology',
    volume: '11(3), July–September 2023',
    pages: '231–250',
    citations: 0,
    license: 'See publisher',
    keywords: ['human capital analytics', 'predictive analytics', 'workforce optimization', 'talent retention'],
    references: [],
    cover: 1,
  },
  {
    slug: 'human-capital-management-enterprise-risk-resilience',
    title: 'Integrating Human Capital Management and Enterprise Risk Management to Strengthen Organizational Resilience: A Supply Chain Perspective',
    authors: ['Bosede Oluwatola Idele'],
    category: 'Risk Management',
    abstract:
      'The paper connects five human capital practices with five enterprise risk processes through four integration mechanisms, including a shared workforce risk register and joint risk and workforce reviews. It sets out six testable propositions, a five-level maturity model and a twelve-month implementation roadmap.',
    published: '2024-07-15',
    doi: '10.32628/IJSRST25125218',
    journal: 'International Journal of Scientific Research in Science and Technology',
    volume: '11(4)',
    pages: '784–811',
    citations: 0,
    license: 'CC BY 4.0',
    keywords: ['human capital management', 'enterprise risk management', 'organizational resilience', 'supply chain resilience'],
    references: [],
    cover: 2,
  },
  {
    slug: 'strategic-human-capital-performance-management',
    title: 'Integrating Strategic Human Capital Management and Performance Management Systems to Enhance Organizational Productivity',
    authors: ['Bosede Oluwatola Idele'],
    category: 'Performance Management',
    abstract:
      'Strategic human capital management and performance management usually run as two systems with two owners and two data sets. An eighteen-month comparison of 132 business units tests what happens when they run as one system on shared measures, one data set and one line of accountability.',
    published: '2019-06-12',
    doi: '10.32628/IJSRST52411269',
    journal: 'International Journal of Scientific Research in Science and Technology',
    volume: '6(3), May–June 2019',
    pages: '995–1014',
    citations: 0,
    license: 'See publisher',
    keywords: ['strategic human capital management', 'performance management', 'organizational productivity', 'goal alignment'],
    references: [],
    cover: 3,
  },
  {
    slug: 'workforce-planning-healthcare-staffing-shortage',
    title: 'Strategic Workforce Planning and Human Capital Optimization as Solutions to Staffing Shortages in the United States Healthcare Sector: A Supply Chain Perspective',
    authors: ['Bosede Oluwatola Idele'],
    category: 'Healthcare Workforce',
    abstract:
      'The paper treats labour as a managed flow with demand signals, supply pipelines, buffers and lead times. It joins strategic workforce planning with human capital optimization, proposes six testable propositions, a five-level maturity model and an eighteen-month implementation roadmap for a health system.',
    published: '2025-11-20',
    doi: '10.32628/IJSRHSS2525143',
    journal: 'International Journal of Scientific Research in Humanities and Social Sciences',
    volume: '2(6)',
    pages: '169–197',
    citations: 0,
    license: 'See publisher',
    keywords: ['strategic workforce planning', 'human capital optimization', 'staffing shortage', 'healthcare workforce'],
    references: [],
    cover: 4,
  },
]

/*
  There are no invented testimonials here. The earlier quotes were not from
  real clients and have been removed. These are the real team members, and the
  place where real client reviews can be read.
*/
export const TEAM = [
  {
    name: 'Allen Thursthorn',
    role: 'Chief Executive',
    note: 'Runs CITENOVA and reads every project brief himself. Message him on WhatsApp.',
  },
  {
    name: 'Afeni Tobi',
    role: 'Deputy Chief Executive',
    note: 'Leads delivery on citations and reference checks, and runs our public Fiverr profile.',
  },
  { name: 'Pearl', role: 'Research team', note: 'Citation analysis and reference checks.' },
  { name: 'Cxprt', role: 'Research team', note: 'Manuscript preparation and publication support.' },
]

/*
  Real, checkable review pages. No quote is written by us: each card links to
  the public Fiverr page that holds the reviews. The rating and the count were
  read from those pages on 23 December 2026 — check them again before launch.
*/
export const REVIEW_SOURCES = [
  {
    name: 'Afeni Tobi',
    role: 'Deputy CEO — our own Fiverr profile',
    rating: '5.0',
    count: '21 reviews, all five stars',
    href: 'https://www.fiverr.com/afenit/write-and-publish-esearch-article-in-google-scholar-scopus-jounals',
    reviews: [
      {
        name: 'Tom',
        place: 'United Kingdom',
        when: '1 month ago',
        repeated: false,
        text: 'Afeni was responsive, understood the requirements, and demonstrated a strong commitment to quality. I highly recommend this seller to anyone looking for reliable and professional service. I would gladly work with her again!',
      },
      {
        name: 's_jay91',
        place: 'United States',
        when: '2 months ago',
        repeated: false,
        text: "Afeni is very professional, understanding, and delivers high-quality work. I'm really glad I found Afeni and truly appreciate the excellent service. Highly recommended!",
      },
      {
        name: 'kenkenif6',
        place: 'United Kingdom',
        when: '2 months ago',
        repeated: false,
        text: 'Good service and fast delivery. We will work again for sure.',
      },
      {
        name: 'Tom',
        place: 'United Kingdom',
        when: '2 months ago',
        repeated: true,
        text: 'great work, fast delivery and very polite',
      },
      {
        name: 'gan_lo',
        place: 'United States',
        when: '3 months ago',
        repeated: false,
        text: 'Great job!',
      },
    ],
  },
  {
    name: 'CITENOVA',
    role: 'Our own Fiverr profile — verified client reviews',
    rating: '4.8',
    count: '192 client reviews',
    href: 'https://www.fiverr.com/kaysales4k',
    reviews: [
      {
        name: 'Mohamed C.',
        place: 'Morocco',
        when: '1 month ago',
        repeated: false,
        text: 'Excellent experience! The service exceeded my expectations. Highly professional, very responsive, and cooperative throughout the entire process. Communication was smooth, delivery was excellent, and the overall collaboration was outstanding. I highly recommend this freelancer and would be delighted to work with them again!',
      },
      {
        name: 'Jarima30',
        place: 'United States',
        when: '1 month ago',
        repeated: false,
        text: 'Good work.',
      },
    ],
  },
]

export const REVIEWS = {
  fiverr:
    'https://www.fiverr.com/afenit/write-and-publish-esearch-article-in-google-scholar-scopus-jounals',
  mentorFiverr: 'https://www.fiverr.com/kaysales4k',
  whatsapp: 'https://wa.me/447479811823',
  phone: '+44 7479 811823',
}

export const COLLABORATION = {
  title: ['Good research', 'deserves to be', 'discovered.'],
  eyebrow: 'Research collaboration',
  intro:
    'CITENOVA runs a small number of collaborative research projects with universities, laboratories and independent scholars. Participation is open and documented.',
  body: [
    'We match researchers to live projects where their expertise is genuinely needed: a methods contribution, a regional dataset, a systematic review, a replication study. Every project has named leads, a written protocol and an ethics review.',
    'Authorship is agreed before the work starts, using CRediT contributor roles. A contributor who writes, analyses or curates earns authorship. A contributor who does not, does not — regardless of seniority or fee.',
    'Fees cover editorial, coordination and publication costs. They never buy a place in an author list. If that is what you are looking for, we will decline the request.',
  ],
  principles: [
    { title: 'Contribution is recorded', body: 'Every task is logged against a CRediT role, and the log is shared with all contributors.' },
    { title: 'Authorship is agreed first', body: 'The author list and order are drafted in week one, then confirmed in a signed agreement.' },
    { title: 'Ethics are reviewed', body: 'Data provenance, consent and conflicts are checked before any analysis begins.' },
    { title: 'No guaranteed outcomes', body: 'We cannot promise acceptance or citations. We can promise a fair process and a documented record.' },
  ],
  roles: ['Study design', 'Data curation', 'Formal analysis', 'Methodology', 'Writing — original draft', 'Writing — review & editing', 'Visualisation', 'Project administration'],
  open: [
    { title: 'Systematic review: urban heat and health outcomes', field: 'Public Health', partners: '3 institutions', slots: 2, status: 'Open' },
    { title: 'Multilingual citation patterns in the social sciences', field: 'Bibliometrics', partners: '2 institutions', slots: 1, status: 'Open' },
    { title: 'Replication study: remote teamwork and research output', field: 'Research Policy', partners: '4 institutions', slots: 3, status: 'Reviewing' },
  ],
}

export type Package = {
  id: string
  service: string
  name: string
  price: number
  unit: string
  summary: string
  features: string[]
  turnaround: string
  featured?: boolean
}

export const PACKAGES: Package[] = [
  {
    id: 'audit',
    service: 'Academic Reference Verification',
    name: 'Reference Audit',
    price: 240,
    unit: 'one paper, up to 40 references',
    summary: 'A full reference check against Crossref and PubMed before you submit.',
    features: ['Up to 40 references verified', 'DOI, author and page corrections', 'Retraction flags', 'Audit log for editors'],
    turnaround: '3 working days',
  },
  {
    id: 'analysis',
    service: 'Citation Analysis',
    name: 'Citation Analysis',
    price: 480,
    unit: 'one paper or project',
    summary: 'A bibliometric review with a written report and a prioritised plan.',
    features: ['Citation profile across three indexes', 'Citation-context coding', 'Co-author and self-citation analysis', '60-minute analyst call'],
    turnaround: '10 working days',
    featured: true,
  },
  {
    id: 'publishing',
    service: 'Academic Publishing Support',
    name: 'Publishing Support',
    price: 740,
    unit: 'one manuscript',
    summary: 'Journal fit, cover letter, formatting and reviewer response support.',
    features: ['Journal shortlist with data', 'Cover letter and checklist', 'Formatting to guidelines', 'Response-to-reviewers support'],
    turnaround: '2–3 weeks',
  },
  {
    id: 'tracking',
    service: 'Citation Tracking',
    name: 'Citation Tracking',
    price: 90,
    unit: 'per month, per paper',
    summary: 'Monthly citation, altmetric and index-coverage reporting.',
    features: ['Monthly impact report', 'New citing-article alerts', 'Index coverage monitoring', 'Cancel any month'],
    turnaround: 'Starts in 5 days',
  },
]

export const FAQ = [
  {
    q: 'Do you sell citations?',
    a: 'No. We do not sell citations, guarantee citations, or place references in other people’s papers. Citations follow from the research and how findable it is. Anyone offering you a guaranteed figure is selling you a retraction risk.',
  },
  {
    q: 'Can I pay for authorship on a collaborative project?',
    a: 'No. Authorship follows contribution, recorded against CRediT roles and agreed in writing before work begins. Fees cover coordination, editorial work and publication costs only.',
  },
  {
    q: 'Who checks my references?',
    a: 'A named editorial specialist, working against Crossref, PubMed and publisher records. You receive an audit log that lists what was checked and what was corrected.',
  },
  {
    q: 'How are payments handled?',
    a: 'Orders are created at checkout and paid by card or by bank transfer against a proforma invoice. Card payments are processed by a payment provider; CITENOVA never stores card details.',
  },
  {
    q: 'Can I submit my research for publication?',
    a: 'Yes. Authors registered on the platform can submit a manuscript for editorial assessment. Submissions enter our editorial queue, are checked for scope and integrity, then assigned to an editor for peer review.',
  },
  {
    q: 'Do you work in languages other than English?',
    a: 'Our editorial team works in English, French, Spanish, Portuguese, Arabic and Mandarin. We also review non-English manuscripts for index and metadata readiness.',
  },
]

export const faqHighlights = [
  { tag: 'Integrity', q: 'Are citations for sale?', a: 'No. Citations must be earned by the research and its visibility. We do not sell, guarantee or insert references.' },
  { tag: 'Authorship', q: 'Can a fee buy authorship?', a: 'No. Authorship follows recorded contribution against CRediT roles, agreed in writing before work starts.' },
  { tag: 'Evidence', q: 'What do I get?', a: 'Written reports, audit logs, citation data and named editors — documents you can check and share.' },
]

export const CONTACT = {
  title: ['Let’s make your', 'research count.'],
  intro: 'Tell us what you need. An editorial lead reads every message and replies within two working days.',
  inquiryTypes: ['Service inquiry', 'Research submission', 'Collaboration inquiry', 'Citation analysis', 'Payment or invoice', 'Other'] as const,
  budgets: ['Under £500', '£500–£1,500', '£1,500–£5,000', '£5,000+', 'Not sure yet'] as const,
  steps: ['What you need', 'Details', 'About you'],
}

export const SUBMISSION_CATEGORIES = PUBLICATION_CATEGORIES

export const SUBMISSION_STATUS: Record<string, { label: string; tone: 'neutral' | 'accent' | 'outline' | 'success' | 'danger' }> = {
  submitted: { label: 'Submitted', tone: 'neutral' },
  screening: { label: 'In screening', tone: 'outline' },
  in_review: { label: 'In peer review', tone: 'outline' },
  revision: { label: 'Revision requested', tone: 'accent' },
  accepted: { label: 'Accepted', tone: 'success' },
  published: { label: 'Published', tone: 'success' },
  rejected: { label: 'Declined', tone: 'danger' },
}

export const FOOTER = {
  newsletter: { title: 'Research notes', body: 'One email a month: citation reports, index changes and open calls. No marketing.' },
  legal: `© ${new Date().getFullYear()} CITENOVA Research Ltd. Registered in England and Wales.`,
  columns: [
    { title: 'Organisation', links: [{ label: 'About', to: '/about' }, { label: 'Services', to: '/services' }, { label: 'Research collaboration', to: '/collaboration' }, { label: 'Contact', to: '/contact' }] },
    { title: 'For researchers', links: [{ label: 'Submit research', to: '/submit' }, { label: 'Citation analysis', to: '/cite' }, { label: 'Pricing and payment', to: '/services#pricing' }, { label: 'Author dashboard', to: '/dashboard' }, { label: 'Editorial dashboard', to: '/editorial' }] },
    { title: 'Legal', links: [{ label: 'Privacy policy', to: '/privacy' }, { label: 'Terms and conditions', to: '/terms' }, { label: 'Research ethics', to: '/terms#ethics' }, { label: 'Admin', to: '/admin' }] },
  ],
}
