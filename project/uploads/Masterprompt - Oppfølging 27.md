# Masterprompt – Oppfølging 27: Maler og innstillinger (Matarena-panelet v7)

Dec 3, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7», etter oppfølging 26. Den bygger skjermen «Maler», der de ansatte lager og endrer maler selv, og fire innstillinger: «Avsender», «Profil for e-post», «Min signatur» og «Nye funksjoner». Den kan også kjøres rett etter oppfølging 23.

## 1. Mål

Du skal bygge dette rett inn i prototypen «Matarena-panelet v7», slik den står nå. Ikke lag en ny prototype, en ny fil eller en ny utgave. Endre bare det som står her.

**Sjekk først.** Siden «Ny forespørsel» med de fem stegene, e-posten fra oppfølging 21 og listen «Spørsmål i skjemaet» fra oppfølging 20 skal finnes. Finnes de ikke, stopp og si fra.

Siden «Ny forespørsel» bruker maler, en avsender, en profil og en signatur. Til nå har de ligget som eksempeldata. Nå får de hver sin skjerm, så Matarena kan styre dem selv.

Fem nye ting:

1. **«Maler»,** en fane i Forespørsler med alle malene, og en side for hver mal med spørsmål, tekst, purringer og versjoner.
2. **«Avsender»,** der en administrator setter navnet og adressen all e-post fra panelet går ut fra.
3. **«Profil for e-post»,** med logo, tre farger, bunntekst og signaturen til grenen.
4. **«Min signatur»,** der hver ansatt fyller ut tittel og telefon én gang.
5. **«Nye funksjoner»,** med bryterne «Kontaktpersoner gjennom Claude» og «SMS fra panelet».

To regler styrer alt:

- **En endring i en mal endrer aldri en utsending som er sendt.** Den gir en ny versjon av malen.
- **Bare en administrator endrer avsenderen, profilen og bryterne.** De andre ser dem.

## 2. Behold, og det som endres

**Behold**

- **Designet og lesbarheten** fra v7. Minst 17 px tekst, maks fem kolonner i en tabell, én hovedknapp på hver skjerm.
- **Siden «Ny forespørsel»,** siden til en utsending og fanene i Forespørsler.
- **Listen «Spørsmål i skjemaet»** fra steg 1, feltene fra steg 3 og radene fra steg 4. Siden til en mal bruker de samme. De bygges ikke på nytt.
- **E-posten** fra oppfølging 21. Forhåndsvisningen i «Profil for e-post» bruker den.
- **Brukermenyen,** med «Min profil», «Brukere og roller», «Godkjenninger», «Godkjenning før utsending» og «Claude».
- **Alt kan angres. Alt fra oppfølging 16 til 26 gjelder.**

**Dette endres**

- Forespørsler får fanen «Maler», sist i raden.
- Steg 1 på siden «Ny forespørsel» får lenken «Lag eller endre maler» under malkortene. Den åpner fanen «Maler».
- Linjen etter «Lagre som ny mal» i steg 5 får lenken «Åpne malen».
- Brukermenyen får «Avsender», «Profil for e-post» og «Nye funksjoner», etter «Godkjenning før utsending».
- «Min profil» får delen «Min signatur».
- I steg 3 får den gule linjen om en signatur som ikke er fylt ut, lenken «Fyll ut» når det er den ansatte sin egen. Lenken åpner «Min signatur».
- Der navnet på grenen har stått i stedet for en logo, i e-posten og i skjemaet, vises nå logoen fra profilen når en er lastet opp.

Ingenting fjernes.

## 3. Hvor det nye står

| Nytt | Hvor | Hvem som ser det |
| --- | --- | --- |
| Fanen «Maler» | Forespørsler, sist i raden med faner | Alle ansatte. Ikke en gjest |
| Siden til en mal | En egen side under toppmenyen, som siden til en utsending | Alle ansatte |
| «Avsender» | Brukermenyen. Åpnes som et ark fra høyre, slik «Godkjenning før utsending» åpnes i dag | Alle ansatte ser den. En administrator endrer |
| «Profil for e-post» | Brukermenyen. Åpnes som en egen side under toppmenyen, med lenken «Tilbake» øverst, fordi forhåndsvisningen trenger bredden | Alle ansatte ser den. En administrator endrer |
| «Nye funksjoner» | Brukermenyen. Åpnes som et ark fra høyre, som «Avsender» | Bare en administrator |
| «Min signatur» | En del i arket «Min profil», under delen «E-post» | Hver ansatt, for seg selv |

- «Avsender» og «Profil for e-post» gjelder for Matarena, med ett kort for grenen den ansatte står i.
- Malene er de samme i alle grenene.

## 4. «Maler»: fanen og tabellen

- Over tabellen står knappene for gruppene, som i steg 1: «Alle», og én for hver type aktør. Et trykk viser malene som gjelder for gruppen, og dem som gjelder alle grupper.
- Hovedknappen er «Ny mal».
- Under tabellen står lenken «Arkiverte», med tall når noen er arkivert.

| Kolonne | Viser |
| --- | --- |
| «Mal» | Navnet, og under det «versjon 2 · 4 spørsmål» |
| «Gjelder for» | «Alle grupper», eller navnene på gruppene |
| «Type» | «Invitasjon» eller «Innhenting» |
| «Sist endret» | «man. 18. jan. · Ingerid» |
| «Brukt» | «2 utsendinger», eller «Ikke brukt» |

- Et trykk på en rad åpner siden til malen.
- Malen som ble lagret med «Lagre som ny mal» i steg 5, står i tabellen.
- «Arkiverte» viser de arkiverte malene i samme tabell, hver med «Hent tilbake».
- En gjest ser ikke fanen.

## 5. Siden til en mal

Siden har lenken «Tilbake til Maler» øverst, navnet på malen som overskrift, og linjen «versjon 2 · sist endret man. 18. jan. av Ingerid». Til høyre står «Se skjemaet», «Forhåndsvis e-posten» og «Mer», med «Lag kopi», «Versjoner» og «Arkiver». Hovedknappen «Lagre» står fast nederst.

Siden har fire deler under hverandre.

| Del | Inneholder |
| --- | --- |
| 1. «Om malen» | «Navn», «Type», «Gjelder for» og «Koordinator». En invitasjon som sender mottakeren til Checkin, har også «Checkin-lenke» |
| 2. «Spørsmål» | Listen «Spørsmål i skjemaet» fra steg 1, med «Endre», «Fjern», «Flytt opp», «Flytt ned», «Legg til spørsmål» og «Hent spørsmål fra en annen mal» |
| 3. «Tekst» | Fanene «Første e-post» og «Purring», med «Emne i e-posten» og «E-posttekst» som i steg 3. Under står «SMS-tekst» og «SMS-tekst for purring» |
| 4. «Purring» | «Frist» som antall dager etter at utsendingen går ut. Standardpurringene, hver som dager før eller etter fristen og et klokkeslett. Raden «Si fra til … etter … purringer uten svar» |

**«Om malen»**

- «Type» er «Invitasjon» eller «Innhenting».
- «Gjelder for» har én avkryssing for hver type aktør, og «Alle grupper» øverst.
- «Koordinator» lister kollegene. Koordinatoren står i raden «Si fra til …» når en utsending lages fra malen.

**«Spørsmål»**

- Listen virker som i steg 1, med de samme elleve svartypene.
- Et spørsmål som fyller et felt i panelet, har linjen «Fyller ‹Strøm› i Utstillere og behov.» Svartypen er låst. Spørsmålet kan fjernes etter advarselen fra steg 1.
- En mal kan ha 30 spørsmål. Ved 30 er «Legg til spørsmål» grå, med linjen «En mal kan ha 30 spørsmål.»
- Under «Legg til spørsmål» står linjen: «Ikke spør om helse eller fødselsnummer.»

**«Purring»**

| Rad | Felt |
| --- | --- |
| «Frist» | Et tall og teksten «dager etter at utsendingen går ut». Det kommer utfylt med 14 |
| En purring | Et tall, valget «dager før fristen» eller «dager etter fristen», og et klokkeslett |
| Under radene | «Legg til purring», opptil seks |
| Varselet | Avkryssingen og raden «Si fra til Alexandra etter 3 purringer uten svar.» |

**Lagring og versjoner**

- «Lagre» er grå til navnet, emnet og teksten er fylt ut, med linjen «Skriv navn, emne og tekst.»
- Lagres en mal som er brukt, blir det en ny versjon. Siden sier: «Lagret som versjon 3.»
- En utsending som er sendt, beholder spørsmålene, tekstene og purringene sine.
- Et utkast som er laget fra en eldre versjon, får en gul linje i steg 1: «Malen har en ny versjon.», med knappen «Bruk versjon 3».
- «Bruk versjon 3» bytter spørsmålene. Den bytter teksten og purringene bare når den ansatte ikke har endret dem. Ellers spør den først: «Du har endret teksten. Vil du bytte den med teksten i versjon 3?», med «Bytt» og «Behold min».
- «Versjoner» viser hver versjon med hvem som lagret den, og når. En eldre versjon åpnes låst, med knappen «Bruk denne igjen», som lagrer den som den nyeste.

**Kopi, arkiv og ny mal**

- «Lag kopi» lager «Kopi av Kontaktinformasjon» som en ny mal, versjon 1, og åpner siden til kopien.
- «Arkiver» skjuler malen fra steg 1. Utsendinger og utkast som er laget fra den, virker som før. En linje nederst sier «Malen er arkivert.» med «Angre».
- «Ny mal» åpner siden med tomme felt, og med standardpurringene 7 dager før, 1 dag før og 2 dager etter fristen, alle kl. 09.00.
- «Se skjemaet» åpner skjemaet med det gule båndet. «Forhåndsvis e-posten» åpner vinduet «Forhåndsvisning» med «Eksempel», «Kari» og «Eksempel AS».

## 6. «Avsender»

All e-post fra panelet går ut fra én adresse på matarena.no. En administrator setter den én gang.

| Felt | Hva det er | Regel |
| --- | --- | --- |
| «Navn på avsender» | Navnet mottakeren ser | Kommer utfylt som «Matarena AS». Høyst 60 tegn |
| «Sendes fra» | Adressen e-posten kommer fra | Må være på matarena.no |
| «Svar går til» | Adressen et svar går til | Kommer utfylt med samme adresse. Må være på matarena.no, og en postkasse de ansatte leser |
| «Avsendernavn på SMS» | Navnet mottakeren ser der et telefonnummer ellers ville stått | Kommer utfylt som «Matarena». 3 til 11 tegn: bokstavene a til z og tall, uten mellomrom, med minst én bokstav |

- Under feltene står én linje om domenet: «matarena.no er godkjent for sending.»
- En adresse på et annet domene kan ikke lagres. Feltet sier: «Panelet kan bare sende fra matarena.no.»
- Et avsendernavn på SMS med mellomrom eller for mange tegn kan ikke lagres. Feltet sier: «Bruk 3 til 11 bokstaver og tall, uten mellomrom.»
- «Send test til meg» sender én e-post fra denne avsenderen til administratoren. En linje sier: «Testen er sendt til alexandra@matarena.no.»
- «Lagre» er hovedknappen. Etterpå sier en linje nederst «Avsenderen er lagret.» med «Angre».

**Kortet for grenen**

- Under står kortet for grenen den ansatte står i. Uten egen avsender sier det «Grenen bruker Matarenas avsender», med knappen «Lag egen avsender for grenen».
- Knappen åpner de samme fire feltene for grenen.

**For den som ikke er administrator**

Feltene vises som tekst, uten «Lagre». Øverst står: «Bare en administrator kan endre avsenderen.»

## 7. «Profil for e-post»

Profilen er det som får en e-post til å se ut som Matarena: logoen, tre farger, bunnteksten og signaturen til grenen. Skjermen har feltene til venstre og en forhåndsvisning til høyre.

**Feltene**

| Felt | Regel |
| --- | --- |
| «Logo» | PNG eller JPG, opptil 1 MB. Vises høyst 160 px bred. Knappen heter «Last opp logo». Uten logo står navnet på grenen i fet skrift |
| «Farge på toppen» | Fargen på toppbåndet |
| «Farge på knappen» | Fargen på knappen i e-posten |
| «Farge på faktaboksen» | Fargen på faktaboksen og på boksen med kommentaren i en purring |
| «Overskrifter» | «Uten seriffer» eller «Med seriffer» |
| «Bunntekst» | Opptil 300 tegn |
| «Vanlig utseende» | For hver type utsending: «Med profil» eller «Vanlig e-post». «Med profil» er valgt for alle. «Oppgaver til en kontakt» er alltid «Vanlig e-post» og kan ikke endres |

**Signaturen til grenen**

| Felt | Regel |
| --- | --- |
| «Hilsen» | Kommer utfylt som «Vennlig hilsen». Opptil 40 tegn |
| «Logo i signaturen» | PNG eller JPG, opptil 1 MB. Vises høyst 140 px bred og 56 px høy. Uten egen brukes logoen i profilen |
| «Linje i signaturen» | Opptil 100 tegn |
| «Nettside» | Vises som en lenke |

- En farge velges fra en palett med fargene v7 har, eller skrives som en kode med seks tegn, som «#1F4E5F».
- Panelet velger selv mørk eller lys tekst på hver farge, så teksten alltid er lett å lese. Den ansatte velger ikke tekstfarge.
- Forhåndsvisningen til høyre viser e-posten fra oppfølging 21, med en eksempeltekst, knappen, en faktaboks og signaturen. Den endres mens feltene endres.
- Over forhåndsvisningen står «Første e-post» og «Purring», og «PC» og «Mobil».
- «Lagre» er hovedknappen. Etterpå sier skjermen «Profilen er lagret som versjon 2.»
- Ikke tegn en logo. Før Matarena har lastet opp sin egen, viser feltet en grå flate med ordet «logo».

**Når profilen lagres**

En utsending «Med profil» som venter på godkjenning, eller er godkjent og ikke sendt, mister godkjenningen. Den gule linjen på utsendingen sier: «Godkjenningen falt bort. Profilen er endret.» Hovedknappen til avsenderen er «Send til godkjenning» igjen. Før lagringen sier skjermen hvor mange det gjelder, for eksempel «2 utsendinger må godkjennes på nytt.»

**Kortet for grenen**

- Skjermen viser profilen til Matarena, og under den kortet for grenen den ansatte står i.
- En gren uten egen profil har kortet «Grenen bruker Matarenas profil», med knappen «Lag egen profil for grenen».
- Bergen Sjømatfestival har sin egen profil.

**For den som ikke er administrator**

Feltene vises som tekst, med forhåndsvisningen, uten «Lagre». Øverst står: «Bare en administrator kan endre profilen.»

## 8. «Min signatur» og «Nye funksjoner»

**«Min signatur»**

Delen står i arket «Min profil», under delen «E-post» som finnes i v7. Feltene står øverst, og signaturen slik den blir, står under dem.

| Felt | Regel |
| --- | --- |
| «Navn» | Kommer utfylt fra brukeren |
| «Tittel» | Opptil 60 tegn |
| «Telefon» | Kan stå tom. Et tomt felt tas ikke med i signaturen |
| «E-post» | Kan stå tom |

- Forhåndsvisningen viser hilsenen, navnet, tittelen, «telefon · e-post», og under dem logoen og linjen til grenen.
- Under forhåndsvisningen står én linje: «Logoen og linjen under kommer fra profilen til grenen.»
- «Lagre» er hovedknappen. Etterpå sier delen «Signaturen er lagret.»
- En ansatt endrer sin egen signatur, og ingen andres.
- Til hun har fylt den ut, er signaturen navnet hennes og linjene til grenen.
- Et nytt telefonnummer vises i purringene som ikke har gått ut ennå. Godkjenningen står.

**«Nye funksjoner»**

Skjermen har én rad for hver funksjon som Matarena selv slår på. Bare en administrator ser den.

| Bryter | Linjen under | Når skjermen åpnes |
| --- | --- | --- |
| «Kontaktpersoner gjennom Claude» | «På: Claude og medhjelperne kan lese og legge inn e-post og telefon til kontaktpersonene hos aktørene, for den som har rett til å se dem. Lister over privatpersoner er ikke med.» | Av |
| «SMS fra panelet» | «På: en utsending kan også gå som SMS, når den ansatte slår det på i steg 3.» | På |

- Et trykk på en bryter spør først: «Slå på ‹Kontaktpersoner gjennom Claude› for hele Matarena?», med «Slå på» og «Avbryt».
- Under hver bryter står hvem som endret den sist, og når: «Slått på av Alexandra man. 25. jan.»
- Med «SMS fra panelet» på vises feltet «Grense for SMS i måneden», som kommer utfylt med 2 000. Under står «312 av 2 000 brukt i februar».
- Med «SMS fra panelet» av sier seksjonen «SMS» i steg 3: «SMS er ikke slått på for Matarena.» Bryteren «Send også på SMS» er da grå.
- Panelet viser antall og ingen priser.

## 9. Tomme tilstander, gjest og mobil

| Tilfelle | Det som vises |
| --- | --- |
| En gruppe uten egne maler i «Maler» | Malene for alle grupper, og linjen «Ingen egen mal for Leverandører ennå.» |
| Ingen arkiverte maler | Lenken «Arkiverte» vises ikke |
| En ny mal uten spørsmål | «Ingen spørsmål ennå. Legg til ett, eller hent fra en annen mal.» Malen kan lagres. Den sender da en e-post uten skjema |
| En mal som ikke er brukt | Kolonnen «Brukt» sier «Ikke brukt». Lagring gir ikke ny versjon |
| Ingen logo er lastet opp | Navnet på grenen står i fet skrift der logoen skal stå |
| Signaturen er ikke fylt ut | Forhåndsvisningen viser navnet og linjene til grenen |

**Gjesten**

En gjest ser ikke fanen «Maler», og har ikke «Avsender», «Profil for e-post» eller «Nye funksjoner» i brukermenyen.

**Mobil**

- Tabellen i «Maler» er kort, ett for hver mal.
- Siden til en mal er én kolonne, med «Lagre» fast nederst.
- I «Profil for e-post» og «Min signatur» står forhåndsvisningen under feltene.

## 10. Eksempeldata

Bruk disse dataene sammen med eksempeldataene fra oppfølging 20 til 23. Dagen er fortsatt mandag 1. februar 2027.

**Tabellen i «Maler»**

| Mal | Gjelder for | Type | Sist endret | Brukt |
| --- | --- | --- | --- | --- |
| «Kontaktinformasjon», versjon 2 · 4 spørsmål | Alle grupper | Innhenting | man. 18. jan. · Ingerid | 1 utsending |
| «Leverandørinfo», versjon 1 · 4 spørsmål | Alle grupper | Innhenting | ons. 6. jan. · Marita | Ikke brukt |
| «Invitasjon til påmelding · Restaurant/utstiller», versjon 1 · 11 spørsmål | Utstillere og Festivalrestauranter | Invitasjon | ons. 6. jan. · Alexandra | 1 utsending |
| «Invitasjon til påmelding · Partner», versjon 1 · 9 spørsmål | Samarbeidspartnere | Invitasjon | ons. 6. jan. · Alexandra | 1 utsending |
| «Påmelding · Utstillere (Checkin)», versjon 1 · ingen spørsmål | Utstillere | Invitasjon | ons. 6. jan. · Alexandra | 1 utsending |
| «Kurs og aktiviteter · Kursholdere», versjon 1 · 10 spørsmål | Kursholdere | Invitasjon | ons. 6. jan. · Alexandra | Ikke brukt |
| «Vakter · Bemanning», versjon 1 · 6 spørsmål | Bemanning | Innhenting | ons. 6. jan. · Alexandra | Ikke brukt |
| «Invitasjon til utstillere 2027», versjon 1 · 12 spørsmål | Utstillere | Invitasjon | man. 1. feb. · Maria | Ikke brukt |

- Den siste er malen Maria lagret i demomanus 223. Er ikke det manuset spilt, står den ikke i tabellen. Kolonnen «Brukt» teller utsendinger som er sendt. Raden til «Invitasjon til påmelding · Restaurant/utstiller» viser «Ikke brukt» til utsendingen til Maria er sendt i demomanus 226. Utsendingen som brukte «Kontaktinformasjon», er fra utgave 2026.
- Spørsmålene og tekstene i malene er de samme som i oppfølging 20 og 21.
- Alle malene har standardpurringene: 7 dager før, 1 dag før og 2 dager etter fristen, kl. 09.00. Fristen er 14 dager etter at utsendingen går ut.
- Utkastet til Ingerid, «Kontaktinformasjon · Utstillere · Bergen Sjømatfestival 2027», er laget fra versjon 2 av «Kontaktinformasjon».

**«Avsender»**

| Felt | Verdi |
| --- | --- |
| «Navn på avsender» | Matarena AS |
| «Sendes fra» | post@matarena.no |
| «Svar går til» | post@matarena.no |
| «Avsendernavn på SMS» | Matarena |
| Kortet for Bergen Sjømatfestival | «Grenen bruker Matarenas avsender» |

**«Profil for e-post»**

| Felt | Matarena | Bergen Sjømatfestival |
| --- | --- | --- |
| «Logo» | Ikke lastet opp | Ikke lastet opp |
| Fargene | Fargene Matarena har i v7 | Fargene grenen har i v7 |
| «Overskrifter» | Uten seriffer | Uten seriffer |
| «Bunntekst» | «Matarena AS · matarena.no» | «Bergen Sjømatfestival arrangeres av Matarena AS.» |
| «Hilsen» | Vennlig hilsen | Vennlig hilsen |
| «Linje i signaturen» | «Matarena AS» | «Bergen Sjømatfestival v/ Matarena AS» |
| «Nettside» | matarena.no | matfest.no |
| Versjon | 1 | 1 |

De andre grenene, som One Ocean Week og Oslo Sjømatfestival, har ingen egen profil. Kortet der sier «Grenen bruker Matarenas profil». De to utsendingene som venter under «Godkjenninger» i Bergen Sjømatfestival i v7, «Invitasjon til kursholdere 2027» fra Marita og «Informasjon om rigg til påmeldte utstillere» fra Ingerid, er «Med profil». Når profilen til grenen lagres, mister begge godkjenningen. Venter et annet antall i prototypen, følger tallet i linjen over «Lagre» det.

**«Min signatur»**

Signaturene er de fra oppfølging 21. Maria, Alexandra og Marita har fylt ut tittel og telefon. Ingerid har ikke gjort det.

**«Nye funksjoner»**

| Bryter | Stilling | Linjen under |
| --- | --- | --- |
| «Kontaktpersoner gjennom Claude» | Av | Ingen |
| «SMS fra panelet» | På | «Slått på av Alexandra man. 25. jan.» |
| «Grense for SMS i måneden» | 2 000 | «312 av 2 000 brukt i februar» |

Personene er de samme som før. Alexandra er administrator. Matthijs er gjest.

## 11. Tekster

Bruk tekstene ordrett. Linjene som står i del 4 til 9, gjelder også.

| Sted | Tekster |
| --- | --- |
| Fanen «Maler» | «Maler», «Ny mal», «Arkiverte», «Hent tilbake», og kolonnene «Mal», «Gjelder for», «Type», «Sist endret», «Brukt» |
| Siden til en mal | «Tilbake til Maler», «Om malen», «Spørsmål», «Tekst», «Purring», «Se skjemaet», «Forhåndsvis e-posten», «Mer», «Lag kopi», «Versjoner», «Arkiver», «Lagre» |
| «Om malen» | «Navn», «Type», «Gjelder for», «Koordinator», «Checkin-lenke» |
| Versjoner | «Lagret som versjon 3.», «Malen har en ny versjon.», «Bruk versjon 3», «Bruk denne igjen», «Bytt», «Behold min» |
| Steg 1 og steg 5 | «Lag eller endre maler», «Åpne malen» |
| «Avsender» | «Navn på avsender», «Sendes fra», «Svar går til», «Avsendernavn på SMS», «Send test til meg», «Lag egen avsender for grenen» |
| «Profil for e-post» | «Logo», «Last opp logo», «Farge på toppen», «Farge på knappen», «Farge på faktaboksen», «Overskrifter», «Uten seriffer», «Med seriffer», «Bunntekst», «Vanlig utseende», «Hilsen», «Logo i signaturen», «Linje i signaturen», «Nettside», «Lag egen profil for grenen» |
| «Min signatur» | «Navn», «Tittel», «Telefon», «E-post», «Signaturen er lagret.» |
| «Nye funksjoner» | «Kontaktpersoner gjennom Claude», «SMS fra panelet», «Grense for SMS i måneden», «Slå på», «Slå av», «Avbryt» |

## 12. Demomanus

Legg manusene inn etter dem som finnes, med samme oppsett som før. Menyvalget «Demomanus 103–…» og tittelen på panelet med manusene får nummeret på det siste manuset som finnes, og linjen under tittelen får nummeret på denne oppfølgingen. Hvert manus skal kunne spilles alene fra start til slutt, med tilstanden fra de forrige satt på forhånd.

**254 – Fanen «Maler».** Maria åpner Forespørsler i Bergen Sjømatfestival. Sist i raden med faner står «Maler». Hun trykker den. Tabellen har kolonnene «Mal», «Gjelder for», «Type», «Sist endret» og «Brukt», og hovedknappen er «Ny mal». Over tabellen står knappene for gruppene. Hun trykker «Samarbeidspartnere» og ser «Invitasjon til påmelding · Partner» og de to malene for alle grupper. Hun trykker «Alle». Hun åpner så siden «Ny forespørsel», og under malkortene i steg 1 står lenken «Lag eller endre maler». Lenken åpner fanen «Maler».

**255 – En endring gir en ny versjon.** Maria trykker raden «Kontaktinformasjon». Siden viser «versjon 2 · sist endret man. 18. jan. av Ingerid» og de fire delene «Om malen», «Spørsmål», «Tekst» og «Purring». Under «Spørsmål» trykker hun «Legg til spørsmål», skriver «Hvem er kontaktperson under festivalen?», velger «Kort tekst» og trykker «Ferdig». Under «Purring» endrer hun den første purringen fra 7 til 5 dager før fristen. Hun trykker «Lagre». Siden sier «Lagret som versjon 3.» Hun trykker «Mer» og «Versjoner». Listen viser versjon 3 med Maria og i dag, versjon 2 med Ingerid, og versjon 1. Hun åpner versjon 2. Den er låst, med knappen «Bruk denne igjen». Hun lukker den. Bytt til Ingerid. Hun åpner utkastet sitt fra fanen «Utkast» og går til steg 1. En gul linje sier «Malen har en ny versjon.», med knappen «Bruk versjon 3». Hun trykker den. Listen har nå fem spørsmål.

**256 – Ny mal, kopi og arkiv.** Bytt til Maria. I «Maler» trykker hun «Ny mal». Siden har tomme felt, tre standardpurringer og «Frist» med 14 dager. «Lagre» er grå, med linjen «Skriv navn, emne og tekst.» Hun trykker «Tilbake til Maler» og forkaster. Hun åpner «Leverandørinfo» og velger «Lag kopi» under «Mer». Siden til «Kopi av Leverandørinfo» åpnes, med versjon 1. Hun bytter navnet til «Leverandørinfo · Rigg» og trykker «Lagre». Hun velger «Arkiver» under «Mer». Linjen «Malen er arkivert.» med «Angre» står nederst, og hun er tilbake i tabellen. Under tabellen står «Arkiverte 1». Hun trykker lenken og så «Hent tilbake», og malen står i tabellen igjen.

**257 – Fra en utsending til en mal.** Maria åpner «Invitasjon til utstillere 2027» i «Maler». Malen har de tolv spørsmålene, begge tekstene og tre purringer, skrevet som dager før og etter fristen. Hun trykker «Se skjemaet», og skjemaet åpnes med det gule båndet og «Eksempel» i «Vis som». Hun går tilbake og trykker «Forhåndsvis e-posten». E-posten vises med «Hei Kari,» og «Eksempel AS».

**258 – «Avsender».** Bytt til Alexandra. Hun åpner brukermenyen og trykker «Avsender». Feltene viser «Matarena AS», «post@matarena.no» to ganger, og «Matarena» som avsendernavn på SMS. Under står «matarena.no er godkjent for sending.» Hun skriver «matarena.festival@gmail.com» i «Sendes fra» og trykker «Lagre». Feltet sier «Panelet kan bare sende fra matarena.no.», og ingenting er lagret. Hun skriver «post@matarena.no» igjen. Hun skriver «Matarena Festival» i «Avsendernavn på SMS» og får linjen «Bruk 3 til 11 bokstaver og tall, uten mellomrom.» Hun skriver «Matarena» igjen. Hun trykker «Send test til meg» og får linjen «Testen er sendt til alexandra@matarena.no.» Kortet for grenen sier «Grenen bruker Matarenas avsender». Bytt til Maria. Hun åpner «Avsender». Feltene står som tekst, med linjen «Bare en administrator kan endre avsenderen.»

**259 – «Profil for e-post».** Bytt til Alexandra. Hun trykker «Profil for e-post» i brukermenyen. Feltene står til venstre og e-posten til høyre. Kortet for Bergen Sjømatfestival viser at grenen har egen profil, og hun åpner det. Hun bytter «Farge på knappen», og knappen i forhåndsvisningen bytter farge med en gang. Teksten på knappen er fortsatt lett å lese. Hun velger «Med seriffer», og overskriften i e-posten bytter skrift. Hun trykker «Purring» over forhåndsvisningen og ser boksen med kommentaren i fargen til faktaboksen. Hun skriver «Arrangør: Bergen Sjømatfestival v/ Matarena AS · matfest.no» i «Bunntekst». Over «Lagre» står «2 utsendinger må godkjennes på nytt.» Hun trykker «Lagre», og skjermen sier «Profilen er lagret som versjon 2.» Hun bytter gren til One Ocean Week og åpner «Profil for e-post». Kortet for grenen sier «Grenen bruker Matarenas profil», med knappen «Lag egen profil for grenen». Bytt til Marita, i Bergen Sjømatfestival. Hun åpner utsendingen sin «Invitasjon til kursholdere 2027». Øverst står den gule linjen «Godkjenningen falt bort. Profilen er endret.», og hovedknappen er «Send til godkjenning» igjen.

**260 – «Min signatur».** Bytt til Ingerid, i Bergen Sjømatfestival. Hun åpner utkastet sitt fra fanen «Utkast» og går til steg 3. «Signatur fra» står på Ingerid. Under velgeren står det i gult «Ingerid har ikke fylt ut signaturen sin.», med lenken «Fyll ut». Hun trykker lenken. «Min profil» åpnes ved delen «Min signatur». «Navn» er fylt ut, og «Tittel», «Telefon» og «E-post» er tomme. Forhåndsvisningen viser «Vennlig hilsen», «Ingerid» og linjen til grenen. Hun skriver «Prosjektansvarlig» og «55 00 00 04». Forhåndsvisningen følger med mens hun skriver. Hun trykker «Lagre», og delen sier «Signaturen er lagret.» Hun går tilbake til utkastet. Den gule linjen i steg 3 er borte, og signaturen under velgeren viser tittelen og telefonnummeret. Bytt til Maria. Hun åpner «Min profil». Delen «Min signatur» viser hennes egen signatur, og ingen andres.

**261 – «Nye funksjoner», gjesten og mobilen.** Bytt til Alexandra. Hun trykker «Nye funksjoner» i brukermenyen. «Kontaktpersoner gjennom Claude» er av. «SMS fra panelet» er på, med «Slått på av Alexandra man. 25. jan.» og «312 av 2 000 brukt i februar» under. Hun trykker bryteren «Kontaktpersoner gjennom Claude». Panelet spør «Slå på ‹Kontaktpersoner gjennom Claude› for hele Matarena?» Hun trykker «Avbryt». Hun slår av «SMS fra panelet» og åpner steg 3 i et utkast. Seksjonen «SMS» sier «SMS er ikke slått på for Matarena.», og bryteren er grå. Hun slår SMS på igjen. Bytt til Maria. Hun har ikke «Nye funksjoner» i brukermenyen. Bytt til Matthijs, som er gjest. Han har ikke fanen «Maler», og ikke «Avsender», «Profil for e-post» eller «Nye funksjoner». Bytt tilbake til Maria, og vis panelet på mobil. «Maler» viser ett kort for hver mal, og siden til en mal er én kolonne, med «Lagre» fast nederst.

## 13. Ikke gjør, og sjekk dette

**Ikke gjør dette**

- Ikke lag en ny prototype, en ny fil eller en ny utgave. Alt bygges inn i «Matarena-panelet v7».
- Ikke bygg listen med spørsmål, tekstfeltene, purreradene eller e-posten på nytt. Bruk dem som finnes.
- Ikke la en endring i en mal endre en utsending som er sendt, eller et utkast, før den ansatte trykker «Bruk versjon 3».
- Ikke slett en mal. En mal arkiveres.
- Ikke la en adresse utenfor matarena.no lagres som avsender.
- Ikke la andre enn en administrator endre avsenderen, profilen eller bryterne.
- Ikke la en ansatt endre signaturen til en annen.
- Ikke la den ansatte velge tekstfarge i profilen.
- Ikke tegn en logo for Matarena eller for en festival.
- Ikke vis priser for SMS.
- Ikke slå på «Kontaktpersoner gjennom Claude» i eksempeldataene.
- Ikke bruk ordene «KI», «agenter» eller «Assistenten».

**Sjekk dette før du er ferdig**

- Fanen «Maler» står sist i Forespørsler, med de fem kolonnene og knappene for gruppene.
- Siden til en mal har de fire delene, og bruker listen og feltene fra siden «Ny forespørsel».
- Lagring av en brukt mal gir «Lagret som versjon 3.», og utkastet til Ingerid får linjen «Malen har en ny versjon.»
- «Lag kopi», «Arkiver», «Arkiverte» og «Hent tilbake» virker.
- «Lag eller endre maler» står i steg 1, og «Åpne malen» står på linjen etter «Lagre som ny mal».
- «Avsender» avviser en adresse utenfor matarena.no og et avsendernavn på SMS med mellomrom.
- Forhåndsvisningen i «Profil for e-post» følger feltene mens de endres.
- Etter lagring av profilen har utsendingene som ventet, linjen «Godkjenningen falt bort. Profilen er endret.»
- «Min signatur» viser signaturen mens den ansatte skriver, og den lagrede signaturen vises i e-posten.
- Med «SMS fra panelet» av er bryteren i steg 3 grå.
- Den som ikke er administrator, ser «Avsender» og «Profil for e-post» som tekst, og ser ikke «Nye funksjoner».
- Ingen knapp står uten virkning. Alt virker på mobil.
- Demomanus 254 til 261 kan spilles, hvert for seg.
