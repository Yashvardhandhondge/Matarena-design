# Masterprompt – Oppfølging 17: Oppgavesiden – folk, medhjelper og påmelding (Matarena-panelet v7)

Nov 19, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7», etter oppfølging 16. Den gjør oppgavesiden til stedet der en oppgave styres: alt kan endres med knapper, folk utenfor teamet kan være med, en medhjelper kan endre oppgaven ut fra en setning, og et svar som kommer på e-post eller telefon kan registreres. Den legger også inn godkjenning hos daglig leder før noe sendes ut til eksterne.

## 1. Mål

Du skal bygge videre på prototypen «Matarena-panelet v7». Ikke lag en ny prototype, og ikke endre designet.

I dag viser oppgavesiden det meste om en oppgave, men flere av delene kan bare leses. Ingen utenfor teamet kan være med på en oppgave, medhjelperne kan ikke endre oppgaven, og et svar som kommer på e-post, kan ikke registreres. Etter denne oppfølgingen skal en ansatt kunne:

- endre hvert element på oppgaven der det står, med et trykk
- legge til folk som jobber med oppgaven, også en gjest utenfor teamet og en ekstern kontakt
- skrive til en medhjelper på oppgaven og få oppgaven endret
- registrere at en aktør har meldt seg på utenom Checkin, med to trykk eller med én setning
- få et kort på «I dag» når det har kommet en e-post som kan være en påmelding, og godkjenne den
- sende det som skal ut til eksterne, til godkjenning hos daglig leder, eller krysse av for at det ikke trengs og si hvorfor

Én regel styrer alt: oppgaven har fortsatt nøyaktig én ansvarlig hos Matarena. Alle andre er med på oppgaven.

## 2. Behold dette, og dette endres

Alt som finnes i v7 skal stå som det er, bortsett fra de seks punktene under «Dette endres».

**Behold**

- **Designet.** Farger, typografi, kort, knapper, toppmeny og faner er som i v7. Bruk komponentene som finnes.
- **Lesbarhet.** Minst 17 px tekst, høye rader, maks fem kolonner i en tabell, én hovedknapp per skjerm og per dialog. Rødt brukes bare for det som er forfalt. Gult brukes for det som mangler.
- **Én ansvarlig.** Hver oppgave og hver deloppgave har nøyaktig én ansvarlig hos Matarena.
- **Medhjelperne** heter Innhenteren, Sammenstilleren, Referenten og Evaluereren. Ordet «Assistenten» skal ikke brukes.
- **Panelet leser** fra Checkin og PowerOffice og skriver aldri dit.
- **Ingenting sendes** til eksterne uten at en ansatt trykker. Det gjelder også medhjelperen.
- **Alt kan angres.**
- **«Mitt» først.**
- **Aktører logger aldri inn.** Det gjelder også kontaktpersonene hos en aktør. En gjest er noe annet: en person Matarena inviterer som bruker.
- **Fra oppfølging 16** brukes delen «Deloppgaver», skrivelinjen og panelet for en deloppgave uendret, med tilleggene i del 3.
- **Fra oppfølging 15** brukes knappen «Del med kontakten», kontaktens side og merket «Utføres av: Jippi (Ola)» på raden uendret.
- **Språk.** Norsk bokmål, fornavn, datoer som «fre. 4. des.».

**Dette endres**

- Kortet «Leverandør» på oppgavesiden heter nå «Aktører». Det tar alle slags aktører, og flere enn én.
- Feltet «Utføres av» på oppgaven og på deloppgaven blir merket «Utfører» på én person i det nye kortet «Med på oppgaven». Merket på raden i arbeidsplanen står som før.
- Brukere får en ny rolle: «Gjest».
- Forespørsler får én ny status: «Besvart på e-post».
- Merket «Påmeldt» kan ha ordet «manuelt» under seg.
- Sendesteget får godkjenning hos daglig leder (del 9). Godkjenningen på oppgaver, som finnes i v7, står som før.

## 3. Oppgavesiden: alt kan endres med knapper

Hvert element på oppgavesiden endres der det står. Det finnes ingen redigeringsmodus og ingen lagre-knapp.

**Slik virker det**

- Et trykk på et kort åpner en liten velger rett under kortet. Valget lagres når velgeren lukkes.
- Enter lagrer, og Esc avbryter. Alt kan gjøres med tastaturet.
- Hvert kort viser en liten blyant når pekeren er over det, slik at det synes at kortet kan endres.
- Etter hver endring står en rolig linje nederst: «Frist endret til fre. 12. feb. Angre».
- Endringsloggen på oppgaven får en linje: «Maria endret frist fra fre. 5. feb. til fre. 12. feb.»
- Endrer to personer det samme, gjelder den siste endringen. Den andre ser «Endret av Marita nå».

**Elementene**

| Element | Slik endres det |
| --- | --- |
| Tittel | Trykk og skriv. Tittelen kan ikke være tom |
| Status | Som i v7 |
| Område | Trykk kortet og velg blant områdene i festivalen |
| Ansvarlig | Trykk kortet og velg en kollega. Listen viser bare kolleger. Den nye ansvarlige får ett varsel |
| Frist | Trykk kortet. Kalender med snarveiene «I dag», «I morgen», «Neste uke» og «Fjern frist» |
| Prioritet | Trykk kortet og velg fra listen |
| Med på oppgaven | Nytt kort, rett under «Ansvarlig». Se del 4 |
| Aktører | Erstatter kortet «Leverandør». Søk og legg til. Et kryss fjerner |
| Medhjelpere | Som i v7 |
| Tid og sted | Trykk kortet. Dato, fra og til, og sted som tekst |
| Beskrivelse, «Notat til neste år» | Trykk og skriv. Lagres når feltet forlates |
| Sjekkliste, vedlegg, «Venter på» | Legg til, endre og fjern på stedet |

**Raden til en deloppgave, tillegg til oppfølging 16**

- Et trykk på ansvarlig på raden åpner en liste med kolleger.
- Et trykk på fristen på raden åpner kalenderen.
- Skriver man @ i skrivelinjen, vises en liste med kolleger som passer. Piltastene flytter, og Enter velger. «@ma» viser Maria og Marita.
- Tittelen åpner deloppgaven i panelet fra høyre, som før. Panelet har de samme kortene og de samme velgerne som oppgavesiden.

**Kortet «Aktører»**

- Søkefeltet finner aktørene i festivalen. Under søkefeltet står snarveier, én per rolle: «Alle festivalrestauranter (20)», «Alle utstillere (24)» og så videre.
- Opptil tre aktører vises med navn. Er det flere, viser kortet en oppsummering: «20 aktører · 16 påmeldt · 4 har ikke svart». Et trykk åpner listen.
- Listen har én rad per aktør: navn, rolle og merket for påmelding. Aktører som ikke er påmeldt, har knappen «Registrer påmelding» (del 7).
- På «Bestille telt» står Jippi i kortet, slik den sto i «Leverandør».

## 4. «Med på oppgaven»

Oppgavesiden får et nytt kort, «Med på oppgaven», rett under «Ansvarlig». Kortet viser alle som jobber med oppgaven utenom den ansvarlige.

**Tre slags personer**

| Slags | Hvem | Logger inn | Vises som | Kan være |
| --- | --- | --- | --- | --- |
| Kollega | Ansatt i Matarena | Ja | Fornavn | Ansvarlig, eller med på |
| Gjest | En person utenfor teamet som jobber med Matarena over tid, som Matthijs | Ja | Fornavn og merket «Gjest» | Med på, eller «Utfører». Ikke ansvarlig |
| Ekstern kontakt | Kontaktperson hos en aktør, som Ola hos Jippi | Nei | Fornavn og aktør: «Ola · Jippi» | Med på, eller «Utfører» |

**Kortet**

- Hver person er et lite merke med navn. Et kryss fjerner personen.
- «Legg til» åpner et søkefelt. Treffene er delt i tre grupper: «Kolleger», «Gjester» og «Kontakter hos aktører».
- En kollega eller gjest som legges til, får ett varsel: «Maria la deg til på ‹Bestille råvarer›.» En ekstern kontakt får ingenting.
- Navn som sto som ekstra navn i ansvarlig-kolonnen i en opplastet plan, står i dette kortet. På «Bestille råvarer» står Marita og Alexandra.
- Det samme kortet finnes i panelet for en deloppgave.

**«Utfører»**

- Én person i kortet kan merkes «Utfører». Det er den som gjør jobben. Den ansvarlige følger opp.
- Merket settes fra en liten meny på personen: «Sett som utfører» og «Fjern fra oppgaven».
- Dette erstatter feltet «Utføres av». Raden i arbeidsplanen viser som før «Utføres av: Jippi (Ola)». For en gjest viser den «Utføres av: Matthijs (gjest)».
- Er utføreren en ekstern kontakt, brukes «Del med kontakten» som i oppfølging 15. Ingenting sendes når kontakten legges til.
- Er utføreren en gjest, ligger oppgaven under «Mitt» hos gjesten.

**Når personen ikke finnes**

- Søket lager aldri en person selv. Uten treff vises to valg: «Legg til ny kontakt» og «Be om gjestetilgang».
- «Legg til ny kontakt» åpner skjemaet for en kontaktperson hos en aktør.
- «Be om gjestetilgang» sender et varsel til administratorene: «Maria ber om gjestetilgang for Per Hansen.»

## 5. Gjest

En gjest er en person utenfor teamet som Matarena inviterer inn i panelet. Gjesten ser grenene hun eller han er invitert til, og ingenting annet.

**Invitasjonen**

- Under Administrasjon, «Brukere og roller», kommer en ny knapp: «Inviter gjest». Bare en administrator har den.
- Dialogen har fire felt: «Navn», «E-post», «Hvilke grener?» (avkrysning) og «Tilgang til» (en dato, fylt ut med tolv måneder frem).
- Under feltene står: «Gjesten ser arbeidsplan, dokumenter og aktører i grenene du velger. Gjesten ser ikke kontaktopplysninger, beløp eller andre grener.»
- Hovedknapp: «Send invitasjon».
- I brukerlisten står gjesten med merket «Gjest», grenene og «Tilgang til tir. 1. feb. 2028».
- 14 dager før datoen får administratorene et varsel: «Gjestetilgangen til Matthijs utløper tir. 1. feb.» Knapper: «Forleng» og «La utløpe».
- Etter datoen står det «Gjest · utløpt» ved navnet, også på oppgavene.

**Det gjesten ser**

Legg Matthijs til i byttet mellom brukere, slik at visningen hans kan vises i prototypen.

- Øverst står «Gjest · Bergen Sjømatfestival».
- «Mitt» viser oppgavene og deloppgavene gjesten er med på.
- Menyen har arbeidsplanen, dokumentene og aktørene i Bergen Sjømatfestival. Den har ingen andre grener, ingen forespørsler og ingen Administrasjon.
- Aktører viser navn, rolle og påmelding. Kolonnen «Betaling» vises ikke. Kontaktpersoner står med navn, uten e-post og telefon.
- Øverst på Aktører står en rolig linje: «Kontaktopplysninger og beløp vises ikke for gjester.»

**Det gjesten kan gjøre**

- På en oppgave gjesten er med på: endre status, krysse av deloppgaver og punkter i sjekklisten, kommentere og legge ved filer.
- De andre kortene har en liten lås. Pekeren over viser: «Dette kan bare kolleger hos Matarena endre.»
- På andre oppgaver i grenen kan gjesten bare lese.
- Gjesten har ikke «Spør medhjelperen», ikke «Importer», ikke «Del med kontakten» og ikke «Registrer påmelding».
- Gjesten kan ikke velges som ansvarlig. Navnet finnes ikke i listen under «Ansvarlig».

## 6. «Spør medhjelperen»

Nederst på oppgavesiden står en skrivelinje: «Spør medhjelperen». Det en ansatt skriver der, blir gjort på denne oppgaven. Medhjelperen sender aldri noe ut av Matarena.

**Utseende**

- Én linje med teksten «Skriv hva som skal endres på oppgaven», og en send-knapp.
- Over linjen ligger samtalen, med det nyeste nederst. Den er lukket til å begynne med og åpner seg ved første melding.
- Hvert svar begynner med navnet på medhjelperen i halvfet: «Sammenstilleren:».
- Knappene i et svar står rett under svaret.
- Under linjen står liten tekst: «Bare du ser denne samtalen. Endringene står i loggen på oppgaven.»
- Mens medhjelperen jobber, står det: «Medhjelperen jobber …»
- Den samme linjen står i panelet for en deloppgave, og gjelder da deloppgaven.

**Slik svarer den**

| Det som skrives | Det som skjer |
| --- | --- |
| Én endring | Gjøres med en gang. Svaret sier hva som ble endret, med «Angre» |
| To eller flere endringer | Listes opp først. Knapper: «Ja, gjør det» og «Avbryt». Etterpå angrer ett «Angre» alt |
| En sletting, eller status Avlyst | Spør alltid først. Knapper: «Ja, slett» og «Avbryt». Ingen er valgt på forhånd |
| Noe som skal ut av Matarena | Sendes ikke. Medhjelperen lager et utkast og viser «Åpne utkastet», som åpner sendesteget fra v7. Der gjelder godkjenningen i del 9 |
| Et spørsmål om oppgaven | Svarer. Ingenting endres |
| Uklart, eller et navn som passer på to | Ett spørsmål tilbake, med valgene som knapper |
| Noe utenfor oppgaven | «Det kan jeg ikke gjøre herfra. Jeg kan bare endre denne oppgaven.» |

**Hvem som svarer**

| Det handler om | Medhjelper |
| --- | --- |
| Svar og påmeldinger fra aktører, og utkast til purringer | Innhenteren |
| Selve oppgaven: ansvarlig, frist, status, folk, deloppgaver, sjekkliste, tekst | Sammenstilleren |
| Punkter fra et møte som skal bli deloppgaver | Referenten |
| «Notat til neste år» | Evaluereren |
| Alt annet | Sammenstilleren |

**Eksempler, med disse svarene ordrett**

Eksemplene gjelder oppgaven «Sende ut invitasjon til restaurantene» i del 10.

| Maria skriver | Svaret | Knapper |
| --- | --- | --- |
| «Flytt fristen til fredag 12. februar» | «Sammenstilleren: Fristen er flyttet til fre. 12. feb.» | Angre |
| «Legg til Matthijs» | «Sammenstilleren: Matthijs (gjest) er lagt til på oppgaven.» | Angre |
| «Gi oppgaven til Marita og flytt fristen til fredag 12. februar» | «Sammenstilleren: Jeg gjør to endringer. Ansvarlig blir Marita. Fristen blir fre. 12. feb.» | Ja, gjør det · Avbryt |
| «Tarekjøkkenet har meldt seg på på telefon» | «Innhenteren: Tarekjøkkenet er registrert som påmeldt. Kilde: telefon, i dag.» | Angre |
| «Hvem har ikke svart?» | «Innhenteren: Fire har ikke svart: Smauet Spiseri, Tarekjøkkenet, Kråkebollen Sjømatbar og Skjellsand Bistro.» | Ingen |
| «Lag en deloppgave for hver restaurant som ikke har svart» | «Sammenstilleren: Jeg lager 4 deloppgaver, én per restaurant. Du blir ansvarlig for alle.» | Ja, gjør det · Avbryt |
| «Send en purring til de som ikke har svart» | «Innhenteren: Jeg sender ingenting selv. Jeg har laget et utkast til purring til 4 restauranter.» | Åpne utkastet |
| «Slett oppgaven» | «Sammenstilleren: Skal jeg slette oppgaven?» | Ja, slett · Avbryt |
| «Legg til Per Hansen» | «Sammenstilleren: Jeg finner ingen Per Hansen. Jeg lager ingen nye personer.» | Legg til ny kontakt · Be om gjestetilgang |
| «Slett alle oppgavene til Marita» | «Sammenstilleren: Det kan jeg ikke gjøre herfra. Jeg kan bare endre denne oppgaven.» | Ingen |

**Regler som skal synes**

- Medhjelperen kan det samme som den som skriver, og ikke mer.
- Linjen i endringsloggen sier hvem som ba om det: «Frist endret til fre. 12. feb. Via Sammenstilleren, bedt om av Maria.»
- Er medhjelperen nede, står det i linjen: «Medhjelperen er ikke tilgjengelig nå. Alt kan endres med knappene.»
- Bare kolleger har linjen. En gjest ser den ikke.

## 7. «Registrer påmelding»

Et svar som kommer på e-post, på telefon eller muntlig, registreres i panelet. Tre veier fører til den samme registreringen: knappen, medhjelperen (del 6) og kortet på «I dag» (del 8).

**Knappen står tre steder**

- I listen i kortet «Aktører» på oppgavesiden, på raden til hver aktør som ikke er påmeldt.
- På fanene i Aktører: et trykk på merket «Invitert» åpner valget «Registrer påmelding».
- På aktørkortet, på kortet for rollen under «I år», ved siden av «Endre avtalen». Den vises bare når merket er «Invitert».

**Dialogen**

- Tittel: «Registrer påmelding – Smauet Spiseri».
- «Kilde»: tre store valg side om side: «E-post», «Telefon» og «Muntlig».
- «Dato»: i dag, og kan endres.
- «Notat» og «Vedlegg» er valgfrie.
- Liten tekst nederst: «Påmeldingen står som manuell til den finnes i Checkin. Panelet endrer ingenting i Checkin.»
- Hovedknapp: «Registrer».

**Etter «Registrer»**

Alt dette skjer i én handling, og ett «Angre» tar alt tilbake:

- Merket for påmelding blir «Påmeldt», med ordet «manuelt» i liten tekst under. Det er samme stil som kilden under betalingsmerkene.
- Pekeren over merket viser: «Registrert av Maria man. 1. feb. Kilde: e-post.»
- Forespørselen til aktøren får status «Besvart på e-post». For «Telefon» og «Muntlig» blir den «Besvart på telefon». Planlagte purringer stopper.
- Oppgaven får en linje i kommentarene: «Smauet Spiseri registrert som påmeldt (e-post, 1. feb.) av Maria».
- Har oppgaven en deloppgave som bare gjelder denne aktøren, blir deloppgaven Ferdig.
- Den som er «Kontakt hos oss» for aktøren, får ett varsel. Er det samme person som registrerte, kommer det ikke noe varsel.
- Nederst står: «Smauet Spiseri er registrert som påmeldt. Angre».
- Oppsummeringen i kortet «Aktører» blir «20 aktører · 17 påmeldt · 3 har ikke svart».

**Ved siden av Checkin**

- Fanene i Aktører får et nytt filter: «Manuelt».
- Når aktøren senere finnes i Checkin, forsvinner ordet «manuelt». Historikken på aktørkortet viser begge: «Registrert manuelt 1. feb. · Hentet fra Checkin 4. feb.»
- En aktør som alt er påmeldt, har ikke knappen. Skriver man det til medhjelperen, svarer den: «Innhenteren: Fjellskål er allerede påmeldt (Checkin, 3. des.).»
- Et nei er ikke en påmelding. Da settes forespørselen til «Besvart på e-post» for hånd, og merket for påmelding står som «Invitert».

## 8. E-post som kan være et svar

Panelet kan se at det har kommet en e-post fra en aktør som er invitert, og spørre den som fikk e-posten. Panelet leser hvem e-posten er fra, emnet og tidspunktet. Det leser aldri innholdet.

**Koblingen**

- «Min profil» får et nytt kort: «E-post». Hver ansatt kobler til sin egen e-post. Ingen kan koble til for en annen.
- Før kobling står det: «Koble til e-posten din, så sier panelet fra når en invitert aktør har skrevet til deg.»
- Under står tre linjer: «Vi leser avsender, emne og tidspunkt.» «Vi leser aldri innholdet i e-posten.» «Bare du ser kortene fra din e-post.»
- Hovedknapp: «Koble til Microsoft 365».
- Etter kobling står det: «Koblet. Sist sjekket i dag kl. 10.15.» Knapp: «Koble fra».
- «Koble fra» spør først: «Kortene fra e-posten din blir borte. Koble fra?»

**Kortet på «I dag»**

- Kortet ligger øverst på «I dag» hos den som fikk e-posten, under overskriften «E-post som kan være svar».
- Tekst: «E-post fra Kråkebollen Sjømatbar man. 1. feb.: ‹Påmelding sjømatfestivalen›. Kan være en påmelding.»
- Knapper: «Registrer som påmeldt» (hovedknapp), «Ikke en påmelding» og «Åpne i Outlook».
- «Registrer som påmeldt» åpner dialogen fra del 7, med «E-post» og datoen fylt ut. «Registrer» lager registreringen og fjerner kortet.
- «Ikke en påmelding» fjerner kortet. Nederst står: «Kortet er fjernet. Angre».
- Liten tekst under kortet: «Bare du ser dette. Vi har ikke lest innholdet.»

**På oppgaven**

- I listen i kortet «Aktører» står det på raden til aktøren: «E-post mottatt 1. feb.» Bare den som fikk e-posten, ser linjen.

**Hvem som ser hva**

- Den som fikk e-posten, ser kortet. Ingen andre ser det, heller ikke en administrator eller den som er ansvarlig for oppgaven.
- Når e-posten er registrert, ser alle resultatet: merket «Påmeldt» med «manuelt» under, linjen i kommentarene på oppgaven og varselet til «Kontakt hos oss».
- Registreringen viser kilde og dato. Den viser ikke emnet og ikke adressen til avsenderen.
- Den som ikke har koblet til e-post, ser ingen kort. Knappen og medhjelperen virker uansett.

## 9. Godkjenning før noe sendes ut

Det som skal ut fra Matarena til eksterne, går som regel innom daglig leder først. Daglig leder er Alexandra. Sendesteget fra v7 får en ny hovedknapp, og utsendingene legger seg i gruppen «Til godkjenning» som Alexandra har fra før.

**Bygg på godkjenningen som finnes**

- V7 har godkjenning på oppgaver: bryteren «Trenger godkjenning», knappen «Send til godkjenning», gruppen «Til godkjenning» øverst i «Mitt», og knappene «Godkjenn» og «Send tilbake». Behold den som den er.
- Den godkjenningen gjelder resultatet av en oppgave. Denne gjelder en utsending. Bruk de samme ordene, den samme gruppen og de samme knappene.
- Samme regel gjelder begge: godkjenning sender ingenting. Den åpner døren, og en ansatt trykker «Send nå» etterpå.

**Sendesteget**

- Forhåndsvisningen er som i v7.
- Når utsendingen trenger godkjenning, heter hovedknappen «Send til godkjenning», uansett hva den heter i v7. Over knappen står: «Alexandra godkjenner før dette kan sendes.»
- Et valgfritt felt: «Beskjed til Alexandra».
- Under knappen står en avkrysning: «Trenger ikke godkjenning av daglig leder».
- Krysses den av, vises feltet «Hvorfor?» med fire raske valg: «Avtalt med Alexandra», «Godkjent på oppgaven», «Rutinemelding» og «Haster», og en linje for egen tekst. Hovedknappen blir «Send nå». Den er grå til en grunn er valgt.
- Liten tekst under avkrysningen: «Alexandra ser hva som er sendt uten godkjenning, og hvorfor.»
- Er utsendingen startet fra en oppgave som Alexandra har godkjent, står det en linje: «Oppgaven ‹Prisliste utstillere 2027› er godkjent av Alexandra.» Avkrysningen er ikke krysset av på forhånd.
- Er Alexandra borte, står det: «Alexandra er borte til fre. 5. feb.» Avsenderen kan vente, eller krysse av og si hvorfor.
- Når Alexandra selv sender, vises verken «Send til godkjenning» eller avkrysningen. Hovedknappen er som i v7.

**Etter «Send til godkjenning»**

- Nederst står: «Sendt til Alexandra for godkjenning. Angre».
- Utsendingen får merket «Til godkjenning hos Alexandra» der den står, med gult ikon som på oppgaver.
- Avsenderen kan trykke «Trekk tilbake». Da er utsendingen et utkast igjen.
- Ingenting er sendt.

**Hos Alexandra**

- Ett varsel: «Marita ber deg godkjenne ‹Invitasjon til kursholdere 2027› til 8 mottakere.»
- Utsendingen ligger i gruppen «Til godkjenning» øverst i «Mitt», sammen med oppgavene som er sendt til godkjenning. Foran tittelen står et lite merke: «Utsending». Tallet i overskriften teller begge.
- «Se over» åpner godkjenningen. Den viser nøyaktig det som går ut: mottakere (antall, og listen bak et trykk), teksten slik mottakeren ser den, vedlegg og planlagte purringer.
- Øverst står hvem som ber om det, når, og beskjeden til Alexandra.
- Over knappene står: «Godkjenning sender ingenting. Marita sender etterpå.»
- Knapper: «Godkjenn» (hovedknapp) og «Send tilbake». «Send tilbake» krever en kommentar.
- Alexandra kan rette teksten før hun godkjenner.

**Etter svaret**

- Godkjent: merket blir «Godkjent av Alexandra». Avsenderen får ett varsel med knappen «Send nå»: «Alexandra godkjente ‹Invitasjon til kursholdere 2027›. Den er klar til å sendes.»
- Har Alexandra rettet teksten, står det i varselet: «Alexandra rettet teksten og godkjente.»
- Avsenderen åpner utsendingen og trykker «Send nå», eller planlegger tidspunktet, som i v7.
- Sendt tilbake: utsendingen er et utkast med merket «Sendt tilbake». Avsenderen får kommentaren, retter og trykker «Send til godkjenning» igjen.
- Endres tekst, vedlegg, mottakere eller purringer etter godkjenning, faller godkjenningen bort. Et gult felt sier: «Utsendingen er endret etter godkjenning. Den må godkjennes på nytt.»
- Purringene som sto i den godkjente utsendingen, går ut som planlagt uten ny godkjenning.
- Har Alexandra ikke svart etter én arbeidsdag, får hun én påminnelse. Avsenderen ser: «Alexandra har ikke svart ennå.»

**Siden «Godkjenninger»**

- Siden åpnes fra gruppen i «Mitt», fra varselet og fra en lenke øverst på Forespørsler: «Godkjenninger (2)».
- Tre filterknapper: «Venter», «Godkjent» og «Sendt uten godkjenning».
- Kolonner: Utsending, Fra, Mottakere, Dato, Status.
- Under «Sendt uten godkjenning» står grunnen under tittelen: «Avtalt med Alexandra · Ingerid».
- Alle kolleger ser siden. Bare Alexandra har knappene «Godkjenn» og «Send tilbake».
- Alexandras daglige oppsummering får én linje når noe er sendt uten godkjenning: «1 utsending gikk uten godkjenning i går.»

**Innstillingen «Godkjenning»**

Innstillingen ligger under Administrasjon. Øverst står «Godkjenner: Alexandra», som en administrator kan bytte. Under står fem typer utsending, med bryteren «Godkjennes av daglig leder» på hver.

| Type | Bryteren står |
| --- | --- |
| Invitasjon og forespørsel | På |
| Purring | På |
| Melding til aktører | På |
| Rapport og dokument | På |
| Oppgaver til en kontakt («Del med kontakten») | Av |

Hjelpetekst under listen: «Er bryteren på, går utsendingen til godkjenning. Avsenderen kan krysse av for at det ikke trengs, og må si hvorfor.»

**Medhjelperne**

- En medhjelper kan lage et utkast og åpne sendesteget. Den kan ikke godkjenne, ikke sende tilbake og ikke krysse av for at godkjenning ikke trengs.

**Tekster for godkjenning, ordrett**

| Situasjon | Tekst |
| --- | --- |
| Over hovedknappen i sendesteget | «Alexandra godkjenner før dette kan sendes.» |
| Under avkrysningen | «Alexandra ser hva som er sendt uten godkjenning, og hvorfor.» |
| Etter «Send til godkjenning» | «Sendt til Alexandra for godkjenning. Angre» |
| Varsel til Alexandra | «Marita ber deg godkjenne ‹Invitasjon til kursholdere 2027› til 8 mottakere.» |
| Over knappene hos Alexandra | «Godkjenning sender ingenting. Marita sender etterpå.» |
| Varsel etter godkjenning | «Alexandra godkjente ‹Invitasjon til kursholdere 2027›. Den er klar til å sendes.» |
| Når Alexandra har rettet teksten | «Alexandra rettet teksten og godkjente.» |
| Endret etter godkjenning | «Utsendingen er endret etter godkjenning. Den må godkjennes på nytt.» |
| Ikke svart etter én arbeidsdag | «Alexandra har ikke svart ennå.» |
| Alexandra er borte | «Alexandra er borte til fre. 5. feb.» |
| Oppgaven er godkjent fra før | «Oppgaven ‹Prisliste utstillere 2027› er godkjent av Alexandra.» |
| Daglig oppsummering | «1 utsending gikk uten godkjenning i går.» |

## 10. Eksempeldata

Bruk disse navnene og tallene, slik at alle skjermene stemmer med hverandre og med oppfølging 14, 15 og 16. Festivalen er Bergen Sjømatfestival 2027, og dagens dato i eksemplene er mandag 1. februar 2027. Oppdiktede navn er merket med stjerne her, ikke i prototypen.

**Oppgaven «Sende ut invitasjon til restaurantene»**

- Oppgaven finnes fra opplastingen i oppfølging 14. Heter den noe litt annet i prototypen, bruk den som finnes. Ikke lag en ny oppgave. Telleren på arbeidsplanen er fortsatt «63 oppgaver · 23 deloppgaver · 8 områder · 1 forfalt».
- Ansvarlig Maria · frist fre. 5. feb. · status Pågår · ingen deloppgaver.
- Med på oppgaven: Alexandra.
- Aktører: alle de 20 festivalrestaurantene, lagt til med «Alle festivalrestauranter (20)». Oppsummering: «20 aktører · 16 påmeldt · 4 har ikke svart».

| Har ikke svart | Merke på fanen Festivalrestauranter |
| --- | --- |
| Smauet Spiseri\* | Invitert |
| Tarekjøkkenet\* | Invitert |
| Kråkebollen Sjømatbar\* | Invitert |
| Skjellsand Bistro\* | Invitert |

De tre siste er nye navn blant de 20 festivalrestaurantene. Antallet er fortsatt 20, og oppsummeringen øverst på fanen er som i oppfølging 15. Fjellskål er påmeldt i Checkin 3. des., som før.

**Andre oppgaver**

| Oppgave | Det nye |
| --- | --- |
| Bestille råvarer · Maria | Med på oppgaven: Marita og Alexandra, fra den opplastede planen |
| Bestille telt · Maria | Kortet «Aktører»: Jippi. På deloppgaven «Bekrefte leveringstid» er Ola · Jippi «Utfører» |
| Lage bemanningsplan · Maria | På deloppgaven «Bekrefte hvem som stiller» er Kari · Sandviken IL «Utfører» |
| Fiskeauksjon · Maria | Med på oppgaven: Matthijs (gjest). På deloppgaven «Avtale konferansier» er Matthijs «Utfører», og raden viser «Utføres av: Matthijs (gjest)» |

**Brukere**

| Navn | Rolle | Grener | Tilgang til |
| --- | --- | --- | --- |
| Alexandra, Ingerid, Marita, Maria | Som i v7 | Som i v7 | Ingen dato |
| Matthijs | Gjest | Bergen Sjømatfestival | tir. 1. feb. 2028 |

- «Mitt» hos Matthijs viser «Fiskeauksjon», og deloppgaven «Avtale konferansier» med linjen «Under: Fiskeauksjon · Maria».
- Gjesten som inviteres i manus 145, heter Synne Dahl\*.
- Personen som ikke finnes i manus 149, heter Per Hansen\*.

**E-post**

- Maria har koblet til e-posten sin. Marita har ikke koblet til.
- På «I dag» hos Maria ligger to kort:
  - «E-post fra Kråkebollen Sjømatbar man. 1. feb.: ‹Påmelding sjømatfestivalen›. Kan være en påmelding.»
  - «E-post fra Skjellsand Bistro man. 1. feb.: ‹Spørsmål om faktura›. Kan være en påmelding.»

Matthijs er en virkelig samarbeidspartner og står bare med fornavn. Ola, Kari, Synne Dahl og Per Hansen er oppdiktede. Vis ingen e-postadresser eller telefonnumre til virkelige personer.

**Godkjenning**

- Godkjenner er Alexandra. Bryterne står som i tabellen i del 9.
- I gruppen «Til godkjenning» i «Mitt» hos Alexandra ligger to utsendinger, i tillegg til oppgavene som ligger der i v7:

| Utsending | Fra | Mottakere | Beskjed til Alexandra |
| --- | --- | --- | --- |
| Invitasjon til kursholdere 2027 | Marita | 8 | «Samme tekst som i fjor, med nye datoer.» |
| Informasjon om rigg til påmeldte utstillere | Ingerid | 18 | Ingen |

- Siden «Godkjenninger», under «Godkjent»: «Invitasjon til festivalrestauranter 2027» · Maria · 20 mottakere · godkjent og sendt man. 11. jan.
- Siden «Godkjenninger», under «Sendt uten godkjenning»: «Purring til 2 utstillere» · Ingerid · fre. 29. jan. · grunn: «Avtalt med Alexandra».
- «Prisliste utstillere 2027» er oppgaven med godkjenning fra oppfølging 6. Finnes den ikke i v7, bruk en annen oppgave som Alexandra har godkjent.

## 11. Tekster

Bruk disse tekstene ordrett. Svarene fra medhjelperen står i del 6. Tekstene for godkjenning står i del 9.

| Situasjon | Tekst |
| --- | --- |
| Etter en endring med knapp | «Frist endret til fre. 12. feb. Angre» |
| Linjen i endringsloggen | «Maria endret frist fra fre. 5. feb. til fre. 12. feb.» |
| Den samme linjen via medhjelperen | «Frist endret til fre. 12. feb. Via Sammenstilleren, bedt om av Maria.» |
| Når en annen endrer samtidig | «Endret av Marita nå» |
| Varsel til den som legges til | «Maria la deg til på ‹Bestille råvarer›.» |
| Søk uten treff i «Med på oppgaven» | «Ingen treff. Panelet lager ikke nye personer av seg selv.» |
| Varsel om gjestetilgang | «Maria ber om gjestetilgang for Per Hansen.» |
| Under feltene i «Inviter gjest» | «Gjesten ser arbeidsplan, dokumenter og aktører i grenene du velger. Gjesten ser ikke kontaktopplysninger, beløp eller andre grener.» |
| Låst kort hos en gjest | «Dette kan bare kolleger hos Matarena endre.» |
| Øverst på Aktører hos en gjest | «Kontaktopplysninger og beløp vises ikke for gjester.» |
| Varsel før tilgangen utløper | «Gjestetilgangen til Matthijs utløper tir. 1. feb.» |
| Skrivelinjen til medhjelperen | «Skriv hva som skal endres på oppgaven» |
| Under skrivelinjen | «Bare du ser denne samtalen. Endringene står i loggen på oppgaven.» |
| Mens medhjelperen jobber | «Medhjelperen jobber …» |
| Medhjelperen er nede | «Medhjelperen er ikke tilgjengelig nå. Alt kan endres med knappene.» |
| Nederst i dialogen «Registrer påmelding» | «Påmeldingen står som manuell til den finnes i Checkin. Panelet endrer ingenting i Checkin.» |
| Etter registrering | «Smauet Spiseri er registrert som påmeldt. Angre» |
| Linjen i kommentarene på oppgaven | «Smauet Spiseri registrert som påmeldt (e-post, 1. feb.) av Maria» |
| Pekeren over «manuelt» | «Registrert av Maria man. 1. feb. Kilde: e-post.» |
| Historikken når Checkin har påmeldingen | «Registrert manuelt 1. feb. · Hentet fra Checkin 4. feb.» |
| Før e-post kobles til | «Koble til e-posten din, så sier panelet fra når en invitert aktør har skrevet til deg.» |
| Det som leses | «Vi leser avsender, emne og tidspunkt.» «Vi leser aldri innholdet i e-posten.» «Bare du ser kortene fra din e-post.» |
| Etter kobling | «Koblet. Sist sjekket i dag kl. 10.15.» |
| Under kortet på «I dag» | «Bare du ser dette. Vi har ikke lest innholdet.» |
| Etter «Ikke en påmelding» | «Kortet er fjernet. Angre» |
| Før «Koble fra» | «Kortene fra e-posten din blir borte. Koble fra?» |

**Ord på skjermen.** Bruk: med på, gjest, utfører, aktører, registrer påmelding, manuelt, medhjelperen, koblet. Bruk ikke: Assistenten, KI, chatbot, agent, prompt, ekstern bruker, flagg, postkasse, synkronisering, integrasjon.

## 12. Demomanus 142–157

Legg manusene inn etter de som finnes, med samme oppsett som før. Hvert manus skal kunne spilles fra start til slutt, ut fra eksempeldataene i del 10.

**142 – Maria endrer oppgaven med knapper.** Hun åpner «Sende ut invitasjon til restaurantene». Hun trykker kortet «Frist» og velger fre. 12. feb. i kalenderen. Nederst står «Frist endret til fre. 12. feb. Angre». Hun åpner endringsloggen og ser linjen med gammel og ny frist. Hun trykker «Angre». Så trykker hun på tittelen, retter et ord og trykker Enter.

**143 – Raden til en deloppgave.** På «Bestille telt» trykker Maria på ansvarlig på raden «Sende endelig bestilling» og velger Marita. Hun trykker på fristen på samme rad og flytter den til tor. 4. feb. I skrivelinjen skriver hun «Hente nøkler @ma». Listen viser Maria og Marita. Hun velger Marita med Enter. Bytt til Marita: ett varsel.

**144 – Kortet «Aktører».** På «Bestille telt» viser kortet Jippi. Maria åpner «Sende ut invitasjon til restaurantene», der kortet viser «20 aktører · 16 påmeldt · 4 har ikke svart». Hun åpner listen og ser de fire med merket «Invitert» og knappen «Registrer påmelding». Hun viser snarveien «Alle festivalrestauranter (20)» under søkefeltet.

**145 – Alexandra inviterer en gjest.** Under «Brukere og roller» står Matthijs med merket «Gjest», grenen Bergen Sjømatfestival og «Tilgang til tir. 1. feb. 2028». Alexandra trykker «Inviter gjest», skriver Synne Dahl, velger Bergen Sjømatfestival, lar datoen stå og trykker «Send invitasjon». Synne står i listen med merket «Gjest».

**146 – Maria legger til Matthijs.** På «Bestille råvarer» viser kortet «Med på oppgaven» Marita og Alexandra. Maria trykker «Legg til», skriver «mat» og finner Matthijs under «Gjester». Han står i kortet med merket «Gjest». Bytt til Matthijs: ett varsel, «Maria la deg til på ‹Bestille råvarer›.»

**147 – Det gjesten ser.** Bytt til Matthijs. Øverst står «Gjest · Bergen Sjømatfestival». «Mitt» viser «Fiskeauksjon» og deloppgaven «Avtale konferansier». Menyen har ingen andre grener og ingen Administrasjon. På Aktører mangler kolonnen «Betaling», og linjen om kontaktopplysninger står øverst. Han åpner «Avtale konferansier», setter den til Pågår og skriver en kommentar. Kortet «Frist» har lås. Linjen «Spør medhjelperen» finnes ikke.

**148 – «Utfører».** Maria åpner deloppgaven «Bestille høyttaler og to mikrofoner» under «Fiskeauksjon». Hun legger til Matthijs og velger «Sett som utfører». Raden viser «Utføres av: Matthijs (gjest)». Så åpner hun «Bekrefte leveringstid» under «Bestille telt», der Ola · Jippi er «Utfører», og viser at «Del med kontakten» virker som før.

**149 – Personen finnes ikke.** Maria søker etter «Per Hansen» i «Med på oppgaven». Hun ser «Ingen treff. Panelet lager ikke nye personer av seg selv.» og de to valgene. Hun velger «Be om gjestetilgang». Bytt til Alexandra: varselet «Maria ber om gjestetilgang for Per Hansen.»

**150 – Maria registrerer en påmelding med knappen.** I listen i kortet «Aktører» på «Sende ut invitasjon til restaurantene» trykker hun «Registrer påmelding» på Smauet Spiseri. Hun velger «E-post», lar datoen stå og trykker «Registrer». Merket blir «Påmeldt» med «manuelt» under. Oppsummeringen viser «20 aktører · 17 påmeldt · 3 har ikke svart». Kommentarene har den nye linjen. Hun trykker «Angre», og alt er som før.

**151 – Én setning til medhjelperen.** På samme oppgave skriver Maria «Flytt fristen til fredag 12. februar». Sammenstilleren svarer, og kortet «Frist» viser fre. 12. feb. Så skriver hun «Tarekjøkkenet har meldt seg på på telefon». Innhenteren svarer, og oppsummeringen viser «20 aktører · 17 påmeldt · 3 har ikke svart». Endringsloggen viser «Via Sammenstilleren, bedt om av Maria.»

**152 – Flere endringer, og en sletting.** Maria skriver «Gi oppgaven til Marita og flytt fristen til fredag 12. februar». Svaret lister to endringer. Ingenting er endret før hun trykker «Ja, gjør det». Hun trykker «Angre», og begge er tilbake. Så skriver hun «Lag en deloppgave for hver restaurant som ikke har svart» og trykker «Ja, gjør det». Fire deloppgaver står under oppgaven. Til slutt skriver hun «Slett oppgaven», får spørsmålet og trykker «Avbryt».

**153 – Medhjelperen sender ikke.** Maria skriver «Send en purring til de som ikke har svart». Innhenteren svarer at den ikke sender noe selv. Hun trykker «Åpne utkastet» og kommer til sendesteget fra v7, med fire mottakere. Hovedknappen er «Send til godkjenning». Ingenting er sendt. Så skriver hun «Slett alle oppgavene til Marita» og får svaret om at medhjelperen bare kan endre denne oppgaven.

**154 – E-post som kan være et svar.** Bytt til Marita: «Min profil» viser kortet «E-post» før kobling, med de tre linjene. Bytt til Maria: kortet viser «Koblet». På «I dag» ligger to kort. Hun trykker «Registrer som påmeldt» på kortet fra Kråkebollen Sjømatbar. Dialogen har «E-post» og datoen fylt ut. Hun trykker «Registrer». På kortet fra Skjellsand Bistro trykker hun «Ikke en påmelding». Bytt til Marita: hun ser ingen kort på «I dag», men på oppgaven ser hun merket «Påmeldt» med «manuelt» under og linjen i kommentarene.

**155 – Maria sender til godkjenning.** På «Sende ut invitasjon til restaurantene» skriver hun «Send en purring til de som ikke har svart» og trykker «Åpne utkastet». I sendesteget står «Alexandra godkjenner før dette kan sendes.» Hun skriver en beskjed til Alexandra og trykker «Send til godkjenning». Utsendingen får merket «Til godkjenning hos Alexandra». Ingenting er sendt.

**156 – Alexandra godkjenner og sender tilbake.** Bytt til Alexandra. Gruppen «Til godkjenning» i «Mitt» viser utsendingene med merket «Utsending». Hun åpner «Invitasjon til kursholdere 2027» fra Marita, ser de 8 mottakerne og teksten, retter et ord og trykker «Godkjenn». Ingenting er sendt. På «Informasjon om rigg til påmeldte utstillere» trykker hun «Send tilbake» og skriver en kommentar. Bytt til Marita: varselet sier at Alexandra rettet teksten og godkjente. Marita trykker «Send nå». Bytt til Ingerid: utsendingen har merket «Sendt tilbake», med kommentaren.

**157 – Uten godkjenning, og innstillingen.** Maria deler oppgavene med Ola med «Del med kontakten». Hovedknappen er som før, fordi bryteren for den typen er av. Så lager hun et utkast til purring som i manus 153. I sendesteget krysser hun av «Trenger ikke godkjenning av daglig leder». «Send nå» er grå til hun velger «Avtalt med Alexandra». Hun trykker «Send nå». Bytt til Alexandra: siden «Godkjenninger» viser utsendingen under «Sendt uten godkjenning», med grunnen. Hun åpner innstillingen «Godkjenning» og ser de fem bryterne.

## 13. Ikke gjør, og sjekkliste

**Ikke gjør dette**

- Ikke la en gjest eller en ekstern kontakt bli ansvarlig. Listen under «Ansvarlig» viser bare kolleger.
- Ikke la medhjelperen sende noe. Den lager et utkast, og en ansatt sender i sendesteget.
- Ikke la medhjelperen gjøre flere endringer, eller slette, før «Ja, gjør det» eller «Ja, slett» er trykket.
- Ikke la medhjelperen endre noe utenfor oppgaven den står på.
- Ikke lag en person når søket ikke finner noen.
- Ikke vis innholdet i en e-post noe sted. Panelet har bare avsender, emne og tidspunkt.
- Ikke vis kortet om en e-post til andre enn den som fikk e-posten.
- Ikke vis kontaktopplysninger, beløp, andre grener eller Administrasjon til en gjest.
- Ikke vis at panelet skriver til Checkin. En manuell påmelding finnes bare i panelet.
- Ikke lag en lagre-knapp eller en egen redigeringsmodus på oppgavesiden.
- Ikke behold feltet «Utføres av» ved siden av «Med på oppgaven». Det skal stå ett sted.
- Ikke gjør teksten mindre for å få plass til de nye kortene.
- Ikke endre navigasjonen, fargene eller skjermer som finnes fra før, utover det som står her.
- Ikke bruk ordene fra forbudslisten i del 11.
- Ikke la «Godkjenn» sende noe. Godkjenning åpner døren, og avsenderen trykker «Send nå».
- Ikke la andre enn godkjenneren godkjenne, og ikke la en medhjelper gjøre det.
- Ikke kryss av «Trenger ikke godkjenning av daglig leder» på forhånd, og ikke la «Send nå» virke uten en grunn.
- Ikke lag en ny gruppe for utsendinger hos Alexandra. Bruk gruppen «Til godkjenning» som finnes.
- Ikke endre godkjenningen på oppgaver fra v7.

**Sjekk dette før du er ferdig**

- [ ] Hvert kort på oppgavesiden kan endres med et trykk, og hver endring gir en linje nederst med «Angre».
- [ ] «@ma» i skrivelinjen viser Maria og Marita, og ansvarlig og frist kan endres på raden til en deloppgave.
- [ ] Kortet «Leverandør» heter «Aktører». «Bestille telt» viser Jippi, og «Sende ut invitasjon til restaurantene» viser «20 aktører · 16 påmeldt · 4 har ikke svart».
- [ ] Kortet «Med på oppgaven» står under «Ansvarlig». «Bestille råvarer» viser Marita og Alexandra.
- [ ] Søket i kortet har gruppene «Kolleger», «Gjester» og «Kontakter hos aktører», og lager ingen person når det ikke finner noen.
- [ ] Feltet «Utføres av» er borte. Merket «Utfører» settes i «Med på oppgaven», og raden viser «Utføres av: …» som før.
- [ ] «Inviter gjest» finnes under «Brukere og roller», med dato i «Tilgang til».
- [ ] Hos Matthijs vises bare Bergen Sjømatfestival, uten betaling, kontaktopplysninger, Administrasjon og «Spør medhjelperen».
- [ ] «Spør medhjelperen» står nederst på oppgavesiden og i panelet for en deloppgave.
- [ ] Én endring gjøres med en gang. To endringer venter på «Ja, gjør det». En sletting spør alltid.
- [ ] Hvert svar begynner med navnet på en av de fire medhjelperne.
- [ ] «Send en purring» gir et utkast, og ingenting sendes.
- [ ] «Registrer påmelding» finnes de tre stedene i del 7, og gir «Påmeldt» med «manuelt» under.
- [ ] Ett «Angre» etter en registrering tar tilbake merket, statusen på forespørselen, linjen i kommentarene og varselet.
- [ ] «Min profil» har kortet «E-post», med de tre linjene om hva som leses.
- [ ] «I dag» hos Maria har to kort. Marita ser ingen.
- [ ] Teksten er minst 17 px overalt, og ingen dialog har mer enn én hovedknapp.
- [ ] Sendesteget har «Send til godkjenning» som hovedknapp når bryteren for typen er på, med avkrysningen under.
- [ ] Avkrysningen gir feltet «Hvorfor?» med fire raske valg, og «Send nå» er grå til en grunn er valgt.
- [ ] Utsendinger ligger i gruppen «Til godkjenning» i «Mitt» hos Alexandra, med merket «Utsending».
- [ ] «Godkjenn» sender ingenting. Avsenderen får varsel og trykker «Send nå».
- [ ] «Send tilbake» krever en kommentar og gir merket «Sendt tilbake».
- [ ] En endring etter godkjenning gir det gule feltet, og hovedknappen er «Send til godkjenning» igjen.
- [ ] Siden «Godkjenninger» har de tre filtrene, og innstillingen «Godkjenning» har de fem bryterne.
- [ ] «Del med kontakten» virker som før, og godkjenningen på oppgaver er uendret.
- [ ] Demomanus 142–157 kan spilles fra start til slutt.
