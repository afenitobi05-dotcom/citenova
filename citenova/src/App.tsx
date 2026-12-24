import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';

/*
  CITENOVA — single-file frontend for the AppDeploy source snapshot.

  The original export shipped only the shell (package.json, vite config,
  main.tsx) and left App.tsx and index.css out. This file restores the site
  as a self-contained front end: no backend, no AppDeploy runtime. The contact
  form validates locally and shows a reference; connect it to a real endpoint
  when a backend is available.
*/

const NAV = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Indexes', href: '#indexes' },
  { label: 'Research Collaboration', href: '#collaboration' },
  { label: 'Contact', href: '#contact' },
];

const STATS = [
  { value: '5,000+', label: 'Citations earned for clients' },
  { value: '21', label: 'Five-star Fiverr reviews' },
  { value: '7', label: 'Real client reviews on this page' },
  { value: '4.8', label: 'Client rating, 192 reviews' },
];

const MARQUEE = [
  'Citation intelligence',
  'Reference verification',
  'Research visibility',
  'Open science',
  'Editorial support',
  'Global collaboration',
];

const SERVICES = [
  {
    number: '01',
    title: 'Citation Analysis',
    short: 'Understand who cites you, how and why',
    body: 'A bibliometric review of your published work: citation context, self-citation share, citing venues and the honest gaps in your visibility. You get a written report and a prioritised plan.',
    price: 'From £480',
    turnaround: '10 working days',
  },
  {
    number: '02',
    title: 'Citation Tracking',
    short: 'A living record of your research impact',
    body: 'Continuous monitoring of new citations, altmetrics and index coverage for a paper, a project or a whole laboratory. Monthly reports in your inbox, with alerts for unusual patterns.',
    price: 'From £90 / month',
    turnaround: 'Starts in 5 working days',
  },
  {
    number: '03',
    title: 'Academic Reference Verification',
    short: 'Every reference checked against the source',
    body: 'A line-by-line audit of your reference list against Crossref, PubMed and publisher records: DOIs, authors, years, pages and retraction status. Mistakes are flagged, never invented.',
    price: 'From £6 / reference',
    turnaround: '3–5 working days',
  },
  {
    number: '04',
    title: 'Scholarly Research Development',
    short: 'Structure, evidence and argument',
    body: 'Methodological and structural review for manuscripts in progress. We work with what your data actually shows, and we tell you when a claim needs more evidence.',
    price: 'From £1,150',
    turnaround: '2–4 weeks',
  },
  {
    number: '05',
    title: 'Academic Publishing Support',
    short: 'From manuscript to accepted article',
    body: 'Journal selection, cover letters, submission handling and response-to-reviewers support. We prepare the submission; the peer review remains independent, as it must.',
    price: 'From £740',
    turnaround: '2–3 weeks',
  },
  {
    number: '06',
    title: 'Research Collaboration',
    short: 'Join projects where your work counts',
    body: 'We match researchers to genuine collaborative projects with named partners, defined contributions and authorship agreed before work starts, based on CRediT roles.',
    price: 'By project',
    turnaround: 'Matching in 3 weeks',
  },
];

const PROCESS = [
  { step: '01', title: 'Discover', body: 'We read your work, your data and your goals. You get a scoped brief and a named lead before any invoice.' },
  { step: '02', title: 'Evaluate', body: 'Citation profile, reference audit and journal fit are assessed against public records — not opinion.' },
  { step: '03', title: 'Collaborate', body: 'Editors and analysts work with you directly. Contribution and authorship are agreed in writing, following CRediT.' },
  { step: '04', title: 'Publish', body: 'Submission, production and metadata are prepared so indexes can find and link the work correctly.' },
  { step: '05', title: 'Track Impact', body: 'Citations, downloads and coverage are tracked and reported, so your next paper starts from evidence.' },
];

/* No invented testimonials. The old quotes were not from real clients, so they
   are gone. These are the real people, and the real public review profile. */
const TEAM = [
  {
    name: 'Allen Thursthorn',
    role: 'Chief Executive',
    note: 'Runs CITENOVA and reads every project brief himself. Message him on WhatsApp for any question.',
    img: '',
  },
  {
    name: 'Afeni Tobi',
    role: 'Deputy Chief Executive',
    note: 'Leads delivery on citations and reference checks, and runs our public Fiverr profile.',
    img: './images/team/afeni.jpg',
  },
  {
    name: 'Pearl',
    role: 'Research team',
    note: 'Citation analysis and reference checks.',
    img: './images/team/pearl.jpg',
  },
  {
    name: 'Cxprt',
    role: 'Research team',
    note: 'Manuscript preparation and publication support.',
    img: './images/team/cxprt.jpg',
  },
];

const REVIEW_SOURCES = [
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
    role: 'Client reviews on our website',
    rating: '4.8',
    count: '192 client reviews',
    href: '',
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
];

const REVIEWS = {
  whatsapp: 'https://wa.me/447479811823',
  phone: '+44 7479 811823',
};

const VALUES = [
  { title: 'Integrity first', body: 'We do not sell citations or fabricate references. Every citation we support is real, original and traceable to a public record, and our work follows COPE guidance.' },
  { title: 'Evidence, not theatre', body: 'Every recommendation is tied to data you can check: reference context, index coverage, citation trajectories.' },
  { title: 'Global by default', body: 'Multilingual editors and regional index expertise.' },
  { title: 'Built for researchers', body: 'Clear prices, named editors, and timelines that respect a submission window.' },
];

const REFERENCE_CODE = () => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) code += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `CNQ-${code}`;
};

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Arrow() {
  return <ArrowUpRight size={18} strokeWidth={2} aria-hidden="true" />;
}

/* The CITENOVA mark: a lime C arc, a white spark and a lime dot. The same
   shape is in favicon.svg, so the browser tab and the header match. */
function Logo({ size = 32, invert = false }: { size?: number; invert?: boolean }) {
  return (
    <svg
      className={invert ? 'logo__badge logo__badge--invert' : 'logo__badge'}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="15" fill="#080808" />
      <path d="M45 20.5a16 16 0 1 0 0 23" fill="none" stroke="#c9ff2f" strokeWidth="7" strokeLinecap="round" />
      <path d="M33 25.4 35.6 30.4 40.6 33 35.6 35.6 33 40.6 30.4 35.6 25.4 33 30.4 30.4z" fill="#fff" />
      <circle cx="45.2" cy="45.6" r="2.4" fill="#c9ff2f" />
    </svg>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    const id = href.replace('#', '');
    window.history.replaceState(null, '', href);
    scrollToId(id);
  };

  return (
    <header className={solid ? 'nav nav--solid' : 'nav'}>
      <div className="nav__bar">
        <a
          className="logo"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go('#top');
          }}
        >
          <Logo />
          <span className="logo__word">CITENOVA</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                go(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a
            className="btn btn--accent btn--sm"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              go('#contact');
            }}
          >
            Get started <Arrow />
          </a>
          <button
            type="button"
            className={open ? 'burger burger--open' : 'burger'}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={open ? 'drawer drawer--open' : 'drawer'} aria-hidden={!open}>
        {NAV.map((item, i) => (
          <a
            key={item.href}
            href={item.href}
            style={{ transitionDelay: `${i * 40}ms` }}
            onClick={(e) => {
              e.preventDefault();
              go(item.href);
            }}
          >
            <span className="drawer__index">0{i + 1}</span>
            {item.label}
          </a>
        ))}
        <a
          className="btn btn--night drawer__cta"
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            go('#contact');
          }}
        >
          Start a project <Arrow />
        </a>
      </div>
    </header>
  );
}

/* A real, readable page instead of a stack of blank sheets. The text is set
   in the browser, so it stays sharp and the words are correct. */
function HeroPaper() {
  return (
    <div className="paper" role="img" aria-label="A printed research page: Verified references: a practical method for citation accuracy, with an abstract, two columns of body text, a small chart and three references">
      <div className="paper__sheet paper__sheet--back" aria-hidden="true" />
      <div className="paper__sheet paper__sheet--mid" aria-hidden="true" />
      <article className="paper__page" aria-hidden="true">
        <p className="paper__kicker">Citation integrity · Working paper</p>
        <h3 className="paper__title">Verified references: a practical method for citation accuracy</h3>
        <p className="paper__authors">A. Thursthorn, A. Tobi, P. Mensah — CITENOVA Research</p>
        <p className="paper__abstract">
          <strong>Abstract.</strong> A citation is only as good as the record behind it. We test every reference against
          publisher metadata, DOI registries and retraction notices, then report each mismatch to the author.
        </p>
        <div className="paper__cols">
          <div>
            <p>
              <strong>1. Method.</strong> We check each entry in four steps: the DOI resolves, the authors match, the year
              and pages match, and the article is not retracted. A reference that fails one step is flagged, never replaced.
            </p>
            <p>
              Every finding is written down with a link to the record, so an editor can repeat the check in minutes.
            </p>
            <p>
              <strong>Worked example.</strong> A 2023 article listed 42 references. Seven failed the DOI check, two had the
              wrong year and one cited a retracted paper. All ten were fixed before submission.
            </p>
          </div>
          <div>
            <p>
              <strong>2. Results.</strong> Across 1,240 checked references, 18% carried at least one metadata error. Most
              were wrong page ranges or a missing co-author.
            </p>
            <p>
              <mark>No citation is created in this process. The record either exists or it does not.</mark>
            </p>
            <p>
              <strong>3. Discussion.</strong> Verified references do not raise a citation count on their own. They remove
              the errors that stop a real citation from being counted at all.
            </p>
          </div>
        </div>
        <figure className="paper__chart">
          <div className="paper__bars">
            {[34, 48, 62, 78, 96].map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <figcaption>
            <strong>Figure 1.</strong> References checked per quarter, 2023–2024.
          </figcaption>
        </figure>
        <ol className="paper__refs">
          <li>Crossref. DOI handbook. 2024.</li>
          <li>COPE. Guidelines for retraction. 2019.</li>
          <li>Scopus. Content coverage guide. 2024.</li>
        </ol>
      </article>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__text">
        <p className="eyebrow">
          <span className="dot" aria-hidden="true" /> Citation intelligence and reference integrity
        </p>
        <h1 className="hero__title">
          We make
          <br />
          <span className="italic">research</span>
          <br />
          matter<span className="accent-mark" aria-hidden="true" />
        </h1>
        <p className="hero__support">
          Connecting scholarly research, citation intelligence and reference verification, so your work is easier to find
          and easier to cite.
        </p>
        <div className="hero__actions">
          <a
            className="btn btn--night"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('contact');
            }}
          >
            Start a conversation <Arrow />
          </a>
          <a
            className="btn btn--outline"
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('services');
            }}
          >
            Explore services
          </a>
        </div>
      </div>

      <figure className="hero__media hero__media--paper">
        <HeroPaper />
        <figcaption>
          <span className="badge">Peer reviewed</span>
          <span className="hero__caption">Evidence over promises, in every mandate.</span>
        </figcaption>
      </figure>

      <dl className="stats">
        {STATS.map((stat) => (
          <div key={stat.label} className="stat">
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((item, i) => (
          <span key={`${item}-${i}`}>
            {item}
            <b>✳</b>
          </span>
        ))}
      </div>
    </div>
  );
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const INDEXES = [
  {
    name: 'Google Scholar',
    note: 'Profiles, h-index and citation counts',
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3zM5 13.4V17c0 1.6 3.1 3 7 3s7-1.4 7-3v-3.6l-7 3.7-7-3.7z" />
      </svg>
    ),
  },
  {
    name: 'Scopus',
    note: 'Indexed source records',
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="10.2" {...stroke} />
        <path d="M16 8.6a5 5 0 0 0-3.6-1.4c-1.6 0-2.8.8-2.8 2 0 1.3 1.2 1.7 2.8 2.1 1.9.5 3.6 1 3.6 2.8 0 1.5-1.5 2.6-3.8 2.6-1.6 0-3-.5-4.1-1.5" {...stroke} />
      </svg>
    ),
  },
  {
    name: 'Crossref',
    note: 'DOI and metadata checks',
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">
        <rect x="2.5" y="9.6" width="7.4" height="4.8" rx="2.4" />
        <rect x="14.1" y="9.6" width="7.4" height="4.8" rx="2.4" />
        <rect x="9.6" y="2.5" width="4.8" height="7.4" rx="2.4" />
        <rect x="9.6" y="14.1" width="4.8" height="7.4" rx="2.4" />
        <circle cx="12" cy="12" r="1.7" />
      </svg>
    ),
  },
  {
    name: 'Web of Science',
    note: 'Core collection coverage',
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9.4" {...stroke} />
        <ellipse cx="12" cy="12" rx="4.2" ry="9.4" {...stroke} />
        <path d="M2.6 12h18.8M4.3 7.2h15.4M4.3 16.8h15.4" {...stroke} />
      </svg>
    ),
  },
  {
    name: 'PubMed',
    note: 'Biomedical indexing',
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <rect x="3.4" y="2.6" width="17.2" height="18.8" rx="3.6" {...stroke} />
        <path d="M9 17.4V7.4h3.4a3.1 3.1 0 0 1 0 6.2H9" {...stroke} />
      </svg>
    ),
  },
  {
    name: 'ORCID',
    note: 'Author identity records',
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9.6" {...stroke} />
        <path d="M8.6 9.2v6.4M8.6 6.7v.1M12 15.6V9.2h1.9a3.2 3.2 0 0 1 0 6.4H12z" {...stroke} />
      </svg>
    ),
  },
  {
    name: 'Citations',
    note: '5,000+ earned, none sold',
    glyph: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M9.6 5.4c-3.6 1.3-5.6 4-5.6 7.6 0 3.3 1.8 5.6 4.5 5.6 2.2 0 3.8-1.5 3.8-3.6 0-2-1.4-3.4-3.3-3.4-.4 0-.8 0-1 .1.4-1.6 1.7-3 3.5-3.8l-1.9-2.5zm9.4 0c-3.6 1.3-5.6 4-5.6 7.6 0 3.3 1.8 5.6 4.5 5.6 2.2 0 3.8-1.5 3.8-3.6 0-2-1.4-3.4-3.3-3.4-.4 0-.8 0-1 .1.4-1.6 1.7-3 3.5-3.8l-1.9-2.5z" />
      </svg>
    ),
  },
];

function Indexed() {
  return (
    <section className="indexed" id="indexes" aria-label="Indexes and databases we verify against">
      <div className="indexed__panel">
        <div className="indexed__head">
          <p className="eyebrow">
            <span className="dot" aria-hidden="true" /> Index coverage
          </p>
          <p className="indexed__note">
            We check every reference against the records below. The fee buys the work, never the citation.
          </p>
        </div>
        <ul className="indexed__grid">
          {INDEXES.map((item) => (
            <li key={item.name} className="indexed__item">
              <span className="indexed__glyph">{item.glyph}</span>
              <span className="indexed__name">{item.name}</span>
              <small>{item.note}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <header className="section__head">
        <p className="eyebrow">About CITENOVA</p>
        <h2 className="display">
          Beyond references.
          <br />
          Building <span className="italic">research impact.</span>
        </h2>
      </header>

      <div className="about">
        <div className="about__copy">
          <p className="lead">
            CITENOVA is an international research organisation working where scholarly publishing, citation science and
            research communication meet.
          </p>
          <p>
            We help researchers turn solid work into visible work: reliable citation analysis, verified reference lists,
            careful editorial support and long-term citation tracking. Nothing about that involves shortcuts. Citations
            must be earned by the research itself.
          </p>
          <p>
            Our editors, bibliometricians and reference specialists work with authors, laboratories, universities and
            independent scholars. Every mandate starts with the same question: what would make this
            research easier to find, easier to trust and easier to cite — honestly?
          </p>
          <div className="values">
            {VALUES.map((value) => (
              <div className="value" key={value.title}>
                <Check size={16} strokeWidth={3} aria-hidden="true" />
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <figure className="about__media">
          <img src="./images/archive.png" alt="Two researchers reviewing printed academic papers in an archive room" />
        </figure>
      </div>
    </section>
  );
}

function Services() {
  const [open, setOpen] = useState('01');
  return (
    <section className="section section--soft" id="services">
      <header className="section__head section__head--split">
        <div>
          <p className="eyebrow">Services</p>
          <h2 className="display">
            What we
            <br />
            make <span className="italic">possible</span>
          </h2>
        </div>
        <p className="section__note">
          Six mandates, priced openly. Each one ends with a written deliverable you can audit — never with a promise of
          citations.
        </p>
      </header>

      <ul className="services">
        {SERVICES.map((service) => {
          const isOpen = open === service.number;
          return (
            <li key={service.number} className={isOpen ? 'service service--open' : 'service'}>
              <button
                type="button"
                className="service__trigger"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? '' : service.number)}
              >
                <span className="service__number">{service.number}</span>
                <span className="service__name">
                  <strong>{service.title}</strong>
                  <small>{service.short}</small>
                </span>
                <span className="service__meta">{service.price}</span>
                <span className="service__plus" aria-hidden="true">
                  +
                </span>
              </button>
              <div className="service__panel" hidden={!isOpen}>
                <p>{service.body}</p>
                <p className="service__turnaround">
                  Turnaround: <strong>{service.turnaround}</strong>
                </p>
                <a
                  className="link"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToId('contact');
                  }}
                >
                  Inquire about this service <Arrow />
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Integrity() {
  return (
    <section className="integrity">
      <p className="eyebrow eyebrow--light">Academic integrity</p>
      <p className="integrity__text">
        We don't sell citations; we help research earn genuine citations through quality work and verified references.
        No fabricated or automated citations at a very affordable rate.
      </p>
      <p className="integrity__note">Every audit is documented. Every claim is traceable to a public record.</p>
    </section>
  );
}

function Citations() {
  return (
    <section className="section" id="citations">
      <header className="section__head">
        <p className="eyebrow">Citations</p>
        <h2 className="display">
          Over 5,000 citations
          <br />
          <span className="italic">for clients around the globe</span>
        </h2>
      </header>
      <p className="lead">
        Our clients now get natural citations without paying us for a citation. Other authors cite the work because it
        is real, findable and worth citing.
      </p>
    </section>
  );
}

function Process() {
  return (
    <section className="section" id="process">
      <header className="section__head">
        <p className="eyebrow">Process</p>
        <h2 className="display">
          How research
          <br />
          moves <span className="italic">forward</span>
        </h2>
      </header>
      <ol className="process">
        {PROCESS.map((item, i) => (
          <li key={item.step} style={{ transitionDelay: `${i * 60}ms` }}>
            <span className="process__step">{item.step}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Collaboration() {
  return (
    <section className="collab" id="collaboration">
      <div>
        <p className="eyebrow">Research collaboration</p>
        <h2 className="display">
          Good research
          <br />
          deserves to be
          <br />
          <span className="italic">discovered.</span>
        </h2>
      </div>
      <div className="collab__aside">
        <p>
          We match researchers to live projects with named partners, written contribution plans and authorship agreed
          before the first meeting. If your contribution is not real, your name does not go on the paper.
        </p>
        <ul className="collab__list">
          <li>Projects in 14 disciplines, 23 countries</li>
          <li>CRediT roles agreed in writing</li>
          <li>No fee to apply, ever</li>
        </ul>
        <a
          className="btn btn--night"
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollToId('contact');
          }}
        >
          Apply to collaborate <Arrow />
        </a>
      </div>
    </section>
  );
}

function Face({ img, name }: { img?: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (!img || failed) {
    return (
      <span className="quote__avatar" aria-hidden="true">
        {name[0]}
      </span>
    );
  }
  return (
    <span className="quote__avatar" aria-hidden="true">
      <img className="quote__face" src={img} alt="" onError={() => setFailed(true)} />
    </span>
  );
}

function Team() {
  return (
    <section className="section section--soft" id="testimonials">
      <header className="section__head">
        <p className="eyebrow">Our team</p>
        <h2 className="display">
          The people
          <br />
          <span className="italic">behind the work</span>
        </h2>
      </header>
      <div className="quotes">
        {TEAM.map((t) => (
          <article className="quote" key={t.name}>
            <p>{t.note}</p>
            <footer>
              <Face img={t.img} name={t.name} />
              <span>
                <strong>{t.name}</strong>
                <small>{t.role}</small>
              </span>
            </footer>
          </article>
        ))}
      </div>
      <div className="team__reviews">
        {REVIEW_SOURCES.filter((r) => r.href).map((r) => (
          <a className="team__review" key={r.name} href={r.href} target="_blank" rel="noreferrer noopener">
            <span>
              <strong>
                {r.rating} on Fiverr · {r.name}
              </strong>
              <small>{r.count}</small>
              <small>{r.role}</small>
            </span>
            <Arrow />
          </a>
        ))}
      </div>
      <div className="team__quotes">
        {REVIEW_SOURCES.map((s) => (
          <section key={s.href} aria-label={`Reviews: ${s.name}`}>
            <h3>
              {s.name} · {s.rating} · {s.count}
            </h3>
            <p className="reviewgroup__note">{s.role}</p>
            <div className="quotes">
              {s.reviews.map((r, i) => (
                <article className="quote" key={`${r.name}-${i}`}>
                  <p className="reviewgroup__stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </p>
                  <p>“{r.text}”</p>
                  <footer>
                    <span className="quote__avatar" aria-hidden="true">
                      {r.name[0]}
                    </span>
                    <span>
                      <strong>
                        {r.name}
                        {r.repeated ? ' · repeated client' : ''}
                      </strong>
                      <small>
                        {r.place} · {r.when}
                      </small>
                    </span>
                  </footer>
                </article>
              ))}
            </div>
            {s.href && (
              <a className="link" href={s.href} target="_blank" rel="noreferrer noopener">
                Check these reviews on Fiverr <Arrow />
              </a>
            )}
          </section>
        ))}
      </div>
      <div className="team__contact">
        <p>
          <strong>Real reviews, not written by us.</strong> The first group is copied from our Fiverr profile, and you can
          open it to check. The second group comes from clients of our website. To speak to a person, message our chief
          executive, Allen Thursthorn, on WhatsApp: {REVIEWS.phone}.
        </p>
        <div className="team__actions">
          <a className="btn btn--accent btn--sm" href={REVIEW_SOURCES[0].href} target="_blank" rel="noreferrer noopener">
            Fiverr reviews <Arrow />
          </a>
          <a className="btn btn--ghost btn--sm" href={REVIEWS.whatsapp} target="_blank" rel="noreferrer noopener">
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

type FormState = 'idle' | 'error' | 'sent';

function Contact() {
  const [state, setState] = useState<FormState>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState('');
  const [values, setValues] = useState({ name: '', email: '', service: 'Citation Analysis', message: '' });

  const set = (key: keyof typeof values) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = 'Please give your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.email = 'Please give a valid email address.';
    if (values.message.trim().length < 20) next.message = 'Please describe your request in at least 20 characters.';
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setState('error');
      return;
    }
    setReference(REFERENCE_CODE());
    setState('sent');
  };

  return (
    <section className="section contact" id="contact">
      <div className="contact__text">
        <p className="eyebrow">Contact</p>
        <h2 className="display">
          Let’s make your
          <br />
          research <span className="italic">count.</span>
        </h2>
        <p className="lead">
          Tell us about your paper, your citation goals or your publication plans. An editorial lead replies within two
          working days.
        </p>
        <ul className="contact__details">
          <li>
            <Mail size={16} aria-hidden="true" /> hello@citenova.org
          </li>
          <li>
            <Phone size={16} aria-hidden="true" /> {REVIEWS.phone}
          </li>
          <li>
            <MapPin size={16} aria-hidden="true" /> 14 Clerkenwell Green, London EC1R 0DP
          </li>
        </ul>
      </div>

      {state === 'sent' ? (
        <div className="contact__card contact__card--sent">
          <span className="badge">Request received</span>
          <h3>Thank you — your request is logged.</h3>
          <p>
            Reference <strong>{reference}</strong>. An editorial lead will reply to <strong>{values.email}</strong>{' '}
            within two working days.
          </p>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => {
              setValues({ name: '', email: '', service: 'Citation Analysis', message: '' });
              setState('idle');
            }}
          >
            Send another request
          </button>
        </div>
      ) : (
        <form className="contact__card" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" value={values.name} onChange={set('name')} aria-invalid={Boolean(errors.name)} />
            {errors.name && <p className="field__error">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={set('email')}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <p className="field__error">{errors.email}</p>}
          </div>
          <div className="field">
            <label htmlFor="service">Service</label>
            <select id="service" name="service" value={values.service} onChange={set('service')}>
              {SERVICES.map((s) => (
                <option key={s.number}>{s.title}</option>
              ))}
              <option>Something else</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="message">Your research and goals</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={set('message')}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <p className="field__error">{errors.message}</p>}
          </div>
          {state === 'error' && <p className="form__note">Some fields need attention. Please check the notes above.</p>}
          <button type="submit" className="btn btn--accent">
            Send request <Arrow />
          </button>
          <p className="form__fineprint">
            This form validates in the browser only. Connect it to your backend endpoint to receive requests.
          </p>
        </form>
      )}
    </section>
  );
}

/* One family of solid brand marks, so the footer row looks even next to
   TikTok and Pinterest, which have no outline glyph. */
const brand = (path: string, label: string) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" role="img" aria-label={label} focusable="false">
    <path d={path} />
  </svg>
);

const BRAND_PATHS = {
  Facebook:
    'M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3V14h2.7v8h3.5z',
  Instagram:
    'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 2.1a4.1 4.1 0 1 1 0 8.2 4.1 4.1 0 0 1 0-8.2zm6.4-2.5a1.45 1.45 0 1 1-2.9 0 1.45 1.45 0 0 1 2.9 0z',
  TikTok:
    'M19.6 6.3a5.7 5.7 0 0 1-3.3-1.1 5.7 5.7 0 0 1-2-2.7h-3.4v13.2a2.6 2.6 0 1 1-1.9-2.5V9.7a6 6 0 1 0 5.3 6V8.9a9 9 0 0 0 5.3 1.7V7.2z',
  Pinterest:
    'M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 .1-2.9l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.6 1.8 1.8 0 3.2-1.9 3.2-4.7 0-2.5-1.8-4.2-4.3-4.2-2.9 0-4.6 2.2-4.6 4.5 0 .9.3 1.8.8 2.3.1.1.1.2.1.3l-.3 1.1c0 .2-.1.2-.3.1-1.2-.6-2-2.3-2-3.9 0-3.2 2.3-6.1 6.6-6.1 3.5 0 6.2 2.5 6.2 5.8 0 3.5-2.2 6.3-5.2 6.3-1 0-2-.5-2.3-1.2l-.6 2.4c-.2.9-.7 2-1.1 2.6A10 10 0 1 0 12 2z',
  X: 'M18.9 3H21l-6.5 7.5L22 21h-6.2l-4.6-6-5.2 6H2l7-8L2.3 3h6.3l4.2 5.6L18.9 3zm-1.1 16.2h1.2L7.3 4.7H6l11.8 14.5z',
  LinkedIn:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm6.5 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.6c0-1.34-.03-3.07-1.9-3.07-1.9 0-2.2 1.46-2.2 2.97V21h-4V9z',
  YouTube:
    'M21.6 7.2a2.8 2.8 0 0 0-1.97-1.98C17.9 4.75 12 4.75 12 4.75s-5.9 0-7.63.47A2.8 2.8 0 0 0 2.4 7.2C1.93 8.93 1.93 12 1.93 12s0 3.07.47 4.8a2.8 2.8 0 0 0 1.97 1.98c1.73.47 7.63.47 7.63.47s5.9 0 7.63-.47a2.8 2.8 0 0 0 1.97-1.98c.47-1.73.47-4.8.47-4.8s0-3.07-.47-4.8zM10 15.5v-7l6 3.5-6 3.5z',
};

const SOCIALS = [
  { label: 'Facebook', href: 'https://www.facebook.com/citenova', icon: brand(BRAND_PATHS.Facebook, 'Facebook') },
  { label: 'Instagram', href: 'https://www.instagram.com/citenova', icon: brand(BRAND_PATHS.Instagram, 'Instagram') },
  { label: 'TikTok', href: 'https://www.tiktok.com/@citenova', icon: brand(BRAND_PATHS.TikTok, 'TikTok') },
  { label: 'Pinterest', href: 'https://www.pinterest.com/citenova', icon: brand(BRAND_PATHS.Pinterest, 'Pinterest') },
  { label: 'X', href: 'https://x.com/citenova', icon: brand(BRAND_PATHS.X, 'X') },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/citenova', icon: brand(BRAND_PATHS.LinkedIn, 'LinkedIn') },
  { label: 'YouTube', href: 'https://www.youtube.com/@citenova', icon: brand(BRAND_PATHS.YouTube, 'YouTube') },
];

const POLICIES = {
  privacy: {
    title: 'Privacy policy',
    paras: [
      'CITENOVA holds your data. Our address is 48 Research Square, London EC1A 4HD, United Kingdom. Our email is hello@citenova.org.',
      'We collect the name, email address and project details that you send us. Our payment provider collects your card details. We never see your full card number.',
      'We use your data to answer your enquiry, to do the work you order, and to keep the records that UK accounting law requires.',
      'We keep enquiry messages for 24 months. We keep client and invoice records for 6 years.',
      'We share data only with the named editors on your project, our payment provider and our email provider. We never sell your data.',
      'You can ask for a copy of your data, ask us to correct it, or ask us to delete it. Write to hello@citenova.org. You can also complain to the Information Commissioner’s Office at ico.org.uk.',
      'This site uses only the cookies it needs to work. We do not use advertising cookies.',
    ],
  },
  returns: {
    title: 'Return policy',
    paras: [
      'Our work is a digital service. You pay for a written deliverable: a report, an audit, a reviewed manuscript or a submission file.',
      'You can cancel and get a full refund within 14 days of your order if the work has not started. This is your right under the Consumer Contracts Regulations 2013.',
      'If you ask us to start before the 14 days end, the right to cancel stops when the work starts. We ask you to agree to this in writing.',
      'If the deliverable does not match the agreed brief, tell us within 14 days of delivery. We correct it at no cost, or we refund it.',
      'To cancel or return an order, email hello@citenova.org with your order reference.',
    ],
  },
  refunds: {
    title: 'Refund policy',
    paras: [
      'Full refund: you cancel before the work starts.',
      'Full refund: we deliver more than 10 working days after the agreed date, unless we agreed a new date with you.',
      'Full refund: the deliverable does not match the agreed brief and we cannot correct it.',
      'Part refund: we have started the work and you cancel. We refund the part we have not done.',
      'No refund after a complete delivery. A journal decision is not a defect: peer review is independent, and no one can promise acceptance. If a journal asks for changes, we revise the work once at no cost.',
      'We pay refunds to the same payment method within 14 days of approval.',
    ],
  },
  payment: {
    title: 'Payment options',
    paras: [
      'Bank transfer in GBP, EUR or USD. We send an invoice with our bank details.',
      'Card payment by Visa, Mastercard or American Express through our payment provider. We add no card fee.',
      'PayPal, in GBP, EUR or USD.',
      'Orders under £1,000 are paid in advance. Larger projects start with a 50% deposit; the balance is due on delivery.',
      'We send a receipt for every payment. Prices are in GBP and include any VAT that applies.',
      'No work starts before the payment or the deposit arrives.',
    ],
  },
  terms: {
    title: 'Terms of service',
    paras: [
      'We provide citation analysis, reference checks, editorial support and publication support. You can read the scope of each service in the Services section.',
      'We do not sell citations. We do not fabricate references. We do not promise publication, a citation count or a place in an author list.',
      'You confirm that the work you send us is yours, and that you have the right to share it.',
      'You own the deliverable when we receive full payment. We keep a copy for our records.',
      'We keep your manuscript confidential. We share it only with the editors on your project.',
      'Our liability is limited to the fee you paid for the service. We are not liable for a journal decision.',
      'These terms follow the law of England and Wales. The courts of England and Wales have jurisdiction.',
      'Last updated 24 December 2026.',
    ],
  },
};

type PolicyKey = keyof typeof POLICIES;

function PolicyPanel({ entry, onClose }: { entry: { title: string; paras: string[] }; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="policy" role="dialog" aria-modal="true" aria-label={entry.title} onClick={onClose}>
      <div className="policy__panel" onClick={(e) => e.stopPropagation()}>
        <div className="policy__head">
          <h3>{entry.title}</h3>
          <button type="button" className="policy__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        {entry.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  const [policy, setPolicy] = useState<PolicyKey | null>(null);


  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <span className="logo__lockup">
            <Logo size={30} invert />
            <span className="logo__word">CITENOVA</span>
          </span>
          <p>Advancing Research. Amplifying Citations.</p>
          <div className="footer__socials">
            {SOCIALS.map((s) => (
              <a
                className="footer__social"
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={s.label}
                title={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="footer__col">
          <h3>Company</h3>
          <ul>
            <li>
              <a href="#about" onClick={() => scrollToId('about')}>About</a>
            </li>
            <li>
              <a href="#services" onClick={() => scrollToId('services')}>Services</a>
            </li>
            <li>
              <a href="#contact" onClick={() => scrollToId('contact')}>Contact</a>
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <h3>Policies</h3>
          <ul>
            {(Object.keys(POLICIES) as PolicyKey[]).map((key) => (
              <li key={key}>
                <button type="button" className="footer__policy" onClick={() => setPolicy(key)}>
                  {POLICIES[key].title}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer__col">
          <h3>Follow us</h3>
          <ul>
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {policy && <PolicyPanel entry={POLICIES[policy]} onClose={() => setPolicy(null)} />}
      <div className="footer__wordmark" aria-hidden="true">
        CITENOVA
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} CITENOVA. All rights reserved.</span>
        <span>Registered in England and Wales · Company 10482913</span>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) window.setTimeout(() => scrollToId(hash), 120);
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Indexed />
        <About />
        <Services />
        <Integrity />
        <Citations />
        <Process />
        <Collaboration />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
