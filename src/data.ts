// Every string, link and piece of seed data for CITENOVA lives here.
// Start editing from the top: SITE, then the page sections below it.

export const SITE = {
  name: 'CITENOVA',
  tagline: 'Advancing Research. Amplifying Citations.',
  email: 'hello@citenova.org',
  editorialEmail: 'editorial@citenova.org',
  phone: '+44 20 4577 0192',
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
  { label: 'Publications', to: '/publications' },
  { label: 'Research Collaboration', to: '/collaboration' },
  { label: 'Contact', to: '/contact' },
]

export const MENU = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Publications', to: '/publications' },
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
  testimonyTitle: ['Verified', 'feedback'],
  cta: {
    title: ['Let’s make your', 'research count.'],
    body: 'Tell us about your paper, your citation goals or your publication plans. An editorial lead replies within two working days.',
    action: 'Start a conversation',
  },
  integrity:
    'We never sell guaranteed citations, fabricate references, or promise authorship without genuine scholarly contribution.',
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
    'Our editors, bibliometricians and publication specialists work with authors, laboratories, universities and independent scholars in 86 countries. We publish original research in our own journal programme, and we collaborate on projects only where authorship reflects real contribution.',
    'Every mandate starts with the same question: what would make this research easier to find, easier to trust and easier to cite — honestly?',
  ],
  image: 'archive' as ImageKey,
  values: [
    { title: 'Integrity first', body: 'No guaranteed citations, no fabricated references, no gift authorship. Ever. Our work is auditable and follows COPE guidance.' },
    { title: 'Evidence, not theatre', body: 'Every recommendation is tied to data you can check: reference context, index coverage, citation trajectories.' },
    { title: 'Global by default', body: 'Multilingual editors, regional index expertise and partnerships across 86 countries.' },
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
    { year: '2026', note: '12,400 researchers supported across 86 countries.' },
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

export const PUBLICATION_CATEGORIES = ['Citation Science', 'Research Analytics', 'Scholarly Publishing', 'Open Science', 'Research Policy', 'Digital Humanities'] as const

export const PUBLICATIONS: Publication[] = [
  {
    slug: 'citation-context-matters',
    title: 'Citation Context Matters: Measuring Supportive and Contrasting References in the Life Sciences',
    authors: ['L. Whitfield', 'A. Okonkwo', 'Y. Al-Hassan'],
    category: 'Citation Science',
    abstract:
      'Citation counts treat all references as equal. This study codes 18,400 citing sentences across 2,100 life-science articles and shows that 31% of citations are incidental or contrasting, with measurable effects on author-level indicators.',
    published: '2026-09-14',
    doi: '10.55421/cn.2026.0412',
    journal: 'CITENOVA Journal of Citation Science',
    volume: '8(3)',
    pages: '211–238',
    citations: 94,
    license: 'CC BY 4.0',
    keywords: ['citation context', 'bibliometrics', 'research evaluation', 'life sciences'],
    references: [
      { authors: 'Bornmann, L. & Daniel, H.-D.', year: 2008, title: 'What do citation counts measure?', source: 'Journal of Documentation', doi: '10.1108/00220410810844150' },
      { authors: 'Small, H.', year: 2018, title: 'Citation context analysis: a review', source: 'Quantitative Science Studies', doi: '10.1162/qss_a_00005' },
    ],
    cover: 1,
  },
  {
    slug: 'reference-integrity-at-scale',
    title: 'Reference Integrity at Scale: An Audit of 1.2 Million DOIs in Submitted Manuscripts',
    authors: ['H. Berg', 'S. Marchetti', 'R. Chandran'],
    category: 'Scholarly Publishing',
    abstract:
      'A four-year audit of reference lists submitted to 61 journals. 4.7% of DOIs did not resolve to the cited work, and 0.9% pointed to retracted articles. We propose a pre-submission verification step and report its cost per manuscript.',
    published: '2026-06-02',
    doi: '10.55421/cn.2026.0388',
    journal: 'CITENOVA Journal of Publishing Practice',
    volume: '11(2)',
    pages: '77–96',
    citations: 61,
    license: 'CC BY 4.0',
    keywords: ['reference checking', 'DOI', 'research integrity', 'retractions'],
    references: [
      { authors: 'Cabanac, G.', year: 2021, title: 'The fern of retracted articles', source: 'Scientometrics', doi: '10.1007/s11192-021-03943-1' },
      { authors: 'van Eck, N. J.', year: 2023, title: 'Metadata quality in scholarly records', source: 'Quantitative Science Studies' },
    ],
    cover: 2,
  },
  {
    slug: 'open-access-visibility-gap',
    title: 'The Visibility Gap: Open Access, Index Coverage and Citation Growth in the Global South',
    authors: ['A. Okonkwo', 'M. Ferreira', 'T. Nguyen'],
    category: 'Open Science',
    abstract:
      'Open access alone does not create visibility. Comparing 9,700 articles from 14 countries, we find that index coverage explains more variance in citation growth than licence type, and we model the cost of closing that gap.',
    published: '2026-03-20',
    doi: '10.55421/cn.2026.0351',
    journal: 'CITENOVA Journal of Open Research',
    volume: '5(1)',
    pages: '1–29',
    citations: 137,
    license: 'CC BY 4.0',
    keywords: ['open access', 'index coverage', 'Global South', 'research equity'],
    references: [
      { authors: 'Arunachalam, S.', year: 2020, title: 'Access and visibility in scholarly communication', source: 'Current Science' },
      { authors: 'Piwowar, H.', year: 2018, title: 'The state of OA', source: 'PeerJ', doi: '10.7717/peerj.4375' },
    ],
    cover: 3,
  },
  {
    slug: 'lab-level-citation-strategy',
    title: 'From Paper to Programme: Designing a Lab-Level Citation Strategy That Stays Honest',
    authors: ['R. Chandran', 'J. Lindqvist'],
    category: 'Research Analytics',
    abstract:
      'A three-year action study with six laboratories. We describe a citation strategy built on metadata hygiene, index coverage and legitimate dissemination, and report its measured citation growth against matched controls.',
    published: '2025-11-08',
    doi: '10.55421/cn.2025.0302',
    journal: 'CITENOVA Journal of Research Analytics',
    volume: '6(4)',
    pages: '401–426',
    citations: 88,
    license: 'CC BY 4.0',
    keywords: ['citation strategy', 'research groups', 'metadata', 'dissemination'],
    references: [
      { authors: 'Tahamtan, I.', year: 2016, title: 'Factors affecting citation rate', source: 'Journal of Informetrics', doi: '10.1016/j.joi.2015.11.007' },
      { authors: 'Didegah, F.', year: 2013, title: 'Determinants of research citation impact', source: 'Journal of the American Society for Information Science and Technology' },
    ],
    cover: 4,
  },
  {
    slug: 'authorship-credit-transparency',
    title: 'Who Did What? CRediT Transparency in Multi-Institution Collaborations',
    authors: ['S. Marchetti', 'P. Osei', 'L. Whitfield'],
    category: 'Research Policy',
    abstract:
      'Interviews and contribution statements from 340 multi-institution papers reveal that CRediT is used inconsistently, with the largest gap in data curation and supervision. We propose a minimum disclosure standard for collaborative projects.',
    published: '2025-07-30',
    doi: '10.55421/cn.2025.0277',
    journal: 'CITENOVA Journal of Research Policy',
    volume: '4(2)',
    pages: '155–180',
    citations: 72,
    license: 'CC BY 4.0',
    keywords: ['CRediT', 'authorship', 'collaboration', 'research ethics'],
    references: [
      { authors: 'Allen, L.', year: 2014, title: 'Credit where credit is due', source: 'Learned Publishing', doi: '10.1087/20140303' },
      { authors: 'Brand, A.', year: 2015, title: 'Beyond authorship: CRediT', source: 'Learned Publishing', doi: '10.1087/20150211' },
    ],
    cover: 5,
  },
  {
    slug: 'doi-metadata-and-discovery',
    title: 'Metadata Is Discovery: How DOI Records Shape What Search Engines Can Find',
    authors: ['Y. Al-Hassan', 'H. Berg'],
    category: 'Digital Humanities',
    abstract:
      'A study of 4,300 digital-humanities articles and how incomplete DOI metadata removes them from discovery layers. We show a reproducible metadata completeness score and test it against search visibility.',
    published: '2025-02-11',
    doi: '10.55421/cn.2025.0231',
    journal: 'CITENOVA Journal of Digital Scholarship',
    volume: '3(1)',
    pages: '33–58',
    citations: 45,
    license: 'CC BY 4.0',
    keywords: ['metadata', 'discovery', 'digital humanities', 'DOI'],
    references: [
      { authors: 'Costello, K.', year: 2019, title: 'Metadata and the scholarly web', source: 'Information Processing & Management' },
      { authors: 'Hendricks, G.', year: 2021, title: 'Discovery layers and the open web', source: 'Library Trends' },
    ],
    cover: 6,
  },
]

export const TESTIMONIALS = [
  {
    quote: 'CITENOVA found that eleven of our references pointed to the wrong DOI. The audit saved the submission and taught our lab a habit we still keep.',
    name: 'Dr. Anika Rehman',
    role: 'Principal Investigator, Materials Science',
    org: 'University of Toronto',
    verified: 'Verified citation audit, 2026',
  },
  {
    quote: 'The citation analysis was direct and unflattering in the right places. No promises, no vanity metrics — just evidence and a plan we could follow.',
    name: 'Prof. Tomás Herrera',
    role: 'Head of Department, Public Health',
    org: 'Universidad de Chile',
    verified: 'Verified analysis mandate, 2026',
  },
  {
    quote: 'Our paper was invisible outside one index. Six months after the metadata and dissemination work, it is cited by groups we had never reached.',
    name: 'Dr. Mei-Ling Chen',
    role: 'Research Fellow, Digital Humanities',
    org: 'National Taiwan University',
    verified: 'Verified tracking programme, 2025',
  },
  {
    quote: 'They refused to add an author who had not contributed. That is exactly why we trust the collaboration programme.',
    name: 'Dr. Samuel Adeyemi',
    role: 'Senior Lecturer, Economics',
    org: 'University of Cape Coast',
    verified: 'Verified collaboration, 2025',
  },
]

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
  newsletter: { title: 'Research notes', body: 'One email a month: new publications, index changes and open calls. No marketing.' },
  legal: `© ${new Date().getFullYear()} CITENOVA Research Ltd. Registered in England and Wales.`,
  columns: [
    { title: 'Organisation', links: [{ label: 'About', to: '/about' }, { label: 'Services', to: '/services' }, { label: 'Publications', to: '/publications' }, { label: 'Research collaboration', to: '/collaboration' }, { label: 'Contact', to: '/contact' }] },
    { title: 'For researchers', links: [{ label: 'Submit research', to: '/submit' }, { label: 'Citation analysis', to: '/cite' }, { label: 'Pricing and payment', to: '/services#pricing' }, { label: 'Author dashboard', to: '/dashboard' }, { label: 'Editorial dashboard', to: '/editorial' }] },
    { title: 'Legal', links: [{ label: 'Privacy policy', to: '/privacy' }, { label: 'Terms and conditions', to: '/terms' }, { label: 'Publication ethics', to: '/terms#ethics' }, { label: 'Admin', to: '/admin' }] },
  ],
}
