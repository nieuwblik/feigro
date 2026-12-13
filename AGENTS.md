# Project rules

- Keep the Google business profile URL in one browser-safe shared module used by review links and structured data, so they always identify the same listing.- Local landing pages live at /dakdekker/$plaats with all copy in src/data/locations.ts; every city gets its own unique texts (never copy between cities) because duplicate text makes Google treat the pages as duplicates. The sitemap script reads the slugs from that file.
- The footer shows only the focus cities (FOOTER_CITIES in Footer.tsx) plus a link to /werkgebieden, which lists every city from src/data/locations.ts grouped by province; keeps the footer short as cities grow.
