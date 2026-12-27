# Syma Tech UX audit

## Scope and architecture

The application uses Next.js App Router layouts and pages, Tailwind CSS, shared
UI components, Prisma-backed course records and existing student account flows.
Marketing routes live in `app/(marketing)`, student learning routes in
`app/student`, administrative screens in `app/admin`, and API routes in
`app/api`. Student actions, checkout and learning progress already have
dedicated services. This redesign preserves those workflows and their data.

This is a source-based UX assessment. Live transactions, production data,
authentication internals and database policy changes are outside this work.
Visual verification requires a running application with appropriate local data.

## Findings and priorities

| Severity | Problem | Page or component | Recommendation | Work |
| --- | --- | --- | --- | --- |
| High | Homepage displays static course prices and durations while catalogue reads published records. | AcademySection, programmes | Use published records consistently and provide a useful unavailable state. | Frontend / server read |
| High | Programme detail rejects slugs absent from the static catalogue even if published. | programs/[slug] | Resolve published courses by slug. | Frontend / server read |
| High | Homepage competes for attention with several business and education sections. | Marketing home | Lead with programme discovery and a short learning journey. Retain business links. | Frontend |
| High | Navigation gives equal prominence to many destinations and uses a project enquiry as its main action. | Navbar | Prioritize programmes, student login and a clear exploration CTA. Keep secondary destinations reachable. | Frontend |
| Medium | Mobile student navigation wraps into several rows. | StudentShell | Use a compact, keyboard-operable navigation disclosure. | Frontend |
| Medium | Dashboard contains substantial activity and assessment content before students can orient themselves. | Student dashboard | Emphasize the next lesson and provide a catalogue link for new students. | Frontend |
| Medium | Registration already has email continuation and password visibility, but the journey needs clearer guidance. | Student registration forms | Explain the next step and preserve the existing verification flow. | Frontend |
| Medium | Course details mix published data with generic inclusion and support claims. | programs/[slug] | Display recorded information and avoid unverified promises. | Frontend |
| Medium | FAQ disclosure needs explicit expanded state. | StudentFaqSection | Add accessible disclosure semantics and visible focus. | Frontend |
| Medium | Footer hardcodes course links that may be unpublished. | Footer | Link to the programme catalogue. | Frontend |
| Low | Repeated visual styles vary between cards and controls. | Shared UI and global CSS | Add reusable surfaces, focus styles and button styles. | Frontend |

## Journey trace

- Discovery: home → programmes → programme detail → existing enrolment or registration entry.
- New student: registration → email continuation → existing account completion → student dashboard.
- Returning student: login → dashboard → enrolled course → next lesson.
- Enrolment: existing enrolment entry → checkout → payment status → course access. No live payment was attempted.
- Recovery: login → forgot password → existing reset flow → login.

## Implementation plan

1. Unify public course display with published records and document empty states.
2. Apply shared visual styles and simplify navigation and homepage.
3. Improve course discovery, registration guidance and dashboard navigation.
4. Check responsive layouts, metadata and existing automated checks.
5. Review changes in a feature-branch preview when Git access is available.

No production records, environment settings or authentication and payment
behavior should be changed as part of the UI work.
