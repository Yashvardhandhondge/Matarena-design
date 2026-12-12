# Matarena Platform – Foundation Specification

2026-09-18 · @Someone

Build order for the shared foundation (grunnstruktur) that every Matarena project runs on, with Bergen Matfestival as the first branch. Read this before the Festival Operations Module spec; that document describes the festival domain, this one describes what it stands on.

## 1. Purpose

The foundation is the set of shared services every Matarena project uses: contacts, work items with owners and deadlines, forms and requests with automatic reminders, metrics and surveys, files, notifications, audit, and an AI service. It is built once. Projects — Bergen Matfestival, Norsk Siderfestival, Bergen Sjømatfestival, Sjømatspire, the networks — are branches (Norwegian: grener) that use the foundation without sharing operational data with each other. An AI layer works on top of whatever the branches collect.

The foundation is built first because everything else is a thin layer on it. The festival domain (sessions, dishes, procurement, handover phases) in the Festival Operations Module spec adds domain entities and views on top of the foundation's work items, requests and contacts; it does not reimplement them. If the foundation is right, a new branch is configuration and templates; if it is wrong, every branch inherits the fault.

What the board approved (28 September 2026): an investment in this foundation with an AI layer, Bergen Matfestival as the first branch in daily use by mid-November 2026, further branches and functions through June 2027. That date, not the mid-October date in the earlier module spec, is the target.

This document defines: the three-layer architecture; the tenancy and branch model; each foundation service and its contract; the canonical data model; isolation rules; the AI layer contract; the build order for phase 1; and the definition of done. Domain detail stays in the module spec, which this document references by section.

## 2. Architecture

Three layers, built bottom-up. Nothing in a higher layer may bypass the layer below it.

```mermaid
flowchart BT
  F[Foundation<br/>identity · contacts · work items · forms & requests · notifications · scheduler · metrics & surveys · files · audit · import/export]
  F --> B1[Branch: Bergen Matfestival]
  F --> B2[Branch: Norsk Siderfestival]
  F --> B3[Branch: Sjømatspire]
  F --> B4[Branch: Bergen Sjømatfestival]
  F --> B5[Branch: Networks]
  B1 --> AI[AI layer<br/>summaries · drafts · theme analysis · reports · notes-to-tasks]
  B2 --> AI
  B3 --> AI
  B4 --> AI
  B5 --> AI
```

| Layer | Owns | Does not own |
| --- | --- | --- |
| Foundation | Organization, branches, users and roles, contacts, work items, forms, requests, reminders, notifications, scheduled jobs, metrics, surveys, files, audit log, import/export, the AI service | Any festival- or school-specific entity |
| Branch (domain module) | Domain entities and views for one kind of project: for festivals, sessions, dishes, procurement, handover phases (module spec sections 7–9); for Sjømatspire, school visits and chef load; for networks, membership and events | Its own copy of tasks, forms, contacts or reminders — it uses the foundation's |
| AI layer | Prompt templates, context assembly from branch data, generated drafts with provenance, review state | Any write to foundation or branch data without a human action |

A branch is not a code fork. Bergen Matfestival and Norsk Siderfestival are two instances of the same festival domain module, configured differently. Sjømatspire is an instance of a smaller school-programme module. The foundation does not know what a festival is; it knows organizations, branches, contacts, tasks, requests and metrics.

## 3. Tenancy and branch model

One Organization (Matarena) holds many Branches; a Branch holds many Editions (one per year or season). Almost every row in the system belongs to exactly one Branch; contacts belong to the Organization and are linked into Branches through participations.

```mermaid
flowchart TD
  Org[Organization<br/>Matarena AS] --> Br1[Branch<br/>Bergen Matfestival]
  Org --> Br2[Branch<br/>Sjømatspire]
  Org --> P[Party registry<br/>org-level contacts]
  Br1 --> E1[Edition 2026]
  Br1 --> E2[Edition 2027]
  Br2 --> E3[Edition 2026/27]
  P -. participation .-> E1
  P -. participation .-> E3
```

| Entity | Meaning | Examples |
| --- | --- | --- |
| Organization | The tenant; one per customer | Matarena AS |
| Branch (gren) | A project workspace with its own members, roles, editions, tasks, requests, metrics, templates and settings; has a domain module type | Bergen Matfestival (festival), Sjømatspire (school programme), Smak av kysten (network) |
| Edition | One run of a branch, with dates; the unit that is cloned year to year | Bergen Matfestival 2026, Sjømatspire 2026/27 |
| Party | A contact at organization level: person or organization with a type, category and contact details | Lerøy (sponsor), a chef, a school, Jippie (supplier) |
| Participation | A Party's involvement in one Edition, with role and status | Exhibitor in BMF 2026; chef in Sjømatspire 2026/27 |

Isolation rules, enforced in the data layer, not only in the UI:

- Every branch-scoped row carries branch\_id; every edition-scoped row carries edition\_id and branch\_id. Queries without a branch filter are rejected except for organization-level administration and the Party registry.
- A user's access is a set of (branch, role) pairs plus an optional organization role. Alexandra is organization admin; a coordinator can be owner in one branch and helper in another.
- Party is the only entity shared across branches. A Party's participations are visible only to members of the branch they belong to; the Party's core record (name, org number, contact details, category) is visible to any branch member who can create participations.
- Templates (forms, reminder rules, task checklists) exist at organization level as a library and are copied into a branch when adopted, so a change in one branch never changes another.
- Reporting across branches is an organization-level capability, read-only, and shows aggregates, not operational detail.

## 4. Foundation services and contracts

Each service is a bounded module with a documented interface; branches and the AI layer call these interfaces and nothing else. Phase column shows when the service must exist.

| Service | Responsibility | Interface (what branches call) | Phase |
| --- | --- | --- | --- |
| Identity & access | Users, organization and branch roles, sessions, invitations, magic links for externals | `me()`, `can(user, action, branch)`, `issueExternalLink(request_id, ttl)` | 1 (internal), 2 (magic links) |
| Organization & branches | Organization, Branch, Edition, branch settings, edition cloning with date shift | `createBranch(type)`, `cloneEdition(from, to, shiftDays)` | 1 |
| Contacts (Party registry) | Party CRUD, categories, participations per edition, merge duplicates, history across years | `findParty(query)`, `addParticipation(party, edition, role)` | 1 |
| Work items | Area, Task, owner, helpers, due date, status enum, priority, checklist, comments, attachments, bulk edit, views (by area/owner/week/overdue/mine) | `createTask(...)`, `listTasks(filter)`, `reassign(from_user, to_user, branch)` | 1 |
| Forms | Form schema (text, number, date, choice, file, repeatable rows), rendering for internal and external use, validation, versioning | `renderForm(template_version)`, `validate(submission)` | 2 |
| Requests & reminders | RequestTemplate, InfoRequest state machine (draft → sent → reminded → submitted/overdue → escalated → closed), ReminderRule, Submission versions, bulk send | `send(template, parties, due)`, `state(request)`, `close(request)` | 2 |
| Notifications | Email now, SMS later; template rendering, sender/reply-to, delivery and bounce events, digests | `notify(channel, recipient, template, payload, schedule)` | 1 (email) |
| Scheduler | Recurring and one-off jobs: task reminders, request reminders, weekly digests, imports | `schedule(job, when)`, `cancel(job)` | 1 |
| Metrics & surveys | Metric rows (event, year, name, category, value, source), Survey and SurveyResponse, ImpactIndicator, Theme, year-over-year queries | `recordMetric(...)`, `yoy(metric, years, category?)` | 4 (schema from 1) |
| Files | Attachments and uploads by reference, virus scan, retention | `store(file, owner_ref)`, `url(file_id, ttl)` | 1 |
| Audit | Every create/update/delete on tasks, requests, submissions, parties, metrics, with actor and time | `audit(entity, change, actor)`, `history(entity)` | 1 |
| Import & export | CSV/XLSX import with mapping and review queue; CSV export of every entity; Checkin importer; SurveyMonkey and Mailchimp importers | `import(mapping, file)` → review queue; `export(entity, branch)` | 1 (Excel plan), 2 (Checkin), 4 (surveys) |
| AI service | Prompt templates, context assembly, generation with provenance, review state, usage logging; the only component that holds provider keys | `draft(template, context_refs)` → Draft with sources; `review(draft, decision)` | 4 (staff use Claude Team from phase 1) |

Rules that apply to every service:

- Branch scoping is a parameter of every call, never inferred from a global.
- Every write goes through audit. There is no path that changes tasks, requests, submissions or metrics without an audit row.
- Templates are organization-level libraries copied into branches on adoption.
- Every entity is exportable as CSV from day one; export is a foundation feature, not a later add-on.

## 5. Canonical data model (foundation only)

These entities exist regardless of branch type. Domain modules add their own tables that reference these by id; they never duplicate them.

| Entity | Scope | Key fields | Notes |
| --- | --- | --- | --- |
| Organization | global | name, org number, settings, default locale | One row for Matarena |
| User | org | name, email, org role (admin / none), status | Internal staff and helpers |
| BranchMembership | branch | user, branch, role (owner / coordinator / helper / viewer) | A user may have several |
| Branch | org | name, type (festival / school-programme / network), settings, enabled capabilities, status | Type selects the domain module |
| Edition | branch | name, year/season, start, end, status, cloned\_from | Cloneable with date shift |
| Party | org | type, category, name, org number, contact person, email, phone, tags, merged\_into | Shared registry; categories defined per type |
| Participation | edition | party, edition, role, status, source (Checkin / manual / form), external\_ref | One row per party per edition |
| Area | edition | name, owner, phase (development / production / operations), phase owners, handover date | Generic; the festival module reads phase |
| Task | edition | area, title, owner, helpers, due, status, priority, description, party (optional), request (optional), checklist | Status enum fixed at foundation level |
| Comment | any | parent\_ref, author, body, created\_at | Polymorphic |
| Attachment | any | parent\_ref, file, uploaded\_by | Via Files service |
| FormTemplate | org library / branch copy | name, version, schema (JSON), locale strings | Versioned; sent requests pin a version |
| RequestTemplate | org library / branch copy | name, form\_template\_version, default due offset, reminder rule, email texts |  |
| ReminderRule | branch | offsets (e.g. −7d, −1d, +2d), escalation after n, channel | Attached to templates; overridable per request |
| InfoRequest | edition | template version, party, participation, sent\_at, due, status, token, assigned coordinator | State machine in section 4 |
| Submission | edition | request, version, submitted\_at, values (JSON), files | All versions kept |
| Survey | edition | request template (survey type), target group, opened, closed, channel | Built on InfoRequest |
| SurveyResponse | edition | survey, respondent role, party (optional), values, anonymised | Minimised personal data |
| Metric | edition | name, category (optional), value, unit, source, note | Single table behind year-over-year views |
| ImpactIndicator | edition | indicator, value, source, method note | Kept separate from computed metrics |
| Theme | survey | label, sentiment, count, quotes, reviewed\_by | AI output, editable |
| Notification | org | channel, recipient, template, payload, scheduled\_for, sent\_at, status, bounce |  |
| Job | org | type, payload, run\_at, status, attempts | Scheduler queue |
| ImportBatch / ImportRow | branch | source, mapping, status, flags, reviewed\_by | Every import lands in a review queue |
| AuditEntry | org | entity\_ref, field, old, new, actor, at, branch | Append-only |
| Draft (AI) | branch | template, context\_refs, output, sources, status (proposed / accepted / rejected / edited), reviewer | Section 7 |

Domain tables added by the festival module (Session, Dish, IngredientLine) and the school-programme module (SchoolVisit) reference Edition, Party and Task; they are defined in the module spec, not here.

## 6. Isolation and permission rules

The test for every rule: a Sjømatspire coordinator must never see a Bergen Matfestival task, request or survey response, and a viewer must never see an external contact's phone number.

| Rule | Enforcement |
| --- | --- |
| All branch-scoped reads and writes require an explicit branch context that the caller is a member of | Middleware rejects calls without it; database policies as a second line (row-level security or equivalent) |
| Organization admin can manage branches, users, templates and see cross-branch aggregates, but works inside a branch like any coordinator when editing operational data | Admin actions are a separate API surface |
| Party core record is org-level; participations are branch-level | Reads of a Party's participations are filtered by the caller's branches |
| External contributors have no user account; a magic link grants access to exactly one InfoRequest and its submissions | Token scoped to request\_id, single party, expiry, revocable |
| Viewers (board, partners) see dashboards and aggregates, never personal data of externals or free-text submissions | Viewer role has no read on Submission, SurveyResponse values, Party contact fields |
| Templates copied into a branch are owned by the branch | Library changes create new library versions; branches upgrade explicitly |
| Deletion of a Party or Submission on request is a workflow: mark, anonymise, keep audit | GDPR deletion never breaks referential history |
| Nothing leaves the system to external recipients without a human action or a reminder rule the human configured | No AI-initiated sends; reminders are deterministic |

## 7. AI layer contract

The AI layer produces drafts from data the foundation already holds; it never acts. Every draft carries its sources, and a human accepts, edits or rejects it.

- Prompt templates are configuration, versioned, per use case: status summary, reminder draft, meeting minutes, funding-report draft, notes-to-tasks, survey theme analysis, evaluation report, impact brief. A template declares which context it may receive (entities, branch scope, time window).
- Context assembly is done by the foundation, not by the model: the AI service fetches the referenced rows through the same scoped interfaces a coordinator uses, so the model never sees data the requesting user cannot.
- Output is a Draft with provenance: every figure and quoted passage links to the source row (Metric, SurveyResponse, Task, Submission). Drafts without provenance are rejected by the service.
- Human in the loop: a Draft is proposed → accepted / edited / rejected by a named user. Only accepted content can be copied into a task, a report or an outgoing email. No draft is ever sent to an external party automatically.
- Notes-to-tasks and theme analysis create proposals, not rows: proposed tasks and themes sit in a review queue until accepted.
- Provider abstraction: the service holds the API key and talks to the model provider (Claude API to start); branches and the UI never call a provider directly. Provider, model and prompt version are logged per draft.
- Logging and cost: every call logs template, branch, user, tokens and latency; usage is visible per branch for the June 2027 evaluation.
- Nothing in the foundation or a branch depends on the AI service being available. If it is off, the system runs without drafts.

Until phase 4 the staff use Claude Team directly for minutes, applications and writing, fed by CSV/Markdown exports to Google Drive (module spec F7). The AI service in the platform replaces that for the use cases above once branch data is clean and in daily use.

## 8. Build order

Phase 1 delivers the foundation core plus the Bergen Matfestival branch in daily use by 16 November 2026. Six milestones, in this order; each is usable on its own and each is a prerequisite for the next.

```mermaid
flowchart LR
  M1[M1 Tenancy & identity] --> M2[M2 Parties & branch]
  M2 --> M3[M3 Work items & views]
  M3 --> M4[M4 Notifications & scheduler]
  M4 --> M5[M5 Excel import & review]
  M5 --> M6[M6 Dashboard, export, mobile]
```

| Milestone | Scope | Done when | Target |
| --- | --- | --- | --- |
| M1 Tenancy & identity | Organization, User, Branch, Edition, BranchMembership, roles; login for internal users; audit service; files service skeleton | Alexandra can create a branch and invite four users with roles; every write is audited | 9 Oct 2026 |
| M2 Parties & branch settings | Party registry with categories, Participation, duplicate merge; template library skeleton; Bergen Matfestival branch created with Edition 2026 and 2027 | Supplier and exhibitor parties from the 2026 plan exist once each, with categories | 16 Oct 2026 |
| M3 Work items & views | Area, Task, Comment, Attachment; status enum; single owner + helpers; views by area, owner, week, overdue, mine; bulk edit; clone edition with date shift | A coordinator manages a week of tasks without Excel; 2027 edition cloned from a test 2026 plan in under 15 minutes | 30 Oct 2026 |
| M4 Notifications & scheduler | Email via platform notification service from matarena.no (SPF/DKIM/DMARC); scheduler; task reminders (−3d, due, +3d to area owner); weekly digest | Reminders fire on schedule in a test branch with no manual action; bounces are visible | 6 Nov 2026 |
| M5 Excel import & review | ImportBatch/ImportRow, mapping rules from module spec section 15, review queue for flagged rows | The real 2026 arbeidsplan is imported; every flagged row reviewed by Alexandra; overdue view verified against 20 sampled rows | 13 Nov 2026 |
| M6 Dashboard, export, mobile | Branch dashboard (tasks by status and area, overdue, requests placeholder); CSV export of every entity; mobile layout for task views and status updates | Monday meeting run from the system; Excel retired; status update from a phone in under 30 seconds | 16 Nov 2026 |

What each later phase adds to the foundation (domain work in the module spec runs alongside):

| Phase | Foundation additions | Enables |
| --- | --- | --- |
| 2 (to mid-Feb 2027) | Forms service; requests & reminders state machine; magic links for externals; bulk send; Checkin importer (CSV, then GraphQL); Norsk Siderfestival branch | Module spec section 6 (B1–B9); exhibitor recruitment for 2027 |
| 3 (to mid-Apr 2027) | Phase owners and handover checklist on Area; owner reassignment in one action; school-programme module type; Sjømatspire branch | Module spec sections 7–9; Sjømatspire; the 2027 handover |
| 4 (to mid-Jun 2027) | Metrics & surveys service live (Survey, SurveyResponse, Metric, ImpactIndicator, Theme); SurveyMonkey and Mailchimp importers; AI service with Draft, provenance and review; year-over-year queries; cross-branch aggregates for viewers | Module spec section 11 (G1–G8) and section 10 (F4–F7); first fully measured festival season |

Sequencing rules:

- Nothing branch-specific is built before M3 is in use. The festival module's Session, Dish and IngredientLine tables wait for phase 3.
- The Metric, Survey and Draft tables are created in phase 1 (empty) so that Party categories, Edition ids and audit are designed with them in mind; the services on top come in phase 4.
- Every milestone ends with a demo to the four staff on their own data, not a test fixture.

## 9. Non-functional constraints that shape the foundation

These are the constraints from the module spec (section 13) that must be designed in at foundation level; the rest apply per module.

- Data in the EU/EEA; Matarena is controller, the supplier is processor; DPA before go-live; AI provider listed as sub-processor.
- Norwegian bokmål for all user-facing strings, from resource files; English in code and admin configuration. The foundation ships with nb-NO as the default locale.
- Mobile-first for external forms and coordinator task views; deployments frozen in festival weeks.
- Audit on every write; full CSV export of every entity at any time; documented data model; no undocumented formats.
- Email from matarena.no with SPF, DKIM and DMARC; bounces surfaced to the sending coordinator.
- Retention and deletion as workflows: contact data active + 24 months; submissions per edition + 3 years; deletion on request within 30 days with anonymisation, not hard delete of history.
- Operating burden on Matarena: none. Runbook, monitoring and a named contact on the supplier side.

## 10. Definition of done for the foundation (end of phase 1)

The foundation is done when the Bergen Matfestival branch runs daily on it and a second branch could be created without new code.

- [ ] Organization, Branch, Edition, User, BranchMembership, Party, Participation, Area, Task, Comment, Attachment, Notification, Job, ImportBatch, AuditEntry in production with migrations; Metric, Survey, SurveyResponse, ImpactIndicator, Theme, Draft tables created (empty).
- [ ] Branch scoping enforced in middleware and at the database; a test proves a coordinator in branch A cannot read branch B by any API path.
- [ ] Every write to Task, Area, Party, Participation produces an AuditEntry; history is viewable per entity.
- [ ] Four staff log in with correct roles; Alexandra is organization admin.
- [ ] The 2026 arbeidsplan is imported through the review queue; all flagged rows reviewed; suppliers exist as Parties with categories.
- [ ] Task reminders and the weekly digest are sent by the scheduler through the notification service from matarena.no; a bounce is visible in the UI.
- [ ] Edition 2027 is cloned from 2026 with shifted dates in under 15 minutes.
- [ ] CSV export works for every entity in the list above.
- [ ] Task views and status updates work on a phone.
- [ ] Monday meeting has been run from the system for two consecutive weeks and the Excel sheet is retired.
- [ ] A second branch (test: Norsk Siderfestival) is created from the admin UI with roles and an edition, with no code change.

## 11. Adding a new branch

A new branch is setup, not development. The steps below are what the admin UI must support by the end of phase 2, and they are the acceptance test for "a new project costs days, not a project".

1. Create the Branch: name, type (festival / school-programme / network), locale, settings.
2. Assign members and roles: owner, coordinators, helpers, viewers.
3. Create the first Edition with dates; optionally clone areas and tasks from another branch's edition as a starting plan.
4. Adopt templates from the organization library: form templates, request templates with reminder rules, task checklists, survey templates. Each adoption copies a version into the branch.
5. Link parties: import a participant list (Checkin CSV/API or upload) or add participations to existing Parties by hand.
6. Configure the domain module for the type: for a festival, venues and session types; for a school programme, chef capacity and school list; for a network, membership categories.
7. Enable AI use cases for the branch (phase 4): which prompt templates are allowed and who reviews drafts.
8. Verify isolation: a member of another branch cannot see the new branch; a viewer sees only dashboards.

Target: steps 1–5 in one working day for a festival branch, half a day for a school programme or network branch.

## 12. Technical decisions for the developers to confirm

The foundation does not prescribe a stack. It prescribes properties. Confirm each decision before M1 and record it in the repo.

| Decision | Recommendation | Why it matters here |
| --- | --- | --- |
| Data scoping | One database, branch\_id on every branch-scoped table, row-level security or equivalent policy layer, plus middleware checks | Four users and a handful of branches do not justify schema-per-tenant; isolation must still be enforced below the application code |
| Form schema | JSON Schema (draft 2020-12) plus a small UI-hints extension for field order, labels and repeatable rows; versioned by content hash | Forms are the interface to hundreds of externals; a standard schema keeps rendering, validation and import consistent |
| Scheduler | A persistent job queue in the database with a worker; idempotent jobs keyed by (rule, target, due) | Reminders must survive restarts and never double-send |
| Email | A transactional provider with EU data residency and bounce webhooks, sending from matarena.no | Deliverability to exhibitors and schools is the product; bounces must be visible to coordinators |
| Magic links | Signed, single-purpose tokens scoped to one InfoRequest, expiring, revocable; no external accounts | Externals never log in; a leaked link exposes one request, not a person's history |
| AI provider abstraction | One internal AI service with a provider interface; Claude API first; prompt templates and context assembly on the platform side | Provider and model can change without touching branches; keys never reach the UI |
| Import pipeline | Staged: upload → mapping → dry-run with flags → review queue → commit; reusable for Excel, Checkin, SurveyMonkey, Mailchimp | Every source Matarena has is a spreadsheet-shaped export; one pipeline serves all |
| Hosting | EU/EEA region; managed database with point-in-time recovery; environments for staging and production | GDPR and the festival-week freeze |
| Observability | Structured logs with branch and user, error tracking, uptime checks, AI usage per branch | Needed for the June 2027 evaluation and for the supplier's runbook |
| Repository layout | Foundation as a package with a public interface; domain modules (festival, school-programme, network) as separate packages depending on it; no domain import inside the foundation | Keeps the layer boundary enforceable in code review and CI |

## 13. Mapping to the module specification and the board paper

This document changes nothing in what Matarena will get; it fixes the order and the boundaries.

| Module spec section | Where it lands | Phase |
| --- | --- | --- |
| 3 Users & roles | Foundation: identity & access, BranchMembership | 1 |
| 4 Domain model | Foundation entities in section 5 of this document; Session, Dish, IngredientLine, SchoolVisit stay in the festival and school-programme modules | 1 (foundation), 3 (domain) |
| 5 A. Internal work plan | Foundation: work items service, milestones M3–M6 | 1 |
| 6 B. External requests & reminders | Foundation: forms, requests & reminders, magic links | 2 |
| 7 C. Courses & ingredients | Festival module on top of Task, Party, InfoRequest | 3 |
| 8 D. Sjømatspire | School-programme module; Sjømatspire branch | 3 |
| 9 E. Phase model & handover | Foundation: Area phases and reassignment; festival module checklists | 3 |
| 10 F. Reporting & AI | Foundation: dashboards and export (1); AI service (4) | 1, 4 |
| 11 G. Evaluation & impact | Foundation: metrics & surveys service, importers; AI theme analysis and reports | 4 |
| 12 Platform boundaries | Superseded by sections 2–4 of this document | — |
| 14 Integrations | Foundation import pipeline; Checkin (2), SurveyMonkey and Mailchimp (4) | 2, 4 |
| 15 Migration from Excel | Foundation import pipeline, milestone M5 | 1 |
| 16 Delivery phases | Dates updated here: phase 1 by 16 Nov 2026, then Feb, Apr, Jun 2027 as in the board paper | — |

The board paper (28 September 2026) describes the same three layers in non-technical terms: grunnstruktur = foundation, grener = branches, KI-lag = AI layer. Where the module spec and this document disagree on dates, this document and the board paper win.
