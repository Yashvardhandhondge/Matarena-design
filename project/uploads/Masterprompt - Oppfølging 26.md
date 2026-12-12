# Masterprompt – Oppfølging 26: Arbeidsplanen – søk og filtre (Matarena-panelet v7)

Dec 3, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7», etter oppfølging 25. Den gir Arbeidsplan én linje med et søkefelt og filtre, så en ansatt finner en oppgave uten å rulle gjennom hele planen.

## 1. Mål

Du skal bygge dette rett inn i prototypen «Matarena-panelet v7», slik den står etter oppfølging 25. Ikke lag en ny prototype, en ny fil eller en ny utgave. Endre bare det som står her.

**Sjekk først.** Linjen «med Marita» under tittelen på en rad, og knappen «Legg til folk» for avkryssede oppgaver, kommer fra oppfølging 25. Er den ikke kjørt, bygg resten likevel, og bruk linjen «Medansvarlig: Marita» som står i v7 i dag. Avkryssingen på radene kommer også fra oppfølging 25, for v7 har ingen. Finnes den ikke, hopp over «Avkryssede rader» i del 7 og demomanus 251.

Arbeidsplanen i Bergen Sjømatfestival har over seksti oppgaver. I v7 står det en rad øverst i tabellkortet med feltet «Søk i planen», nedtrekkslisten «Alle ansvarlige», bryteren «Vis deloppgaver» og knappen «?». Nå byttes raden med én linje, med et søkefelt som søker flere steder, og fire filtre. Bygg dette i Arbeidsplan i Bergen Sjømatfestival. De andre grenene har en eldre utgave av Arbeidsplan, og den endres ikke nå.

Tre nye ting:

1. **Søkefeltet «Søk i oppgaver»,** som søker mens den ansatte skriver, også i deloppgaver, sjekklister og navn.
2. **Filtrene «Ansvarlig», «Område», «Status» og «Flere filtre»,** med avkryssing og antall.
3. **Linjen som viser hva som er satt:** «Viser 12 av 62 oppgaver», med én brikke for hvert valg og «Nullstill».

To regler styrer alt:

- **Et filter som er satt, er alltid synlig.** Ingen skal lure på hvorfor en oppgave ikke vises.
- **Søket og filtrene snevrer inn listen. De sorterer den ikke,** og de endrer ingen oppgave.

## 2. Behold, og det som endres

**Behold**

- **Designet og lesbarheten** fra v7. Minst 17 px tekst, maks fem kolonner i en tabell, én hovedknapp på hver skjerm.
- **Bryteren «Mitt» og «Hele grenen»** øverst på siden. Søket og filtrene virker innenfor valget der.
- **De fem kolonnene:** «Oppgave», «Område», «Ansvarlig», «Frist» og «Status». Avkryssingen først på hver rad kommer fra oppfølging 25.
- **Linjen under overskriften,** «63 oppgaver · 23 deloppgaver · 8 områder · 1 forfalt». Den endres ikke av søk og filtre.
- **Gruppen «Til godkjenning», «Må fordeles», «Vis ferdige», «Importer arbeidsplan», «Mer» og «+ Oppgave».**
- **Oppgavearket** som åpnes fra en rad.
- **Alt kan angres. Alt fra oppfølging 16 til 25 gjelder.**

**Dette fjernes**

- Fanen «Mine». Bryteren «Mitt» gjør jobben.
- Nedtrekkslisten «Alle ansvarlige», med ett navn for hver kollega. Knappen «Ansvarlig» tar plassen.
- Feltet «Søk i planen». «Søk i oppgaver» tar plassen.
- Raden øverst i tabellkortet, der disse står i v7. Linjen i del 3 tar plassen. Knappen «?» står sist i den nye linjen, som før.

**Dette endres**

- Fanene er «Etter frist», «Denne uken», «Forfalt», «Per område» og «Alle», i den rekkefølgen. «Etter frist» er åpen når siden åpnes.
- «Vis deloppgaver» og «Bare deloppgaver» flyttes inn under «Flere filtre».
- Tallet på hver fane følger søket og filtrene.
- Linjen «Medansvarlig: Marita» under en tittel skrives «med Marita».

## 3. Linjen med søk og filtre

Linjen står mellom fanene og tabellen, der raden med «Søk i planen» står i v7. Den er alltid på siden.

| Fra venstre | Hva det er | Gjør |
| --- | --- | --- |
| «Søk i oppgaver» | Et tekstfelt med forstørrelsesglass. Det tar den ledige bredden, minst 320 px | Del 4 |
| «Ansvarlig» | En knapp som åpner en liste | Del 5 |
| «Område» | En knapp som åpner en liste | Del 6 |
| «Status» | En knapp som åpner en liste | Del 6 |
| «Flere filtre» | En knapp som åpner en liste | Del 6 |
| «Nullstill» | En lenke. Den vises bare når noe er satt | Tømmer søkefeltet og alle filtrene |

**Et valg vises på tre måter**

- **Knappen er fylt,** som den åpne fanen, og sier valget: «Ansvarlig: Marita», «Område: 2», «Status: Pågår».
- **En linje under** sier hvor mye som vises: «Viser 12 av 62 oppgaver».
- **Én brikke for hvert valg** står på den linjen, med et kryss som fjerner det: «Søk: telt ×», «Ansvarlig: Marita ×», «Område: Kommunikasjon ×».

Uten noe satt vises ikke linjen og brikkene. Siden ser da ut som i dag, med linjen med søk og filtre lagt til.

**Listene bak knappene**

- Hver liste har en avkryssing på hver rad. Et kryss virker med en gang.
- Et klikk utenfor listen lukker den.
- Listen har ingen «Bruk»-knapp.

## 4. Søkefeltet «Søk i oppgaver»

- Feltet søker mens den ansatte skriver. Listen snevres inn et øyeblikk etter siste tastetrykk, fra to tegn. Enter trengs ikke.
- Et kryss i feltet tømmer det. Esc gjør det samme.
- Tasten «/» setter markøren i feltet når markøren ikke står i et annet felt.
- Feltet søker i utgaven som er åpen.

**Hva det søker i**

| Søkes i | Søkes ikke i |
| --- | --- |
| Tittelen på oppgaven | Kommentarer |
| Beskrivelsen | Innholdet i dokumenter og vedlegg |
| Titlene på deloppgavene, på alle nivåer | E-postadresser og telefonnumre |
| Punktene i sjekklisten | Beløp og vilkår |
| «Notat til neste år» og linjen «I fjor» | Samtalen i «Spør medhjelperen» |
| Navnet på området |  |
| Navnet på den ansvarlige og på dem som er med på oppgaven |  |
| Navnene på aktørene på oppgaven |  |

**Hvordan det treffer**

- Store og små bokstaver betyr ikke noe. «TELT» og «telt» gir det samme.
- Hvert ord må finnes. «telt kommune» finner oppgaver som har begge ordene, hvor som helst i det som søkes.
- Et ord treffer inne i et ord. «plakat» finner «Plakater og trykksaker».

**Hvordan et treff vises**

- Radene beholder rekkefølgen fra fanen.
- Et treff i tittelen er merket i tittelen.
- Et treff et annet sted gir én linje under tittelen, som sier hvor. Linjen viser det første treffet, kuttet ved 80 tegn.
- Raden er alltid hovedoppgaven. Et treff i en deloppgave viser hovedoppgaven med linjen, og et klikk på linjen åpner deloppgaven.

| Treffet er i | Linjen under tittelen |
| --- | --- |
| En deloppgave | «Treff i deloppgave: Avklare plassering med Bergen kommune» |
| Beskrivelsen | «Treff i beskrivelsen: …» |
| Sjekklisten | «Treff i sjekklisten: …» |
| Et notat | «Treff i notat: …» |
| En aktør på oppgaven | «Treff hos aktør: Fjordkroa» |
| En person på oppgaven | «Treff på person: Ingerid» |

## 5. «Ansvarlig», og «Mitt» og «Hele grenen»

**Listen bak «Ansvarlig»**

| Rad | Viser |
| --- | --- |
| «Meg» | Den som er logget inn. Alltid først |
| Én rad for hver kollega som er ansvarlig for en oppgave i utgaven | Fornavnet og antall åpne oppgaver hun er ansvarlig for: «Marita 14». Sortert på fornavn |
| «Ta også med oppgaver de er med på» | En avkryssing nederst i listen. Den er av |

- Flere kan krysses av. Tabellen viser da oppgavene til hvem som helst av dem.
- Knappen sier valget: «Ansvarlig: Marita», «Ansvarlig: Marita og Maria», «Ansvarlig: 3 personer».
- «Ansvarlig» betyr ansvarlig. Filteret viser bare oppgavene der en avkrysset person er den ansvarlige.
- Med «Ta også med oppgaver de er med på» krysset av viser tabellen også oppgavene der personen er med. En slik rad kjennes på linjen under tittelen: «med Marita», med navnet i fet skrift. Brikken sier da «Ansvarlig eller med: Marita».

**«Mitt» og «Hele grenen»**

- Bryteren står som i dag. «Mitt» viser oppgavene den som er logget inn, er ansvarlig for. «Hele grenen» viser alle.
- Søket, «Område», «Status» og «Flere filtre» snevrer inn det bryteren viser.
- Under «Hele grenen» vises knappen «Ansvarlig».
- Under «Mitt» vises ikke knappen «Ansvarlig». På plassen står avkryssingen «Ta også med oppgaver jeg er med på». Den er av.
- Linjen teller innenfor valget. Under «Mitt» sier den «Viser 2 av 4 oppgaver», der 4 er antall oppgaver personen har.
- Linjen med søk og filtre har ingen knapp som heter «Mine».

**Linjen «med …»**

En rad har linjen «med Ingerid» under tittelen når noen er med på oppgaven. Den viser opptil tre navn, og så «og 2 til».

## 6. «Område», «Status» og «Flere filtre»

| Filter | Listen inneholder | Regel |
| --- | --- | --- |
| «Område» | Områdene i utgaven, i rekkefølgen de har, hvert med antall åpne oppgaver | Flere kan krysses av |
| «Status» | Statusene oppgavene har i v7 | Flere kan krysses av |
| «Flere filtre»: «Prioritet» | Verdiene feltet «Prioritet» har | Flere kan krysses av |
| «Flere filtre»: «Aktør» | Et søkefelt for aktørene i utgaven | Viser oppgavene med den aktøren på. Flere kan velges |
| «Flere filtre»: «Venter på noe» | Én avkryssing | Viser oppgavene med en åpen «Venter på» |
| «Flere filtre»: «Deloppgaver» | «Vis deloppgaver» og «Bare deloppgaver», som i dag | Ett av dem, eller ingen |

- Innenfor ett filter holder det at ett valg passer. «Område» med to områder krysset av viser oppgavene i begge.
- Mellom filtrene, og sammen med søket, må alt passe. «telt» med «Ansvarlig: Maria» og «Status: Pågår» viser oppgavene som har ordet, er Marias og er «Pågår».
- Knappen «Område» sier navnet når ett er valgt, og tallet når flere er valgt: «Område: Kommunikasjon» eller «Område: 2».
- «Flere filtre» viser et tall når noe i den er satt: «Flere filtre: 2».
- Fristen står ikke i linjen. Fanene «Denne uken» og «Forfalt» har den.

## 7. Fanene, tallene, ingen treff og avkryssede rader

**Fanene og tallene**

- Søket og filtrene gjelder alle fem fanene. Et bytte av fane beholder dem.
- Tallet på en fane er antall treff i den: «Etter frist 12», «Denne uken 2», «Forfalt 0», «Per område 12», «Alle 12».
- Hele utgaven er fortsatt synlig. Linjen under overskriften og setningen øverst på siden endres ikke.
- En gruppe uten treff er skjult, og tallet på en gruppe er antall treff i den. I «Per område» er et område uten treff skjult.
- Gruppen «Til godkjenning» følger søket og filtrene som de andre gruppene.

**Ingen treff**

- Tabellen sier «Ingen oppgaver passer.», og gjentar det som er satt, som brikker.
- Under står «Nullstill». Er både et søk og et filter satt, står også «Søk uten filtre». Den beholder teksten og fjerner filtrene.

**Avkryssede rader**

- Avkryssingen på radene og i overskriftsraden kommer fra oppfølging 25. Den i overskriftsraden krysser av radene som vises, og bare dem.
- Endres søket eller et filter, tas krysset bort fra hver rad som ikke lenger vises.
- En handling på avkryssede rader rører aldri en rad som ikke vises. Med «Ansvarlig: Maria» satt kan den ansatte krysse av alle og trykke «Legg til folk», og bare Marias oppgaver får den nye personen.

**En rad som ikke passer lenger**

Endrer den ansatte en rad så den ikke passer lenger, for eksempel den ansvarlige mens filteret står på Maria, blir raden stående i grått, med teksten «Passer ikke lenger med filteret». Den forsvinner når søket eller et filter endres.

**En ny oppgave**

«+ Oppgave» virker som i dag. Passer ikke den nye oppgaven med det som er satt, sier en linje nederst: «Oppgaven er laget, men vises ikke med filtrene du har satt.», med lenken «Vis den». Lenken tømmer søket og filtrene og går til oppgaven.

**Det som huskes**

Søket og filtrene står mens den ansatte går rundt i panelet og kommer tilbake til Arbeidsplan. De er tømt når prototypen lastes på nytt.

## 8. Tomme tilstander, gjest og mobil

| Tilfelle | Det som vises |
| --- | --- |
| Ingenting er satt | Linjen med søk og filtre, uten linjen «Viser …» og uten brikker |
| Ingen treff | «Ingen oppgaver passer.», med «Nullstill» og «Søk uten filtre» |
| Ett tegn i søkefeltet | Listen er uendret. Søket starter ved to tegn |
| En kollega er ikke ansvarlig for noen oppgave i utgaven | Hun står ikke i listen bak «Ansvarlig» |
| «Mitt» uten oppgaver | Teksten siden har i dag. Linjen med søk og filtre står der |

**Gjesten**

En gjest ser linjen med søk og filtre. Søket finner bare det gjesten kan se, og listen bak «Ansvarlig» viser bare dem som er ansvarlige for oppgaver gjesten ser.

**Mobil**

- Søkefeltet tar hele bredden, på en egen rad.
- Under står én knapp, «Filtre». Den viser et tall når noe er satt: «Filtre · 2».
- Knappen åpner et ark nedenfra, med «Ansvarlig», «Område», «Status» og «Flere filtre» under hverandre. Nederst står «Vis 12 oppgaver», som lukker arket, og «Nullstill».
- Linjen «Viser 12 av 62 oppgaver» og brikkene står under knappen. Brikkene ruller sideveis inne i raden sin.
- Hver rad med en avkryssing er minst 44 px høy.

## 9. Eksempeldata

Bruk oppgavene, områdene, personene og aktørene som ligger i Arbeidsplan i Bergen Sjømatfestival i v7. Lag ingen nye oppgaver. Dagen er fortsatt mandag 1. februar 2027.

- Alle tall regnes ut fra oppgavene i v7: tallene på fanene, tallene i listene bak knappene og linjen «Viser … av … oppgaver».
- Tallet etter «av» i linjen er tallet fanen «Alle» har uten søk og filtre. I v7 er det 62 under «Hele grenen».
- Tallene i teksten her og i demomanusene er eksempler. Bruk tallene oppgavene i v7 faktisk gir.

**Oppgavene manusene bruker**

| Oppgave | Det som betyr noe her |
| --- | --- |
| «Bestille telt» | Maria er ansvarlig. Deloppgaven «Avklare plassering med Bergen kommune» ligger under den, hos Alexandra, og er forfalt |
| «Fiskeauksjon» | Maria er ansvarlig. Deloppgaven «Avtale sponsing av fisk» ligger under den |
| «Plakater og trykksaker» | Området er «Kommunikasjon». Alexandra er ansvarlig, og Marita er med |
| «Bestille forklær og profilklær» | Området er «Bestillinger». Alexandra er ansvarlig |

Står en av dem annerledes i v7, gjelder det som står i v7.

## 10. Tekster

Bruk tekstene ordrett. Linjene som står i del 3 til 8, gjelder også.

| Sted | Tekster |
| --- | --- |
| Fanene | «Etter frist», «Denne uken», «Forfalt», «Per område», «Alle» |
| Linjen med søk og filtre | «Søk i oppgaver», «Ansvarlig», «Område», «Status», «Flere filtre», «Nullstill» |
| Listen bak «Ansvarlig» | «Meg», «Ta også med oppgaver de er med på» |
| Under «Mitt» | «Ta også med oppgaver jeg er med på» |
| «Flere filtre» | «Prioritet», «Aktør», «Venter på noe», «Deloppgaver», «Vis deloppgaver», «Bare deloppgaver» |
| Linjen under | «Viser 12 av 62 oppgaver» |
| Brikkene | «Søk: telt», «Ansvarlig: Marita», «Ansvarlig eller med: Marita», «Område: Kommunikasjon», «Status: Pågår» |
| Linjene under en tittel | «Treff i deloppgave: …», «Treff i beskrivelsen: …», «Treff i sjekklisten: …», «Treff i notat: …», «Treff hos aktør: …», «Treff på person: …», «med Marita» |
| Ingen treff | «Ingen oppgaver passer.», «Nullstill», «Søk uten filtre» |
| En rad som ikke passer | «Passer ikke lenger med filteret» |
| Mobil | «Filtre», «Filtre · 2», «Vis 12 oppgaver» |

## 11. Demomanus

Legg manusene inn etter dem som finnes, med samme oppsett som før. Menyvalget «Demomanus 103–…» og tittelen på panelet med manusene får nummeret på det siste manuset som finnes, og linjen under tittelen får nummeret på denne oppfølgingen. Hvert manus skal kunne spilles alene fra start til slutt. Tallene i manusene er eksempler. Bruk tallene oppgavene i v7 gir.

**247 – Søk i oppgaver.** Alexandra åpner Arbeidsplan i Bergen Sjømatfestival og velger «Hele grenen». Fanene er «Etter frist», «Denne uken», «Forfalt», «Per område» og «Alle». Fanen «Mine», feltet «Søk i planen» og nedtrekkslisten «Alle ansvarlige» finnes ikke lenger. Mellom fanene og tabellen står «Søk i oppgaver», «Ansvarlig», «Område», «Status» og «Flere filtre». Hun skriver «p», og listen er uendret. Hun skriver «plakat». Listen viser «Plakater og trykksaker», med «Plakat» merket i tittelen. Under linjen står «Viser 1 av 62 oppgaver» og brikken «Søk: plakat», og lenken «Nullstill» er kommet. Tallene på fanene følger med. Linjen «63 oppgaver · 23 deloppgaver · 8 områder · 1 forfalt» er uendret. Hun trykker krysset i feltet, og hele listen er tilbake.

**248 – Treff i en deloppgave.** Alexandra skriver «kommune». Listen viser «Bestille telt», med linjen «Treff i deloppgave: Avklare plassering med Bergen kommune» under tittelen. Hun trykker linjen, og deloppgaven åpnes. Hun lukker den. Hun skriver «telt kommune», og den samme raden står der. Hun skriver «telt plakat», og tabellen sier «Ingen oppgaver passer.», med «Nullstill» under. Hun trykker Esc, og feltet er tomt.

**249 – Ansvarlig.** Alexandra trykker «Ansvarlig». Listen har «Meg» først, og så Ingerid, Maria og Marita, hver med et tall. Nederst står «Ta også med oppgaver de er med på», som er av. Hun krysser av Marita. Listen snevres inn med en gang, knappen er fylt og sier «Ansvarlig: Marita», og brikken «Ansvarlig: Marita» står under. «Plakater og trykksaker» er ikke i listen, for der er Alexandra ansvarlig. Hun krysser av «Ta også med oppgaver de er med på». «Plakater og trykksaker» kommer inn, med linjen «med Marita» under tittelen og navnet i fet skrift. Brikken sier «Ansvarlig eller med: Marita». Hun krysser også av Maria, og knappen sier «Ansvarlig: Marita og Maria».

**250 – Flere filtre sammen.** Alexandra trykker «Nullstill». Hun trykker «Område» og krysser av «Kommunikasjon» og «Bestillinger». Knappen sier «Område: 2», og to brikker står under. Hun trykker «Status» og krysser av «Ikke startet». Hun åpner fanen «Per område». Bare de to områdene vises, og filtrene står som før. Hun trykker «Flere filtre», krysser av «Venter på noe», og knappen sier «Flere filtre: 1». Hun trykker krysset på brikken «Område: Bestillinger». Knappen sier «Område: Kommunikasjon», og listen følger med. Hun skriver «xyz» i søkefeltet. Tabellen sier «Ingen oppgaver passer.», med «Nullstill» og «Søk uten filtre». Hun trykker «Søk uten filtre». Filtrene er borte, og teksten står i feltet.

**251 – Avkryssede rader.** Alexandra trykker «Nullstill», åpner «Ansvarlig» og krysser av Maria. Hun krysser av avkryssingen i overskriftsraden. Alle radene som vises, er krysset av, og linjen for avkryssede oppgaver sier hvor mange. Hun trykker «Legg til folk» og legger til Ingerid. Linjen nederst sier hvor mange oppgaver Ingerid er lagt til på, og tallet er det samme som antall rader som vises. Hun trykker «Angre». På raden «Bestille telt» bytter hun ansvarlig til Marita. Raden blir stående i grått, med teksten «Passer ikke lenger med filteret». Hun trykker «Angre».

**252 – En ny oppgave som ikke vises.** Med «Ansvarlig: Maria» satt trykker Alexandra «+ Oppgave», skriver «Bestille blomster», lar seg selv stå som ansvarlig og lagrer. Linjen nederst sier «Oppgaven er laget, men vises ikke med filtrene du har satt.», med «Vis den». Hun trykker lenken. Filtrene er tømt, og den nye oppgaven er markert i listen. Hun åpner Aktører og går tilbake til Arbeidsplan. Linjen med søk og filtre er tom, som hun forlot den.

**253 – «Mitt», gjesten og mobilen.** Alexandra velger «Mitt». Knappen «Ansvarlig» er borte, og på plassen står avkryssingen «Ta også med oppgaver jeg er med på». Hun skriver «telt», og linjen teller innenfor oppgavene hennes. Bytt til Matthijs, som er gjest. Han ser linjen med søk og filtre, og søket finner bare oppgaver han kan se. Bytt tilbake til Alexandra, og vis panelet på mobil. Søkefeltet tar hele bredden, og under står knappen «Filtre». Hun trykker den. Arket kommer nedenfra, med «Ansvarlig», «Område», «Status» og «Flere filtre» under hverandre. Hun krysser av Marita og ett område. Knappen nederst sier hvor mange oppgaver som vises, og hun trykker den. Knappen sier nå «Filtre · 2», og to brikker står under.

## 12. Ikke gjør, og sjekk dette

**Ikke gjør dette**

- Ikke lag en ny prototype, en ny fil eller en ny utgave. Alt bygges inn i «Matarena-panelet v7».
- Ikke lag nye oppgaver, områder eller personer som eksempeldata.
- Ikke endre de fem kolonnene eller bryteren «Mitt» og «Hele grenen».
- Ikke lag en knapp som heter «Mine», og ikke behold fanen «Mine».
- Ikke la søket sortere listen.
- Ikke la et søk eller et filter endre en oppgave.
- Ikke la en handling på avkryssede rader røre en rad som ikke vises.
- Ikke skjul et filter som er satt. Knappen er fylt, og brikken står under.
- Ikke endre linjen «63 oppgaver · 23 deloppgaver · 8 områder · 1 forfalt» når noe er satt.
- Ikke legg fristen inn som et filter. Fanene har den.
- Ikke søk i kommentarer, dokumenter, e-postadresser, telefonnumre eller beløp.
- Ikke bruk ordene «KI», «agenter» eller «Assistenten».

**Sjekk dette før du er ferdig**

- Fanene er de fem i del 2, og tallene på dem følger søket og filtrene.
- Søket starter ved to tegn, uten Enter.
- Et treff i tittelen er merket. Et treff i en deloppgave viser hovedoppgaven med linjen «Treff i deloppgave: …».
- Hver knapp er fylt og sier valget når noe er valgt.
- Linjen «Viser … av … oppgaver» og brikkene stemmer med det som er satt, og krysset på en brikke fjerner bare det valget.
- «Ansvarlig» viser bare oppgavene personen er ansvarlig for, til «Ta også med oppgaver de er med på» er krysset av.
- Under «Mitt» er knappen «Ansvarlig» byttet med avkryssingen.
- «Nullstill» tømmer alt, og «Søk uten filtre» beholder teksten.
- En rad som endres så den ikke passer, blir stående i grått.
- «Vis den» tømmer filtrene og går til den nye oppgaven.
- Arket «Filtre» virker på mobil, og siden kan ikke dras sideveis.
- Demomanus 247 til 253 kan spilles, hvert for seg.
