# Syma Tech Solutions LMS production readiness audit

**Audit date:** 25 October 2026  
**Repository:** `C:\Users\Johnson Samuel D\Desktop\Syma`  
**Decision:** **NOT READY FOR LAUNCH**

## Executive summary

The repository contains a substantial App Router LMS with dedicated admin and student sessions, Prisma/PostgreSQL persistence, course-level orders, Paystack initialization and server verification, R2 resource delivery, progress tracking, quizzes, assignments, and grading. The inspected payment path snapshots the server-side price and currency, verifies Paystack server-side, checks amount/currency/reference/metadata, and updates payment, order, and enrollment in one database transaction. Webhooks verify Paystack's HMAC SHA-512 signature.

There are still launch blockers. The configured database pooler could not be reached from this environment, so production migration status, database persistence, RLS, and real storage operations were not verified. Live Paystack credentials, webhook registration, R2, email delivery, Vercel configuration, domain setup, mobile behavior, and actual student/admin journeys were not tested. A prior repository report also records unfinished ST-DL101 curriculum and datasets; it is historical evidence and must be checked against the current database before a course is sold. The existing assignment persistence test was unsafe against any reachable `DATABASE_URL`; it has been changed to require a separate test database and roll back its fixture. Registration also previously returned a success message when its continuation-token record failed to persist; it now returns an error and retains the submitted non-secret fields.

**Recommendation:** Do not accept real payments or advertise a public paid launch yet. It is reasonable to purchase/connect the domain and publish general social content that does not promise currently unverified course availability. Invite test students only after a dedicated staging environment and test database are available, and test enrollment, content access, and support workflows there.

## System architecture and observed capabilities

| Area | Repository evidence | Audit status |
|---|---|---|
| Framework | Next.js 16.2.9, React 19, TypeScript strict mode, App Router under `app/`; root `proxy.ts` | Verified from package/config/source |
| Data layer | Prisma 6.4.1, PostgreSQL; schema contains students, admins/sessions, courses/curriculum, progress, orders/payments, quizzes, assignments/submissions | Schema inspected; live database unavailable |
| Authentication | Custom persisted admin and student sessions; bcryptjs password hashes; HTTP-only, SameSite=Lax cookies; database-backed login rate limits; password-reset and registration continuation tokens | Source inspected; no browser journey or live DB verification |
| Payments | Paystack adapter, transaction initialization/verification, signed webhook route, order/payment state machine | Source inspected; no sandbox transaction executed |
| Storage | AWS S3-compatible Cloudflare R2 adapter; admin presigned upload and verification endpoints; signed URLs for protected resource access | Source inspected; R2 unreachable/unconfigured verification not run |
| Content | Course catalog, weekly curriculum, PDF/PPTX viewer, video resources, lesson progress, quizzes, assignments, submissions and grading | Source paths and tests inspected; end-to-end delivery unverified |
| Deployment | `vercel.json` security headers; Next config; GitHub deploy workflow; `.env.example` documents DB, sessions, email, Paystack, and R2 | Config inspected; live deployment/environment unknown |
| Supabase | `@supabase/ssr` integration and generated database types exist; Prisma uses PostgreSQL | Supabase auth/storage/RLS usage and policies not verified; no service-role variable documented in `.env.example` |
| SEO | Root metadata, canonical metadata, Open Graph/Twitter, sitemap, robots disallowing private route families | Source inspected; actual domain/search indexing not verified |

### Important user journeys traced in code

- Registration validates input, creates an inactive student and a hashed continuation-token record, and sends a continuation email. If token-record persistence fails, the updated action now reports failure rather than success.
- Course checkout creates/reuses an order from the server-side course record and snapshots minor-unit price and currency. Paystack receives that stored amount, not a client-supplied amount.
- `charge.success` webhook verifies the raw request body signature and then calls server-side Paystack verification. Settlement checks provider reference, amount, currency, and available metadata fields. Payment, order, and enrollment updates share a Prisma transaction.
- Assignment save validates the course/week relationship, schema, R2 key scope and stored object metadata, persists assignment and resource records transactionally, and removes a newly uploaded object if database persistence fails. Prior dataset cleanup is best-effort and logged.
- Student course and lesson paths use server-side session and enrollment checks; protected R2 resources are signed for a short period.

These are code-path observations, not proof that external services are configured or operational.

## Baseline and verification

| Check | Result | Evidence / limitation |
|---|---|---|
| `npm test` before changes | **210 passed, 0 failed, 2 skipped** | 212 total. Assignment live DB test skipped because the configured Supabase pooler was unreachable. The test output showed host only; no credentials were printed. |
| `npm test` after changes | **210 passed, 0 failed, 2 skipped** | 212 total; isolated assignment DB test skips safely because `TEST_DATABASE_URL` is not configured. |
| `npx tsc --noEmit` | **Passed before and after changes** | Both runs exited 0. |
| `npm run lint` | **Failed** | 31 ESLint errors and 48 warnings across existing app/components/lib code (including `no-explicit-any`, unescaped entities, a React hook lint error, and unused imports). Errors are not limited to files changed for this audit. |
| `npm run build` | **Unverified / failed attempt** | Next 16.2.9 Turbopack panicked during CSS/PostCSS worker startup: child process exited before connection. A Webpack build attempt remained silent without progress for over two minutes and was interrupted; it did not produce a pass/fail result. Do not classify the app as build-passing. |
| Prisma client generation | **Passed** | `npm run build` generated Prisma Client 6.4.1 before the Next build failure. |
| Database connectivity / migration status | **Not verified** | Pooler connection attempt failed with P1001/connection unavailable. No migration command or production mutation was run. |
| R2 / Supabase / Paystack / Brevo | **Not verified** | No external transaction or storage mutation attempted. |
| `npm audit` | **Not run** | Network/dependency registry access was unavailable/not established in this environment. |
| Browser, mobile, and E2E | **Not run** | No browser automation or staging deployment was available. |

The existing database integration test originally selected an arbitrary existing course/week using `DATABASE_URL`, upserted its assignment, and deleted its assignment resources. That could overwrite real data when connected. It skipped here because the database could not be reached, so it made no row changes in this run. It is now gated on `TEST_DATABASE_URL`, creates unique fixtures inside a transaction, and intentionally rolls that transaction back.

## Findings register

| ID | Severity | File / endpoint | Evidence and impact | Fix / verification |
|---|---|---|---|---|
| PR-01 | **P1** | `app/student/actions.ts` registration action | Failure to write `StudentApplication` (including the continuation-token hash) was logged and swallowed; the action could send a success message although the emailed continuation URL had no matching persisted token. A student then could not continue registration. | **Fixed:** return a generic form error and preserve name/email/phone after the write fails. TypeScript and full tests pass; no DB-backed failure injection available. |
| PR-02 | **P1** | `tests/weekly-assignment-save.test.ts` | The old “Live DB Integration” test changed the first existing course's week assignment and deleted its attached resources when `DATABASE_URL` was reachable. This could destroy production assignment state during `npm test`. | **Fixed:** requires `TEST_DATABASE_URL`, creates uniquely named fixtures, verifies DB reads within a transaction, and rolls all fixture writes back. Post-fix suite passes and skips the integration case unless explicitly configured. |
| PR-03 | **P1** | Deployment / external environment | Database is unreachable from this audit environment; migration state and operational persistence cannot be confirmed. RLS/backup configuration and storage/payment settings also have no evidence here. | **Open:** verify with staging credentials and read-only production checks; do not run migrations against production as part of this audit. |
| PR-04 | **P1** | Course content / `docs/st-dl101-launch-readiness.md` | Existing report says the ST-DL101 course has 156 pending lesson-content markers and pending practical datasets and should remain draft. It is dated historical evidence; current data was not reachable. | **Open:** confirm each launch course's published status and content completeness in the admin dashboard/staging database before promotion or advertising. |
| PR-05 | **P1** | Payment operations | Code has robust server-side verification, but no sandbox transaction matrix, webhook delivery test, merchant currency eligibility, live webhook URL, or reconciliation/chargeback process was verified. | **Open:** execute the payment test matrix below in Paystack test mode, confirm webhook dashboard configuration, and establish reconciliation before live mode. |
| PR-06 | **P1** | Email and account recovery | Registration and password-reset email senders are implemented, but sender-domain authorization, deliverability, links on the intended domain, and retry behavior are unverified. | **Open:** verify sender/domain and perform registration/reset email smoke tests in staging. |
| PR-07 | **P2** | `lib/auth/rate-limit.ts` and DB | Rate limiting is persisted in the application DB; retention/cleanup and distributed behavior under production serverless concurrency were not verified. | **Open:** confirm limiter window semantics, add safe expiry cleanup/retention if absent, and monitor throttling/abuse. |
| PR-08 | **P2** | Admin assignment resource actions | `addAssignmentResourceAction` deletes a failed upload on DB failure, but storage/delete failures are ignored and no recovery queue is visible. This can leave an orphaned R2 object; deletion after DB removal can also leave an orphan if R2 deletion fails. | **Open:** operationally reconcile orphaned objects; consider a durable cleanup job/outbox if volume warrants it. |
| PR-09 | **P2** | Mobile and public conversion pages | Responsive CSS/components exist, but no viewport test confirmed navigation, checkout, PDF/video, assignment upload/submission, or admin layouts on mobile. | **Open:** verify at common 360–390 px widths on real browsers before campaign spend. |
| PR-10 | **P2** | Legal, privacy, support, and incident operations | Code and repository do not establish reviewed privacy terms, purchase/refund policy, data retention/deletion, dispute handling, contact/support SLAs, monitoring, or restored backups. | **Open:** business and legal review required before first paid student. |

No confirmed SQL injection, client-controlled payment price, unsigned-webhook settlement, or student grade mutation was found in the inspected paths. This is a scoped source review, not a complete penetration test.

## Payment path and required test matrix

```text
Student -> authenticated server action -> load published course price/currency
        -> create/reuse order snapshot -> initialize Paystack on server
        -> hosted checkout -> signed charge.success webhook OR student callback
        -> server calls Paystack verify endpoint
        -> compare reference + amount + currency + purchase metadata
        -> DB transaction: Payment SUCCESS + Order PAID + Enrollment ACTIVE
```

The adapter uses the server secret, sends amount as subunits, and validates the returned checkout host. Paystack's official documentation says transaction amounts are sent in supported currency subunits, recommends webhook verification, and requires signature validation using HMAC SHA-512; these match the inspected implementation. See [Paystack Transactions API](https://paystack.com/docs/api/transaction/), [Paystack webhook verification](https://paystack.com/docs/payments/webhooks/), and [Paystack payment verification](https://paystack.com/docs/payments/verify-payments/).

| Scenario | Source-level assessment | Runtime result |
|---|---|---|
| Success / failed / abandoned / pending | Status mapping and settlement transitions are implemented | Not executed against Paystack sandbox |
| Invalid reference / amount mismatch / currency mismatch | Reference lookup and amount/currency equality checks exist | Unit tests cover rules; sandbox not run |
| Duplicate webhook / repeated verification | Terminal-state and conditional update guards are present; DB transaction is idempotency boundary | Not verified against a reachable DB |
| Invalid signature | HMAC SHA-512 compared timing-safely; malformed signatures rejected | Source and existing unit tests inspected; no HTTP endpoint test reported |
| Student A payment associated with Student B | Verification action checks stored order ownership; service accepts optional student/order constraints | Not exercised end-to-end |
| Payment provider success then DB failure | Transaction rolls back DB settlement; webhook responds 503 to encourage retry; no automatic reconciliation job was found | Not induced in a safe environment |
| Unpaid course access | Protected course route checks enrollment on the server | Not tested with HTTP/browser request |

**Payment conclusion:** implementation appears structurally sound from source, but payment-to-enrollment is **not certified safe for production** until isolated sandbox cases, webhook retries, database failure recovery, merchant currency support, and reconciliation are demonstrated.

## Scorecard

Scores reflect evidence available in this audit, not confidence inferred from existing UI.

| Area | Score | Evidence | Remaining risks |
|---|---:|---|---|
| Application build and configuration | 4/10 | Prisma client generated; strict TypeScript passed; ESLint failed; Turbopack failed and Webpack did not complete | Get build and lint green in CI/staging |
| Authentication and authorization | 6/10 | Separate persisted sessions, bcrypt, server guards and route layouts inspected | No live endpoint/browser tests; registration error path fixed but no database failure injection |
| Database integrity | 4/10 | Prisma relations, uniques, indexes and payment migration inspected | DB unavailable; migration drift, backups, and production query behavior unknown |
| Payment security | 7/10 | Server price snapshot, signed webhook, verification, amount/currency checks, transactional settlement | No sandbox or merchant dashboard evidence; recovery/reconciliation unknown |
| Course enrollment | 5/10 | Enrollment checks and order path inspected | No end-to-end registration-to-paid-enrollment verification |
| Course and video delivery | 4/10 | PDF/PPTX/video components and resource access paths exist | Actual protected delivery, mobile playback, and lesson content not verified |
| Quiz functionality | 6/10 | Relational models, server grading and policy tests exist | No live student/admin scenario or persisted attempt validation |
| Assignments and grading | 5/10 | Save action, transactional persistence, submissions/review paths and validation inspected | DB/R2 unavailable; full create-to-feedback flow not tested |
| File uploads and storage | 4/10 | Presigned uploads, MIME/size checks and short-lived signed URLs exist | No R2 test; orphan cleanup and private access not verified |
| Mobile responsiveness | 3/10 | Responsive styles/components exist | No viewport testing |
| Performance | 3/10 | PDF rendering/cache utilities and optimized Next build configured | Build failed; no bundle, Core Web Vitals, query, or latency measurements |
| SEO and public website | 5/10 | Metadata, sitemap, robots and public routes exist | Production host, content claims, conversion journey, and social previews unverified |
| Privacy and legal readiness | 2/10 | No verified legal or retention evidence in audit | Counsel/business review and policies needed |
| Monitoring and recovery | 2/10 | Server logging and Vercel config present | Error monitoring, backup restore, alerting, payment and upload recovery unknown |
| Overall production readiness | **4/10** | Significant architecture exists; no external or end-to-end proof | Keep paid public launch blocked |

## Implementation summary

- Modified `app/student/actions.ts`: failed registration application/token persistence no longer returns a false success.
- Modified `tests/weekly-assignment-save.test.ts`: integration test now requires a dedicated `TEST_DATABASE_URL`, creates isolated unique data, and rolls back all writes.
- No schema migration was added. No production data, payment, DNS, cloud account, or environment settings were changed.
- Post-fix validation: tests **210 passed / 0 failed / 2 skipped**, TypeScript **passed**, lint **failed (31 errors / 48 warnings)**, Turbopack build **panicked**, Webpack build **interrupted after no progress**. No end-to-end, database, R2, Paystack, or email runtime validation was possible.

## Launch blockers and recommended order

### Before the first paying student

1. Obtain a dedicated staging database and prove migrations apply there; inspect production migration history read-only and confirm backup/restore procedures.
2. Run post-fix lint/type/test/build checks in CI; resolve the Next build failure and require it green.
3. Run registration, login, reset, course enrollment, protected-content, quiz, assignment, upload, submission, grading, and feedback browser flows against staging.
4. Run all payment cases in Paystack test mode, including invalid signature, mismatch, duplicate delivery, ownership mismatch, and delayed DB failure/retry. Confirm webhook URL and currency support in Paystack dashboard.
5. Verify R2 private bucket/access configuration, signed URL expiry, upload size/type boundaries, and recovery of partial upload/database failures.
6. Confirm email sender domain and deliverability; test verification and password-reset links on the chosen canonical domain.
7. Confirm content completeness and datasets for each course selected for sale. Keep incomplete courses unpublished.
8. Publish reviewed privacy notice, terms, course price/refund/cancellation policy, contact/support details, data retention/deletion process, and dispute handling with qualified legal review for Nigerian and target-market obligations.
9. Enable error monitoring, safe redacted server logs, database backup monitoring, restore procedure, incident contacts, and rollback plan.

### Can wait until after launch

- Performance tuning beyond measured issues, based on real traffic and Core Web Vitals.
- Cleanup-job automation for orphaned R2 objects if manual volume is initially low and a documented reconciliation process exists.
- Optional certificates and other nonessential learner enhancements.

## Domain launch checklist

Domain purchase and DNS are outside this audit and were not changed. Before DNS edits, use the current instructions shown in the Vercel project domain setup and the registrar's DNS panel; exact records depend on the project's assigned Vercel values.

1. Purchase the chosen `.com` from the preferred registrar and enable registrar account MFA/renewal.
2. Add the domain and any `www` variant to the Vercel project; use Vercel's displayed verification/DNS records exactly.
3. Verify domain ownership and wait for Vercel to report valid DNS and HTTPS certificates.
4. Choose one canonical host (`https://...`) and redirect the other host to it.
5. Update production `APP_URL` and `NEXT_PUBLIC_SITE_URL`; review auth/reset/registration callbacks, Paystack callback and webhook URL, Brevo sender/domain, CORS allowlists, and any R2 CORS origin. Make these changes manually after staging verification.
6. Confirm sitemap, robots, canonical tags, Open Graph URL and social-card preview use the new host.
7. Smoke-test signup/verification/reset, login/logout, course checkout in test mode, webhook, resource upload/access, and redirects on the new hostname.
8. Keep old Vercel hostname routed during transition and monitor 404s, email link failures, and webhook delivery.

Do not copy DNS values from generic examples; inspect Vercel's actual project configuration first.

## Marketing, legal, and operations readiness

- **Social profiles/general educational posts:** may begin now if they do not claim unverified course availability, student outcomes, accreditation, or testimonials.
- **Course promotion, paid advertising, registration campaign:** wait until public course content, prices, support/refund terms, and registration/payment conversion are verified.
- **Test students:** use only staging/test accounts and test payment mode after staging flows are working; avoid inviting real users to a database whose state and backups are unknown.
- **Accepting real payments/public launch:** not now.
- Add and review privacy policy, terms, course purchase/refund/cancellation rules, support/contact details, cookie disclosures appropriate to actual analytics, student deletion/retention, dispute process, and academic integrity/submission rules. A qualified lawyer should assess Nigeria Data Protection Act obligations and other jurisdictions where students are actively recruited. No compliance certification is claimed.
- Establish a support inbox, response owner, payment reconciliation cadence, backup restoration drill, incident escalation, deployment rollback, dependency patching cadence, and safe redaction policy before launch.

## Recommendation answers

1. **Can you purchase and connect the `.com` now?** Yes, domain purchase/setup is safe as an independent step; validate actual Vercel records and avoid changing production app variables until staging checks are ready.
2. **Can you publish social content now?** Yes, general brand/educational content; hold claims about enrollment availability, outcomes, accreditation, or course readiness until verified.
3. **Can you invite test students now?** Only in a separate staging/test environment with test accounts and test payments. Do not use the currently unverified production database.
4. **Can you accept real payments now?** No.
5. **Can you launch publicly and advertise widely now?** No.
6. **What must be fixed/verified first?** Green production build; safe isolated DB and migrations/backups; full staging user journeys; Paystack sandbox/webhook/reconciliation; R2 and email verification; course content completeness; legal/support/monitoring readiness.
7. **What can wait?** Optional product enhancements and performance optimizations without measured bottlenecks.
8. **Recommended next action:** provision or designate staging database/provider credentials, then run an isolated end-to-end release rehearsal. Keep production payment keys and production data out of automated tests.
