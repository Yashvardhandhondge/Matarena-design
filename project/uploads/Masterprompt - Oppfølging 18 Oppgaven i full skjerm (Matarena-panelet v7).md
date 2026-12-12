# Masterprompt – Oppfølging 18: Oppgaven i full skjerm (Matarena-panelet v7)

Nov 19, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7», etter oppfølging 17. Den gjør arket som åpnes på en oppgave til en forhåndsvisning, og gir hver oppgave en side i full skjerm der alt arbeidet synes: hva som gjenstår, hva som mangler, hva aktørene har svart, hva hver person har gjort, og hva medhjelperne har gjort, steg for steg.

## 1. Mål

Du skal bygge videre på prototypen «Matarena-panelet v7». Ikke lag en ny prototype, og ikke endre designet.

I dag åpnes en oppgave i et ark med fire kort og én linje fra «Assistenten». Arket sier ikke hva som er gjort, hva som gjenstår eller hva som mangler, og det finnes ingen større visning. Etter denne oppfølgingen skal en ansatt kunne:

- se i arket hvordan oppgaven står, og åpne hele oppgaven i full skjerm med ett trykk
- se alt som gjenstår, samlet på ett sted: det som skal gjøres, det som mangler, og hvem vi venter på
- se hva hver aktør har svart, og hvem som skal purres
- se hva hver person på oppgaven har gjort og har åpent
- se hva medhjelperne har gjort, steg for steg, og gi dem en jobb
- fylle inn det som mangler, for hånd eller ved å be en medhjelper
- se alt som har skjedd på oppgaven, i én liste

Én regel styrer alt: hver ting står ett sted. Arket viser mindre enn siden, aldri noe annet.

## 2. Behold dette, og dette endres

**Behold**

- **Designet.** Farger, typografi, kort, knapper, toppmeny og faner er som i v7. Bruk komponentene som finnes. Arket beholder størrelsen og plassen sin.
- **Lesbarhet.** Minst 17 px tekst, høye rader, maks fem kolonner i en tabell. Rødt brukes bare for det som er forfalt. Gult brukes for det som mangler.
- **Én ansvarlig** hos Matarena på hver oppgave og hver deloppgave.
- **Medhjelperne** heter Innhenteren, Sammenstilleren, Referenten og Evaluereren.
- **Ingenting sendes** til eksterne uten at en ansatt trykker. Godkjenningen fra oppfølging 17 gjelder.
- **Alt kan angres.**
- **Alt fra oppfølging 16 og 17 gjelder:** deloppgaver, «Med på oppgaven», gjest, «Spør medhjelperen», «Registrer påmelding», e-postkortene og godkjenning. Denne oppfølgingen sier hvor de står på siden (del 12).
- **Språk.** Norsk bokmål, fornavn, datoer som «fre. 4. des.».

**Dette endres**

- Ordet «Assistenten» fjernes fra arket: kortet «Assistenten», knappen «Spør Assistenten» og knappen «Spør videre». Ordet skal ikke stå noe sted i prototypen.
- Kortet «I én setning» erstattes av «Slik står det».
- Arket får knappen «Åpne hele oppgaven», som er arkets hovedknapp. «Merk ferdig» er en vanlig knapp i arket og hovedknappen på siden.
- «Utsett én uke» står bare én gang i arket.
- Oppgavesiden fra tidligere oppfølginger blir en side i full skjerm, med oppsettet i del 5.
- Feltet der kommentarer skrives, flytter til listen «Det som har skjedd».

## 3. To nivåer: forhåndsvisning og full skjerm

Arket som åpnes når man trykker på en oppgave, er forhåndsvisningen. Ett trykk derfra åpner hele oppgaven i full skjerm.

|  | Forhåndsvisningen | Oppgavesiden |
| --- | --- | --- |
| Åpnes fra | Et trykk på en oppgave i arbeidsplanen, «Mitt», «I dag» eller søk | «Åpne hele oppgaven» i arket, eller Enter |
| Svarer på | Hvordan står det, og er det noe til meg? | Alt om oppgaven, og alt arbeidet |
| Størrelse | Arket som i dag | Hele vinduet |
| Kan gjøre | Endre de fire kortene, utsette, merke ferdig, åpne siden | Alt |

- «Lukk» øverst til høyre på siden går tilbake dit man kom fra.
- En deloppgave har panelet fra høyre som forhåndsvisning, som i oppfølging 16. «Åpne hele deloppgaven» gir samme side uten delen «Deloppgaver».
- Dette gjelder alle oppgaver i alle grener, også dem som har lite innhold. En tom del viser én setning og én knapp, aldri et tomt felt.
- Ordet «arbeidsområde» brukes ikke på skjermen. «Område» betyr allerede en gruppe oppgaver i arbeidsplanen. Siden heter «Oppgavesiden».

## 4. Forhåndsvisningen

Arket ser ut som i dag, med disse endringene, ovenfra og ned.

| Del av arket | Endring |
| --- | --- |
| Øverst til høyre, ved krysset | Ny hovedknapp: «Åpne hele oppgaven». Enter gjør det samme |
| Kortet «I én setning» | Erstattes av «Slik står det»: statussetningen og de tre tellerne fra del 6. Et trykk på en teller åpner siden på den gruppen |
| Statusmerket | Som i dag |
| De fire kortene | Som i dag. Hvert kort endres med et trykk, som i oppfølging 17 |
| Under kortene | Ny linje: «Med på oppgaven» med navn, og fremdrift når det finnes deloppgaver eller aktører: «2 av 5 deloppgaver · 16 av 20 svar» |
| Kortet «Assistenten» | Erstattes av «Siste fra medhjelperne»: den nyeste linjen fra en medhjelper på oppgaven, med navn og tid. Uten jobb på oppgaven vises ikke kortet |
| «Aktører på oppgaven» | Viser oppsummeringen når det finnes aktører: «20 aktører · 16 har svart · 4 skal purres» |
| «Verktøy på oppgaven» | Som i dag |
| Bunnlinjen | «Utsett én uke», «Spør medhjelperen», «Slett», «Merk ferdig». «Spør medhjelperen» åpner siden med markøren i skrivelinjen |

- Kortet «Siste fra medhjelperne» har ingen knapper. Et trykk på det åpner siden på delen «Medhjelperne på oppgaven».
- Eksempel på linjen: «Innhenteren, i dag kl. 10.15: Jeg hentet svar fra Checkin. 16 av 20 har svart.»
- Arket skal fortsatt kunne leses på fem sekunder. Ikke legg flere deler inn i det enn disse.

## 5. Oppgavesiden: oppsett

Siden fyller hele vinduet. Den har et hode, en linje med «Slik står det», og to kolonner under.

**Hodet**

- Til venstre står lenken «← Arbeidsplan» og stien: «Bergen Sjømatfestival 2027 · Kommunikasjon».
- Tittelen, statusen, «Ansvarlig» og «Frist». Hver endres med et trykk.
- Navnemerker for dem som er med på oppgaven.
- Fremdrift som opptil to linjer med tall: «Deloppgaver 2 av 5» og «Svar 16 av 20». Ingen samlet prosent.
- Til høyre står «Merk ferdig», som er sidens hovedknapp, «Mer» («Utsett én uke», «Kopier til neste år», «Slett») og «Lukk».

**Hopplenkene**

- Under hodet står en rad med lenker som hopper til hver del og viser tallet: «Gjenstår 7 · Deloppgaver 0 · Aktører og svar 20 · Folk 2 · Medhjelpere 1 · Dokumenter 1 · Detaljer».
- Raden står fast øverst når siden rulles.
- Dette er ikke faner. Alle delene ligger under hverandre på samme side, og hver del kan slås sammen med en pil.

**Venstre kolonne, om lag to tredeler**

1. «Gjenstår» (del 7)
2. «Deloppgaver» med sjekklisten (del 12)
3. «Aktører og svar» (del 8)
4. «Folk på oppgaven» (del 9)
5. «Medhjelperne på oppgaven» (del 10)
6. «Dokumenter og verktøy» (del 12)
7. «Detaljer» (del 12)

**Høyre kolonne, om lag en tredel**

Kolonnen står fast mens venstre kolonne rulles.

1. «Spør medhjelperen» øverst
2. «Det som har skjedd» under (del 11)

**Hver del**

- En overskrift med tall, og en pil som slår delen sammen.
- En tom del viser én setning og én knapp.
- En skuff fra høyre, for eksempel med svaret fra en aktør, legger seg over høyre kolonne. Bare én skuff er åpen om gangen.

**Mobil**

- Én kolonne: hodet, «Slik står det», «Gjenstår», de andre delene, og til slutt «Det som har skjedd».
- «Spør medhjelperen» er en knapp som står fast nederst.
- Tabellene blir kort, ett per rad.

## 6. «Slik står det»

Rett under hodet står én setning som sier hvordan oppgaven står, og tre tellere. Det samme står øverst i arket.

**Setningen**

Prototypen skal vise de fem variantene, på ulike oppgaver.

| Når | Setningen | Farge |
| --- | --- | --- |
| Oppgaven er ferdig | «Ferdig tir. 26. jan.» | Rolig |
| Fristen er passert | «Forfalt: fristen var fre. 29. jan.» | Rød |
| Oppgaven venter på en godkjenning eller på en annen oppgave | «Venter: til godkjenning hos Alexandra.» | Rolig |
| Noe er forsinket, eller fristen er nær og noe gjenstår | «Henger etter: 4 av 20 har ikke svart, og fristen er om 4 dager.» | Gul |
| Ellers | «I rute. Fristen er fre. 19. feb.» | Rolig |

- Setningen har ikke navnet til en medhjelper. Panelet regner den ut selv.
- Den nevner høyst to grunner, den viktigste først.

**Tellerne**

- Tre tellere står ved siden av setningen: «Å gjøre 1», «Mangler 2» og «Venter på andre 4».
- Et trykk ruller til gruppen under «Gjenstår».
- En teller med null vises med dempet tekst.

**Status skrevet av Sammenstilleren**

- Har Sammenstilleren gjort jobben «Sett sammen status», står teksten under setningen, med navn og tid, og «Vis mer» etter to linjer.
- Eksempel: «Sammenstilleren, i dag kl. 11.02: 16 av 20 restauranter har meldt seg på. Fire har ikke svart, og de ble purret 25. januar. To ting mangler: fakturainfo fra Smauet Spiseri og e-post til Tarekjøkkenet. Fristen er fredag.»
- Teksten fra Sammenstilleren erstatter aldri setningen over.

## 7. «Gjenstår»

«Gjenstår» er den første delen på siden. Den samler alt som er åpent på oppgaven, i tre grupper. Hver rad har knappen som lukker den.

**Raden**

- Til venstre står hva det gjelder. Under, i mindre tekst, står hvem og når: «Alexandra · fre. 29. jan. · 3 dager over frist».
- Til høyre står én knapp for å gjøre det for hånd, og der det passer, den lille lenken «Be medhjelperen».
- Forfalte rader står først og har rød dato.

Tabellene under viser alle slags rader. Eksempeldataene i del 13 sier hvilke rader som finnes på hvilken oppgave.

**Gruppen «Å gjøre»**

| Rad | Knapp |
| --- | --- |
| En deloppgave som ikke er ferdig | Avkrysning. «Minn på» når den er forfalt og hører til en kollega |
| Et punkt i sjekklisten som ikke er krysset av | Avkrysning |
| En ekstern kontakt er «Utfører», og oppgaven er ikke delt | «Del med kontakten» |
| Oppgaven trenger godkjenning og er ikke sendt | «Send til godkjenning» |
| En medhjelper har et utkast eller et forslag som venter | «Se over» |

**Gruppen «Mangler»**

| Raden sier | For hånd | «Be medhjelperen» legger denne setningen i skrivelinjen |
| --- | --- | --- |
| «Smauet Spiseri mangler fakturainfo» | «Legg inn» åpner skjemaet fra oppfølging 15 | «Finn fakturainfo for Smauet Spiseri» |
| «Tarekjøkkenet mangler e-post til kontaktpersonen» | «Legg inn» | «Finn e-postadressen til kontaktpersonen hos Tarekjøkkenet» |
| «Fjordkroa har ikke svart på ‹Antall plasser›» | «Legg inn» | «Lag et spørsmål til Fjordkroa om antall plasser» |
| «Det som skal godkjennes, er ikke lagt ved» | «Legg ved» | Ingen |
| «Oppgaven har ingen frist» | «Sett frist» | Ingen |
| En linje en medhjelper har funnet, merket «funnet av Sammenstilleren», med «Hvorfor?» | Knappen som passer, eller «Ikke relevant» | Ingen |

- En rad forsvinner av seg selv når det som mangler, er lagt inn. Nederst står da: «Lagt inn. Angre».
- «Be medhjelperen» sender ingenting. Setningen står i skrivelinjen til den ansatte trykker send.
- Finner ikke medhjelperen det som mangler, sier den det, og hvor den har lett. Den gjetter aldri.

**Gruppen «Venter på andre»**

| Rad | Knapper |
| --- | --- |
| En aktør som ikke har svart: «Smauet Spiseri har ikke svart · purret man. 25. jan.» | «Purr», «Registrer påmelding» |
| En godkjenning: «Purring til 4 restauranter · til godkjenning hos Alexandra» | «Åpne» |
| En annen oppgave som denne venter på, med ansvarlig og frist | «Åpne», «Minn på» |
| En ekstern kontakt: «Ola hos Jippi har ikke meldt ‹Bekrefte leveringstid› som gjort» | «Purr» |

- Øverst i gruppen, når flere aktører ikke har svart, står «4 skal purres» med knappen «Lag purring til 4».
- «Purr» og «Lag purring til 4» lar Innhenteren lage et utkast og åpner sendesteget. Godkjenningen fra oppfølging 17 gjelder.
- En aktør som har en planlagt purring, viser «Purres automatisk tor. 4. feb.» og har ikke knappen «Purr».
- «Minn på» sender ett varsel i panelet til en kollega: «Maria minner deg på ‹Avklare plassering med Bergen kommune›.» Etterpå står det «Minnet på i dag» i stedet for knappen. Det går aldri til en aktør.

**Tom tilstand**

- Når alle tre gruppene er tomme: «Ingenting gjenstår. Merk oppgaven som ferdig?» med knappen «Merk ferdig».

## 8. «Aktører og svar»

Delen viser, aktør for aktør, hva som er spurt om, hva som har kommet tilbake, og hva neste steg er.

**Oppsummeringen**

- Øverst står: «20 aktører · 16 har svart · 4 skal purres · 1 mangler fakturainfo». Hver del er et filter.

**Tabellen**

| Kolonne | Innhold |
| --- | --- |
| Aktør | Navn og rolle. Hos den som fikk en e-post fra aktøren, står det også «E-post mottatt 1. feb.» |
| Svar | Et merke med kilden under: «Påmeldt» og «Checkin», «Påmeldt» og «manuelt», «Besvart på e-post», «Ikke svart» |
| Det de har svart | Svaret på én linje: «Blir med · festivalmeny lørdag og søndag». For en manuell påmelding står notatet |
| Sist kontakt | Det siste av invitert, purret og svart: «Purret man. 25. jan.» |
| Neste steg | Én lenke: «Purr», «Registrer påmelding», «Hent fakturainfo» eller «Ingenting nå» |

**Skuffen**

- Et trykk på en rad åpner en skuff fra høyre med hele svaret.
- Øverst står aktøren, kontaktpersonen og merket.
- «Svaret»: hvert felt med spørsmål og svar, og vedlegg.
- «Kontakt på denne oppgaven»: en liten tidslinje: «Invitert man. 11. jan. · Åpnet tir. 12. jan. · Purret man. 25. jan. · Meldte seg på i Checkin tir. 26. jan.»
- Under en verdi som er hentet, står kilden: «Hentet fra Checkin i dag kl. 10.15».
- Knapper nederst i skuffen: «Åpne aktøren». Når aktøren ikke har svart: også «Registrer påmelding» og «Purr».

**Flere på én gang**

- Rader kan krysses av. Da vises én knapp nederst: «Lag purring til 4».

**Tom tilstand**

- «Ingen aktører på oppgaven ennå.» med knappen «Legg til aktører».

Kontaktpersonens e-post og telefon står i skuffen for kolleger. En gjest ser dem ikke. Beløp vises bare for den som har «Ser økonomi».

## 9. «Folk på oppgaven»

Delen viser hva hver person på oppgaven har gjort, og hva de har åpent. Det er også her folk legges til og fjernes. Kortet «Med på oppgaven» fra oppfølging 17 ligger altså her.

Det er én rad per person: den ansvarlige først, så den som er «Utfører», så de andre.

| Kolonne | Innhold |
| --- | --- |
| Person | Fornavn, og «Ansvarlig», «Utfører», «Gjest» eller navnet på aktøren |
| Har gjort | Antall og det siste: «2 deloppgaver ferdig · sist ‹Bestemme størrelse› fre. 22. jan.» |
| Har åpent | «1 deloppgave · fre. 5. feb.» |
| Forfalt | Rødt: «1 · 3 dager over frist» |
| Knapp | «Minn på» for en kollega eller gjest som har noe forfalt. «Del med kontakten» eller «Purr» for en ekstern kontakt |

- Et trykk på en rad viser det personen har på denne oppgaven, rett under raden: ferdige ting med hake og dato, åpne ting med frist.
- En ekstern kontakt viser hva som er delt, og om det er meldt gjort: «Delt fre. 29. jan. · ikke meldt gjort». Er ingenting delt, står det «Ikke delt ennå».
- Medhjelperne står ikke her. De har sin egen del.
- «Legg til» åpner søket fra oppfølging 17, med gruppene «Kolleger», «Gjester» og «Kontakter hos aktører».
- Menyen på en person har «Sett som utfører» og «Fjern fra oppgaven», som i oppfølging 17.

## 10. «Medhjelperne på oppgaven»

Hver jobb en medhjelper har på oppgaven, er et kort. Kortet viser hva medhjelperen ble bedt om, hvert steg den har gjort, hva den fant, og hva den venter på. Ingen ekte KI: bruk manus, som før.

**Kortet**

| Del | Innhold |
| --- | --- |
| Øverst | Navnet på medhjelperen, jobben på én linje, og hvem som ba om det: «Innhenteren · Følg opp svarene · bedt om av Maria i dag kl. 10.14» |
| Status | Et merke: «Ikke startet», «Jobber», «Venter på deg», «Ferdig» eller «Stoppet» |
| «Det jeg har gjort» | Nummererte steg med klokkeslett, ett for hver ting medhjelperen har gjort |
| «Det jeg fant» | Resultatet: tall, en liste eller en tekst |
| «Det jeg venter på» | Ett spørsmål til en ansatt, med svarene som knapper |
| Knapper | «Se utkastet», «Be den fortsette», «Stopp», «Angre alt jobben gjorde» |

**Steg som kan stoles på**

- Et steg er en kort setning i fortid: «Hentet svar fra Checkin: 16 av 20.»
- Et steg vises bare når det er gjort. Mens jobben er «Jobber», kommer stegene ett og ett, med en rolig bevegelse.
- Et steg som ikke gikk, sier det: «Fikk ikke kontakt med Checkin kl. 10.15.» Da er jobben «Stoppet», med knappen «Prøv igjen».
- Et steg som endret noe, har «Angre» på linjen.

**«Gi en jobb»**

Knappen står øverst i delen. Den åpner en liste med seks jobber, gruppert per medhjelper.

| Medhjelper | Jobb | Ender med |
| --- | --- | --- |
| Innhenteren | «Følg opp svarene» | En liste over hvem som ikke har svart, og spørsmålet «Skal jeg lage en purring til de fire?» |
| Innhenteren | «Lag purring» | Et utkast i sendesteget |
| Sammenstilleren | «Sett sammen status» | En statustekst under «Slik står det» |
| Sammenstilleren | «Finn det som mangler» | Rader under «Mangler», merket «funnet av Sammenstilleren» |
| Referenten | «Lag deloppgaver fra referatet» | Forslag til deloppgaver, som legges til etter «Legg til valgte» |
| Evaluereren | «Skriv notat til neste år» | Et utkast i «Notat til neste år» |

**Regler som skal synes**

- En jobb stopper på «Venter på deg» når en ansatt må velge. Den velger aldri selv.
- En jobb sender aldri noe. Et utkast går til sendesteget, der godkjenningen gjelder.
- En setning i «Spør medhjelperen» som krever flere steg, blir også et kort her. Samtalen og kortene viser det samme arbeidet.
- Oppdragene som ligger i kortet «Medhjelpere» i v7, vises som kort her.
- En gjest ser kortene, uten knapper.
- Tom tilstand: «Ingen medhjelper jobber på oppgaven.» med knappen «Gi en jobb».

## 11. Høyre kolonne: «Spør medhjelperen» og «Det som har skjedd»

Høyre kolonne står fast mens resten rulles. Øverst skriver man til medhjelperen. Under ligger alt som har skjedd på oppgaven.

**«Spør medhjelperen»**

- Skrivelinjen og samtalen er som i oppfølging 17, med de samme svarene og knappene.
- «Be medhjelperen» på en rad i «Gjenstår» legger en setning her, uten å sende den.
- Starter en setning en jobb, står det i svaret: «Jeg har startet jobben ‹Følg opp svarene›. Du ser stegene under ‹Medhjelperne på oppgaven›.»

**«Det som har skjedd»**

En liste med det nyeste øverst, gruppert per dag: «I dag», «I går», «man. 25. jan.».

| Hvem | Linjer |
| --- | --- |
| En kollega eller gjest | En endring, en ferdig deloppgave, et kryss i sjekklisten, en kommentar, en fil, en påmelding som er registrert, en utsending, en godkjenning, et «Minn på» |
| En medhjelper | En jobb som er startet, stegene slått sammen til én linje («Innhenteren gjorde 3 ting»), og det den fant |
| En aktør | Meldte seg på i Checkin, svarte på en forespørsel, åpnet en forespørsel, meldte en delt oppgave som gjort |
| Panelet | En planlagt purring gikk ut, eller noe nytt ble hentet fra Checkin eller PowerOffice |

- Hver linje har et merke for hvem: navnemerket til kollegaen, merket til medhjelperen, eller første bokstav i aktørens navn. Så kommer en setning og et klokkeslett.
- Filterknapper øverst: «Alle», «Kolleger», «Medhjelpere», «Aktører».
- Øverst i listen står feltet «Skriv en kommentar». Kommentarene står i listen. @navn virker som før.
- En linje fra en medhjelper sier hvem som ba om det: «Innhenteren, bedt om av Maria».
- Mange like slås sammen: «2 restauranter meldte seg på i Checkin» åpnes til de to.
- En linje som kan angres, har «Angre».
- Nederst står «Vis eldre».
- Linjen om en e-post som er mottatt, vises bare for den som fikk e-posten.

## 12. «Deloppgaver», «Dokumenter og verktøy» og «Detaljer»

De tre siste delene i venstre kolonne er det som finnes i v7, flyttet inn på siden.

- **«Deloppgaver»** er delen fra oppfølging 16, med skrivelinjen, «Bruk mal» og «Foreslå deloppgaver». Sjekklisten ligger rett under. En ferdig rad sier hvem som gjorde den ferdig, og når: «Ferdig av Maria fre. 22. jan.»
- **«Dokumenter og verktøy»** har vedlegg, koblede dokumenter og «Verktøy på oppgaven». Hver linje sier hvem som la den til, og når.
- **«Detaljer»** har Område, Prioritet, Tid og sted, Merknad, Beskrivelse, «Venter på», «Trenger godkjenning» og «Notat til neste år». Hvert felt endres med et trykk, som i oppfølging 17.

**Her står delene fra oppfølging 17**

| Fra oppfølging 17 | I arket | På siden |
| --- | --- | --- |
| Endring med knapper | De fire kortene | Hodet og «Detaljer» |
| «Med på oppgaven» og «Utfører» | Én linje med navn | «Folk på oppgaven» |
| Kortet «Aktører» med listen | Oppsummeringen | «Aktører og svar» |
| «Spør medhjelperen» | En knapp som åpner siden | Øverst i høyre kolonne |
| «Registrer påmelding» | Ikke i arket | På rader i «Gjenstår» og i «Aktører og svar» |
| «E-post mottatt 1. feb.» | Ikke i arket | På raden til aktøren, bare for den som fikk e-posten |
| Godkjenning før utsending | Ikke i arket | En rad under «Venter på andre», og linjer i «Det som har skjedd» |

Ingen av disse skal stå to steder på siden.

## 13. Eksempeldata

Bruk disse navnene og tallene, slik at alle skjermene stemmer med hverandre og med oppfølging 14 til 17. Festivalen er Bergen Sjømatfestival 2027, og dagens dato i eksemplene er mandag 1. februar 2027. Oppdiktede navn er merket med stjerne her, ikke i prototypen.

**Oppgave 1: «Sende ut invitasjon til restaurantene»**

Maria · frist fre. 5. feb. · Pågår · med på: Alexandra · ingen deloppgaver.

- «Slik står det»: «Henger etter: 4 av 20 har ikke svart, og fristen er om 4 dager.»
- Tellere: «Å gjøre 1 · Mangler 2 · Venter på andre 4».
- Hopplenker: «Gjenstår 7 · Deloppgaver 0 · Aktører og svar 20 · Folk 2 · Medhjelpere 1 · Dokumenter 1 · Detaljer».
- Fremdrift i hodet: «Svar 16 av 20».

| Gruppe i «Gjenstår» | Rader |
| --- | --- |
| Å gjøre | Punktet «Legge restaurantene inn i programmet» i sjekklisten. De to andre punktene er krysset av: «Skrive invitasjonen» og «Få invitasjonen godkjent» |
| Mangler | «Smauet Spiseri mangler fakturainfo» og «Tarekjøkkenet mangler e-post til kontaktpersonen» |
| Venter på andre | Smauet Spiseri\*, Tarekjøkkenet\*, Kråkebollen Sjømatbar\* og Skjellsand Bistro\*. Alle fire: «har ikke svart · purret man. 25. jan.» Øverst: «4 skal purres» |

«Aktører og svar» har oppsummeringen «20 aktører · 16 har svart · 4 skal purres · 1 mangler fakturainfo». Vis minst disse radene:

| Aktør | Svar | Det de har svart | Sist kontakt | Neste steg |
| --- | --- | --- | --- | --- |
| Bryggeloftet | Påmeldt · Checkin | Blir med · festivalmeny hele uken | Svarte tir. 12. jan. | Ingenting nå |
| Allmuen | Påmeldt · Checkin | Blir med · festivalmeny lørdag og søndag | Svarte ons. 13. jan. | Ingenting nå |
| Lola Bistro | Påmeldt · Checkin | Blir med · festivalmeny lørdag | Svarte tor. 14. jan. | Ingenting nå |
| Brygga Mat og Vin\* | Påmeldt · Checkin | Blir med · festivalmeny lørdag og søndag | Svarte tir. 26. jan. | Ingenting nå |
| Fjordkroa\* | Påmeldt · Checkin | Blir med · festivalmeny søndag | Svarte fre. 29. jan. | Ingenting nå |
| Smauet Spiseri\* | Ikke svart | Ingenting | Purret man. 25. jan. | Purr |
| Tarekjøkkenet\* | Ikke svart | Ingenting | Purret man. 25. jan. | Purr |
| Kråkebollen Sjømatbar\* | Ikke svart. Hos Maria: «E-post mottatt 1. feb.» | Ingenting | Purret man. 25. jan. | Registrer påmelding |
| Skjellsand Bistro\* | Ikke svart. Hos Maria: «E-post mottatt 1. feb.» | Ingenting | Purret man. 25. jan. | Purr |

Skuffen til Brygga Mat og Vin\*: «Blir dere med? Ja» · «Hvilke dager? Lørdag og søndag» · «Antall plasser: 40». Kontakt på denne oppgaven: «Invitert man. 11. jan. · Purret man. 25. jan. · Meldte seg på i Checkin tir. 26. jan.»

«Folk på oppgaven»:

| Person | Har gjort | Har åpent | Forfalt |
| --- | --- | --- | --- |
| Maria · Ansvarlig | Sendte invitasjonen man. 11. jan. · 2 punkter krysset av | 1 punkt i sjekklisten | Ingenting |
| Alexandra | Godkjente invitasjonen man. 11. jan. | Ingenting | Ingenting |

«Medhjelperne på oppgaven» har ett kort:

- Øverst: «Innhenteren · Følg opp svarene · bedt om av Maria i dag kl. 10.14». Status: «Venter på deg».
- Det jeg har gjort: 1. «Hentet svar fra Checkin kl. 10.15: 16 av 20.» 2. «Sammenlignet med de 20 som er invitert: 4 har ikke svart.» 3. «Sjekket kontaktopplysningene: Tarekjøkkenet mangler e-post.»
- Det jeg fant: «Smauet Spiseri, Tarekjøkkenet, Kråkebollen Sjømatbar og Skjellsand Bistro har ikke svart. Alle ble purret man. 25. jan.»
- Det jeg venter på: «Skal jeg lage en purring til de fire?» Knapper: «Lag utkast» og «Ikke nå».

«Det som har skjedd», nyeste øverst:

| Når | Linje |
| --- | --- |
| I dag kl. 10.15 | Innhenteren gjorde 3 ting, bedt om av Maria |
| I dag kl. 10.14 | Maria ga Innhenteren jobben «Følg opp svarene» |
| fre. 29. jan. | Fjordkroa meldte seg på i Checkin |
| tir. 26. jan. | Brygga Mat og Vin meldte seg på i Checkin |
| man. 25. jan. | En planlagt purring gikk til 6 restauranter |
| 12.–22. jan. | 13 restauranter meldte seg på i Checkin (slått sammen) |
| man. 11. jan. | Alexandra godkjente invitasjonen. Maria sendte den til 20 restauranter |
| fre. 8. jan. | Maria sendte invitasjonen til godkjenning, og la ved «Invitasjon til festivalrestauranter 2027.pdf» |
| tor. 3. des. | Fjellskål meldte seg på i Checkin |

**Oppgave 2: «Bestille telt»**

Maria · frist fre. 12. feb. · Pågår · deloppgavene fra oppfølging 16.

- «Slik står det»: «Henger etter: 1 deloppgave er forfalt, og fristen er fre. 12. feb.»
- Tellere: «Å gjøre 4 · Mangler 0 · Venter på andre 0». Å gjøre er de tre åpne deloppgavene og raden «Del ‹Bekrefte leveringstid› med Ola hos Jippi».
- Fremdrift i hodet: «Deloppgaver 2 av 5».
- Ingen medhjelper har en jobb. Delen viser tom tilstand.

| Person | Har gjort | Har åpent | Forfalt | Knapp |
| --- | --- | --- | --- | --- |
| Maria · Ansvarlig | 2 deloppgaver ferdig · sist «Bestemme størrelse, vinduer og åpne flater» fre. 22. jan. | 2 deloppgaver · neste fre. 5. feb. | Ingenting | Ingen |
| Alexandra | Ingenting ennå | 1 deloppgave · fre. 29. jan. | 1 · 3 dager over frist | Minn på |
| Ola · Jippi · Utfører | Ingenting ennå | «Bekrefte leveringstid» · ikke delt ennå | Ingenting | Del med kontakten |

**Oppgave 3: «Frivilligvakter helg» i Bergen Matfestival**

Oppgaven har lite innhold: Alexandra, området Frivillige og merknaden «38 av 60 dekket». Den brukes til å vise siden med tomme deler. «Slik står det» følger regelen i del 6 ut fra fristen som står i prototypen.

**Andre setninger**

- «Lage kommunikasjonsplan»: «I rute. Fristen er fre. 19. feb.»
- En oppgave som er sendt til godkjenning, for eksempel «Prisliste utstillere 2027»: «Venter: til godkjenning hos Alexandra.»
- Vis også én ferdig og én forfalt oppgave blant dem som finnes i v7.

Personer har oppdiktede navn, bortsett fra de ansatte og Matthijs, som står med fornavn.

## 14. Tekster

Bruk disse tekstene ordrett.

| Situasjon | Tekst |
| --- | --- |
| Hovedknappen i arket | «Åpne hele oppgaven» |
| Kortet i arket når en medhjelper har jobbet | «Innhenteren, i dag kl. 10.15: Jeg hentet svar fra Checkin. 16 av 20 har svart.» |
| Statussetningen, i rute | «I rute. Fristen er fre. 19. feb.» |
| Statussetningen, henger etter | «Henger etter: 4 av 20 har ikke svart, og fristen er om 4 dager.» |
| Statussetningen, venter | «Venter: til godkjenning hos Alexandra.» |
| Statussetningen, forfalt | «Forfalt: fristen var fre. 29. jan.» |
| Under en rad i «Gjenstår» | «Alexandra · fre. 29. jan. · 3 dager over frist» |
| Etter at noe som manglet, er lagt inn | «Lagt inn. Angre» |
| Medhjelperen finner ikke det som mangler | «Jeg finner ikke e-postadressen i Checkin eller i tidligere forespørsler. Du må legge den inn selv.» |
| Øverst i «Venter på andre» | «4 skal purres» |
| En aktør med planlagt purring | «Purres automatisk tor. 4. feb.» |
| Varsel fra «Minn på» | «Maria minner deg på ‹Avklare plassering med Bergen kommune›.» |
| Etter «Minn på» | «Minnet på i dag» |
| «Gjenstår» er tom | «Ingenting gjenstår. Merk oppgaven som ferdig?» |
| «Aktører og svar» er tom | «Ingen aktører på oppgaven ennå.» |
| «Folk på oppgaven» har bare den ansvarlige | «Bare Alexandra er på oppgaven.» |
| «Medhjelperne på oppgaven» er tom | «Ingen medhjelper jobber på oppgaven.» |
| «Deloppgaver» er tom | «Ingen deloppgaver ennå. Del opp oppgaven i steg, og gi dem til den som skal gjøre dem.» |
| «Dokumenter og verktøy» er tom | «Ingen dokumenter eller verktøy ennå.» |
| «Det som har skjedd» er tom | «Ingenting har skjedd på oppgaven ennå.» |
| Kilden under en hentet verdi | «Hentet fra Checkin i dag kl. 10.15» |
| Spørsmålet på kortet til Innhenteren | «Skal jeg lage en purring til de fire?» |
| Et steg som ikke gikk | «Fikk ikke kontakt med Checkin kl. 10.15.» |
| Svaret når en setning starter en jobb | «Jeg har startet jobben ‹Følg opp svarene›. Du ser stegene under ‹Medhjelperne på oppgaven›.» |
| En sammenslått linje fra en medhjelper | «Innhenteren gjorde 3 ting, bedt om av Maria» |
| En sammenslått linje fra aktører | «13 restauranter meldte seg på i Checkin» |

**Ord på skjermen.** Bruk: oppgavesiden, åpne hele oppgaven, gjenstår, å gjøre, mangler, venter på andre, skal purres, minn på, har gjort, har åpent, medhjelperne, jobb, steg. Bruk ikke: Assistenten, arbeidsområde, workspace, dashbord, KI, agent, chatbot, prosess, pipeline, logg (si «Det som har skjedd»).

## 15. Demomanus 158–170

Legg manusene inn etter de som finnes, med samme oppsett som før. Hvert manus skal kunne spilles fra start til slutt, ut fra eksempeldataene i del 13.

**158 – Fra arket til full skjerm.** Maria trykker på «Sende ut invitasjon til restaurantene» i arbeidsplanen. Arket viser «Slik står det» med setningen og tellerne, linjen «Med på oppgaven: Alexandra», «Svar 16 av 20» og kortet «Siste fra medhjelperne». Ordet «Assistenten» står ingen steder. Hun trykker «Åpne hele oppgaven», og siden åpnes i full skjerm. Hun trykker «Lukk» og er tilbake i arbeidsplanen på samme sted.

**159 – Siden ovenfra og ned.** Maria åpner siden igjen. Hodet viser tittel, status, ansvarlig, frist og «Svar 16 av 20». Hun trykker hopplenken «Aktører og svar 20», og siden ruller dit. Høyre kolonne står stille. Hun slår sammen delen «Detaljer» med pilen.

**160 – «Gjenstår»: å gjøre.** Hun trykker telleren «Å gjøre 1». Hun krysser av «Legge restaurantene inn i programmet». Telleren viser 0, og linjen står øverst i «Det som har skjedd». Hun trykker «Angre».

**161 – «Mangler»: legg inn for hånd.** På «Smauet Spiseri mangler fakturainfo» trykker hun «Legg inn». Skjemaet fra oppfølging 15 åpnes. Hun fyller inn org.nr. og fakturaadresse og lagrer. Raden forsvinner, telleren «Mangler» viser 1, og nederst står «Lagt inn. Angre».

**162 – «Mangler»: be medhjelperen.** På «Tarekjøkkenet mangler e-post til kontaktpersonen» trykker hun «Be medhjelperen». Setningen står i skrivelinjen, og ingenting er sendt. Hun sender. Innhenteren svarer at den ikke finner adressen i Checkin eller i tidligere forespørsler, og viser knappen «Legg inn». Ingenting er gjettet.

**163 – «Aktører og svar».** Hun åpner delen. Hun trykker «4 skal purres» i oppsummeringen, og tabellen viser de fire. Hun fjerner filteret og åpner raden til Brygga Mat og Vin. Skuffen viser svaret, tidslinjen for kontakten og «Hentet fra Checkin i dag kl. 10.15».

**164 – Purring fra tabellen.** Hun krysser av de fire som ikke har svart, og trykker «Lag purring til 4». Sendesteget åpnes med utkastet fra Innhenteren. Hun trykker «Send til godkjenning». Under «Venter på andre» står «Purring til 4 restauranter · til godkjenning hos Alexandra». Ingenting er sendt.

**165 – Registrer et svar fra tabellen.** På raden til Kråkebollen Sjømatbar står «E-post mottatt 1. feb.». Maria trykker «Registrer påmelding», velger «E-post» og trykker «Registrer». Oppsummeringen viser «17 har svart · 3 skal purres», hodet viser «Svar 17 av 20», og linjen om påmeldingen står øverst i «Det som har skjedd».

**166 – «Folk på oppgaven».** Maria åpner «Bestille telt» i full skjerm. Delen viser Maria, Alexandra og Ola. Alexandra har «1 · 3 dager over frist». Maria trykker «Minn på», og knappen blir «Minnet på i dag». Bytt til Alexandra: varselet «Maria minner deg på ‹Avklare plassering med Bergen kommune›.» Bytt tilbake: på raden til Ola står «ikke delt ennå» og knappen «Del med kontakten».

**167 – Medhjelperen jobber, steg for steg.** På «Sende ut invitasjon til restaurantene» åpner Maria kortet til Innhenteren. Hun ser de tre stegene, det den fant, og spørsmålet. Hun trykker «Gi en jobb» og velger «Sett sammen status» under Sammenstilleren. Et nytt kort har merket «Jobber». Stegene kommer ett og ett: «Leste sjekklisten: 2 av 3 krysset av.» «Leste svarene: 16 av 20.» «Leste det som mangler: 2 ting.» Merket blir «Ferdig», og teksten fra Sammenstilleren står under «Slik står det».

**168 – «Det som har skjedd».** Maria trykker filteret «Medhjelpere» og ser bare linjene fra medhjelperne. Hun åpner «Innhenteren gjorde 3 ting». Hun trykker «Aktører» og åpner linjen «13 restauranter meldte seg på i Checkin». Hun skriver en kommentar med @Alexandra. Bytt til Alexandra: ett varsel.

**169 – Gjesten.** Bytt til Matthijs. Han åpner «Fiskeauksjon» i full skjerm. «Spør medhjelperen» og «Gi en jobb» finnes ikke. Han krysser av deloppgaven «Avtale konferansier», og linjen står i «Det som har skjedd». Feltene under «Detaljer» har lås.

**170 – Mobil, og en oppgave med lite innhold.** Vis «Sende ut invitasjon til restaurantene» i mobilbredde: én kolonne, tellerne øverst, og «Spør medhjelperen» som knapp nederst. Bytt så til Bergen Matfestival og åpne «Frivilligvakter helg» i full skjerm. Hver tom del viser én setning og én knapp.

## 16. Ikke gjør, og sjekkliste

**Ikke gjør dette**

- Ikke bruk ordet «Assistenten» noe sted.
- Ikke lag faner på oppgavesiden. Alt ligger på én side, med hopplenker.
- Ikke vis det samme to steder på siden.
- Ikke la arket vokse. Det har delene i del 4 og ikke flere.
- Ikke vis et steg medhjelperen ikke har gjort, og ikke la den gjette en verdi som mangler.
- Ikke la en medhjelper velge for den ansatte, og ikke la den sende noe.
- Ikke lag en samlet prosent for fremdrift.
- Ikke la «Minn på» gå til en aktør.
- Ikke la folk skrive egne linjer under «Mangler». Det som skal gjøres, er en deloppgave eller et punkt i sjekklisten.
- Ikke la en tom del stå som et tomt felt.
- Ikke vis kontaktopplysninger, beløp, «Spør medhjelperen» eller «Gi en jobb» til en gjest.
- Ikke gjør teksten mindre enn 17 px, og ikke lag en tabell med mer enn fem kolonner.
- Ikke endre navigasjonen, fargene eller skjermer som finnes fra før, utover det som står her.

**Sjekk dette før du er ferdig**

- [ ] Ordet «Assistenten» finnes ikke i prototypen.
- [ ] Arket har «Åpne hele oppgaven» som hovedknapp, «Slik står det» med tre tellere, og «Utsett én uke» bare én gang.
- [ ] Hver oppgave i hver gren kan åpnes i full skjerm, og «Lukk» går tilbake dit man kom fra.
- [ ] Siden har hode, hopplenker, sju deler i venstre kolonne og to i høyre, i rekkefølgen i del 5.
- [ ] Høyre kolonne står fast når venstre rulles.
- [ ] «Slik står det» vises i de fem variantene på ulike oppgaver.
- [ ] Tellerne stemmer med antall rader: «Å gjøre 1 · Mangler 2 · Venter på andre 4» på «Sende ut invitasjon til restaurantene».
- [ ] Hver rad i «Gjenstår» har en knapp, og radene under «Mangler» har «Be medhjelperen» der tabellen sier det.
- [ ] «Aktører og svar» har fem kolonner, oppsummering med filtre, skuff med hele svaret, og «Lag purring til 4».
- [ ] «Folk på oppgaven» viser «Har gjort», «Har åpent» og «Forfalt» for hver person, og «Minn på» virker én gang.
- [ ] Kortet til Innhenteren viser tre steg, det den fant, og ett spørsmål med to knapper.
- [ ] «Gi en jobb» viser seks jobber, og stegene kommer ett og ett når en jobb går.
- [ ] «Det som har skjedd» har fire filtre, kommentarfelt øverst, sammenslåtte linjer og «Vis eldre».
- [ ] Delene fra oppfølging 17 står der tabellen i del 12 sier, og ingen står to steder.
- [ ] En oppgave uten innhold viser én setning og én knapp i hver del.
- [ ] På mobil er siden én kolonne, med «Spør medhjelperen» som knapp nederst.
- [ ] Demomanus 158–170 kan spilles fra start til slutt.
