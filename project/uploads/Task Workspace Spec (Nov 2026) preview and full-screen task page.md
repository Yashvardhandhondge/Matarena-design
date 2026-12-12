# Task Workspace Spec (Nov 2026): preview and full-screen task page

Nov 19, 2026 · @Didrik

## 1. Purpose

A task gets two levels: a preview that answers "how does it stand?" in a few seconds, and a full-screen page, «Oppgavesiden», where everything about the task is seen and done.

The page must show, without leaving it:

- what the helpers have done on the task, step by step, and what they wait for
- what remains
- what each person on the task has done and still has open
- what the external parties have answered, and who must be reminded
- what is missing, with a way to fill each gap by hand or by asking a helper
- everything that has happened, by colleagues, helpers and parties, in one visible history

This document builds on the Task Panel Spec. Its parts (editing by hand, people on a task, the helper chat, registration outside Checkin, e-mail flags, approval before sending) are placed on this page in section 11. Most of what the page shows is already stored. The page gathers it. Three things are new: the rules that work out what remains and what is missing, helper jobs with visible steps, and the history.

A note on words. The client calls this an «arbeidsområde». In the panel «Område» already means a group of tasks in the work plan, so the full-screen level keeps the name it has in the prototype: «Oppgavesiden».

## 2. The screen today

The sheet that opens on a task is thin: it shows four cards and one line from an assistant, and nothing about the work. The table is read from the screenshot the client sent on 19 Nov 2026 at 18:30, of the task «Frivilligvakter helg» in Bergen Matfestival.

| Part | Seen | Gap |
| --- | --- | --- |
| Header | «Arbeidsplan · Bergen Matfestival», the title, and the note «38 av 60 dekket» | No way to open the task in full screen |
| «I én setning» | One sentence with task, status, area, owner and deadline as links | Repeats the four cards under it |
| Status chip | «Denne uken» | Says when, not how the task stands |
| Cards | Område, Ansvarlig, Frist, Merknad | No people besides the owner, and no progress |
| «Assistenten» | «Oppgaven er i rute. Jeg sier fra hvis noe den avhenger av blir forsinket.» with «Utsett én uke» and «Spør videre» | The word «Assistenten» is not to be used. Nothing shows what a helper has done. «Utsett én uke» stands twice on the screen |
| «Aktører på oppgaven» | «ingen aktører ennå» and «Legg til» | No answers, and nobody to remind |
| «Verktøy på oppgaven» | «ingen ennå» and «Legg til» | None |
| Footer | «Utsett én uke», «Spør Assistenten», «Slett», «Merk ferdig» | «Spør Assistenten» must name the helpers |
| Not on the screen at all |  | What remains, what is missing, what people have done, the answers from parties, and the history |

Section 2 of the Task Panel Spec lists the task panel as it was seen in the panel earlier the same day, with more parts than this sheet. Where the code differs from either table, Yash corrects the table. The design below holds either way.

## 3. Two levels: preview and «Oppgavesiden»

The sheet stays as a preview, and one click from it opens the whole task in full screen.

&#91;embedded content: layout of «Oppgavesiden» · header, status, 7 parts on the left, 2 on the right\]

«Gjenstår» comes first because it is what a person opens the task to find out.

|  | Preview | «Oppgavesiden» |
| --- | --- | --- |
| Opens from | A click on a task in the work plan, «Mitt», «I dag» or a search result | «Åpne hele oppgaven» in the preview, Enter in the preview, or a link |
| Answers | How does it stand, and is there something for me? | Everything about the task, and all the work on it |
| Size | The sheet as today | The full window, with its own address |
| Can do | Change the four cards, postpone, mark done, open the page | Everything in the Task Panel Spec and in this document |

- **Its own address.** The page has a URL, so a notification, a colleague or Claude can link straight to it. «Lukk» and the browser's back button return to where the user came from, at the same scroll position.
- **One page, no tabs.** The parts lie under each other in the left column. A row of links under the header jumps to each part and shows its count: «Gjenstår 7», «Deloppgaver 5», «Aktører og svar 20», «Folk 3», «Medhjelpere 1», «Dokumenter 2», «Detaljer». Each part can be folded.
- **The right column stays in view** while the left one scrolls: «Spør medhjelperen» on top, «Det som har skjedd» under it.
- **A subtask** keeps its panel from the right as its preview. «Åpne hele deloppgaven» gives the same page without the part «Deloppgaver».
- **On a phone** the page is one column in this order: header, «Slik står det», «Gjenstår», the other parts, the history. «Spør medhjelperen» is a button fixed at the bottom.
- **An empty part** shows one sentence and one button, never a blank space.

## 4. The preview

The sheet keeps its size and its place. It changes so that it says how the task stands and leads into the page.

| Part of the sheet | Change |
| --- | --- |
| Top right, beside the cross | New: «Åpne hele oppgaven». It is the primary button of the sheet. Enter does the same |
| «I én setning» | Replaced by «Slik står det»: the status sentence and the three counters from section 5. A click on a counter opens the page at that group |
| Status chip | Stays |
| The four cards | Stay, and are changed by a click, as in section 3 of the Task Panel Spec |
| Under the cards | New: one line «Med på oppgaven» with names, and progress such as «2 av 5 deloppgaver · 16 av 20 svar» when the task has subtasks or parties |
| The card «Assistenten» | Replaced by «Siste fra medhjelperne»: the newest line from a helper job on the task, with the helper's name and the time. With no job on the task the card is not shown |
| «Aktører på oppgaven» | Shows the summary from section 7 when there are parties |
| «Verktøy på oppgaven» | As today |
| Footer | «Utsett én uke», «Spør medhjelperen», «Slett», «Merk ferdig». «Spør medhjelperen» opens the page with the cursor in the chat line. «Merk ferdig» is an ordinary button here |

- The word «Assistenten» is gone from the sheet. The helpers are Innhenteren, Sammenstilleren, Referenten and Evaluereren.
- «Utsett én uke» stands once, in the footer.
- An example of the helper line: «Innhenteren, i dag kl. 10.15: Jeg hentet svar fra Checkin. 16 av 20 har svart.»
- The sheet reads the same data as the page, in a light form (section 12).

## 5. The header and «Slik står det»

The top of the page says what the task is and how it stands, in one sentence that is worked out by rule.

### The header

- A link back, «← Arbeidsplan», and the path: «Bergen Sjømatfestival 2027 · Kommunikasjon».
- The title, the status, «Ansvarlig» and «Frist». Each is changed by a click.
- The people in «Med på oppgaven» as small name marks.
- Progress as up to two bars, each with its numbers: «Deloppgaver 2 av 5» and «Svar 16 av 20». There is no combined percentage.
- «Merk ferdig» is the primary button of the page. «Mer» holds «Utsett én uke», «Kopier til neste år» and «Slett». «Lukk» returns.

### The status sentence

The first rule that fits decides. No model writes this sentence.

| Order | Fits when | The sentence starts with |
| --- | --- | --- |
| 1 | The status is Ferdig or Avlyst | «Ferdig tir. 2. feb.» or «Avlyst» |
| 2 | The deadline has passed | «Forfalt», in red |
| 3 | The status is Blokkert, or the only thing left is an approval or another task | «Venter» |
| 4 | A subtask is overdue. Or the deadline is within 7 days and a party has not answered. Or the deadline is within 7 days and more than half of «Å gjøre» is open | «Henger etter» |
| 5 | Otherwise | «I rute» |

After the first words come up to two reasons, the most serious first, and the deadline: «Henger etter: 4 av 20 har ikke svart, og fristen er om 4 dager.»

### The counters

Three counters stand beside the sentence: «Å gjøre», «Mangler» and «Venter på andre». Each is the number of rows in its group in section 6. A click scrolls to the group. A zero is shown in quiet text.

### A written status

When Sammenstilleren has done the job «Sett sammen status» (section 9), its text stands under the sentence, with name and time, folded to two lines: «Sammenstilleren, i dag kl. 11.02: 16 av 20 restauranter har meldt seg på …». It is marked as the helper's words and never replaces the sentence above.

## 6. «Gjenstår»

«Gjenstår» is the first part of the page. It is one list of everything open on the task, in three groups, and each row has the button that closes it.

### «Å gjøre»

| Row | Shown when | Buttons |
| --- | --- | --- |
| A subtask | It is not Ferdig or Avlyst | A tick. «Minn på» when it is overdue and belongs to a colleague other than the viewer |
| A checklist item | It is not ticked | A tick |
| Sharing with a contact | «Utfører» is an external contact and the task has not been shared | «Del med kontakten» |
| An approval to ask for | The task has «Trenger godkjenning» and is not yet sent for approval | «Send til godkjenning» |
| Something from a helper to look over | A helper job waits for the viewer with a draft or a proposal | «Se over» |

### «Mangler»

Each rule is fixed. A row goes away by itself when the gap is filled.

| Rule | The row says | By hand | By helper |
| --- | --- | --- | --- |
| A party on the task has «Mangler fakturainfo» | «Smauet Spiseri mangler fakturainfo» | «Legg inn» opens the form from the Party Structure Spec | Innhenteren looks in PowerOffice and in earlier requests |
| A contact of a party on the task has no e-mail | «Tarekjøkkenet mangler e-post til kontaktpersonen» | «Legg inn» | Innhenteren looks in Checkin and in earlier requests |
| An answer lacks a field the request marked as required | «Fjordkroa har ikke svart på ‹Antall plasser›» | «Legg inn» records the value with a source, like a manual registration | Innhenteren drafts a question to the party |
| The task needs approval and has nothing attached | «Det som skal godkjennes, er ikke lagt ved» | «Legg ved» | None |
| The task has no deadline | «Oppgaven har ingen frist» | «Sett frist» | None |
| A helper found a gap in the job «Finn det som mangler» | The helper's line, marked «funnet av Sammenstilleren», with «Hvorfor?» | The button for its kind, or «Ikke relevant» | The same helper |

- «Be medhjelperen» on a row puts a ready sentence in «Spør medhjelperen». Nothing happens before the person sends it.
- A helper that cannot find what is missing says so, and says where it looked. It never guesses a value.
- «Ikke relevant» is only for rows a helper found. It removes the row, with «Angre».

### «Venter på andre»

| Row | Shown when | Buttons |
| --- | --- | --- |
| A party that has not answered | It has an open request with no answer | «Purr», «Registrer påmelding» |
| An approval | The task, or a sending started from it, is «Til godkjenning» | «Åpne» |
| Another task | «Venter på» names a task that is not Ferdig | «Åpne», «Minn på» |
| An external contact | A shared task is not marked «Gjort» by the contact | «Purr» |

### Three rules for the list

- **«Skal purres».** A party is to be reminded when it has not answered and no reminder is planned ahead. A party with a planned reminder shows «Purres automatisk tor. 4. feb.» and is not counted. «Purr» and «Lag purring til 4» give a draft from Innhenteren in the send step, where approval applies (Task Panel Spec, section 8).
- **«Minn på»** sends one notification in the panel to a colleague or guest: «Maria minner deg på ‹Avklare plassering med Bergen kommune›.» At most one per item per day. It is never sent to a party.
- **Order.** Inside a group the overdue rows come first, then the rest by deadline. A row says who and by when: «Alexandra · fre. 29. jan. · 3 dager over frist».

## 7. «Aktører og svar»

This part shows, party by party, what was asked, what came back, and what the next step is.

On top is a summary where each piece is a filter: «20 aktører · 16 har svart · 4 skal purres · 1 mangler fakturainfo». Under it is a table with five columns.

| Column | Shows |
| --- | --- |
| Aktør | The name and the role. For the person who received an e-mail from the party: «E-post mottatt 1. feb.» |
| Svar | The mark from the participation or the request, with its source under it: «Påmeldt» and «Checkin», «Påmeldt» and «manuelt», «Besvart på e-post», «Ikke svart» |
| Det de har svart | The answer in one line, from the form or from Checkin: «Stand 3 × 3 m · Strøm 16 A». For a manual registration: the note |
| Sist kontakt | The latest of invited, reminded and answered: «Purret man. 25. jan.» |
| Neste steg | One link worked out by the panel: «Purr», «Registrer påmelding», «Hent fakturainfo» or «Ingenting nå». A planned reminder shows as «Purres automatisk tor. 4. feb.» |

- **A click on a row** opens a drawer from the right with the whole answer: every field, attachments, the contact person, and the contact log for this task (sent, opened, reminded, answered, registered by hand).
- **Several rows** can be ticked. One button then shows: «Lag purring til 4».
- **Where a value came from** stands in the drawer, with the time: «Hentet fra Checkin i dag kl. 10.15».
- **Nothing is typed twice.** The table reads the request tables, Checkin through the existing reading, and the manual registrations from the Task Panel Spec.
- **Amounts** are shown only in the drawer, and only to a person with «Ser økonomi».
- **With no parties** the part says «Ingen aktører på oppgaven ennå.» and offers «Legg til aktører».

## 8. «Folk på oppgaven»

This part shows what each person on the task has done and what they still have open. It is also where people are added and removed, so it holds «Med på oppgaven» from the Task Panel Spec.

There is one row per person: the owner first, then «Utfører», then the others.

| Column | Shows |
| --- | --- |
| Person | The name, and «Ansvarlig», «Utfører», «Gjest» or the party's name |
| Har gjort | The count and the latest: «2 deloppgaver ferdig · sist ‹Bestemme størrelse› fre. 22. jan.» |
| Har åpent | «1 deloppgave · fre. 5. feb.» |
| Forfalt | In red: «1 · 3 dager over frist» |
| Button | «Minn på» for a colleague or guest with something overdue. «Del med kontakten» or «Purr» for an external contact |

- **What counts as done**, on this task: subtasks set to Ferdig, checklist items ticked, registrations recorded, approvals given, sendings sent, files added and comments written.
- **A click on a row** shows the person's items on this task under the row.
- **An external contact** shows what was shared, when, and whether «Gjort» has come back: «Delt fre. 29. jan. · ikke meldt gjort».
- **A helper is not a person.** The helpers are in section 9.
- **«Legg til»** opens the picker from section 4 of the Task Panel Spec.

## 9. «Medhjelperne på oppgaven»

Each job a helper has on the task is a card. The card shows what the helper was asked to do, every step it has taken, what it found, and what it waits for.

### The card

| Part | Shows |
| --- | --- |
| Top | The helper's name, the job in one line, who asked and when |
| Status | «Ikke startet», «Jobber», «Venter på deg», «Ferdig» or «Stoppet» |
| «Det jeg har gjort» | Numbered steps with the time, one for each action the helper has carried out |
| «Det jeg fant» | The result: numbers, a list or a text. It is marked as the helper's words |
| «Det jeg venter på» | One question to a person, with the answers as buttons |
| Buttons | «Se utkastet», «Be den fortsette», «Stopp», «Angre alt jobben gjorde» |

### Steps the eye can trust

- A step is written when an action has run, from a fixed sentence for that action: «Hentet svar fra Checkin: 16 av 20.» The model does not write the steps.
- A helper never shows a step that did not run.
- A step that failed says so: «Fikk ikke kontakt med Checkin kl. 10.15.» The job is then «Stoppet», with «Prøv igjen».
- While a job is «Jobber», the steps come one by one on the page, without a reload.
- A step that changed something has its own «Angre», and is also a line in the history (section 10).

### Jobs to give

«Gi en jobb» opens this list. The list is closed in this round.

| Helper | Job | What it does | Ends with |
| --- | --- | --- | --- |
| Innhenteren | «Følg opp svarene» | Reads the answers for the parties on the task, and lists who has not answered and what is missing | A list, and a question such as «Skal jeg lage en purring til de fire?» |
| Innhenteren | «Lag purring» | Writes a reminder to the parties that are to be reminded | A draft in the send step |
| Sammenstilleren | «Sett sammen status» | Reads subtasks, people, answers and history, and writes how the task stands | A status text under «Slik står det» |
| Sammenstilleren | «Finn det som mangler» | Goes through the task against its description and last year's task | Rows under «Mangler», marked as found by the helper |
| Referenten | «Lag deloppgaver fra referatet» | Reads an attached note from a meeting | Proposed subtasks, added after «Legg til valgte» |
| Evaluereren | «Skriv notat til neste år» | Reads the history and the comments | A draft in «Notat til neste år» |

### How jobs behave

- A sentence in «Spør medhjelperen» that takes more than one action shows as a card too. The chat and the cards are two views of the same work.
- Helper assignments that exist on tasks today, in the card «Medhjelpere», become cards here.
- A job stops at «Venter på deg» whenever a person must choose. It never chooses for the person.
- A job never sends anything. A draft goes to the send step, where approval applies.
- One job per helper runs at a time on a task.
- A person starts each job. No job runs on a timer in this round. The table in section 7 stays fresh without a helper, through the existing reading of Checkin and PowerOffice.
- A guest sees the cards, and cannot start, stop or answer a job.

## 10. «Det som har skjedd»

The history is one list, newest first, of everything done on the task by colleagues, helpers and parties. It stands in the right column, under «Spør medhjelperen».

| Who | Lines in the history |
| --- | --- |
| A colleague or guest | A change from the change log, a subtask done, a checklist tick, a comment, a file, a registration, a sending sent, an approval, a «Minn på» |
| A helper | A job started, its steps folded into one line («Innhenteren gjorde 3 ting»), what it found, a job stopped |
| A party | Registered in Checkin, answered a request, opened a request, marked a shared task «Gjort» |
| The panel | A planned reminder went out, or a reading from Checkin or PowerOffice brought something new for this task |

- **Each line** has a mark for who (a name mark, the helper's mark, or the party's first letter), a sentence and the time. Lines are grouped by day: «I dag», «I går», «man. 25. jan.».
- **Filters** on top: «Alle», «Kolleger», «Medhjelpere», «Aktører».
- **Comments** are written in a field on top of the list, and stand in the list. @name works as today.
- **A line from a helper** says who asked: «Innhenteren, bedt om av Maria».
- **Many alike** are folded: «3 restauranter meldte seg på i Checkin» opens to the three.
- **A line that can be undone** has «Angre» for as long as the undo is open.
- **30 lines** are loaded first, then more with «Vis eldre».
- **Hidden:** amounts for a person without «Ser økonomi», contact details for a guest, and the line about a received e-mail for everyone but the person who received it.

## 11. The rest of the page, and where earlier parts sit

Three more parts lie in the left column, and every part of the Task Panel Spec has one place on the page.

- **«Deloppgaver»** is the part from the Subtasks Spec, with the checklist under it. A finished row says who finished it and when: «Ferdig av Maria fre. 22. jan.»
- **«Dokumenter og verktøy»** holds attachments, linked documents and «Verktøy på oppgaven». Each line says who added it and when.
- **«Detaljer»** holds Område, Prioritet, Tid og sted, Merknad, Beskrivelse, «Venter på», «Trenger godkjenning» and «Notat til neste år».

| From the Task Panel Spec | Place in the preview | Place on the page |
| --- | --- | --- |
| Editing by hand (section 3) | The four cards | The header and «Detaljer» |
| «Med på oppgaven» and «Utfører» (section 4) | One line with names | «Folk på oppgaven» |
| The card «Aktører» (section 3) | The summary line | «Aktører og svar» |
| «Spør medhjelperen» (section 5) | A button that opens the page | The top of the right column |
| «Registrer påmelding» (section 6) | Not in the preview | Rows in «Gjenstår» and in «Aktører og svar» |
| The line about a received e-mail (section 7) | Not in the preview | The party's row, for the receiver only |
| Approval before sending (section 8) | Not in the preview | A row under «Venter på andre», and lines in the history |

The page adds no second place for any of these. Where the Task Panel Spec says "on the task", it means this page.

## 12. Data, loading and visibility

Almost everything on the page is read from tables that exist. Four small tables are new, and one reading point gives the whole page.

### One reading point

`GET /tasks/{id}/workspace` returns the header, the status sentence, the counters, the three groups of «Gjenstår», the rows of «Aktører og svar», the people with their numbers, the helper jobs with steps, and the first 30 lines of the history. `?view=preview` returns the light form for the sheet.

- The rules in sections 5 and 6 are worked out on the server when the page is read. Nothing about what remains or what is missing is stored, except what a helper found.
- Target: an answer within 800 ms on the server for a task with 60 parties, 30 subtasks and 200 history lines.
- The same permission checks run as when each part is read alone.

### New tables

| Entity | Fields and rules |
| --- | --- |
| `HelperJob` | `task_id`, `helper`, `job_type`, `params`, `status` (not\_started, running, waiting\_for\_person, done, stopped, failed), `requested_by`, `via` (card, chat, connector), `question`, `result`, `started_at`, `finished_at`. The helper assignment stored on a task today is moved into rows here |
| `HelperStep` | `job_id`, `position`, `action`, `sentence_key`, `values`, `status` (done, failed), `ran_at`, `action_record_id` (nullable) |
| `HelperFinding` | `job_id`, `task_id`, `kind`, `subject_type`, `subject_id`, `text`, `why`, `status` (open, filled, dismissed), `closed_by`, `closed_at` |
| `Nudge` | `task_id`, `item_type`, `item_id`, `from_user`, `to_user`, `sent_at`. At most one per item per day |

The history is read from what exists: `ActionRecord`, comments, request events, the reading log for Checkin and PowerOffice, approvals, `HelperJob`, `HelperStep` and `Nudge`. Whether it is a view or a table of its own is the developers' choice. It has one order, by time, and follows the visibility rules below.

### Live updates

- The page asks for changes every 10 seconds while it is open and in view, and at once after the user's own action.
- While a job on the task is «Jobber», it asks every 2 seconds.
- A change made by someone else shows without a reload, with the line «Endret av Marita nå» on the part.

### Who sees what

| Viewer | Sees | Does not see |
| --- | --- | --- |
| A colleague | Everything on the page | Amounts without «Ser økonomi». The line about an e-mail someone else received |
| A guest | The page for tasks in the invited branches | Contact details, amounts, «Spør medhjelperen», «Gi en jobb», «Registrer påmelding», «Purr» |
| An external contact | Nothing of this page. Din side is unchanged | The page |

### One connector tool

| Tool | Class | Does |
| --- | --- | --- |
| `get_task_overview` | R | Returns the status sentence, the counters, the three groups of «Gjenstår», who is to be reminded, and each person's open items, for one task |

With it a member can ask in Claude: «Hva gjenstår på ‹Sende ut invitasjon til restaurantene›?» Contact details are masked as in the rest of the connector.

## 13. Rules

These hold for the preview and for the page. A build that breaks one of them is not done.

1. **One place for each thing.** Each kind of information has one place on the page. The preview shows less, never something else.
2. **Worked out, not typed.** What remains, what is missing and who is waited for come from rules over stored data. Nobody keeps these lists by hand.
3. **A row has its button.** Every row in «Gjenstår» can be closed from the row: by hand, and by a helper where section 6 says so.
4. **Steps are what ran.** A helper's step is written when its action has run, from a fixed sentence. A helper never shows work it did not do, and never guesses a missing value.
5. **A helper waits and never sends.** When there is a choice, the job stops for a person. A draft goes to the send step.
6. **Everything is in the history,** with who did it and, for a helper, who asked.
7. **Everything can be undone,** as in the Consolidated Developer Spec.
8. **The helpers have names:** Innhenteren, Sammenstilleren, Referenten and Evaluereren. The word «Assistenten» is on no screen.
9. **The status sentence is by rule.** A helper's written status stands under it, with name and time.
10. **A guest sees no more here than elsewhere.**
11. **Readable.** 17 px text, at most five columns in a table, red only for what is overdue. One primary button in the preview, «Åpne hele oppgaven», and one on the page, «Merk ferdig».
12. **No blank parts.** A part with nothing in it says so in one sentence and offers one button.

## 14. Acceptance tests

A part is done when its tests pass in the demo organisation. There are 36, grouped by wave.

### Wave 2: the two levels

- [ ] W1. A click on a task opens the preview. «Åpne hele oppgaven» and Enter open the page. The page has its own address, and a pasted address opens the same task.
- [ ] W2. «Lukk» and the back button return to the list the user came from, at the same scroll position.
- [ ] W3. The word «Assistenten» is on no screen, in no notification and in no e-mail from the panel.
- [ ] W4. The preview shows «Slik står det» with the sentence and the three counters, «Med på oppgaven» and progress, and «Utsett én uke» once.
- [ ] W5. Each of the five rules for the status sentence gives its sentence on a prepared task, and the first rule that fits wins.
- [ ] W6. The header shows two progress bars with numbers when the task has both subtasks and parties, one when it has one of them, and none otherwise.
- [ ] W7. «Deloppgaver», «Dokumenter og verktøy» and «Detaljer» hold what the task panel holds today. Nothing is lost in the move.
- [ ] W8. The history shows changes, comments and finished subtasks, grouped by day, newest first, 30 at a time.
- [ ] W9. A task with no subtasks, parties, people or jobs shows each part with one sentence and one button.
- [ ] W10. At phone width the page is one column in the order of section 3, and «Spør medhjelperen» is a button at the bottom.

### Wave 3: what remains, parties and people

- [ ] W11. Each kind of row in «Å gjøre» appears on a prepared task, and goes away when its button is used.
- [ ] W12. Each of the five fixed rules in «Mangler» gives its row, and the row goes away when the gap is filled by hand.
- [ ] W13. «Be medhjelperen» puts the sentence in the chat line and sends nothing.
- [ ] W14. «Venter på andre» lists a party that has not answered, an approval, another task and an external contact.
- [ ] W15. A party with a planned reminder shows «Purres automatisk …» and is not counted in «Skal purres».
- [ ] W16. The three counters equal the number of rows in their groups, in the preview and on the page.
- [ ] W17. «Aktører og svar» shows the five columns, and each of the four pieces of the summary filters the table.
- [ ] W18. The drawer shows every field of an answer, the contact log, and where each value came from.
- [ ] W19. Ticking four rows and «Lag purring til 4» gives one draft with four recipients in the send step. Nothing is sent.
- [ ] W20. «Folk på oppgaven» shows the right numbers for done, open and overdue for each person, checked against the task's data.
- [ ] W21. «Minn på» gives the colleague one notification, and a second click the same day gives none. No party can be reached with it.
- [ ] W22. The history shows lines from parties and from the panel, folds many alike, and the four filters work.
- [ ] W23. A guest sees the page without contact details, amounts, «Spør medhjelperen», «Gi en jobb», «Registrer påmelding» and «Purr». The line about a received e-mail shows only to the receiver.
- [ ] W24. `get_task_overview` returns the same sentence, counters and rows as the page shows.
- [ ] W25. The reading point answers within 800 ms on the server for a task with 60 parties, 30 subtasks and 200 history lines.
- [ ] W26. A change made by a colleague shows on an open page within 15 seconds, without a reload.

### Wave 4: helper jobs

- [ ] W27. «Gi en jobb» lists the six jobs. Starting one gives a card with «Jobber», and its steps come one by one without a reload.
- [ ] W28. Every step on a card matches an action in the log of the AI service, in the same order. A failed action gives a failed step and «Stoppet».
- [ ] W29. A job that needs a choice stops at «Venter på deg» with one question. Nothing more happens before a person answers.
- [ ] W30. «Lag purring» ends with a draft in the send step. Nothing is sent, and approval applies.
- [ ] W31. «Finn det som mangler» gives rows marked as found by the helper, each with «Hvorfor?». «Ikke relevant» removes a row, and «Angre» brings it back.
- [ ] W32. A helper asked for a value it cannot find answers that it did not find it, names where it looked, and writes no value.
- [ ] W33. «Angre alt jobben gjorde» reverses every change of the job and nothing else.
- [ ] W34. «Sett sammen status» puts a text under «Slik står det» with the helper's name and the time. The sentence by rule is unchanged.
- [ ] W35. A sentence in «Spør medhjelperen» that takes more than one action shows as a card with the same steps.
- [ ] W36. A guest sees the cards and has no button on them.

## 15. Dates and decisions

### Dates

The page follows the waves of the Completion Spec. A part is done when its tests in section 14 pass.

| Wave | Date | Delivered | Tests |
| --- | --- | --- | --- |
| 2 | Wed 25 Nov 2026 | The preview with «Åpne hele oppgaven». The page with header, «Slik står det», «Deloppgaver», «Dokumenter og verktøy», «Detaljer», and the history from changes and comments. «Assistenten» removed | W1 to W10 |
| 3 | Fri 27 Nov 2026 | «Gjenstår» with its rules, «Aktører og svar», «Folk på oppgaven», «Minn på», the full history, the tool `get_task_overview` | W11 to W26 |
| 4 | Mon 30 Nov 2026 | Helper jobs with visible steps, «Gi en jobb», helper findings, the written status | W27 to W36 |

The parts of the Task Panel Spec that land in wave 1 are built in the task panel as it is. They move onto the page in wave 2. Helper jobs wait for the model access in the Completion Spec, due Wed 25 Nov 2026. Nothing else waits on others.

### Decisions, all closed

| Question | Decision |
| --- | --- |
| What is the full-screen level called? | «Oppgavesiden». «Arbeidsområde» would be mixed up with «Område» in the work plan |
| A page or a larger sheet? | A page with its own address |
| Tabs or one page? | One page with jump links. Everything is reached by scrolling |
| Does the page replace the task panel? | The task panel is the preview. Its parts move onto the page |
| Which button is primary? | «Åpne hele oppgaven» in the preview. «Merk ferdig» on the page |
| Who writes the status sentence? | Rules. A helper's status is extra, and only on request |
| Are «Gjenstår» and «Mangler» kept by hand? | No. They are worked out from stored data |
| Can a person add a line to «Mangler»? | No. Something to do is a subtask or a checklist item. A helper's finding is the only gap that is stored |
| Who writes a helper's steps? | A fixed sentence per action. Not the model |
| Do helpers work on a timer? | No. A person starts each job. The data stays fresh through the existing reading |
| Can a colleague be reminded? | Yes, with «Minn på»: one per item per day, in the panel only |
| How fresh is an open page? | It asks every 10 seconds, and every 2 while a job runs |
| What does a guest get? | The page for the invited branches, with the limits from the Task Panel Spec |

## 16. Sources

- The client's screenshot of the task sheet, «Frivilligvakter helg» in Bergen Matfestival, sent 19 Nov 2026 at 18:30
- [Task Panel Spec (Nov 2026)](https://claude.ai/artifact/Pmp7G6TA3qciSpobWpRjtE): the parts that are placed on this page, the guest, approval before sending
- [Completion Spec (Nov 2026)](https://claude.ai/artifact/BbBxWCS9aKCDKoPMvv8YWo): the four waves, the AI service, helpers across the panel and Claude
- [Consolidated Developer Spec](https://claude.ai/artifact/FFnKq7PdhAMCFCDBN4QSdc): principles, undo, helper assignments, the approval step on tasks
- [Subtasks Spec](https://claude.ai/artifact/UKnDh5NuFGKtTuAXGhJH6E): the part «Deloppgaver»
- [Party Structure and Integrations Spec](https://claude.ai/artifact/VuKP3qsWJUjZy975sAyZdX): participation, «Mangler fakturainfo», the reading of Checkin and PowerOffice
- [Connector Expansion Spec](https://claude.ai/artifact/XCNrHKR38TZFrTCd6DVDzv): action classes

The design prompt for the same page, in Norwegian, for the prototype «Matarena-panelet v7»: [Masterprompt – Oppfølging 18](https://claude.ai/artifact/GXivspGXuGhgxkx6cbL8he). Its example data is set in Bergen Sjømatfestival 2027.
