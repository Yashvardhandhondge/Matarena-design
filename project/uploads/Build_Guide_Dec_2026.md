# Build Guide (Dec 2026): ten specs in one build order, and the prototype screen for each part

Dec 2, 2026 · @Didrik

## 1. Purpose

Ten specs written from 30 November to 2 December 2026 describe new functions for the panel. This guide puts them in one build order and names the prototype screens for each part. It adds no function. Where this guide and a spec differ on what a function does, the spec holds.

| Section | What it gives |
| --- | --- |
| 2 | The ten specs, and whether the copy Yash has is current |
| 3 | The exact changes made to a spec after it was sent |
| 4 | Which spec holds where two of them differ |
| 5 and 6 | One build order in eleven packages, with the tests and the prototype screens for each |
| 7 | What must be in place before a package starts |
| 8 | How to work from the spec, the prototype and the tests |

**The prototype comes first.** A package with new screens is built after its follow-up has been run in the prototype «Matarena-panelet v7», and Didrik has sent the new HTML file. Package 0 has no new screen and can start now.

State on 3 December 2026:

- Follow-up 19 is in the prototype. It holds the screens of the Claude Flow Spec.
- Follow-up 20 is written and not yet run. It holds the page «Ny forespørsel» with step 1 and step 2.
- Follow-ups 21 to 27 were written on 3 December 2026 and are not yet run. Section 10 links them. All eight were checked the same day against the prototype file «Matarena-panelet v7 (7).html».

## 2. The ten specs and the version to use

Yash has nine of the ten specs. Seven of his copies are current, two are outdated, and one spec has not been sent. The nine files were compared with the docs on 2 December 2026.

| Spec | What it adds | Tests | The copy Yash has |
| --- | --- | --- | --- |
| [Claude Flow Spec](https://claude.ai/artifact/SnC3KLHM3rJLUWvev6g4Qd) | The card «Claude» with the briefing, notes and drafts saved from Claude, and helper jobs started from Claude | F1 to F49 | Current |
| [Sending Formats Spec](https://claude.ai/artifact/K87GYv5QXMLFYcRTLbtPpR) | Files attached to a sending, the looks «Vanlig e-post» and «Med profil», the headline, the button text and the fact box, the preview and the test e-mail | S1 to S42 | Current |
| [Helper Data Access Spec](https://claude.ai/artifact/MZA9gHiqB6R8ukwduNfgmB) | The helpers in the panel look up everything the connector can: every kind of thing, a search, and a set of 40 questions in the build | H1 to H34 | Current |
| [Request Wizard Spec](https://claude.ai/artifact/VK2M8tcD2QznpXKdbXC2BT) | Five faults fixed, the sender, a text that can be changed, reminder rows, templates for each group, and «Maler» | W1 to W56 | Current |
| [Contact Details Spec](https://claude.ai/artifact/7f46EippLExKdEarq9umzc) | E-mail and phone of contact persons in and out through Claude, «Kontaktpersoner» in the party card, and the address a sending uses | C1 to C35 | Current |
| [E-mail Template and Reminder Preview Spec](https://claude.ai/artifact/Xbva2YWPzjEPxawwiwb1ws) | The check for square brackets, «Min signatur», the template as the standard look, and a comment and a preview for each reminder | E1 to E32 | Current |
| [Flexible Requests Spec](https://claude.ai/artifact/XUfx3JJrPLZY1cXZvZqPvY) | Questions changed in each sending, the answer type «Fil», SMS, and the form on a phone | R1 to R45 | Current |
| [Task People Spec](https://claude.ai/artifact/1LqcAwuJ3Y4wJL4aVHuYeP) | «Legg til folk» on a task, the rights of a colleague on a task, and «Bytt ansvarlig» | P1 to P40 | Outdated. Six lines changed |
| [Recipients and Full-Page Wizard Spec](https://claude.ai/artifact/CpitGfCzvCZPy4iHGS4iRe) | The wizard on a full page, the tick list of recipients, «Se over og send» in two columns, and recipients from earlier editions | M1 to M52 | Outdated. Section 16 is missing |
| [Work Plan Search and Filter Spec](https://claude.ai/artifact/JEfnTUQJVEYPjhQsxJTutw) | Search and filters in Arbeidsplan, and `search_tasks` | WP1 to WP38 | Not sent |

- **The links hold the newest text.** A Markdown file is a copy from the day it was exported.
- **Didrik sends three files again:** the Task People Spec, the Recipients and Full-Page Wizard Spec, and the Work Plan Search and Filter Spec.
- **The test numbers are unique across the ten specs.** A test is named by its letters and number alone: «WP12», «M44».

## 3. What changed in a spec after it was sent

Three specs changed on 2 December 2026. The other seven are as Yash has them. Nobody has to read a whole spec again: the changes are listed here.

### Recipients and Full-Page Wizard Spec

The copy Yash has ends at section 15. One section and ten tests are new.

| Where | Change |
| --- | --- |
| Section 16, new | «Recipients from earlier editions». An invitation can fetch the parties of the three latest earlier editions with «Hent også fra tidligere utgaver». Such a party comes into the edition when the sending goes out, and never before |
| Tests | M43 to M52 are new. They stand at the end of section 16 |
| Section 15, build order | One line is new: section 16 is a build step of its own, done right after step 2 |
| Sections 1, 5 and 13 | One paragraph in each points to section 16 |
| Section 11, data model | The row for `SendingRecipient` is replaced by the row in section 16. `party_id` is always set. `event_party_id` is empty for a party from an earlier edition until the sending goes out. `from_event_id` is new. The row is unique on sending and party |
| «Sources» | It is section 17 now |

### Task People Spec

Six lines changed, so the spec agrees with the Work Plan Search and Filter Spec. A filter on a person shows the tasks the person is responsible for, and a tick box adds the tasks the person is on.

| Where | Was | Is now |
| --- | --- | --- |
| Section 6, the row «Oppgaver and the work plan» | The column for the responsible person shows «Maria +1» | The row has the line «med Marita» under the title |
| Section 6, the row «A list filtered on a person» | The list holds the tasks the person owns and the tasks the person is on. «Bare der jeg er ansvarlig» narrows it | The list holds the tasks the person is responsible for. «Ta også med oppgaver de er med på» adds the tasks the person is on |
| Section 10, the row «The tools that list tasks» | `person_role` has the standard any | `person_role` has the standard owner |
| Test P28 | The row shows «Maria +1» | The row has the line «med Marita» under the title |
| Test P29 | A list filtered on Marita holds the task, marked «med» | The work plan filtered on Marita as «Ansvarlig» does not hold the task. With «Ta også med oppgaver de er med på» ticked it does |
| Section 13, build step 4 | «Maria +1» in the lists, and the filter | The line «med Marita» in the lists. The filter is built in the Work Plan Search and Filter Spec |

### Work Plan Search and Filter Spec

Yash has not seen this spec. Its tests were named F1 to F38 for a few hours on 2 December. They are named WP1 to WP38 now, because the Claude Flow Spec uses F1 to F49. The numbers and the texts of the tests are unchanged.

## 4. Where two specs differ, and which one holds

The ten specs differ in 24 places. In each of them the spec written last holds, and the table names it. Every other line of the earlier spec stands.

### The wizard «Ny forespørsel»

| Subject | The earlier text | What holds | From |
| --- | --- | --- | --- |
| Window or page | The Request Wizard Spec does not say | The wizard is a page of its own, with its own address | Recipients and Full-Page Wizard Spec, section 4 |
| The names of the steps | Step 1 is «Mal» | 1 «Mal og spørsmål», 2 «Mottakere», 3 «Tekst», 4 «Frist og purring», 5 «Se over og send» | Flexible Requests Spec, section 11 |
| Step 2 | The group is picked in step 1 only | The types are buttons in step 2, several at once. The list has a tick box on each row, and everyone is ticked. Search, filters and «Legg til aktør» | Recipients and Full-Page Wizard Spec, sections 5 and 6 |
| Recipients outside the edition | The recipients are the parties in the edition | An invitation can fetch parties from the three latest earlier editions | Recipients and Full-Page Wizard Spec, section 16 |
| «Åpne skjemaet» | Opens in a new tab (test W7) | Opens on a full page in the same tab, with «Tilbake til utsendingen» | Recipients and Full-Page Wizard Spec, section 8 |
| «Endre» in step 5 | Opens the step | Opens the controls of the step in a sheet on the last page | Recipients and Full-Page Wizard Spec, section 9 |
| Who receives it, in step 5 | The row «Til: 14 utstillere» | The card «Mottakere», with every name and a cross on each | Recipients and Full-Page Wizard Spec, section 9 |
| The deadline | Starts empty | Comes filled in from the template, 14 days ahead when the template says nothing | Flexible Requests Spec, section 11 |

### Questions and templates

| Subject | The earlier text | What holds | From |
| --- | --- | --- | --- |
| Where the questions are changed | In «Maler», which is built last | In the wizard, for each sending, and that is built first. «Maler» uses the same editor | Flexible Requests Spec, section 5 |
| A question that fills a field in the panel | Cannot be removed (test W50) | Can be removed after a warning. Its answer type is still locked | Flexible Requests Spec, section 5 |
| The library | Three templates | Four. «Invitasjon til påmelding · Partner» was missed | Flexible Requests Spec, section 11 |
| Templates at release | Eight are loaded, and «Invitasjon til påmelding · Restaurant/utstiller» is archived (tests W42 and W43) | The four in the library stay. Three are loaded new: «Påmelding · Utstillere (Checkin)», «Kurs og aktiviteter · Kursholdere» and «Vakter · Bemanning» | Flexible Requests Spec, section 11 |
| Three of the eight | «Påmelding · Utstillere (skjema)», «Påmelding · Festivalrestauranter» and «Avtale · Samarbeidspartnere» are loaded | They are not loaded. The two invitations in the library cover them | Flexible Requests Spec, section 11 |
| A question that takes a file | Not in the Request Wizard Spec | The answer type «Fil» | Flexible Requests Spec, section 7 |
| SMS | Not in the Request Wizard Spec or the Contact Details Spec | An SMS with the first e-mail and with the reminders, behind the switch «SMS fra panelet» | Flexible Requests Spec, section 9 |

### The e-mail

| Subject | The earlier text | What holds | From |
| --- | --- | --- | --- |
| The standard look | «Vanlig e-post» for every type until an administrator changes it | «Med profil» for every type, from the moment a profile is saved. «Oppgaver til en kontakt» is still «Vanlig e-post» | E-mail Template and Reminder Preview Spec, section 3 |
| The first profiles | One, for Bergen Sjømatfestival | That one, and one for Matarena AS. A branch with no profile of its own uses the second | E-mail Template and Reminder Preview Spec, section 3 |
| The build order of the Sending Formats Spec | Steps 1, 2, 3 and 4 | Its step 3, the profile and the template, is built before its step 2. The check for square brackets is taken out of its step 1 and built first | E-mail Template and Reminder Preview Spec, section 13 |
| The check for square brackets | Reads the first text | Also reads the reminder text and every comment | E-mail Template and Reminder Preview Spec, section 8 |
| Reminders in the preview | One tab «Purring» for all reminders | One tab for each: «Purring 1», «Purring 2» | E-mail Template and Reminder Preview Spec, section 7 |
| The end of a text | The starter texts end with «Vennlig hilsen», {avsender} and «Matarena» | The panel adds the signature. Those three lines are left out when the templates are loaded | E-mail Template and Reminder Preview Spec, section 4 |

### Contact details, the helpers and the connector

| Subject | The earlier text | What holds | From |
| --- | --- | --- | --- |
| E-mail and phone of a contact person | Masked in everything that goes to the model | Not masked for the contact persons of a party when the switch «Kontaktpersoner gjennom Claude» is on. Lists of private persons and guests are as before | Contact Details Spec, section 5 |
| `save_draft_message` | The arguments in the Claude Flow Spec | It also takes the look, the files in `document_ids` and `signature_from`. `look` left out gives the standard look | Sending Formats Spec, and E-mail Template and Reminder Preview Spec, section 10 |

### Tasks

| Subject | The earlier text | What holds | From |
| --- | --- | --- | --- |
| A filter on a person | The first Task People Spec: the tasks the person owns and the tasks the person is on | The tasks the person is responsible for. A tick box adds the others. `person_role` has the standard owner | Work Plan Search and Filter Spec, section 5. The Task People Spec is changed to match (section 3 of this guide) |

### Older specs

Each of the ten specs names, near its top, where it differs from an older spec. Four of them matter most when building:

- **The helpers get one tool layer.** The nine lookups from September and the read tools of the connector are merged, and the limit of nine is lifted (Helper Data Access Spec, section 4).
- **Two words leave the screen.** «Utkast (KI)» becomes «Utkast», and «assistenten» becomes «medhjelperne» (Helper Data Access Spec).
- **The tile «Medhjelpere» is removed** from the task page and the task panel. The Task Panel Spec said it stays (Task People Spec, section 3).
- **A single party comes with its contacts** without the flag `include_contact` (Contact Details Spec, section 5).

## 5. One build order in packages

The build steps of the ten specs are put into eleven packages, 0 to 10. A package holds the steps that share screens, so one follow-up in the prototype shows all of it. Packages 1 to 8 match follow-ups 20 to 27, one to one.

| Package | What is built | Prototype | Starts after |
| --- | --- | --- | --- |
| 0 | What is wrong today and needs no new screen: the sender, the fault in the helper chat, contact details in and out, the check for square brackets | No new screen | Nothing. It starts now |
| 1 | The page «Ny forespørsel», step 1 «Mal og spørsmål» and step 2 «Mottakere» | Follow-up 20 | The follow-up is in the prototype |
| 2 | Step 3 «Tekst» and step 4 «Frist og purring» | Follow-up 21 | Package 1 |
| 3 | The form at the recipient, the answers and the files | Follow-up 22 | Package 1 |
| 4 | Step 5 «Se over og send», the e-mail in both looks, approval, and the page of a sending | Follow-up 23 | Packages 2 and 3 |
| 5 | The party card with «Kontaktpersoner» | Follow-up 24 | Package 0 |
| 6 | People on a task, and «Bytt ansvarlig» | Follow-up 25 | Nothing |
| 7 | Search and filters in Arbeidsplan | Follow-up 26 | Nothing. Its step 3 needs package 6 |
| 8 | «Maler» and the settings: «Avsender», «Profil for e-post», «Min signatur» and «Nye funksjoner» | Follow-up 27 | Packages 2 and 4 |
| 9 | SMS | Follow-ups 21, 23 and 27 | Packages 2, 4 and 5, a provider, and four decisions by Matarena |
| 10 | Claude and the helpers: the Claude Flow Spec, the rest of the Helper Data Access Spec, and the connector step of every spec | Follow-ups 19 and 22 | Each part follows the function it reaches |

Why this order:

- **Package 0 is first** because each part is wrong in the panel today, and none of it waits for a screen. The DNS records can take up to 72 hours to spread, so they are handed over before any code is written.
- **Packages 1 to 4 are one chain.** The invitations to Bergen Sjømatfestival 2027 are what Matarena tests now. Each package builds on the one before.
- **Package 3 stands before package 4** because step 5 shows the form as the recipient gets it.
- **Packages 5, 6 and 7 hang on nothing in the chain.** A second developer can build them beside it.
- **Package 8 is last of the screens.** Its screens are for an administrator. Until it is built, the developers load the templates, the sender and the first two profiles by hand, and section 6 says how.
- **Package 9 waits for things outside the code:** a provider, a sender name the provider has accepted, and Matarena's decisions.
- **Package 10 is not one block of work.** The Claude Flow Spec has its screens in the prototype already, so its steps 1 to 3 can be built at any time. A connector step is built when the function it reaches is released.

A package is released when its tests pass. No spec and no line in this guide sets a date. Didrik and Yash set the dates.

## 6. Each package: spec steps, tests, prototype screens and demo scripts

Every test of the ten specs stands in one package below. A test is run in the first package where every screen it names is built. A test that also names a later screen is run once more there.

### Package 0: start now, no new screen

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Request Wizard Spec, step 1, the parts on the server | The DNS records and the domain in SES. The sender. The greeting and the empty fields. A text on the template in place of the built sentence. The count line and the button in the last step | W1, W3 to W6, W12, W14 to W19 |
| Helper Data Access Spec, step 1 | The helpers get every read tool of the connector. The page context. The list of lookups behind the chip. The two words on the screen | H1 to H11 |
| Contact Details Spec, parts 1, 4 and 5, and the rights from part 2 | Contact persons in through the write tools and the import. Contact persons out. The build test. The rights of a coordinator | C1 to C17, C22, C23, C35 |
| E-mail Template and Reminder Preview Spec, step 1 | The check for square brackets, with «Send likevel» and its log | E1, E3, S10 |

- **Prototype:** no follow-up. The texts that change stand on screens the panel has today, and they are built from the spec.
- **The faults are fixed in the wizard as it stands.** The fixes are in the texts and on the server, so they move with the wizard when it becomes a page in package 1.
- **The sender is set by the developers** for Matarena AS until the card «Avsender» is built in package 8. W13 is run then.
- **The switch «Kontaktpersoner gjennom Claude»** gets its screen in package 8. Until then the developers turn it on when an administrator at Matarena asks for it.

### Package 1: the page, step 1 and step 2

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Recipients and Full-Page Wizard Spec, step 1 | The wizard as a page: the address, the redirect, the heading row, the bottom bar and the saving | M1 to M7 |
| Request Wizard Spec, step 1, the parts on the screen | The form in preview mode. «Mangler fornavn» in step 2 | W2, W7 to W11 |
| Recipients and Full-Page Wizard Spec, section 8 | «Åpne skjemaet» on a full page, with «Tilbake til utsendingen» | M27 to M29 |
| Request Wizard Spec, step 3 | `roles` on the template. Step 1 by group. The line for recipients from another group. The three new templates loaded | W39 to W41, W44, W45 |
| Flexible Requests Spec, step 1 | The list «Spørsmål i skjemaet» with change, remove, add and move. «Tomt skjema». «Hent spørsmål fra en annen mal». The warning for a question that fills a field. The deadline filled in | R1 to R7, R11 |
| Recipients and Full-Page Wizard Spec, step 2 | The types, the tick list with everyone ticked, the count, «Velg alle», «Fjern alle», «Legg til aktør» and the search | M8 to M16, M18 |
| Recipients and Full-Page Wizard Spec, section 16 | «Hent også fra tidligere utgaver» | M43 to M47, M51 |
| Recipients and Full-Page Wizard Spec, step 4, the part in step 2 | The filters, the yellow lines and the line about new parties | M17, M19 to M24 |
| Contact Details Spec, part 3 | The address a sending uses, and the name and address on each row | C18 to C21 |

- **Prototype:** follow-up 20, demo scripts 184 to 198.
- **Steps 3, 4 and 5 are empty pages in the prototype** after follow-up 20, each with one line. In the panel they keep the content the wizard has today until packages 2 and 4 replace it.
- **Tests W42 and W43 are replaced.** Seven templates are in the library and nothing is archived, as section 4 says.
- **W7 holds as section 4 changes it:** the same tab, not a new one.
- **The texts for the seven templates** are loaded by the developers: those of the Request Wizard Spec, section 11, and for the two invitations those of the Flexible Requests Spec, section 11. The three closing lines are left out, as section 4 says.

### Package 2: «Tekst» and «Frist og purring»

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Request Wizard Spec, step 2 | Step 3 with the subject, the text, «Sett inn felt», «Tilbakestill til malens tekst» and the tab «Purring». Step 4 with the deadline and a clock time, the reminder rows and the row for no answer. The worker. The old form removed | W20 to W32, W35, W37, W38 |
| Sending Formats Spec, step 1 | «Vedlegg»: file storage, the limits, files through SES and the checks | S1 to S9, S11 to S14, S16 |
| Sending Formats Spec, step 2, the fields | The three formatting buttons, «Overskrift», «Tekst på knappen» and «Faktaboks» | S17, S18 |
| Sending Formats Spec, step 3, the choice | «Utseende» in step 3 | S23, S31, S34 |
| E-mail Template and Reminder Preview Spec, steps 1 and 2, the parts in step 3 | The check also reads the reminder text and the comments. «Signatur fra». The yellow rows for a greeting and for «ring meg» | E2, E8, E9, E12 |
| E-mail Template and Reminder Preview Spec, step 4, the parts in step 4 | The comment on a reminder row, {kommentar}, and «Se e-posten» | E21, E22 |

- **Prototype:** follow-up 21, demo scripts 199 to 210. It also draws the window «Forhåndsvisning» with the e-mail in both looks, because «Se e-posten» in step 4 opens it. The rest of the preview is built in package 4.
- **The first two profiles are loaded by the developers:** Bergen Sjømatfestival and Matarena AS. The screen «Profil for e-post» comes in package 8.
- **The signature of each colleague is loaded by the developers** from what she hands over. The screen «Min signatur» comes in package 8.
- **The section «SMS» in step 3** is drawn in follow-up 21 and built in package 9. Until then the section is not shown.
- **The fields `attach_url`, `files` and `warnings`** in the connector's answer are released here, with S36, S37 and S39, as the Sending Formats Spec says.

### Package 3: the form at the recipient, the answers and the files

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Flexible Requests Spec, step 2 | The form on a phone: the date field, the keyboards, nothing typed is lost, the page after «Send inn» | R13 to R16 |
| Flexible Requests Spec, step 3 | The answer type «Fil». Upload, the limits, the scan and the storage. The files on the answer and in the list. «Lagre i Dokumenter» | R17 to R26 |

- **Prototype:** follow-up 22, demo scripts 211 to 218.
- **The preview page from package 1 gets its full form here,** with «Vis som».
- **«Filer fra aktøren» on the party page** (the second half of R24) is drawn in follow-up 24 and is run after package 5.
- **The foot line «Ikke send meg SMS»** is built in package 9.

### Package 4: «Se over og send», the e-mail, approval and the page of a sending

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Recipients and Full-Page Wizard Spec, step 3 | Step 5 in two columns, the tab «Skjemaet», the card «Mottakere» with the cross, and the sheets | M25, M26, M30 to M38 |
| Recipients and Full-Page Wizard Spec, step 4, the rest, and section 16 at sending | The page of the sending with «Fikk den», «Tatt ut» and «Ikke nådd». A party from an earlier edition comes into the edition when the sending goes out | M39, M40, M48 to M50 |
| Request Wizard Spec, step 2, the rest | The card «Purringer». A change after approval ends the approval. «Lagre som ny mal» | W33, W34, W54 |
| Sending Formats Spec, steps 1 to 3, the rest | «Forhåndsvis», «Send test til meg», the template in four mail programs, and what ends an approval | S15, S19 to S22, S27 to S30, S32, S33 |
| E-mail Template and Reminder Preview Spec, steps 2 to 4, the rest | The signature in the e-mail. The template as the standard look. One tab for each reminder, the test of a reminder, and the window «Purr» | E4, E6, E7, E11, E13 to E20, E23 to E29 |
| Flexible Requests Spec, step 1, the rest | The lock after the first e-mail, «Rett skrivefeil», «Lagre som ny mal», and a change to the questions after approval | R8 to R10 |

- **Prototype:** follow-up 23, demo scripts 219 to 230. The tab «Utsendinger» in «Forespørsler» is the list of sendings that the Request Wizard Spec, section 10, places there. The name of the tab and its five columns come from the prototype. The prototype also keeps «Planlegg tidspunkt» from its old send step, beside «Send nå» in step 5. No spec of December names it, so ask Didrik before it is built or left out.
- **The whole flow for an invitation works after this package.** It is the right place to stop and test with Matarena.
- **The tab «SMS» and «Send test-SMS til meg»** are drawn in follow-up 23 and built in package 9.

### Package 5: the party card

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Contact Details Spec, part 2 | «Kontaktpersoner» and «Om aktøren» in the card, on «Aktørsiden» and in the register. Saving, and what a viewer and a guest see | C24 to C34 |
| Flexible Requests Spec, step 3, the part on the party page | «Filer fra aktøren» | R24, the second half |

- **Prototype:** follow-up 24, demo scripts 231 to 238. The party card in the prototype has other parts than the card in the panel today, and it never had the tiles «Kontaktperson», «Kontakt», «Type» and «Deltatt». Follow the spec for what is removed in the panel, and the prototype for where the two new blocks stand: «Kontaktpersoner» first, and «Om aktøren» after the agreement.
- **The rights from part 2 are released in package 0,** so a coordinator sees the contact details in the card as it is today.
- **The mark «Vil ikke ha SMS»** on a contact is drawn in follow-up 24 and built in package 9.

### Package 6: people on a task

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Task People Spec, steps 1 and 2 | «Legg til folk» in the header and in «Folk på oppgaven», the picker, the labels on the rows, taking a person off. The tile «Medhjelpere» removed. The rights check on the server | P1 to P20, P30, P32 to P34 |
| Task People Spec, step 3 | «Bytt ansvarlig» with the link and the message, and the new lines in the history | P21 to P26 |
| Task People Spec, step 4 | «Jeg er med på» in «Mitt», the line «med Marita» in the lists, and the notifications | P27 to P29, P31 |
| Task People Spec, step 5 | «Ny oppgave», several tasks at once, the connector tools and the lines in the server instructions | P35 to P40 |

- **Prototype:** follow-up 25, demo scripts 239 to 246. The prototype already had «Med på oppgaven» with a picker, and it never had the tile «Medhjelpere: Ingen» or the line «fikk ny ansvarlig», so P32 and the history lines are tested in the panel. The tick boxes on the rows of Arbeidsplan and the bar «7 oppgaver er valgt» are drawn new in the prototype. The panel keeps the tick boxes and the bar it has today.
- **Steps 1 and 2 go out together,** as the spec says.
- **P29 names the filter in the work plan.** It is run once more after package 7.

### Package 7: search and filters in Arbeidsplan

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Work Plan Search and Filter Spec, step 1 | The bar with «Søk i oppgaver» and «Ansvarlig», working inside «Mitt» and «Hele grenen». The line, the chips and «Nullstill». The link «Filtrer» removed. Phone width | WP1 to WP8, WP12, WP13, WP15 to WP17, WP19, WP34 |
| Work Plan Search and Filter Spec, step 2 | «Område», «Status» and «Flere filtre». The numbers on the tabs. No hits. Ticked rows | WP20 to WP29 |
| Work Plan Search and Filter Spec, step 3 | The rest of the searched places, with the lines «Treff i …». «Ta også med oppgaver de er med på» and the line «med …». What is remembered, and the address | WP9 to WP11, WP14, WP18, WP30 to WP33, WP38 |
| Work Plan Search and Filter Spec, step 4 | `search_tasks` on the same query, and the speed test | WP35 to WP37 |

- **Prototype:** follow-up 26, demo scripts 247 to 253. The follow-up changes Arbeidsplan in Bergen Sjømatfestival only. The other branches in the prototype show an older work plan.
- **Step 1 can go out alone.** It needs nothing from another package.
- **Step 3 needs `TaskCollaborator`** from package 6.

### Package 8: «Maler» and the settings

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Request Wizard Spec, step 4 | «Maler»: the list, the template page, the versions, copy and archive. It uses the editor for questions from package 1 | W47 to W49, W51 to W53, W55 |
| Request Wizard Spec, step 1, the card | «Avsender» with «Navn på avsender», «Sendes fra» and «Svar går til» | W13 |
| Sending Formats Spec, step 3, the screen | «Profil for e-post» with the logo, the three colours and the footer | S24 to S26 |
| E-mail Template and Reminder Preview Spec, step 2, the screens | «Min signatur», and the four new fields in the profile | E5, E10 |
| Contact Details Spec, section 3 | «Nye funksjoner» with the switch «Kontaktpersoner gjennom Claude» | Its tests are among C1 to C17, in package 0 |

- **Prototype:** follow-up 27, demo scripts 254 to 261.
- **Test W50 is replaced:** a question that fills a field can be removed after the warning, as section 4 says.
- **What the developers loaded by hand** in packages 0 to 2 shows in these screens from the first day: the sender, the two profiles, the signatures and the seven templates.

### Package 9: SMS

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Flexible Requests Spec, step 4 | The provider. The two switches and the limit. The section in step 3. The sender name. Sending with the e-mail, the quiet hours and the reminders. The tab «SMS», the test and the status | R27 to R40 |

- **Prototype:** the screens are spread on five follow-ups. The section in step 3 is in 21, the foot line of the form in 22, the tab «SMS» and the status in 23, «Vil ikke ha SMS» in 24, and the switch, the limit and «Avsendernavn på SMS» in 27.
- **Nothing of SMS shows in the panel** until this package is released and «SMS fra panelet» is on.

### Package 10: Claude and the helpers

| Spec and step | What is built | Tests |
| --- | --- | --- |
| Claude Flow Spec, steps 1 to 5 | The card «Claude» and `get_briefing`. Notes. `save_draft_message`. The three helper-job tools. The skills in version 2 | F1 to F49 |
| Helper Data Access Spec, steps 2 to 4 | The registry of kinds with `list_objects`, `get_object` and `get_panel_map`. `search_panel`. The set of 40 questions and the skill «Oppsummer økten» | H12 to H34 |
| Sending Formats Spec, step 4 | The new arguments and answers in the connector | S35, S38, S40 to S42 |
| E-mail Template and Reminder Preview Spec, step 5 | `comment` on a reminder, `signature_from`, and the three in `warnings` | E30 to E32 |
| Flexible Requests Spec, step 5 | A helper reads the text and the pictures of a file. `get_submission_file`. `plan_update_campaign_form`. The SMS arguments | R12, R41 to R45 |
| Recipients and Full-Page Wizard Spec, step 5 | `roles`, `exclude_party_ids` and `from_editions` on `plan_create_campaign`. `recipients` in `get_campaign` | M41, M42, M52 |
| Request Wizard Spec, the connector parts | A draft from Claude opens at step 5. `list_request_templates` with `role`. `plan_save_request_template` | W36, W46, W56 |

- **Prototype:** follow-up 19 for the Claude Flow Spec, demo scripts 171 to 180. Follow-up 22 for a helper that reads a file.
- **Steps 1 to 3 of the Claude Flow Spec need no new prototype work** and no AI service, apart from F25 and F26. They can be built at any time.
- **Step 0 of the Claude Flow Spec needs no developer.** Didrik does it with the staff.
- **A connector part is built when the function it reaches is released.** R45 waits for package 9, and W56 for package 8.

## 7. What must be in place before a package starts

Fourteen things come from outside the code. Each row says who brings it and which package waits for it.

| What is needed | Who brings it | Waits |
| --- | --- | --- |
| The DNS records for matarena.no. They can take up to 72 hours to spread | The developers hand them to Matarena's IT contact, who adds them | Package 0, before any code is written |
| The sender address at matarena.no, and the address answers go to | Matarena | Package 0 |
| The answer to whether «Kontaktpersoner gjennom Claude» is turned on | An administrator at Matarena | Package 0, the part «Out» |
| The follow-up of the package run in the prototype, and the new HTML file | Didrik | Each of packages 1 to 8 |
| Last year's parties in the panel as an edition | Matarena and Didrik, with «Importer» or through Claude | Section 16 in package 1. It gives nothing before an earlier edition holds its parties |
| The permanent file storage in production | The developers | Packages 2 and 3 |
| The logo as a PNG file, at least 320 px wide, for Matarena AS and for Bergen Sjømatfestival. The three colours for each. The line and the website for the signature | Matarena | Package 2, for the two profiles |
| The title and the phone number of each colleague, for «Min signatur» | Each colleague | Package 2 |
| A virus scanner for files from recipients | The developers | Package 3 |
| The four mail programs the template is tested in | The developers | Package 4 |
| Four decisions on SMS: whether «SMS fra panelet» is turned on, the sender name of at most 11 characters, the limit for a month, and which sendings go by SMS | Matarena | Package 9 |
| An SMS provider, and a sender name the provider has accepted | The developers | Package 9 |
| The AI service | The developers | Package 10: the helper jobs and a helper that reads a file |
| The skills in version 2 | Didrik writes them, and an owner of the Claude plan uploads them | Package 10, the last step of the Claude Flow Spec |

- **The mobile numbers for SMS** come in with the contact persons in packages 0 and 5.
- **Nothing in package 0 waits for Matarena** apart from the DNS records, the sender address and the answer about the switch.

## 8. How to build from the spec, the prototype and the tests

The spec says what a function does, the prototype says what it looks like, and the tests say when it is done. One package goes through six steps.

1. **Read.** Read the spec steps of the package in section 6, in the newest text, and the rows of section 4 that touch them.
2. **Look.** Open the newest prototype file and run the demo scripts of the follow-up. They show every state of the new screens, one click at a time.
3. **Build.** Build locally, as today.
4. **Compare.** Open each new screen in Chrome beside the prototype, and check that the two match. Save the screenshots for Didrik.
5. **Test.** Run the tests of the package in the demo company. The package is released when they pass.
6. **Report.** Tell Didrik which tests passed, send the screenshots, and name every place where the spec and the prototype did not agree.

### What each source decides

| Source | Decides |
| --- | --- |
| The spec | What a function does: the texts on the screen, the rules, the rights, the data model, the connector tools, the server instructions and the tests |
| The prototype | What it looks like: the layout, where a control stands, the sizes, the colours and the states of a screen |
| This guide | The order, and which spec holds where two differ |

### When the prototype and a spec differ

| Case | What to do |
| --- | --- |
| A text on the screen differs | The spec holds |
| The prototype has a label the spec does not name, such as «Legg til valg» | Use the label as it stands in the prototype |
| The prototype has a control that would send, change or store something the spec does not describe | Do not build it. Ask Didrik |
| The spec has a new screen the prototype does not show | Wait for the follow-up |
| The spec has a text or a line on a screen that exists | Build it from the spec |
| A step in the prototype says «Dette steget bygges i oppfølging 21.» | It is a placeholder, not a design |
| A newer follow-up redraws a screen | The newest prototype file holds |
| The prototype has a question before a change, a count line or a small window that no spec names, such as «Slå på ‹SMS fra panelet› for hele Matarena?» in follow-up 27 | Build it as the prototype shows. It sends and stores nothing new |
| A yellow line in the prototype has a sentence before the text of the spec, such as «Godkjenningen falt bort. Vedlegget er byttet.» | Build both sentences. The second one is the text the spec and its test name |

### Example data in the prototype

Nothing from the example data is loaded into the panel.

- The parties, the contact persons and the addresses that end in «.example» are made up.
- The numbers on tabs and in counts fit the example data and nothing else.
- The prototype shows the seven templates of section 4. For the four the panel has today, the answer types and the choices in the prototype are examples. The panel keeps its own templates as they are.
- The three new templates are loaded from the Request Wizard Spec, section 11, not from the prototype.

## 9. Rules that hold in every package

Twelve rules come from the specs and hold for every package. A test that passes while one of them is broken has not passed.

1. **A person sends.** Nothing goes to a party outside Matarena before a person clicks in the panel. No connector client and no helper sends, approves, ticks the box that skips approval, or clicks «Send likevel».
2. **Matarena's address.** Every e-mail goes from the address at matarena.no. No gmail.com address is a sender or a reply address.
3. **Logged, and can be undone.** Every change by a person, a helper or Claude is in the change log, and can be undone for 24 hours. An import can be undone for 7 days.
4. **The rights of the person.** What a person may see and do is the same in the panel, for the helpers and through the connector.
5. **No writing outwards.** The panel never writes to Checkin, PowerOffice, Microsoft 365, SharePoint, Drive or Claude. It never reads Claude's chats, memory or projects.
6. **Private persons stay masked.** The e-mail and phone of crew members and participants on lists stay out of the connector and the model until the personal-data step. Contact persons of parties are opened by the switch «Kontaktpersoner gjennom Claude».
7. **Guests and amounts.** A guest sees no contact details, no notes and no amounts. Amounts show only for people with «Ser økonomi».
8. **Refused in every field.** Health details, national identity numbers and bank account numbers.
9. **Off in production.** Private branches, lists of private persons and the e-mail flags stay off until the personal-data step.
10. **No shared accounts.** No developer uses the account of a staff member, in the panel or in Claude.
11. **The words on the screen.** The four helpers are Innhenteren, Sammenstilleren, Referenten and Evaluereren, together «Medhjelperne». The words «Assistenten», «KI» and «agenter» are on no screen.
12. **Easy to read.** Text at 17 px, at most five columns in a table, one main button on a screen, yellow for what is missing, and red only for what is overdue.

## 10. Sources

The ten specs are linked in section 2. The other sources are the plan for the prototype and the follow-ups.

| Source | What was taken from it |
| --- | --- |
| The ten specs | The build order, the tests and the section «Not in this spec» of each, and the places where a spec says it differs from an earlier one |
| The nine Markdown files Didrik sent Yash, compared with the docs on 2 December 2026 | Which copies are current (section 2), and the exact changes (section 3) |
| [Prototype-analyse og masterprompt-plan](https://claude.ai/artifact/Rqst2Bya4GGr9f1aSxpVxM), in Norwegian | Follow-ups 20 to 27, what each one covers, and the order they are run in |
| [Masterprompt – Oppfølging 19](https://claude.ai/artifact/YTh1EzAvG4fBF5u3TvkFaf), in Norwegian | The screens of the Claude Flow Spec, demo scripts 171 to 180 |
| [Masterprompt – Oppfølging 20](https://claude.ai/artifact/Wz9qLvfqRy5bgPLaRZqbDF), in Norwegian | The page «Ny forespørsel» with step 1 and step 2, demo scripts 184 to 198 |

Follow-ups 21 to 27 were written on 3 December 2026, in Norwegian:

- [Masterprompt – Oppfølging 21](https://claude.ai/artifact/J7VkNFCemFvwWDWRZ7Fi8w): step 3 «Tekst» and step 4 «Frist og purring», demo scripts 199 to 210
- [Masterprompt – Oppfølging 22](https://claude.ai/artifact/2Sf8Rejspcx6ixdUtWnxuk): the form at the recipient, the answers and the files, demo scripts 211 to 218
- [Masterprompt – Oppfølging 23](https://claude.ai/artifact/D9WZB7HNfRudymY6CExBzK): step 5 «Se over og send», approval and the page of a sending, demo scripts 219 to 230
- [Masterprompt – Oppfølging 24](https://claude.ai/artifact/FWbdUpQ23ryA86isN5pcY9): the party card, demo scripts 231 to 238
- [Masterprompt – Oppfølging 25](https://claude.ai/artifact/1wDJEjafyg2TZ34ENsWuLi): people on a task, demo scripts 239 to 246
- [Masterprompt – Oppfølging 26](https://claude.ai/artifact/2FHLkuQ3ePTwCNCSYJEEZN): search and filters in Arbeidsplan, demo scripts 247 to 253
- [Masterprompt – Oppfølging 27](https://claude.ai/artifact/KsXM7uyy443CB5YUPXnMDk): «Maler» and the settings, demo scripts 254 to 261

This guide is updated when a follow-up is written or run, and when a spec changes. It was last checked on 3 December 2026.
