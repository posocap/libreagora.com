# libreagora.com

Libre Agora — AI & ML data science consulting. Static site in `public/`.

## Pipeline (Ason's standard)
GitHub `posocap/libreagora.com` → Cloudflare Workers Builds (production branch
`main`, auto-build on push) → `npx wrangler deploy` → Worker `libreagora-com`
serving libreagora.com + www.libreagora.com. Same pattern as posocap/pr-sites.

Moved off Vercel Dec 17, 2026. Email stays Microsoft 365 — MX/SPF/DKIM/
autodiscover records live in the Cloudflare zone; do not delete them.
