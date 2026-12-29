# Nigeria-first SEO audit

## Initial findings

- The public homepage, catalogue and programme details already exist. Published database records supply displayed fees and durations.
- The root layout declares a homepage canonical for every route unless overridden. Public pages already provide several individual canonicals. A shared metadata helper will make this consistent.
- `/programs` and `/programs/[slug]` are established links. New `/courses` paths should redirect to these canonical pages.
- The sitemap includes public programme URLs when the database responds. A database failure currently produces a partial sitemap silently.
- The current homepage has a prominent learning illustration and a short enrolment guide. It lacks a dedicated Nigeria page and a crawlable beginner article library.
- Existing insights content contains named authors and performance claims that have not been verified. Do not reuse those claims in new SEO content without editorial confirmation.
- Public contact details differ from the details supplied in this brief. Update public contact links while retaining the existing transactional email sender configuration.

## Verification limits

This audit uses repository contents. Live course records, production page rendering, Core Web Vitals, search indexing, country-specific payment availability and testimonial permissions have not been verified. Confirm them with the site owner before making claims.

## Scope

Preserve existing student, payment and email workflows. Regional pages require distinct verified local information before publication. Search performance and conversion reporting require connected analytics data.

## Verification results

- TypeScript and changed-file ESLint checks passed after correcting the new lint finding.
- The full test suite reported 216 passing, 1 failing and 2 skipped. The failure is the existing PDF buffer test at `tests/phase-pdf-slide-viewer.test.ts:317`.
- Repository-wide lint reported 27 existing errors and 43 warnings in unrelated files.
- The default Turbopack build failed on a Windows junction. A webpack production build completed after access to Google Fonts was available. The build had no database URL, so live catalogue data could not be verified.
- Local production smoke checks returned HTTP 200 for the homepage, programme catalogue, Nigeria, Africa, FAQ, blog, a guide, sitemap, robots, social image, about and contact routes. The `/courses` redirect resolved to `/programs`.
- Registration, payment, enrolment and production analytics were not exercised against live services.
