# Masterprompt – Oppfølging 25: Oppgaven – folk på oppgaven og «Bytt ansvarlig» (Matarena-panelet v7)

Dec 3, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7». Den kan kjøres etter oppfølging 24, eller tidligere, for den bygger ikke på siden «Ny forespørsel». Den gjør det enkelt å legge en kollega til på en oppgave, og skiller det tydelig fra å bytte ansvarlig.

## 1. Mål

Du skal bygge dette rett inn i prototypen «Matarena-panelet v7», slik den står nå. Ikke lag en ny prototype, en ny fil eller en ny utgave. Endre bare det som står her.

Da Maria skulle få hjelp av Marita på en oppgave i det bygde panelet, fant hun bare én ting å trykke på som tok navnet til en kollega: «Ansvarlig». Hun byttet ansvarlig to ganger uten å ville det. Nå får oppgaven en egen knapp, «Legg til folk», og en kollega som legges til, kan gjøre det samme som den ansvarlige.

Fire nye ting:

1. **«Legg til folk»** som en knapp med tekst, i toppen av oppgaven og i delen «Folk på oppgaven», med en velger som viser hvem som er på oppgaven.
2. **Merkene på radene:** «Ansvarlig», «Med på oppgaven» og «Gjest», og «Mer» med «Gjør til ansvarlig», «Merk som utfører» og «Ta av oppgaven».
3. **«Bytt ansvarlig»** som en egen velger, med en lenke til «Legg til folk» for den som bare trenger hjelp.
4. **«Jeg er med på»** i «Mitt», så kollegaen finner oppgavene hun er lagt til på.

To regler styrer alt:

- **En kollega som er med på oppgaven, kan gjøre det samme som den ansvarlige på den oppgaven.** Det gjelder uansett hvilken rolle hun har i grenen.
- **En oppgave har alltid nøyaktig én ansvarlig.** Å legge til folk bytter aldri ansvarlig.

## 2. Behold, og det som endres

**Behold**

- **Designet og lesbarheten** fra v7. Minst 17 px tekst, én hovedknapp på hver skjerm, gult for det som mangler og rødt bare for det som er forfalt.
- **Oppgaven i full skjerm og oppgavearket,** med alle delene de har.
- **Raden med hopplenker** øverst på oppgavesiden: «Gjenstår», «Deloppgaver», «Aktører og svar», «Folk», «Medhjelpere», «Notater», «Dokumenter» og «Detaljer».
- **Tabellen i «Folk på oppgaven»,** med kolonnene «Person», «Har gjort», «Har åpent» og «Forfalt».
- **Delen «Medhjelperne på oppgaven»,** med «Gi en jobb» og kortene for jobbene. Den er for de fire medhjelperne.
- **Søket etter en kontakt hos en aktør,** med teksten «Skriv et navn for å finne kontakter hos aktører.» og de to valgene når personen ikke finnes.
- **Det en gjest kan se og gjøre på en oppgave.**
- **Alt kan angres. Alt fra oppfølging 16 til 19 gjelder.**

**Ordene**

| På skjermen | Betyr |
| --- | --- |
| «Medhjelperne», «Spør medhjelperen», «Medhjelperne på oppgaven», «Gi en jobb» | Panelets fire medhjelpere |
| «Folk på oppgaven» | Menneskene på oppgaven: den ansvarlige og alle som er med |
| «Ansvarlig» | Den ene kollegaen som eier oppgaven |
| «Med på oppgaven» | En kollega, en gjest eller en kontakt hos en aktør som arbeider på oppgaven ved siden av den ansvarlige |
| «Utfører» | Et merke på én person i «Folk på oppgaven» |

Ingen person kalles «medhjelper» på noen skjerm, i noe varsel eller i noen linje i historikken.

**Dette fjernes**

- Raden under tabellen i «Folk på oppgaven», med «Med på oppgaven ✎», navnebrikkene med kryss og «+ Legg til». Knappen «Legg til folk» og «Mer» på hver rad tar plassen.
- Linjen som åpnes av et trykk på en navnebrikke, med «Sett som utfører» og «Fjern fra oppgaven». Valgene står under «Mer» (del 5).
- Navnebrikken ved siden av flisene i toppen av oppgaven. Linjen «Med på oppgaven: …» tar plassen (del 3).
- Listen «Kolleger» som åpnes rett under flisen «Ansvarlig», der ett klikk bytter ansvarlig. Velgeren «Bytt ansvarlig» tar plassen (del 7).
- Raden «Bytt ansvarlig» med navn i det eldre oppgavearket, som grenene utenom Bergen Sjømatfestival har. Flisen «Ansvarlig» åpner velgeren «Bytt ansvarlig» der også.

**Dette endres**

- «+ Legg til» under «Folk på oppgaven» blir knappen «Legg til folk» i raden med overskriften. Knappen står også i toppen av oppgaven.
- Velgeren får tittel, én linje om hva en kollega kan gjøre, og delen «På oppgaven». Gruppen «Kontakter hos aktører» heter «Kontakt hos en aktør».
- Når ansvarlig byttes, blir den forrige stående på oppgaven. I v7 forsvinner hun fra den.
- «Sett som utfører» heter «Merk som utfører», og «Fjern fra oppgaven» heter «Ta av oppgaven».
- Linjene i «Det som har skjedd» får de nye ordene: «Alexandra la til Marita.» blir «Alexandra la til Marita på oppgaven», og «Alexandra endret ansvarlig fra Maria til Marita.» blir «Alexandra byttet ansvarlig fra Maria til Marita».
- Linjen nederst etter et bytte, «Ansvarlig endret til Marita.», blir «Marita er ny ansvarlig. Maria er fortsatt med på oppgaven.»
- Linjen «Med på oppgaven: Alexandra» i oppgavearket får knappen «Legg til folk» etter seg.
- I listene skrives linjen «Medansvarlig: Marita» under en tittel som «med Marita».
- Under overskriften «Medhjelperne på oppgaven» står en ny linje: «Panelets fire medhjelpere. Kolleger legger du til under Folk på oppgaven.» Ordene «Folk på oppgaven» er en lenke dit.
- Hopplenken «Medhjelpere» øverst på oppgavesiden er som før. v7 har ingen flis som heter «Medhjelpere», så ingenting fjernes der.

## 3. Hvor det nye står

| Sted | Det som vises |
| --- | --- |
| Toppen av oppgaven i full skjerm | Flisen «Ansvarlig Maria ✎», som i dag. Etter flisene står linjen «Med på oppgaven: Alexandra, Marita» og knappen «Legg til folk». Uten andre står bare knappen. Med flere enn tre navn: «Alexandra, Marita og 2 til» |
| Delen «Folk på oppgaven» | Knappen «Legg til folk» i raden med overskriften |
| Oppgavearket som åpnes fra en liste | Linjen «Med på oppgaven: Alexandra», med knappen «Legg til folk» etter. Uten andre sier linjen «Med på oppgaven: ingen andre ennå» |
| En deloppgave | Den samme linjen og den samme velgeren |
| «Mitt» | Gruppen «Jeg er med på», under oppgavene personen eier |
| Arket «Legg til oppgave» | Feltet «Med på oppgaven» under «Ansvarlig», i trinnet der «Ansvarlig» står |
| Arbeidsplan i Bergen Sjømatfestival | En avkryssing på hver rad, og en linje for avkryssede oppgaver med knappen «Legg til folk» (del 8) |

- «Legg til folk» er alltid en knapp med tekst. Den ligger aldri bak «Mer» eller i en meny, og den vises også på mobil.
- Oppgaven i full skjerm er lik i alle grener. Det eldre oppgavearket, som grenene utenom Bergen Sjømatfestival har, får den samme linjen og den samme knappen.

## 4. «Legg til folk» og velgeren

«Legg til folk» åpner en velger. Bygg videre på velgeren som «+ Legg til» åpner i dag.

**Velgeren, ovenfra**

| Del | Inneholder |
| --- | --- |
| Tittelen | «Legg til folk på oppgaven» |
| Linjen under | «Kolleger du legger til, ser alt på oppgaven og kan gjøre det samme som den ansvarlige.» |
| «På oppgaven» | De som er på oppgaven nå, med den ansvarlige først. Hver av de andre har et kryss |
| «Kolleger» | Alle kolleger som ikke er på oppgaven, sortert på fornavn. Hver rad har navnet, rollen i grenen eller «Ikke i denne grenen», og knappen «Legg til» |
| «Gjester» | Gjestene som er invitert til grenen, med «Legg til». Delen vises ikke når grenen ikke har gjester |
| «Kontakt hos en aktør» | Søkefeltet for kontaktpersonene hos aktørene i grenen, som i dag |
| Nederst | Knappen «Ferdig» |

- **Ett klikk legger til.** Raden flytter seg til «På oppgaven» med en gang, og det er lagret. Velgeren blir stående åpen, så flere kan legges til etter hverandre.
- Et søkefelt står over «Kolleger» når listen har flere enn tolv navn.
- Legges en kollega uten rolle i grenen til, sier raden etterpå: «Ingerid får tilgang til denne oppgaven, ikke til resten av grenen.»
- Etter «Ferdig» sier en linje nederst på skjermen: «Marita er lagt til på oppgaven.» med «Angre». Med to: «Marita og Ingerid er lagt til på oppgaven.»
- Krysset i «På oppgaven» tar personen av oppgaven, som «Ta av oppgaven» (del 5).

**Hvem som ser knappen**

- Den ansvarlige, hver kollega som er på oppgaven, koordinatorene i grenen og administratorene.
- En koordinator eller administrator kan legge til seg selv på samme måte.
- En gjest og en kontakt hos en aktør ser ikke knappen.

## 5. Radene i «Folk på oppgaven»

- Delen har én rad for hver person, med kolonnene den har i dag.
- Under navnet står «Ansvarlig», «Med på oppgaven», «Gjest», eller navnet på aktøren for en kontakt hos en aktør.
- «Utfører» er et merke ved siden av.
- Tallet i overskriften teller alle: «Folk på oppgaven 3».

**«Mer» på en rad**

Hver rad, bortsett fra raden til den ansvarlige, har «Mer» med tre valg.

| Valg | Hva det gjør |
| --- | --- |
| «Gjør til ansvarlig» | Bytter ansvarlig, som i del 7. Valget finnes ikke for en gjest eller en kontakt hos en aktør. For en kollega uten rolle i grenen er det grått, med teksten «Må ha en rolle i grenen for å være ansvarlig» |
| «Merk som utfører» | Setter merket «Utfører» på raden. Valget heter da «Ta bort utfører» |
| «Ta av oppgaven» | Tar personen av oppgaven. På sin egen rad ser en person «Ta meg av oppgaven» |

**Å ta en person av**

- Tilgangen fra oppgaven slutter med en gang. En linje nederst sier «Marita er tatt av oppgaven.» med «Angre».
- Eier personen åpne deloppgaver på oppgaven, spør panelet først: «Ingerid har 2 åpne deloppgaver her.» Valgene er «Flytt dem til Maria», som er valgt, og «La dem stå hos Ingerid». Knappene er «Ta av oppgaven» og «Avbryt».
- Den ansvarlige kan ikke tas av, bare byttes.
- Personen får ett varsel: «Maria tok deg av ‹Invitere restauranter til samarbeidsmøte›». Den som tok seg av selv, får ikke noe varsel.

**Uten andre enn den ansvarlige**

Delen sier: «Bare Maria er på oppgaven. Legg til kolleger som skal hjelpe til.»

## 6. Det en kollega på oppgaven kan gjøre og se

**Det hun kan gjøre**

| På oppgaven | Ansvarlig | Kollega som er med | Gjest som er med |
| --- | --- | --- | --- |
| Se hele oppgaven: beskrivelsen, deloppgavene, sjekklisten, aktørene og svarene, filene, medhjelperjobbene og historikken | Ja | Ja | Ja, uten det som er skjult for en gjest i dag |
| Se kontaktpersonene til aktørene på oppgaven | Ja | Ja | Nei |
| Endre status, og «Merk ferdig» | Ja | Ja | Ja |
| Endre tittel, beskrivelse, frist, prioritet, område, tid og sted | Ja | Ja | Nei |
| Deloppgaver og sjekkliste: legge til, endre, krysse av, flytte og fjerne | Ja | Ja | Bare krysse av |
| Kommentere og legge ved filer | Ja | Ja | Ja |
| Legge til folk, ta dem av, og merke «Utfører» | Ja | Ja | Nei |
| Bytte ansvarlig | Ja | Ja | Nei |
| «Spør medhjelperen» og «Gi en jobb» | Ja | Ja | Nei |
| Sende en forespørsel fra oppgaven, til «Send til godkjenning» eller «Send nå» | Ja | Ja | Nei |
| «Utsett én uke» og «Slett» | Ja | Ja | Nei |

- Å være med på en oppgave gir aldri beløp og vilkår, godkjenning, «Administrasjon» eller resten av grenen.
- En kollega uten rolle i grenen når oppgaven fra «Mitt», fra varselet, fra søket og fra en lenke. Grenen står ikke i menyen hennes.
- En kollega som legges til på en deloppgave, har disse rettighetene på deloppgaven og det som ligger under den. Av hovedoppgaven ser hun toppen og «Slik står det».

**Det hun ser**

| Sted | Det som vises |
| --- | --- |
| Varselet | «Maria la deg til på ‹Invitere restauranter til samarbeidsmøte›». Det åpner oppgaven |
| «Mitt» | Gruppen «Jeg er med på», under oppgavene hun eier. Hver rad har tittelen, grenen, «Ansvarlig: Maria», fristen og statusen. Gruppen er sortert på frist. En oppgave som er ferdig, går ut av den |
| Toppen av oppgaven | «Du er med på oppgaven» |
| Arbeidsplan og andre lister | Raden har linjen «med Marita» under tittelen. Med flere: «med Marita og Ingerid» |
| Historikken, under filteret «Kolleger» | «Maria la til Marita på oppgaven», «Maria tok Marita av oppgaven», «Marita tok seg av oppgaven» |

Varslene er få. En kollega på oppgaven får varsel når hun legges til, tas av eller blir ansvarlig, og ved «Minn på». Resten følger hun i «Mitt» og i historikken.

## 7. «Bytt ansvarlig»

Å bytte ansvarlig og å legge til folk er to ting, med to navn.

- Et klikk på flisen «Ansvarlig» åpner en velger med tittelen «Bytt ansvarlig». Den lister kollegene som har en rolle i grenen, slik listen «Kolleger» under flisen gjør i dag.
- Under listen står: «Skal noen hjelpe til uten å ta over? Legg til folk». «Legg til folk» er en lenke som åpner velgeren fra del 4.
- Et klikk på et navn bytter ansvarlig og lukker velgeren.
- Etterpå sier en linje nederst på skjermen: «Marita er ny ansvarlig. Maria er fortsatt med på oppgaven.» med «Angre».
- Den forrige ansvarlige blir stående på oppgaven som «Med på oppgaven», med de samme rettighetene.
- En kollega som var «Med på oppgaven» og blir ansvarlig, har én rad, med det nye merket.
- «Gjør til ansvarlig» under «Mer» på en rad gjør det samme.

**Varsler og historikk**

- Den nye ansvarlige får ett varsel, som i dag.
- Den forrige får ett når en annen gjorde byttet: «Alexandra gjorde Marita til ansvarlig for ‹Invitere restauranter til samarbeidsmøte›. Du er fortsatt med på oppgaven.»
- Linjen i historikken sier hvem som gjorde det, og fra hvem til hvem: «Maria byttet ansvarlig fra Maria til Marita».

## 8. «Legg til oppgave» og flere oppgaver på én gang

**«Legg til oppgave»**

- «+ Oppgave» åpner arket «Legg til oppgave», som i dag. I trinnet der «Ansvarlig» står, kommer feltet «Med på oppgaven» under, med velgeren fra del 4. Feltet kan stå tomt.
- De som er valgt, vises som brikker i feltet, hver med et kryss.

**Flere oppgaver på én gang**

- v7 har ingen avkryssing på radene i Arbeidsplan. Bygg den i Arbeidsplan i Bergen Sjømatfestival: en avkryssing først på hver rad, og én i overskriftsraden som krysser av alle radene som vises.
- Når minst én rad er krysset av, står en linje fast nederst på skjermen: «7 oppgaver er valgt», knappen «Legg til folk» og lenken «Fjern valget».
- Velgeren har tittelen «Legg til folk på 7 oppgaver», og viser «Kolleger» og «Gjester». Delen «På oppgaven» vises ikke.
- Personene legges til på hver avkrysset oppgave den ansatte kan endre.
- Etterpå sier en linje: «Marita er lagt til på 6 oppgaver. 1 ble hoppet over: du kan ikke endre den.» Én «Angre» gjelder alle.

**«Spør medhjelperen»**

- Skriver den ansatte «Legg til Marita på oppgaven», gjøres det med en gang, og det vises som en linje med «Angre».
- Skriver hun «Legg til Marita som medhjelper», betyr det det samme, fordi Marita er en kollega.
- Et navn som ikke passer noen, gir de nærmeste navnene som forslag, og ingen legges til.

## 9. Tomme tilstander, gjest og mobil

| Tilfelle | Det som vises |
| --- | --- |
| Bare den ansvarlige er på oppgaven | «Bare Maria er på oppgaven. Legg til kolleger som skal hjelpe til.» |
| Oppgavearket, når ingen andre er på oppgaven | «Med på oppgaven: ingen andre ennå» og «Legg til folk» |
| Alle kollegene er på oppgaven | Delen «Kolleger» i velgeren sier «Alle kollegene er på oppgaven.» |
| Grenen har ingen gjester | Delen «Gjester» vises ikke |
| Personen er ikke med på noen oppgaver | Gruppen «Jeg er med på» vises ikke i «Mitt» |

**Gjesten**

- En gjest ser ikke «Legg til folk», «Mer» på radene eller «Bytt ansvarlig».
- En gjest som er med på en oppgave, kan krysse av deloppgaver, kommentere, legge ved filer og endre status, som i dag.

**Mobil**

- «Legg til folk» står som en knapp med tekst i toppen av oppgaven, under linjen med den ansvarlige.
- Velgeren fyller skjermen, med «Ferdig» fast nederst.
- Radene i «Folk på oppgaven» er kort, med «Mer» til høyre.

## 10. Eksempeldata

Dagen er fortsatt mandag 1. februar 2027, i grenen Bergen Sjømatfestival. Personene er de samme som før.

| Person | I Bergen Sjømatfestival | I One Ocean Week |
| --- | --- | --- |
| Alexandra | Administrator | Administrator |
| Maria | Koordinator | Koordinator |
| Marita | Koordinator | Koordinator |
| Ingerid | Koordinator | Ingen rolle |
| Matthijs | Gjest | Ingen |

v7 har ikke roller for hver gren. Alle ansatte ser alle grenene, og bare gjesten er begrenset. Legg rollene i tabellen inn som eksempeldata. Det eneste som endres på skjermen, er at One Ocean Week ikke står i grenmenyen til Ingerid, og at hun står med «Ikke i denne grenen» i velgeren der. Ingerid har ingen oppgaver i One Ocean Week i v7. Skjermen «Brukere og roller» endres ikke.

**Oppgaven «Invitere restauranter til samarbeidsmøte»**

- Som i v7 er Maria ansvarlig, og Alexandra er med på oppgaven. Delen heter «Folk på oppgaven 2» når manus 239 starter.
- Oppgaven har ingen deloppgaver i v7. Når manus 242 starter, er to lagt til, begge hos Ingerid: «Ringe Smauet Spiseri» og «Ringe Tarekjøkkenet».

**Oppgaven «Søke om bruk av Torget»**

- Som i v7 er Maria ansvarlig, og ingen andre er på oppgaven. Den brukes til å vise teksten «Bare Maria er på oppgaven. Legg til kolleger som skal hjelpe til.»

**Oppgaven «Bestille råvarer»**

- Som i v7 er Maria ansvarlig, og Marita og Alexandra er med på oppgaven.
- Når manus 241 og 246 starter, er Matthijs lagt til som gjest på den, slik demomanus 146 i v7 gjør.
- Radene i «Folk på oppgaven» viser Maria med «Ansvarlig», Marita og Alexandra med «Med på oppgaven», og Matthijs med «Gjest».
- I Arbeidsplan har raden linjen «med Marita og Alexandra» under tittelen.

**I One Ocean Week**

Bruk oppgaven «Lokale Bergen Kongressenter», som Alexandra er ansvarlig for i v7. Grenen har det eldre oppgavearket, så manus 244 åpner oppgaven i full skjerm med «Åpne hele oppgaven».

**I Arbeidsplan**

Maria er koordinator og kan endre alle oppgavene i grenen. Linjen om en oppgave som ble hoppet over, vises derfor ikke i manusene.

## 11. Tekster

Bruk tekstene ordrett. Linjene som står i del 3 til 9, gjelder også.

| Sted | Tekster |
| --- | --- |
| Knappen | «Legg til folk» |
| Velgeren | «Legg til folk på oppgaven», «På oppgaven», «Kolleger», «Gjester», «Kontakt hos en aktør», «Legg til», «Ikke i denne grenen», «Ferdig» |
| Merkene på radene | «Ansvarlig», «Med på oppgaven», «Gjest», «Utfører» |
| «Mer» | «Gjør til ansvarlig», «Merk som utfører», «Ta bort utfører», «Ta av oppgaven», «Ta meg av oppgaven» |
| Spørsmålet om deloppgaver | «Flytt dem til Maria», «La dem stå hos Ingerid», «Ta av oppgaven», «Avbryt» |
| «Bytt ansvarlig» | «Bytt ansvarlig», «Skal noen hjelpe til uten å ta over? Legg til folk» |
| «Mitt» | «Jeg er med på», «Ansvarlig: Maria» |
| Toppen av oppgaven | «Du er med på oppgaven» |
| Listene | «med Marita», «med Marita og Ingerid» |

**Ord på skjermen.** Bruk «medhjelper» bare om Innhenteren, Sammenstilleren, Referenten og Evaluereren. Bruk ikke «deltaker», «medlem», «tildelt», «KI», «agenter» eller «Assistenten».

## 12. Demomanus

Legg manusene inn etter dem som finnes, med samme oppsett som før. Menyvalget «Demomanus 103–…» og tittelen på panelet med manusene får nummeret på det siste manuset som finnes, og linjen under tittelen får nummeret på denne oppfølgingen. Finnes ikke manus 184 til 238 ennå, legg disse inn etter det siste som finnes, og behold numrene. Hvert manus skal kunne spilles alene fra start til slutt, med tilstanden fra de forrige satt på forhånd.

**239 – Legg til kolleger.** Maria åpner oppgaven «Invitere restauranter til samarbeidsmøte» i full skjerm. Etter flisene i toppen står «Med på oppgaven: Alexandra» og knappen «Legg til folk». Under overskriften «Medhjelperne på oppgaven» står «Panelets fire medhjelpere. Kolleger legger du til under Folk på oppgaven.» Delen «Folk på oppgaven 2» har raden til Maria med «Ansvarlig» under navnet, og raden til Alexandra med «Med på oppgaven». Raden med navnebrikker og «+ Legg til» finnes ikke lenger. Hun trykker «Legg til folk». Velgeren har tittelen «Legg til folk på oppgaven» og linjen «Kolleger du legger til, ser alt på oppgaven og kan gjøre det samme som den ansvarlige.» «På oppgaven» viser Maria og Alexandra. «Kolleger» viser Ingerid og Marita, hver med rollen sin og «Legg til». «Gjester» viser Matthijs. Hun trykker «Legg til» på Marita. Raden flytter seg til «På oppgaven», og velgeren står åpen. Hun legger til Ingerid og trykker «Ferdig». Linjen «Marita og Ingerid er lagt til på oppgaven.» med «Angre» står nederst. Toppen viser «Med på oppgaven: Alexandra, Marita, Ingerid», og delen heter «Folk på oppgaven 4». Hun åpner så «Søke om bruk av Torget». Der sier delen «Folk på oppgaven 1»: «Bare Maria er på oppgaven. Legg til kolleger som skal hjelpe til.»

**240 – Det Marita ser.** Bytt til Marita. Hun har varselet «Maria la deg til på ‹Invitere restauranter til samarbeidsmøte›». I «Mitt» står gruppen «Jeg er med på» under oppgavene hun eier, med én rad som viser tittelen, grenen, «Ansvarlig: Maria», fristen og statusen. Hun trykker raden. Toppen av oppgaven sier «Du er med på oppgaven». Hun flytter fristen en dag og legger til en deloppgave. Begge deler lagres. Historikken, under filteret «Kolleger», viser «Maria la til Marita på oppgaven».

**241 – Radene og «Mer».** Bytt til Maria. I «Folk på oppgaven» har raden hennes «Ansvarlig» under navnet, og radene til Marita og Ingerid har «Med på oppgaven». Hun trykker «Mer» på raden til Marita og ser «Gjør til ansvarlig», «Merk som utfører» og «Ta av oppgaven». Hun velger «Merk som utfører», og raden får merket «Utfører». Raden hennes egen har ikke «Mer». Hun åpner «Bestille råvarer». Der har Matthijs «Gjest» under navnet, og «Mer» på raden hans har ikke «Gjør til ansvarlig».

**242 – Ta av oppgaven.** Maria åpner «Invitere restauranter til samarbeidsmøte» igjen og velger «Ta av oppgaven» på raden til Ingerid. Panelet spør «Ingerid har 2 åpne deloppgaver her.», med «Flytt dem til Maria» valgt og «La dem stå hos Ingerid» under. Hun trykker «Ta av oppgaven». Linjen «Ingerid er tatt av oppgaven.» med «Angre» står nederst. De to deloppgavene har Maria som ansvarlig. Bytt til Ingerid. Hun har varselet «Maria tok deg av ‹Invitere restauranter til samarbeidsmøte›», og oppgaven står ikke under «Jeg er med på».

**243 – Bytt ansvarlig.** Bytt til Maria. Hun trykker flisen «Ansvarlig» i toppen av oppgaven. Velgeren har tittelen «Bytt ansvarlig», og under listen står «Skal noen hjelpe til uten å ta over? Legg til folk». Hun trykker lenken, og velgeren «Legg til folk på oppgaven» åpnes. Hun trykker «Ferdig», åpner «Bytt ansvarlig» igjen og velger Marita. Linjen «Marita er ny ansvarlig. Maria er fortsatt med på oppgaven.» med «Angre» står nederst. I «Folk på oppgaven» har Marita «Ansvarlig» og Maria «Med på oppgaven». Historikken viser «Maria byttet ansvarlig fra Maria til Marita». Hun trykker «Angre», og Maria er ansvarlig igjen.

**244 – En kollega uten rolle i grenen.** Bytt til Alexandra, og bytt gren til One Ocean Week. Hun åpner «Lokale Bergen Kongressenter» fra listen. I arket finnes ikke raden «Bytt ansvarlig» med navn lenger, og linjen «Med på oppgaven: ingen andre ennå» har knappen «Legg til folk» etter seg. Hun trykker «Åpne hele oppgaven», og så «Legg til folk». Raden til Ingerid viser «Ikke i denne grenen». Hun trykker «Legg til», og raden sier «Ingerid får tilgang til denne oppgaven, ikke til resten av grenen.» Hun trykker «Ferdig». Under «Mer» på raden til Ingerid er «Gjør til ansvarlig» grått, med teksten «Må ha en rolle i grenen for å være ansvarlig». Bytt til Ingerid. One Ocean Week står ikke i grenmenyen hennes. Oppgaven står under «Jeg er med på» i «Mitt», og hun kan åpne den og endre den.

**245 – «Legg til oppgave», og flere oppgaver på én gang.** Bytt til Maria, i Bergen Sjømatfestival. Hun trykker «+ Oppgave» i Arbeidsplan. I arket «Legg til oppgave» står feltet «Med på oppgaven» under «Ansvarlig». Hun legger til Marita, som vises som en brikke med et kryss, og lukker uten å lagre. Hver rad i Arbeidsplan har en avkryssing. Hun krysser av sju oppgaver. Nederst står linjen «7 oppgaver er valgt», med knappen «Legg til folk» og lenken «Fjern valget». Hun trykker «Legg til folk». Velgeren har tittelen «Legg til folk på 7 oppgaver». Hun legger til Marita og trykker «Ferdig». Linjen «Marita er lagt til på 7 oppgaver.» med «Angre» står nederst. Hver av de sju radene har linjen «med Marita» under tittelen. Raden til «Bestille råvarer» har «med Marita og Alexandra».

**246 – Gjesten og mobilen.** Bytt til Matthijs, som er gjest. Han åpner «Bestille råvarer». Han ser ikke «Legg til folk», ikke «Mer» på radene og kan ikke trykke på «Ansvarlig». Han krysser av en deloppgave. Bytt tilbake til Maria, og vis panelet på mobil. I toppen av oppgaven står «Legg til folk» som en knapp med tekst, under linjen med den ansvarlige. Hun trykker den. Velgeren fyller skjermen, med «Ferdig» fast nederst.

## 13. Ikke gjør, og sjekk dette

**Ikke gjør dette**

- Ikke lag en ny prototype, en ny fil eller en ny utgave. Alt bygges inn i «Matarena-panelet v7».
- Ikke kall en person «medhjelper», noe sted.
- Ikke legg «Legg til folk» bak «Mer» eller i en meny.
- Ikke la «Legg til folk» bytte ansvarlig.
- Ikke la en oppgave stå uten ansvarlig, eller med to.
- Ikke ta den forrige ansvarlige av oppgaven når ansvarlig byttes.
- Ikke la en gjest eller en kontakt hos en aktør bli ansvarlig.
- Ikke vis beløp, godkjenning eller resten av grenen til en kollega bare fordi hun er med på en oppgave.
- Ikke endre delen «Medhjelperne på oppgaven», bortsett fra den nye linjen under overskriften.
- Ikke endre det en gjest kan se og gjøre.
- Ikke bruk ordene «KI», «agenter» eller «Assistenten».

**Sjekk dette før du er ferdig**

- «Legg til folk» står i toppen av oppgaven, i delen «Folk på oppgaven» og i oppgavearket.
- Velgeren har tittelen, linjen, «På oppgaven», «Kolleger», «Gjester», «Kontakt hos en aktør» og «Ferdig».
- Ett klikk legger til, og velgeren står åpen.
- Radene har «Ansvarlig», «Med på oppgaven» eller «Gjest» under navnet.
- «Mer» har de tre valgene, og «Gjør til ansvarlig» følger reglene i del 5.
- Spørsmålet om åpne deloppgaver kommer når personen eier noen.
- «Bytt ansvarlig» har lenken til «Legg til folk», og den forrige ansvarlige blir stående på oppgaven.
- Historikken sier hvem som byttet, og fra hvem til hvem, med ordene fra del 7.
- «Jeg er med på» står i «Mitt» hos den som er lagt til.
- Radene i Arbeidsplan har linjen «med Marita» under tittelen.
- Raden med navnebrikker og «+ Legg til» finnes ikke på noen oppgave, og hopplenken «Medhjelpere» står som før.
- Ingen knapp står uten virkning. Alt virker på mobil.
- Demomanus 239 til 246 kan spilles, hvert for seg.
