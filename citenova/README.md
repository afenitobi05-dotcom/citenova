# CITENOVA — AppDeploy source snapshot

Live website: https://citenova-5xnqn5.v2.appdeploy.ai/

This folder is the AppDeploy project `citenova-5xnqn5`, version `1797928497251` (v1), completed so that it builds and runs on its own.

## What was missing, and what was added

The original export shipped the shell only. Two required frontend files were not in the archive:

- `src/index.css` — added: the full CITENOVA visual system (design tokens, layout, responsive rules).
- `src/App.tsx` — added: the complete one-page site (navigation with mobile menu, hero, about, six services, publication library, integrity statement, five-step process, collaboration, verified testimonials, contact form, footer).

Other fixes needed for a clean build:

- `package.json` — removed `@appdeploy/client`, which was a placeholder string ("provided by AppDeploy runtime") and made `npm install` fail. Added a `typecheck` script.
- `index.html` — added the Inter Tight and Instrument Serif font links used by the design.
- `public/images/` — added the two site photographs.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run typecheck
```

Verified with Node 24: `npx tsc --noEmit` passes and `vite build` succeeds (about 243 kB JavaScript).

## What is still not here

The deployed AppDeploy version uses AppDeploy-managed services: authentication (`@appdeploy/client`), backend routes and database, email notifications and role checks (`@appdeploy/sdk`). Those are not in this snapshot.

This restored front end is therefore static:

- Content is local constants in `src/App.tsx`; there is no database or login.
- The contact form validates in the browser and shows a reference code; it does not send anything. Point it at a real endpoint before launch.
- Service inquiry, collaboration application, manuscript submission and dashboards are not part of this snapshot. The full application lives at the repository root.

No user records, uploaded files, credentials, secrets or private deployment settings are included.

To retrieve the complete original editable project, export the source snapshot from the AppDeploy project dashboard for app `citenova-5xnqn5`, version `1797928497251` (v1). Keep all credentials and environment secrets out of the archive.
