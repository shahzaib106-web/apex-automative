# V3 — Industrial B2B redesign

Open `preview/index.html` in a browser for the standalone preview. See `qa/RESULTS.md` for competitor benchmark and measured QA results. V3 adds buyer navigation, technical content structure, clearer product details, form validation and accessible scroll motion. The preview is a separate implementation, not an exact rendering of the Next.js application.

# Sahiwal Automative — Next.js website

A responsive B2B manufacturer website based on the supplied Sahiwal Automative PRD and screenshots. Built with Next.js App Router, TypeScript, Tailwind CSS 3, Material UI 7, and lightweight CSS/IntersectionObserver motion. No external image service or animation dependency is required.

## Start locally

Requirements: Node.js 22 LTS or newer, npm, an internet connection for the initial dependency installation.

```bash
npm install
```

Copy `.env.example` to `.env.local` (Windows: `copy .env.example .env.local`; macOS/Linux: `cp .env.example .env.local`).

```bash
npm run dev
```

Open http://localhost:3000. To run the dependency-based checks and production build:

```bash
npm run typecheck
npm test
npm run build
npm start
```

The ZIP does not contain `node_modules`, generated build outputs, secrets, or a lockfile. `npm install` creates the lockfile; review resolved versions and run `npm audit` before deploying. Network access was unavailable in the delivery environment, so dependency installation, full type checking, the test suite and runtime/browser testing could not be executed there. TypeScript syntax and local image references were checked separately.

## Routes

| Route | Purpose |
|---|---|
| `/` | Homepage and product navigation |
| `/about` | Company and approach |
| `/products` | Product catalog |
| `/products/[slug]` | Dynamic product detail, specs, quote prefill |
| `/manufacturing` | Production stages |
| `/quality` | Quality control |
| `/vehicle-compatibility` | Manual fitment enquiry (not automatic matching) |
| `/contact` | Contact details and enquiry form |
| `/request-a-quote` | Structured quotation enquiry |
| `/privacy` | Draft privacy notice |
| `/admin` | Password-protected administration |
| `/sitemap.xml`, `/robots.txt` | SEO endpoints |

## Structure

```text
apex-automotive/
├── public/images/           # Local WebP mockup assets
├── src/
│   ├── app/                 # App Router pages, SEO, API routes
│   │   ├── api/enquiries/   # Validation, storage and email notification
│   │   └── api/admin/       # Login, content, enquiry status and CSV
│   ├── components/          # Header, footer, sections, form, motion, admin
│   ├── data/                # Default product catalog and page copy
│   └── lib/                 # Storage, security, validation, SEO, mail
├── tests/                   # Zod validation tests
├── .env.example
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

## Administration and content

Set `ADMIN_PASSWORD` (at least 12 characters) and `ADMIN_SESSION_SECRET` (at least 32 characters; generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`). Restart the app and visit `/admin`. Edit catalog records, draft/published status, standard specs, SEO fields, page hero/section copy and existing image paths. Save the changes. View enquiries, mark them reviewed/closed and export CSV. Image upload is deliberately not enabled; copy approved images into `public/images` and update the relevant path in the panel. Some secondary content (process steps, quality checklist, shared UI, privacy copy) is maintained in the source code. The admin is a single-role owner panel, not a full multi-user CMS.

## Form delivery

All three forms submit JSON to `/api/enquiries`, with browser and Zod server validation, same-origin checks, a honeypot, size limits and in-memory rate limits. An enquiry gets a reference UUID, timestamp, source, fields, delivery status and review status. Records are stored in `.runtime/leads/` or the directory specified by `DATA_DIR`. No drawings are uploaded: buyers can enter a reference description. Fitment additionally requests an email so staff can reply. Successful SMTP delivery dispatches a browser CustomEvent (`quote_submit_success`, `contact_submit_success`, `fitment_submit_success`); it contains no personal data and is not connected to an external analytics provider.

To enable email delivery, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SALES_EMAIL` in `.env.local`. SMTP requires TLS (465 implicit TLS; other ports STARTTLS). Development without SMTP saves records locally and clearly warns that no email was sent. Production without SMTP returns a configuration error rather than reporting successful delivery. If notification fails after a record is saved, the UI displays a saved-but-email-failed warning and the admin can see the failure status. Verify the sales inbox and SMTP provider before launch.

## Production deployment

Use a Node.js host with a private, durable writable volume for `DATA_DIR` (outside `public/`). This starter uses atomic JSON files, not a database. It is designed for a single running instance; do not deploy it unchanged to ephemeral serverless storage or horizontally scaled containers. For multiple instances, replace storage/rate limiting with a database and Redis or a managed equivalent. Back up and protect data and document restoration and deletion procedures. Set `SITE_URL` to the public HTTPS origin; this enables public indexing and secure admin cookies. Set `COMPANY_EMAIL`, `COMPANY_PHONE`, `COMPANY_ADDRESS` with verified details. Use `TRUST_PROXY=true` only behind a trusted proxy that overwrites `X-Real-IP`; otherwise the rate limit uses a shared bucket. Use infrastructure-level rate limiting and monitor failed emails; there is no automatic retry queue. Admin sessions are signed, expire after 8 hours, and do not support per-user revocation; rotate the secret to revoke all. For production, add staff accounts/RBAC, audit logging, access controls, retention, automated backups and security testing as appropriate.

## Design notes and launch acceptance

- Navy `#101C2B`, red `#CC1028`, light grey `#F2F4F6`, white. Arial is a system-font substitute for Inter. MUI supplies buttons, drawer, fields and feedback; Tailwind handles spacing and responsive layout.
- Product, logo and equipment images were cropped from your supplied reference screenshots and converted to WebP. They are illustrative, not verified factory photos. Replace them with approved original assets before launch.
- No invented product dimensions, prices, inventory, certifications, real contacts or automatic vehicle compatibility results. Product categories and manufacturing/quality wording are PRD examples requiring owner confirmation.
- The privacy page is a draft. Confirm jurisdiction, retention, privacy text, actual business details and photo rights before publishing. Configure analytics consent, Search Console, HTTPS, backups and operational monitoring as needed.
- Test 320–1440 px responsive widths, keyboard navigation, screen readers, focus, contrast, form invalid/valid/failure cases, email delivery, product publication and admin login, and run Lighthouse. WCAG AA and Core Web Vitals targets are not certified or measured in this delivery.
- No ecommerce cart, payment, stock or automatic fitment database, consistent with the PRD.

### V2 visual refresh
Light-only color scheme, four-column responsive footer, framed product cards and enquiry forms, scroll-triggered fade/slide reveals, reading progress indicator and back-to-top control. The standalone HTML preview was checked in Chromium at 1440 and 390 px with a dark system preference. The Next.js source still needs dependency installation and full build/browser testing before deployment.
