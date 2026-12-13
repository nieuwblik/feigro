# Project rules

- Keep the Google business profile URL in one browser-safe shared module used by review links and structured data, so they always identify the same listing.- Local landing pages live at /dakdekker/$plaats with all copy in src/data/locations.ts; every city gets its own unique texts (never copy between cities) because duplicate text makes Google treat the pages as duplicates. The sitemap script reads the slugs from that file.
