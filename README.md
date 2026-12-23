# CITENOVA

An international academic citation and research organisation. The home page
follows a premium creative-agency layout — oversized type, editorial panels,
asymmetric compositions — in black, white and lime. Behind it is a working
product for authors, editors and administrators.

## What works

- **Home** (`/`): hero, about, six services, publication previews, five-stage
  process, collaboration, verified testimonials, partner marquee and a contact
  form.
- **Publications** (`/publications`): the library with search and category
  filters in the URL, and **publication pages** with abstract, citation formats
  (APA, MLA, Chicago) with copy buttons, DOI, licence and references.
- **Services** (`/services`): the six services with deliverables, fixed-price
  packages, the process and an FAQ.
- **About** (`/about`), **Research collaboration** (`/collaboration`) with the
  authorship policy and an application form, **Contact** (`/contact`) with a
  three-step enquiry form, **Privacy** and **Terms** (with the ethics policy).
- **Accounts** (`/login`, `/register`): sign-up and sign-in, hashed passwords
  kept in this browser.
- **Author dashboard** (`/dashboard`): submissions with an editorial timeline
  and manuscript download, citation requests, orders, profile.
- **Editorial dashboard** (`/editorial`): the submission queue, the decision
  form (screening → review → revision → accepted/published/rejected), the
  collaboration applications and the citation request queue.
- **Administrator dashboard** (`/admin`): accounts and roles, orders (mark
  paid), enquiries, all submissions.
- **Submit research** (`/submit`): metadata, abstract, drag-and-drop manuscript
  upload (PDF/DOC/DOCX, 10 MB, SHA-256 verified) and integrity consent.
- **Citation request** (`/cite`) and **checkout** (`/checkout`): pick a package,
  choose card or bank transfer, get an order reference and a proforma invoice.

### Demo accounts

Password for all three: `CiteNova2026`

| Role | Email |
| --- | --- |
| Author | author@citenova.org |
| Editor | editor@citenova.org |
| Admin | admin@citenova.org |

The sign-in page fills them for you. Records live in this browser
(`localStorage`) and uploaded files in IndexedDB, so the whole product works
without a database. The Admin dashboard can reset the demo data.

## Run it

```sh
bun install
bun run dev        # http://localhost:5305 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/creative_agency/index.js (Worker)
bun run typecheck
```

## The Worker (`src/worker/index.ts`)

| Route | What it does |
| --- | --- |
| `POST /api/contact` | Validates an enquiry, returns `CNQ-…`, notifies |
| `POST /api/submissions` | Validates a manuscript record, returns `CNS-…`, notifies |
| `POST /api/citations` | Validates a citation request, returns `CNC-…` |
| `POST /api/collaboration` | Validates an application, returns `CNL-…` |
| `POST /api/orders` | Validates an order, returns `CNO-…` and the payment route |
| `POST /api/checkout/card` | Creates a provider checkout page (needs `STRIPE_SECRET_KEY`) |
| `POST /api/uploads` | Checks file type, size and hash, returns a receipt |
| `POST /api/subscribe` | Newsletter sign-up |
| `GET /api/health`, `GET /api/publications[/:slug]` | Health and the public records |

Bad fields return `422` with `fieldErrors`; bodies that are not JSON objects
return `400`. Shared checks live in `src/shared/validation.ts` and run in both
the forms and the Worker.

### Environment (Cloudflare dashboard → Settings → Variables and Secrets)

| Name | Needed for |
| --- | --- |
| `STRIPE_SECRET_KEY` | Card checkout. Without it the checkout offers bank transfer and says plainly that card payment is not connected. |
| `RESEND_API_KEY` | Email notifications through Resend. Without it notifications are logged with the reference. |
| `NOTIFY_EMAIL` | Where notifications go. Default `editorial@citenova.org`. |

## Edit it

- **`src/data.ts` holds every string, figure and seed record.** Start there:
  `SITE`, `NAV`, `HOME`, `SERVICES`, `PROCESS`, `PUBLICATIONS`, `TEAM`, `REVIEWS`,
  `COLLABORATION`, `PACKAGES`, `FAQ`, `CONTACT`, `FOOTER`.
- **Images** go through `IMAGES` in `src/data.ts` (`public/images/hero.png` and
  `archive.png`). Publication covers are drawn in
  `src/components/PublicationCover.tsx`, so they add no weight.
- **Records and actions** live in `src/lib/store.tsx` (accounts, submissions,
  requests, orders, applications). Replace that module with database calls to
  go from demo to production; the data shape stays useful.
- **Files** (`src/lib/files.ts`): validation, SHA-256 and IndexedDB storage.
- **Style** (`src/styles.css`): tokens for colour, type, radius, shadow and
  motion. Utilities: `display` (oversized uppercase), `serif` (editorial
  italic), `caps`. The site is light only; reduced motion is respected
  everywhere.

## Integrity

The site never sells or guarantees citations, never fabricates references and
never promises authorship without recorded contribution. The copy, the FAQ and
the checkout say so, and the decision forms do not offer such options.
