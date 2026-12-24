# Masses Coalition of Nigeria — Public Website

This repository now publishes the public-facing static newsroom on GitHub Pages.

## Public website
- GitHub Pages: https://omode25-cell.github.io/massescoalitionfornigeria.github.io/
- Intended canonical domain: https://massescoalitionfornigeria.com (DNS and custom-domain activation remain separate deployment tasks).

## Main application and secure newsroom
The full application source and secure backend foundation are maintained in:
https://github.com/omode25-cell/massescoalitionfornigeria

The public GitHub Pages website is static. It must never contain database credentials, owner passwords, private PINs, authentication secrets or privileged CMS operations. The Payload CMS, PostgreSQL database, editorial accounts, access permissions, licensing and private administration must run on a secure server host such as Render.

## Public site contents
- Responsive editorial homepage and navigation
- Politics, economy, security, education, health, society, culture and business sections
- Search across published launch-edition articles
- Readable article briefings with source links, dates and editorial transparency notes
- About, editorial standards, corrections, privacy, authors and contact-information pages
- Sitemap, robots instructions and branded not-found page
- GitHub Actions deployment to GitHub Pages

## Editorial transparency
The launch edition contains source-based public-interest briefings that link to the original reports and official documents. They are not presented as exclusive MCN field reporting. The public website does not fabricate named reporters, organisation contact details, comments, newsletter subscriptions or analytics.

## Features awaiting secure service configuration
Newsletter delivery, moderated comments, live readership analytics, journalist accounts, editorial assignment and approval workflows, media library, scheduled publishing, PIN activation and private owner administration require the secure backend and provider integrations. They are not represented as active on GitHub Pages.

## Deploy
Pushes to `main` run `.github/workflows/pages.yml`. In GitHub repository Settings → Pages, the publishing source must be set to **GitHub Actions**. Check the Actions run and the Pages deployment URL after each release.

## Separation
This project is independent of EPHINTA. Do not reuse its database, services, credentials or deployment configuration.
