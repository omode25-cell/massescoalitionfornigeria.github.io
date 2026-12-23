# Masses Coalition of Nigeria

Independent Nigerian news publication and private newsroom platform.

## Application architecture
- Next.js App Router public website
- Payload CMS newsroom and authenticated administration
- PostgreSQL database
- Lexical rich-text article editor
- Server-validated, account-bound Advanced Access licences

## Access model
- Public visitors can browse published stories and public navigation.
- Only the authenticated client account can see the activation screen and enter its PIN.
- The owner has a separate private licence page at `/owner/licensing`; owner authentication is checked on the server.
- The owner issues a one-time PIN only after manually verifying payment.
- PINs are generated on the server and stored as salted scrypt hashes. The raw PIN is returned once and must be delivered privately.
- Activation checks the authenticated client identity, payment-verification flag, PIN hash, one-time status and expiry. Protected newsroom operations also check an active licence on the server.
- Editorial hooks prevent contributor/journalist roles from directly publishing or approving stories.

## First production startup
The first owner account must be created before the public admin interface becomes available. Production startup runs `scripts/bootstrap-owner.ts` before Next.js begins listening. Set `OWNER_EMAIL` and `OWNER_PASSWORD` as private server environment variables. The bootstrap fails closed in production if these values are missing. Never put them in source code or a public environment variable.

After the owner signs in, create the one client account in Users and set its role to `client`. Set `CLIENT_EMAIL` to that exact account email in the private server environment. PIN issuance and activation are restricted to that account. Add other newsroom staff with their appropriate roles. The client account must be created by the owner; public self-registration is not enabled.

## Environment variables
Copy `.env.example` to `.env` locally. Production values belong in the hosting provider's secret environment settings.

## Local setup
1. Use Node.js 24.22.3 or newer and PostgreSQL.
2. Run `npm install`.
3. Set `DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SITE_URL`, `OWNER_EMAIL`, `OWNER_PASSWORD` and `CLIENT_EMAIL`.
4. Run `npm run dev` for local development.
5. Run `npm run build` and `npm start` for a production-like run.

## SEO and editorial independence
Technical foundations include article-specific metadata, canonical URL fields, NewsArticle JSON-LD, crawlable article URLs, robots rules and an automatically generated sitemap. Search Console/Bing Webmaster verification and live indexing analytics still require the publisher's own verified accounts and deployment domain. Search ranking or first-page placement cannot be guaranteed.
No Google/news-channel ingestion, scraping, copying or third-party news feed is configured. Stories are entered by the authorised newsroom.

## Not yet completed
Production deployment, verified domain/DNS/HTTPS, live database, Google Search Console/Bing integrations, newsletter delivery, moderated comments, complete search/filter UX, full editorial assignment/revision dashboard extensions, analytics dashboards and APK build/release pipeline remain to be configured or implemented. Do not treat the current repository scaffold as a live production system until these are completed and tested.

This project is independent of EPHINTA. Do not reuse its services, database, credentials or deployment.
