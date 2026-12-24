# Deployment

Pushing to `main` deploys to production once Workers Builds is connected.

| What | Value |
| --- | --- |
| Repo | `sprywebtech-dev/blancolawfirm-site` |
| Worker | `blancolawfirm` (review: https://blancolawfirm.sprywebtech.workers.dev/) |
| D1 | `blancolawfirm-leads` (not created yet: put its ID in `wrangler.jsonc` before the first deploy) |
| Secrets | `BREVO_API_KEY`, `FORM_RECIPIENTS`, and `TURNSTILE_SECRET` at go-live |

## Go-live notes

- **DNS has been on Cloudflare since 2026-12-24** (registrar: GoDaddy). Email runs on Microsoft 365; MX, SPF, DMARC and Brevo
  records were checked and match. `autodiscover`, `sip`, `lyncdiscover` and `msoid` were imported as proxied and must be DNS only.
- `lejeunejustice` is an A record to the old WordPress server (131.186.0.120), DNS only, so launching the main site does not
  affect it. Keep that hosting running until the subsite is also moved to Astro.
- SPF currently ends in `-all` and allows only Outlook. Authenticate the domain in Brevo before testing emails.
- **Turnstile:** create the widget for the domain and `www`, set `TURNSTILE_SITEKEY` in `src/data/site.ts` and
  `TURNSTILE_HOSTNAMES` in `wrangler.jsonc`, and add the `TURNSTILE_SECRET` secret. Then test every form on the live domain.
- **Google Analytics:** Cloudflare Zaraz (Web Tag Management), Auto-inject off. The site already loads Zaraz.
- **Search Console:** put the HTML-tag value in `src/components/seo/Analytics.astro`, then verify and submit `/sitemap-index.xml`.
