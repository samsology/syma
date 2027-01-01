# Syma Tech LMS — shared functional roadmap

This consolidates the Codex and Antigravity reports for the local workspace. Status describes source inspection unless execution is explicitly recorded. Production state remains unverified.

## P1 — Student learning flow

- [x] Use one completion-data loader for course overview, lessons, summaries, quizzes and assignments. Include completed attempts and distinguish progression grants from additional attempts. Focused tests and TypeScript passed locally.
- [x] Count instructor progression grants toward certificate eligibility and explain the policy on the certificate page. Additional attempts alone do not count. Focused tests and TypeScript passed locally.
- [x] Resume the next unlocked, incomplete activity in curriculum order. Dashboard and course overview support lessons, summaries, quizzes and assignments. Focused tests and TypeScript passed locally.
- [ ] Add regression tests for optional passing, progression grants, attempts-only grants and interleaved activities.

## P2 — Authoring and administration

- [x] Count valid published lesson blocks in course publishing validation. Legacy content remains supported; focused tests and TypeScript passed locally.
- [x] Format preview prices using the course currency and convert stored-media links to the existing proxy URLs. Live playback remains unverified.
- [ ] Verify multimedia preview, uploads, image formats and video start times in the current build.
- [ ] Improve actionable upload messages and review the admin settings placeholder.
- [ ] Confirm how administrators find and resolve additional quiz-attempt requests.

## P3 — Quality and launch verification

- [x] Correct the PDF test's buffer offset handling and resolve lint errors. Local lint exits successfully with 36 warnings.
- [ ] Run TypeScript, functional tests, lint and a production build on the release revision. Run database integration tests only against a disposable test database.
- [ ] Confirm the deployed revision and production lesson-block migration status through authorized dashboards.
- [ ] In staging, verify registration, free enrolment, Paystack test-mode checkout and recovery, multimedia playback, quiz, assignment review and certificate claiming. Check mobile and email delivery. No real payment is required.
- [ ] Have an authorized operator reconcile historical payments using provider and accounting records.

## P4 — Teaching operations

- [ ] Add assignment review and revision notifications. Confirm which paid-enrolment and certificate emails are actually delivered.
- [ ] Consider certificate verification and downloadable PDFs, cohort reporting, announcements and scheduled releases.
- [ ] Consider a media cleanup process with checks for remaining references.

## Coordination

For each item, record an owner, changed files, tests and remaining verification before handing it to the other tool. Avoid overlapping edits. Mark production checks complete only with observed evidence. This roadmap covers functional work. Other review findings require a separately authorized review.

## Evidence and qualifications

- TypeScript passed in the local comparison. The earlier focused functional run passed 22 tests.
- Antigravity reported 248 passed, 1 failed and 2 skipped in the full suite, and 25 lint errors and 36 warnings. These counts were not rerun in this comparison.
- Multimedia preview is already present locally. The preview still formats a dollar symbol. Enrollment confirmation calls exist in some registration/enrolment paths, with delivery unverified.
- The lesson-block migration exists in the repository. Its production application and the reported deployment outcome are unverified.

## Release verification — latest local pass

- TypeScript passed. Focused functional tests passed 42 of 42. The full test suite was not run in this pass.
- ESLint completed with 0 errors and 36 warnings.
- Default build failed on a Windows Turbopack junction collision. The Webpack production build exited 0, with missing `DATABASE_URL` messages during static generation. Verify the deployment build with its intended environment.
- Vercel's deployment list showed production commit `c78a33c` as Ready. The local changes in this roadmap have not been confirmed deployed.
- Supabase's dashboard did not finish loading. The production migration state remains unconfirmed.
- Staging enrolment, playback, assessments and certificate claiming remain unverified. No live payments were made.
