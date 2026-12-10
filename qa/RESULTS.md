# V3 review and verification

## Competitor benchmark
- https://www.voestalpine.com/rotec/en/products-and-services/automotive-tubular-components/ — application-specific catalog organization.
- https://www.webcotube.com/products/applications/steering-suspension-tubing/ — direct RFQ path on an application page.
- https://www.mannesmann.com/en/products-services/products/axles-crossbars-subframes-and-other-hydroformed-components-for-vehicles.html — technical requirements and a customized quote action.
- https://frasersteel.com/products/suspension-assemblies/ — suspension-focused capabilities and quote path.

The research is a review of publicly indexed page content, not a pixel-by-pixel browser comparison. No competitor photographs, claims, certifications or branding were copied.

## Standalone HTML preview (Chromium)
- 13 routes including three product detail routes, privacy, and missing route, at 1440, 768, 390 and 320 px: 52 checks, all passed. No horizontal overflow, body remained white with dark preference, one H1 per route, no captured page errors.
- 18 distinct internal destinations resolved. 331 rendered desktop link instances/mobile drawer links clicked in total (desktop programmatic DOM clicks; mobile pointer clicks). All resolved without a missing-page result. Representative catalog and enquiry actions were tested with pointer clicks.
- Mobile drawer opens/closes, Escape closes, navigation selects destination.
- Quote prefill and editing, contact subject prefill, all three forms: empty/invalid and valid inputs; zero quantity and implausible model year rejected.
- Scroll reveal and back-to-top passed. Reduced motion tested during route checks.
- Demo forms simulate validation, do not send or persist data.

## Next.js source
39 TypeScript source/test files parsed and transpiled with zero syntax or asset-reference errors. Full dependency installation, TypeScript semantic checks, Next.js production build, browser testing of actual Next.js routes, admin functionality and SMTP delivery remain unverified. The preview and source share the V3 visual direction but are separate implementations, not pixel-identical.

## Re-run preview checks
Install Python Playwright and its Chromium browser: `pip install playwright`, `playwright install chromium`. From project root: `python qa/test_v3.py` and `python qa/check_v3_links.py`. Screenshots are saved to working directory. Run `npm install`, `npm run typecheck`, `npm test`, and `npm run build` for application checks.

## Go-live dependencies
Real logo and product/factory photos, approved technical claims, contact details, privacy policy, hosting, persistent storage, email and secure admin configuration. See README and PRD. No WCAG conformance or production performance guarantee is made.
