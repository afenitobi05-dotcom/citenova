import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'

import { ArrowLink, Badge, Photo, Reveal, Stat, Title } from '../components/Bits'
import { ButtonLink, buttonClass } from '../components/Button'
import { Card } from '../components/Card'
import { Marquee } from '../components/Content'
import { ContactForm } from '../components/ContactForm'
import { Nav } from '../components/Nav'
import { PublicationCover } from '../components/PublicationCover'
import { ServiceRow } from '../components/ServiceRow'
import { ABOUT, COLLABORATION, HOME, PARTNERS, PROCESS, REVIEWS, REVIEW_SOURCES, SERVICES, SITE, TEAM, faqHighlights } from '../data'
import { useSite, shortDate } from '../lib/store'
import { useDocumentTitle } from '../lib/storage'

const EASE = [0.22, 1, 0.36, 1] as const

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden rounded-[var(--radius-card)] bg-card px-5 pt-3 pb-0 sm:px-8">
      <Nav />
      <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
        <div className="flex flex-col">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="caps flex items-center gap-2 text-muted">
            <span className="size-2 rounded-full bg-accent-deep" aria-hidden />
            {HOME.eyebrow}
          </motion.p>
          <h1 id="hero-title" className="display mt-5 text-[clamp(3.1rem,1.6rem+7.4vw,7.6rem)] tracking-[-0.06em]">
            {HOME.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.02em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.05, delay: 0.15 + i * 0.1, ease: EASE }}
                >
                  {i === HOME.headline.length - 1 ? (
                    <span className="serif inline-block pr-[0.06em] text-[1.14em] normal-case tracking-[-0.035em]">
                      {line}
                      <span className="text-accent-deep">.</span>
                    </span>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
            className="mt-6 max-w-md text-[17px] leading-relaxed text-pretty text-ink-2"
          >
            {HOME.support}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62, ease: EASE }}
            className="mt-8 flex flex-wrap gap-3 pb-2"
          >
            <ButtonLink to="/services" variant="solid" size="lg" iconRight={<ArrowRight className="size-5" />}>
              Explore services
            </ButtonLink>
            <ButtonLink to="/submit" variant="accent" size="lg" iconRight={<ArrowUpRight className="size-5" />}>
              Submit research
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
          className="relative"
        >
          <div className="group relative overflow-hidden rounded-[var(--radius-card-sm)]">
            <Photo image="hero" ratio="4/5" zoom className="w-full" />
            <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 rounded-[18px] bg-night/80 px-4 py-3 text-white backdrop-blur-sm">
              <p className="caps max-w-[11rem] leading-snug">
                {SITE.tagline}
              </p>
              <span className="round grid size-9 shrink-0 place-items-center rounded-full bg-accent text-ink" aria-hidden>
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {HOME.stats.map((s) => (
              <div key={s.value} className="rounded-[var(--radius-card-sm)] bg-soft px-3 py-4">
                <Stat value={s.value} label={s.label} align="left" />
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-8 -mx-5 border-t border-line px-5 py-4 sm:-mx-8 sm:px-8">
        <Marquee items={HOME.marquee} label="What we do" />
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="grid scroll-mt-4 gap-2 lg:grid-cols-[1.06fr_0.94fr]">
      <Card className="flex flex-col justify-between gap-10 p-6 sm:p-10">
        <div>
          <p className="caps text-muted">About CITENOVA</p>
          <Title id="about-title" lines={HOME.aboutTitle} align="left" size="lg" className="mt-5" />
        </div>
        <div className="grid max-w-xl gap-5">
          {ABOUT.body.slice(0, 2).map((p) => (
            <p key={p.slice(0, 20)} className="text-[15px] leading-relaxed text-muted">
              {p}
            </p>
          ))}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
          <ArrowLink to="/about">More about us</ArrowLink>
          <p className="caps max-w-[15rem] text-right text-muted">{HOME.integrity}</p>
        </div>
      </Card>
      <div className="relative">
        <Photo image="archive" className="h-full min-h-[320px] rounded-[var(--radius-card)]" imgClassName="object-cover" />
        <div className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-2">
          {ABOUT.values.slice(0, 2).map((v) => (
            <div key={v.title} className="rounded-[18px] bg-white/92 px-4 py-3 backdrop-blur-sm">
              <p className="caps">{v.title}</p>
              <p className="mt-1 text-[13px] leading-snug text-muted">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="grid scroll-mt-4 gap-2">
      <Card className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-end">
        <div className="order-2 max-w-sm md:order-1">
          <p className="text-[15px] text-muted">Six services, one principle: the work must earn its citations.</p>
          <ArrowLink to="/services" size="sm" className="mt-4">
            All services and pricing
          </ArrowLink>
        </div>
        <Title id="services-title" lines={HOME.servicesTitle} className="order-1 md:order-2" size="lg" />
      </Card>
      <ul className="grid gap-2">
        {SERVICES.map((s) => (
          <li key={s.slug}>
            <Link to={`/services#${s.slug}`} className="block">
              <ServiceRow service={s} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Publications() {
  const { publications } = useSite()
  const [lead, ...rest] = publications
  return (
    <section id="publications" aria-labelledby="pubs-title" className="grid scroll-mt-4 gap-2">
      <Card className="flex flex-wrap items-end justify-between gap-6 p-6 sm:p-8">
        <Title id="pubs-title" lines={HOME.workTitle} align="left" size="lg" />
        <ArrowLink to="/publications">All publications</ArrowLink>
      </Card>
      <div className="grid gap-2 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="h-full">
          <Card as="article" className="group flex h-full flex-col p-6 sm:p-8">
            <div className="overflow-hidden rounded-[var(--radius-card-sm)]">
              <PublicationCover cover={lead.cover} className="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hov:scale-[1.03]" />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Badge tone="accent">{lead.category}</Badge>
              <span className="caps text-muted">{shortDate(lead.published)}</span>
            </div>
            <h3 className="mt-4 text-[clamp(1.5rem,1.2rem+1.2vw,2.2rem)] leading-[1.05] font-medium tracking-[-0.04em]">
              <Link to={`/publications/${lead.slug}`} className="hov:underline hov:decoration-accent-deep hov:decoration-2 hov:underline-offset-4">
                {lead.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">{lead.abstract}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              <div className="text-[13px] text-muted">
                <p className="text-ink">{lead.authors.join(', ')}</p>
                <p className="mt-1 tabular-nums">DOI {lead.doi}</p>
              </div>
              <ArrowLink to={`/publications/${lead.slug}`} size="sm">
                View research
              </ArrowLink>
            </div>
          </Card>
        </Reveal>
        <ul className="grid gap-2">
          {rest.slice(0, 3).map((p, i) => (
            <li key={p.slug} className="h-full">
              <Reveal delay={i * 0.06} className="h-full">
                <Link to={`/publications/${p.slug}`} className="group flex h-full gap-5 rounded-[var(--radius-card)] bg-card p-5 transition-colors hov:bg-accent sm:p-6">
                  <div className="hidden w-28 shrink-0 self-start overflow-hidden rounded-[14px] sm:block">
                    <PublicationCover cover={p.cover} />
                  </div>
                  <div className="min-w-0">
                    <p className="caps flex flex-wrap items-center gap-2 text-muted">
                      <span>{p.category}</span>
                      <span aria-hidden>·</span>
                      <span className="tabular-nums">{shortDate(p.published)}</span>
                    </p>
                    <h3 className="mt-2 text-[clamp(1.1rem,1rem+0.5vw,1.4rem)] leading-[1.15] font-medium tracking-[-0.03em]">{p.title}</h3>
                    <p className="mt-2 line-clamp-2 text-[13.5px] text-muted group-hov:text-ink/70">{p.authors.join(', ')}</p>
                    <p className="mt-3 flex items-center gap-1 text-[13px] font-medium">
                      View research
                      <ArrowUpRight className="size-4 transition-transform duration-[var(--duration-base)] group-hov:translate-x-0.5 group-hov:-translate-y-0.5" aria-hidden />
                    </p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="grid scroll-mt-4 gap-2">
      <Card tone="night" className="grid gap-8 p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Title id="process-title" lines={HOME.processTitle} align="left" size="lg" />
          <p className="max-w-xs text-[15px] text-night-muted">Five stages, each one documented. You always know which stage your manuscript is in.</p>
        </div>
        <ol className="grid border-t border-white/12 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map((p, i) => (
            <li key={p.step} className="border-b border-white/12 py-6 lg:border-b-0 lg:border-r lg:pr-5 lg:last:border-r-0 lg:pl-5 lg:first:pl-0">
              <Reveal delay={i * 0.05}>
                <p className="text-[clamp(2.6rem,2rem+2vw,4rem)] leading-none tracking-[-0.06em] tabular-nums text-accent">{p.step}</p>
                <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] uppercase">{p.title}</h3>
                <p className="mt-2 max-w-[15rem] text-[14px] leading-snug text-night-muted">{p.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Card>
    </section>
  )
}

function Collaboration() {
  return (
    <section id="collaboration" aria-labelledby="collab-title" className="grid scroll-mt-4 gap-2 lg:grid-cols-[1.1fr_0.9fr]">
      <Card tone="accent" className="flex flex-col justify-between gap-8 p-6 sm:p-10">
        <div>
          <p className="caps">Research collaboration</p>
          <h2 id="collab-title" className="display mt-5 text-[clamp(2.4rem,1.5rem+4vw,5.4rem)]">
            {COLLABORATION.title.map((l, i) => (
              <span key={l} className="block">
                {i === 2 ? <span className="serif text-[1.08em] normal-case tracking-[-0.035em]">{l}</span> : l}
              </span>
            ))}
          </h2>
        </div>
        <p className="max-w-lg text-[15px] leading-relaxed">{COLLABORATION.body[1]}</p>
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink to="/collaboration" variant="solid" size="lg" iconRight={<ArrowRight className="size-5" />}>
            Apply to collaborate
          </ButtonLink>
          <ArrowLink to="/collaboration#projects" size="sm">
            Open projects
          </ArrowLink>
        </div>
      </Card>
      <Card className="flex flex-col gap-6 p-6 sm:p-8">
        <h3 className="caps text-muted">How authorship works here</h3>
        <ul className="grid gap-5">
          {COLLABORATION.principles.map((p) => (
            <li key={p.title}>
              <p className="text-[15px] font-medium">{p.title}</p>
              <p className="mt-1 text-[14px] leading-snug text-muted">{p.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-3 border-t border-line pt-5">
          <Badge tone="outline">CRediT roles</Badge>
          <Badge tone="outline">COPE guidance</Badge>
          <Badge tone="outline">Signed agreements</Badge>
        </div>
      </Card>
    </section>
  )
}

function Testimony() {
  return (
    <section id="testimonials" aria-labelledby="testimony-title" className="grid scroll-mt-4 gap-2 lg:grid-cols-[1fr_1.4fr]">
      <Card className="flex flex-col justify-between gap-8 p-6 sm:p-8">
        <Title id="testimony-title" lines={HOME.testimonyTitle} align="left" />
        <div className="grid gap-5">
          <p className="max-w-[23rem] text-[15px] text-muted">
            These reviews are copied from Fiverr. We did not write them. Each card says who wrote it, and the link
            opens the public page where you can check it.
          </p>
          <ul className="grid gap-2">
            {REVIEW_SOURCES.map((r) => (
              <li key={r.href}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-4 rounded-[14px] border border-line px-4 py-3 hov:border-ink/30"
                >
                  <span className="grid">
                    <span className="text-[14px] font-medium">
                      {r.rating} on Fiverr · {r.name}
                    </span>
                    <span className="text-[13px] text-muted">{r.count}</span>
                    <span className="text-[12px] text-muted">{r.role}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            <a
              className={buttonClass('outline', 'sm')}
              href={REVIEWS.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
            >
              WhatsApp {REVIEWS.phone}
            </a>
          </div>
        </div>
      </Card>
      <Card tone="night" className="p-6 sm:p-10">
        <ul className="grid gap-6 sm:grid-cols-2">
          {TEAM.map((m) => (
            <li key={m.name} className="border-t border-white/12 pt-4">
              <p className="text-lg font-medium tracking-[-0.02em]">{m.name}</p>
              <p className="mt-1 text-sm text-accent">{m.role}</p>
              <p className="mt-2 text-[14px] leading-snug text-night-muted">{m.note}</p>
            </li>
          ))}
        </ul>
      </Card>
      <Card className="grid gap-8 p-6 sm:p-10 lg:col-span-2 md:grid-cols-2">
        {REVIEW_SOURCES.map((s) => (
          <section key={s.href} aria-label={`Reviews: ${s.name}`}>
            <p className="caps text-muted">{s.role}</p>
            <p className="mt-2 text-[15px]">
              <span className="font-medium">{s.name}</span> · {s.rating} · {s.count}
            </p>
            <ul className="mt-4 grid gap-3">
              {s.reviews.map((r, i) => (
                <li key={`${r.name}-${i}`} className="rounded-[14px] border border-line p-4">
                  <p className="text-[12px] tracking-[0.14em] text-accent-deep" aria-label="5 out of 5 stars">
                    ★★★★★
                  </p>
                  <p className="mt-2 text-[14.5px] leading-relaxed">“{r.text}”</p>
                  <p className="mt-3 text-[13px] text-muted">
                    <span className="font-medium text-ink">{r.name}</span> · {r.place} · {r.when}
                    {r.repeated && <span className="ml-2 rounded-full border border-line-strong px-2 py-0.5 text-[11px]">Repeated client</span>}
                  </p>
                </li>
              ))}
            </ul>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium hov:underline"
            >
              Check these reviews on Fiverr
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </section>
        ))}
      </Card>
    </section>
  )
}

function Partners() {
  return (
    <Card as="section" aria-label="Indexes and partners" className="px-6 py-8 sm:px-8">
      <p className="caps mb-4 text-muted">We work with the records researchers actually rely on</p>
      <Marquee items={PARTNERS} label="Indexes and partners" />
    </Card>
  )
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="grid scroll-mt-4 gap-2 lg:grid-cols-[0.92fr_1.08fr]">
      <Card tone="night" className="flex flex-col justify-between gap-8 p-6 sm:p-10">
        <div>
          <p className="caps text-night-muted">Contact</p>
          <h2 id="contact-title" className="display mt-5 text-[clamp(2.3rem,1.5rem+3.4vw,4.6rem)]">
            {HOME.cta.title.map((l, i) => (
              <span key={l} className="block">
                {i === 1 ? <span className="serif text-[1.08em] normal-case tracking-[-0.035em] text-accent">{l}</span> : l}
              </span>
            ))}
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-night-muted">{HOME.cta.body}</p>
        </div>
        <div className="grid gap-4 border-t border-white/12 pt-6 text-sm">
          <a href={`mailto:${SITE.email}`} className="text-lg text-white break-all hov:text-accent">
            {SITE.email}
          </a>
          <p className="text-night-muted">{SITE.hours}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-white hov:text-accent">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Card>
      <Card className="p-6 sm:p-10">
        <ContactForm />
      </Card>
    </section>
  )
}

export function Home() {
  useDocumentTitle()
  return (
    <div className="grid gap-2 p-2">
      <Hero />
      <About />
      <Services />
      <Publications />
      <Process />
      <Collaboration />
      <Testimony />
      <Partners />
      <Contact />
      <Card as="section" aria-label="Integrity commitments" className="grid gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr_auto] md:items-center">
        <p className="caps text-accent-deep">Our promise</p>
        <p className="max-w-2xl text-[15px] text-muted">
          {HOME.integrity} If a service cannot be delivered honestly, we say so before you pay.
        </p>
        <ArrowLink to="/about#values" size="sm">
          Read our standards
        </ArrowLink>
      </Card>
      <div className="grid gap-2 sm:grid-cols-3">
        {faqHighlights.map((f) => (
          <Card key={f.q} className="p-6">
            <p className="caps text-muted">{f.tag}</p>
            <p className="mt-3 text-[15px] font-medium">{f.a}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
