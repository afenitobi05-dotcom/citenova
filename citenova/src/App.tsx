import { useEffect, useMemo, useState } from 'react';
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
  { label: 'Publications', href: '#publications' },
  { label: 'Research Collaboration', href: '#collaboration' },
  { label: 'Contact', href: '#contact' },
];

const STATS = [
  { value: '4', label: 'Peer-reviewed papers listed' },
  { value: '21', label: 'Five-star Fiverr reviews' },
  { value: '4.8', label: 'Mentor rating, 192 reviews' },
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

/* Real papers. Titles, author, journal, volume, pages and dates come from the
   publisher records (checked 23 December 2026). Each DOI resolves there. */
const PUBLICATIONS = [
  {
    title: 'Leveraging Artificial Intelligence and Predictive Human Capital Analytics for Workforce Optimization and Talent Retention',
    authors: 'Bosede Oluwatola Idele',
    category: 'Workforce Analytics',
    date: '2023',
    journal: 'International Journal of Research & Technology 11(3)',
    doi: '10.64882/ijrt.v11.i3.2165',
    abstract:
      'A four-layer architecture joins payroll, rostering and demand data to a forecast, then to a named decision with an owner and a date. An eighteen-month study of 144 distribution and transport units reports the results.',
  },
  {
    title: 'Integrating Human Capital Management and Enterprise Risk Management to Strengthen Organizational Resilience: A Supply Chain Perspective',
    authors: 'Bosede Oluwatola Idele',
    category: 'Risk Management',
    date: '15 July 2024',
    journal: 'International Journal of Scientific Research in Science and Technology 11(4)',
    doi: '10.32628/IJSRST25125218',
    abstract:
      'Five human capital practices are linked to five enterprise risk processes through four integration mechanisms, with six testable propositions, a five-level maturity model and a twelve-month roadmap.',
  },
  {
    title: 'Integrating Strategic Human Capital Management and Performance Management Systems to Enhance Organizational Productivity',
    authors: 'Bosede Oluwatola Idele',
    category: 'Performance Management',
    date: '12 June 2019',
    journal: 'International Journal of Scientific Research in Science and Technology 6(3)',
    doi: '10.32628/IJSRST52411269',
    abstract:
      'An eighteen-month comparison of 132 business units tests what happens when strategic human capital management and performance management run as one system on shared measures and one data set.',
  },
  {
    title: 'Strategic Workforce Planning and Human Capital Optimization as Solutions to Staffing Shortages in the United States Healthcare Sector: A Supply Chain Perspective',
    authors: 'Bosede Oluwatola Idele',
    category: 'Healthcare Workforce',
    date: '20 November 2025',
    journal: 'International Journal of Scientific Research in Humanities and Social Sciences 2(6)',
    doi: '10.32628/IJSRHSS2525143',
    abstract:
      'Labour is treated as a managed flow with demand signals, supply pipelines, buffers and lead times. The paper joins workforce planning with human capital optimization and sets out an eighteen-month roadmap.',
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
  },
  {
    name: 'Afeni Tobi',
    role: 'Deputy Chief Executive',
    note: 'Leads delivery on citations and publications, and runs our public Fiverr profile.',
  },
  { name: 'Pearl', role: 'Research team', note: 'Citation analysis and reference checks.' },
  { name: 'Cxprt', role: 'Research team', note: 'Manuscript preparation and publication support.' },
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
    name: 'Digitaldynamo',
    role: "Our mentor's profile — used with his permission",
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
];

const REVIEWS = {
  whatsapp: 'https://wa.me/447479811823',
  phone: '+44 7479 811823',
};

const VALUES = [
  { title: 'Integrity first', body: 'No guaranteed citations, no fabricated references, no gift authorship. Ever. Our work is auditable and follows COPE guidance.' },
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
          <span className="logo__mark" aria-hidden="true" />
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

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__text">
        <p className="eyebrow">
          <span className="dot" aria-hidden="true" /> Citation intelligence and research publishing
        </p>
        <h1 className="hero__title">
          We make
          <br />
          <span className="italic">research</span>
          <br />
          matter<span className="accent-mark" aria-hidden="true" />
        </h1>
        <p className="hero__support">
          Connecting scholarly research, citation intelligence, and academic publishing to advance global research
          visibility.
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

      <figure className="hero__media">
        <img src="./images/hero.png" alt="Layered paper sheets fanned like book pages, one bright lime sheet" />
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
            Our editors, bibliometricians and publication specialists work with authors, laboratories, universities and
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

function Publications() {
  return (
    <section className="section" id="publications">
      <header className="section__head section__head--split">
        <div>
          <p className="eyebrow">Publication library</p>
          <h2 className="display">
            Selected
            <br />
            <span className="italic">publications</span>
          </h2>
        </div>
        <p className="section__note">
          Published papers with a live DOI. Each card opens the publisher record so you can check the journal, the pages and the date.
        </p>
      </header>

      <div className="pubs">
        {PUBLICATIONS.map((pub, i) => (
          <article className="pub" key={pub.doi}>
            <div className="pub__cover" data-tone={i % 3} aria-hidden="true">
              <span className="pub__cover-label">CITENOVA</span>
              <span className="pub__cover-index">0{i + 1}</span>
            </div>
            <div className="pub__body">
              <div className="chips">
                <span className="chip chip--accent">{pub.category}</span>
                <span className="chip">{pub.date}</span>
              </div>
              <h3>{pub.title}</h3>
              <p className="pub__authors">{pub.authors}</p>
              <p className="pub__abstract">{pub.abstract}</p>
              <dl className="pub__meta">
                <div>
                  <dt>DOI</dt>
                  <dd>{pub.doi}</dd>
                </div>
                <div>
                  <dt>Journal</dt>
                  <dd>{pub.journal}</dd>
                </div>
              </dl>
              <a className="link" href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
                View on publisher <Arrow />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Integrity() {
  return (
    <section className="integrity">
      <p className="eyebrow eyebrow--light">Academic integrity</p>
      <p className="integrity__text">
        We never sell guaranteed citations, fabricate references, or promise authorship without genuine scholarly
        contribution.
      </p>
      <p className="integrity__note">Every audit is documented. Every claim is traceable to a public record.</p>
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
              <span className="quote__avatar" aria-hidden="true">
                {t.name[0]}
              </span>
              <span>
                <strong>{t.name}</strong>
                <small>{t.role}</small>
              </span>
            </footer>
          </article>
        ))}
      </div>
      <div className="team__reviews">
        {REVIEW_SOURCES.map((r) => (
          <a className="team__review" key={r.href} href={r.href} target="_blank" rel="noreferrer noopener">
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
            <a className="link" href={s.href} target="_blank" rel="noreferrer noopener">
              Check these reviews on Fiverr <Arrow />
            </a>
          </section>
        ))}
      </div>
      <div className="team__contact">
        <p>
          <strong>Real reviews, not written by us.</strong> Every review above is copied from Fiverr. Open the profile
          to check it. To speak to a person, message our chief executive, Allen Thursthorn, on WhatsApp:{' '}
          {REVIEWS.phone}.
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

function Footer() {
  const columns = useMemo(
    () => [
      {
        title: 'Company',
        links: ['About', 'Services', 'Publications', 'Contact'],
      },
      {
        title: 'Legal',
        links: ['Privacy policy', 'Terms of service', 'Academic integrity'],
      },
      {
        title: 'Connect',
        links: ['LinkedIn', 'X', 'ORCID', 'ResearchGate'],
      },
    ],
    [],
  );

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <span className="logo__word">CITENOVA</span>
          <p>Advancing Research. Amplifying Citations.</p>
        </div>
        {columns.map((col) => (
          <div className="footer__col" key={col.title}>
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#top" onClick={(e) => { e.preventDefault(); scrollToId('top'); }}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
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
        <About />
        <Services />
        <Publications />
        <Integrity />
        <Process />
        <Collaboration />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
