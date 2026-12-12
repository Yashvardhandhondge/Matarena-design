# Masterprompt – Oppfølging 24: Aktørkortet – kontaktpersoner, detaljer og filer (Matarena-panelet v7)

Dec 3, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7», etter oppfølging 23. Den bygger om aktørkortet i Aktører, slik at kontaktpersonene står øverst med e-post og telefon, og kan endres av koordinatoren. Den legger også til filene aktøren har sendt inn, og en import som oppdaterer aktører som finnes fra før.

## 1. Mål

Du skal bygge dette rett inn i prototypen «Matarena-panelet v7», slik den står etter oppfølging 23. Ikke lag en ny prototype, en ny fil eller en ny utgave. Endre bare det som står her. Sjekk først: «Legg til» i steg 2 kommer fra oppfølging 20, filene på et svar og «Ikke send meg SMS» fra oppfølging 22, og siden til en utsending fra oppfølging 23. Mangler en av dem, bygg resten likevel, og si fra om hva som mangler.

I dag sier aktørkortet «E-post og telefon er lagret på aktøren», uten å vise dem. De ansatte slår opp kontaktpersoner mange ganger om dagen. Nå står kontaktpersonene øverst i kortet, med navn, tittel, e-post og telefon, og koordinatoren kan endre dem selv.

Fire nye ting:

1. **Blokken «Kontaktpersoner»** øverst i aktørkortet, med «Endre», «Legg til kontaktperson», «Gjør til hovedkontakt» og «Fjern».
2. **Blokken «Om aktøren»,** med navnet, organisasjonsnummeret, adressen, fakturafeltene og et notat.
3. **Blokken «Filer fra aktøren»,** med filene aktøren har sendt inn i skjemaer.
4. **«Importer» for aktører** som finnes fra før: radene foreslås som «Oppdater», og det som ikke stemmer, står under «Avvik».

To regler styrer alt:

- **Kontaktpersonene hører til aktøren, ikke til grenen.** En endring gjelder i alle grener aktøren er med i.
- **En gjest ser navnene, og ikke e-post og telefon.**

## 2. Behold, og det som endres

**Behold**

- **Designet og lesbarheten** fra v7. Minst 17 px tekst, én hovedknapp på hver skjerm, gult for det som mangler og rødt bare for det som er forfalt.
- **Aktører:** fanene for hver rolle, radene, statusene, kolonnen «Neste steg» og filtrene «Alle», «Mangler fakturainfo», «Ikke koblet» og «Mangler e-post».
- **Toppen av aktørkortet,** med navnet, linjen «Org.nr. 966 777 605 · Organisasjon» og «Lukk».
- **Merkene «Checkin: …» og «PowerOffice: …».** De flyttes til toppen av kortet, under linjen med organisasjonsnummeret.
- **Delen «I år»,** med ett kort for hver rolle, «Endre avtalen», «Registrer påmelding» og «Legg til rolle». Arket «Avtale», med «Lagre avtalen», er som før.
- **Delene «Økonomi», «Checkin», «Oppgaver», «Forespørsler», «Tidligere år» og «Notater».**
- **«Importer aktører»,** med stegene «Fil», «Ark», «Kolonner», «Valg» og «Se over».
- **Alt kan angres. Alt fra oppfølging 16 til 23 gjelder.**

**Dette fjernes**

- Raden «Kontaktperson: Mina Ask» øverst i kortet, med linjen «E-post og telefon er lagret på aktøren» eller «Mangler e-post» under. Blokken «Kontaktpersoner» tar plassen.

Ingenting annet fjernes fra kortet.

**Dette endres**

- Rekkefølgen i kortet (del 3).
- Merkene «Checkin: …» og «PowerOffice: …» står i toppen av kortet, og ikke lenger på raden med kontaktpersonen.
- «Legg til» på en rad med «Mangler e-post» i steg 2 på siden «Ny forespørsel» åpner kortet med blokken «Kontaktpersoner» åpen.
- Feltene «Org.nr.», «Faktura-e-post» og «Fakturaadresse» i arket «Avtale» viser de samme verdiene som blokken «Om aktøren». En endring det ene stedet vises det andre.
- Steget «Se over» i «Importer aktører» får gruppene «Oppdater», «Avvik», «Uendret» og «Nye» (del 8).

## 3. Hvor det nye står

Alt står i aktørkortet, som åpnes fra en rad i Aktører, og i steget «Se over» i «Importer aktører».

**Aktørkortet, ovenfra**

| Nr. | Del | Ny eller som før |
| --- | --- | --- |
| 1 | Toppen: navnet, linjen «Org.nr. 966 777 605 · Organisasjon», og merkene «Checkin: …» og «PowerOffice: …» | Som før. Merkene er flyttet hit |
| 2 | «Kontaktpersoner» | Ny. Tar plassen til raden «Kontaktperson: …» |
| 3 | «I år», med ett kort for hver rolle, og «Legg til rolle» | Som før |
| 4 | «Om aktøren» | Ny |
| 5 | «Økonomi», «Checkin» og «Oppgaver» | Som før |
| 6 | «Forespørsler» | Som før |
| 7 | «Filer fra aktøren» | Ny. Vises bare når aktøren har sendt inn filer |
| 8 | «Tidligere år» og «Notater» | Som før |

- Kontaktpersonene står først, fordi avtalen settes én gang, mens kontaktpersonene slås opp igjen og igjen.
- Kortet er det samme i alle grener og for alle roller.
- «Åpne aktørkortet» i arket «Avtale» åpner det samme kortet.
- Delen «Notater» viser notatene som er lagret på aktøren, som i dag. «Notat om aktøren» i blokken «Om aktøren» er ett fast felt, og er noe annet.

## 4. Blokken «Kontaktpersoner»

**Radene**

- Hver kontaktperson er én rad, med navnet, tittelen, e-postadressen og telefonnummeret, i 17 px.
- Hovedkontakten står først, med merket «Hovedkontakt».
- E-postadressen er en lenke som åpner e-postprogrammet. Telefonnummeret er en lenke som ringer fra en telefon.
- En kontaktperson uten e-postadresse har «Mangler e-post» i gult der adressen skulle stått.
- Har verken en kontaktperson eller bedriften en adresse, står «Mangler e-post» også ved overskriften til blokken.
- Til høyre på hver rad står «Endre».
- Under radene står «Legg til kontaktperson».

**«Endre» på en rad**

- Raden åpnes med fire felt: «Navn», «Tittel», «E-post» og «Telefon».
- Under feltene står avkryssingen «Vil ikke ha SMS» (del 7).
- Knappene er «Lagre», som er hovedknappen, og «Avbryt». Den åpne raden har også «Gjør til hovedkontakt» og «Fjern».
- «Legg til kontaktperson» åpner de samme fire feltene, tomme.

**Sjekkene**

| Felt | Regel | Linjen under feltet |
| --- | --- | --- |
| «Navn» | Må fylles ut | «Skriv navnet.» |
| «E-post» | Sjekkes for form. Kan stå tom | «Skriv e-postadressen slik: navn@eksempel.no.» |
| «Telefon» | Et norsk nummer lagres med +47. Kan stå tom | «Skriv telefonnummeret med åtte siffer.» |

Med en feil lagres ingenting.

**«Gjør til hovedkontakt» og «Fjern»**

- «Gjør til hovedkontakt» flytter raden øverst og gir den merket. En utsending går til hovedkontakten.
- «Fjern» spør først: «Vil du fjerne Marte Fitjar som kontaktperson?», med «Fjern» og «Avbryt».
- Fjernes hovedkontakten, blir den neste hovedkontakt.
- En kontaktperson som en oppgave peker på med «Utføres av», kan ikke fjernes. «Fjern» er grå, med linjen «Kan ikke fjernes. Oppgaven ‹Stand og strøm› utføres av denne kontaktpersonen.» Navnet på oppgaven er en lenke.

**Uten kontaktpersoner**

Blokken sier «Ingen kontaktperson ennå.», med «Legg til kontaktperson» under.

## 5. Blokken «Om aktøren»

Blokken viser det panelet vet om aktøren, som linjer med ledetekst og verdi. Et felt uten verdi viser en strek.

«Endre» øverst i blokken åpner alle feltene på én gang, med «Lagre» og «Avbryt».

| Felt | Regel |
| --- | --- |
| «Navn» | Må fylles ut |
| «Type» | «Organisasjon» eller «Person» |
| «Organisasjonsnummer» | Ni siffer. Feil antall gir linjen «Organisasjonsnummeret har ni siffer.» |
| «E-post til bedriften» og «Telefon til bedriften» | Bedriftens egne. Samme sjekker som for en kontaktperson |
| «Adresse» og «Nettside» | Fri tekst. Nettsiden vises som en lenke |
| «Faktura-e-post» og «Fakturaadresse» | De samme feltene som i arket «Avtale» i v7. Når organisasjonsnummeret og fakturaadressen er fylt ut, er aktøren ikke lenger «Mangler fakturainfo» |
| «Fakturareferanse» | Nytt felt. Fri tekst |
| «Notat om aktøren» | Fri tekst, høyst 2 000 tegn. Notatet handler om aktøren. «Notat» i arket «Avtale» handler om vilkårene |

- Blokken har ingen beløp.
- «E-post til bedriften» brukes av en utsending når hovedkontakten ikke har e-postadresse. E-posten starter da med «Hei,».
- Linjen under navnet i toppen av kortet følger feltene «Organisasjonsnummer» og «Type».
- Delen «Tidligere år» viser når aktøren har vært med, som i dag. Den endres ikke her.

## 6. Lagring, flere grener, og hvem som kan hva

**Lagring**

- Hver blokk lagres for seg, og bare én blokk er åpen om gangen.
- Mens en blokk er åpen, er «Lagre» i blokken hovedknappen i kortet.
- Etter lagring sier blokken «Lagret kl. 11.14», og raden i listen bak kortet er oppdatert med en gang.
- Lukkes kortet, eller åpnes en annen blokk, med endringer som ikke er lagret, spør panelet: «Du har endringer som ikke er lagret.» Svarene er «Lagre», «Forkast» og «Avbryt».
- Har en kollega lagret den samme aktøren i mellomtiden, lagres ingenting. Blokken sier: «Maria endret denne aktøren kl. 11.12. Last inn på nytt.», med knappen «Last inn på nytt».
- Hver lagring gir en linje nederst på skjermen, «Lagret.» med «Angre». Endringen kan angres i 24 timer.

**En aktør i flere grener**

- Kontaktpersonene og feltene i «Om aktøren» gjelder i alle grener og alle år aktøren er med i.
- Er aktøren med i mer enn én gren, sier den åpne blokken: «Aktøren er med i flere grener. Endringen gjelder alle.» Linjen nevner ingen gren ved navn.
- Avtalen gjelder denne grenen og denne utgaven, som i dag.

**Hvem som kan hva**

| Rolle | Ser e-post og telefon | Endrer kontaktpersoner og detaljer |
| --- | --- | --- |
| Administrator | Ja | Ja |
| Koordinator | Ja, i grenene sine | Ja, i grenene sine |
| Leser | Ja, i grenene sine | Nei. «Endre» og «Legg til kontaktperson» vises ikke |
| Gjest | Nei, bare navnene | Nei |

- En gjest ser navnet og tittelen på hver kontaktperson, og linjen «Kontaktinformasjon vises ikke for gjester.» under.
- En gjest ser ikke «Om aktøren», bortsett fra navnet og typen, og ikke «Filer fra aktøren».
- Maria, Ingerid og Marita er koordinatorer. Alexandra er administrator. Matthijs er gjest.

## 7. «Filer fra aktøren» og «Vil ikke ha SMS»

**Blokken «Filer fra aktøren»**

Blokken samler filene aktøren har sendt inn i skjemaer, på tvers av utsendinger. Filene er de samme som står på svarene fra oppfølging 22.

| Kolonne | Viser |
| --- | --- |
| Filen | Et lite bilde eller et ikon, navnet og størrelsen |
| «Utsending» | Navnet på utsendingen filen kom inn i. Navnet åpner svaret |
| «Mottatt» | «tor. 28. jan.» |
| Merket og knappene | «Sjekkes», «Klar» eller «Stoppet», med «Åpne» og «Last ned» som i oppfølging 22 |

- De nyeste filene står først.
- Blokken vises ikke for en aktør uten filer, og ikke for en gjest.
- En fil kan ikke slettes herfra. Den følger svaret.

**«Vil ikke ha SMS»**

- Avkryssingen står på hver kontaktperson, i den åpne raden.
- En kontaktperson med krysset har merket «Vil ikke ha SMS» i liten skrift under telefonnummeret. Hun får ingen SMS fra noen utsending.
- Har mottakeren selv trykket «Ikke send meg SMS» i et skjema, står det under merket: «Satt av mottakeren man. 1. feb.»
- Krysset lagres med resten av raden, med «Lagre».

## 8. «Importer» for aktører, med «Oppdater» og «Avvik»

Når en liste lastes opp med aktører som finnes fra før, fyller panelet inn det som mangler. Ingenting skrives for hånd, og ingen aktør blir lagt inn to ganger.

**Slik kjenner panelet igjen en aktør**

Først på organisasjonsnummeret, så på det nøyaktige navnet i utgaven. En rad som kjennes igjen slik, trenger ikke noe svar i steget «Valg». Kortet «20 finnes fra før.», med «Samme» og «Ny aktør», viser bare radene panelet er usikker på.

**Steget «Se over», før noe lagres**

Øverst står én linje som sier hva som vil skje: «20 finnes fra før · 16 får e-post og telefon til kontaktpersonen · 3 er uendret · 1 har avvik · 0 nye».

Under står radene i fire grupper.

| Gruppe | Hva den inneholder | Hva den ansatte gjør |
| --- | --- | --- |
| «Oppdater · 16» | Aktører som finnes, der listen fyller tomme felt. Raden viser hva som fylles inn: «E-post og telefon til Kari Lunde» | Ingenting. Alle er krysset av. Et kryss kan tas bort |
| «Avvik · 1» | Felt som er fylt ut i panelet, og som er annerledes i listen. Raden viser begge verdiene | Krysser av dem som skal byttes. Ingen er krysset av |
| «Uendret · 3» | Aktører der listen ikke har noe nytt | Ingenting |
| «Nye · 0» | Aktører som ikke finnes | Som i dag |

- En oppdatering fyller tomme felt. Den legger til en kontaktperson som ikke finnes, og legger e-post og telefon på en kontaktperson som bare har navn.
- Et felt som er fylt ut, endres aldri uten at raden under «Avvik» er krysset av.
- Raden under «Avvik» viser: «Fjordkroa · E-post til bedriften · I panelet: post@fjordkroa.example · I listen: booking@fjordkroa.example».
- Hovedknappen er «Oppdater 16 aktører». Tallet følger kryssene. Ved siden av står «Avbryt».
- Etterpå sier en linje nederst: «16 aktører er oppdatert.» med «Angre». En import kan angres i 7 dager.
- Ingen rad blir merket «Duplikat» når aktøren kjennes igjen.

## 9. Tomme tilstander, gjest og mobil

| Tilfelle | Det som vises |
| --- | --- |
| Aktøren har ingen kontaktperson | «Ingen kontaktperson ennå.» og «Legg til kontaktperson» |
| Aktøren har ingen filer | Blokken «Filer fra aktøren» vises ikke |
| Et felt i «Om aktøren» er tomt | En strek |
| Listen i «Importer» har bare nye aktører | Gruppene «Oppdater», «Avvik» og «Uendret» vises ikke |
| En gjest åpner kortet | Navn og tittel på kontaktpersonene, og «Kontaktinformasjon vises ikke for gjester.» Ingen «Endre» |

**Mobil**

- Kortet fyller skjermen. Hver kontaktperson er et lite kort, med navnet og tittelen først, og e-post og telefon under, hver på sin linje.
- Et trykk på telefonnummeret ringer. Et trykk på e-postadressen åpner e-postprogrammet.
- Feltene i en åpen rad står under hverandre, og «Lagre» står i hele bredden.

## 10. Eksempeldata

Bruk disse dataene sammen med eksempeldataene fra oppfølging 20 til 23. Dagen er fortsatt mandag 1. februar 2027, i grenen Bergen Sjømatfestival. E-postadressene ender på «.example», og telefonnumrene er oppdiktet.

**Kontaktpersonene**

| Aktør | Kontaktpersoner |
| --- | --- |
| Fitjar Bær | Mina Ask, som ligger på aktøren i v7, er hovedkontakt, med tittelen «Daglig leder». Marte Fitjar fra oppfølging 20 er den andre: «Salg», marte@fitjarbaer.example, 900 00 112 |
| Sveio Urter | Ada Nes, som ligger på aktøren i v7, uten e-post, med mobilnummeret 900 00 245. Bedriften har heller ingen e-post |
| Hernar Hummer | Ligger ikke i Aktører når prototypen starter. Aktøren kommer inn uten kontaktperson når utsendingen i demomanus 226 sendes, og filteret «Mangler e-post» viser da én aktør til |
| Fjordkroa | Cecilie Vik, som ligger på aktøren i v7, er hovedkontakt. Bedriften har post@fjordkroa.example |
| Smauet Spiseri | Kontaktpersonen som ligger på aktøren i v7, med merket «Vil ikke ha SMS» og linjen «Satt av mottakeren man. 1. feb.» |
| Lerøy | Kontaktpersonen som ligger på aktøren i v7. Aktøren er med i Bergen Sjømatfestival og i One Ocean Week |
| De andre aktørene | Kontaktpersonen fra v7 er hovedkontakt, med en tittel som passer, og en e-postadresse laget som i oppfølging 20 |

- Mina Ask står som «Utføres av» på oppgaven «Stand og strøm». Oppgaven finnes ikke i v7. Legg den inn under «Utføres av aktøren» i kortet til Fitjar Bær, med Maria som ansvarlig.
- Filteret «Mangler e-post» i Aktører viser tre aktører i v7: Masfjorden Geit, Sveio Urter og Tarekjøkkenet.

**«Om aktøren» for Fitjar Bær**

| Felt | Verdi |
| --- | --- |
| «Navn» | Fitjar Bær |
| «Type» | Organisasjon |
| «Organisasjonsnummer» | 966 777 605, som i v7 |
| «E-post til bedriften» | post@fitjarbaer.example |
| «Telefon til bedriften» | 900 00 110 |
| «Adresse» | Fitjar |
| «Nettside» | fitjarbaer.example |
| «Faktura-e-post», «Fakturaadresse» og «Fakturareferanse» | Tomme |
| «Notat om aktøren» | Tomt |

**«Filer fra aktøren» for Fjordkroa**

De fire filene fra svaret på «Restaurantkonsept» i oppfølging 22, alle med «Mottatt tor. 28. jan.»: «Meny Fjordkroa.pdf» med «Klar», «Fjordkroa lokale.jpg» med «Klar», «Fjordkroa torsk.heic» med «Sjekkes», og «Prisliste Fjordkroa.xlsx» med «Stoppet».

**Filen som importeres**

| Felt | Verdi |
| --- | --- |
| Filen | «Festivalrestauranter 2027.xlsx», lagt til under «Testfiler i prototypen» i steget «Fil». Den har ett ark med 20 rader og kolonnene navn, organisasjonsnummer, kontaktperson, e-post og telefon |
| Rollen | «Festivalrestaurant», valgt på forhånd under «Hva slags aktører er dette?» |
| Linjen øverst | «20 finnes fra før · 16 får e-post og telefon til kontaktpersonen · 3 er uendret · 1 har avvik · 0 nye» |
| «Oppdater · 16» | Seksten festivalrestauranter. Tarekjøkkenet er en av dem |
| «Avvik · 1» | Fjordkroa. «E-post til bedriften» er post@fjordkroa.example i panelet og booking@fjordkroa.example i listen |
| «Uendret · 3» | Fish Me, Smauet Spiseri og Kråkebollen Sjømatbar |

Etter importen har Tarekjøkkenet e-postadresse, og filteret «Mangler e-post» viser én aktør mindre.

Personene er de samme som før.

## 11. Tekster

Bruk tekstene ordrett. Linjene som står i del 4 til 9, gjelder også.

| Sted | Tekster |
| --- | --- |
| Blokkene | «Kontaktpersoner», «Om aktøren», «Filer fra aktøren» |
| «Kontaktpersoner» | «Hovedkontakt», «Mangler e-post», «Endre», «Legg til kontaktperson», «Navn», «Tittel», «E-post», «Telefon», «Vil ikke ha SMS», «Gjør til hovedkontakt», «Fjern», «Lagre», «Avbryt» |
| «Om aktøren» | «Navn», «Type», «Organisasjonsnummer», «E-post til bedriften», «Telefon til bedriften», «Adresse», «Nettside», «Faktura-e-post», «Fakturaadresse», «Fakturareferanse», «Notat om aktøren» |
| Lagring | «Lagret kl. 11.14», «Du har endringer som ikke er lagret.», «Lagre», «Forkast», «Avbryt», «Last inn på nytt» |
| «Filer fra aktøren» | «Utsending», «Mottatt», «Åpne», «Last ned» |
| «Importer» | «Oppdater», «Avvik», «Uendret», «Nye», «I panelet», «I listen», «Oppdater 16 aktører», «Avbryt» |
| Gjesten | «Kontaktinformasjon vises ikke for gjester.» |

## 12. Demomanus

Legg manusene inn etter dem som finnes, med samme oppsett som før. Menyvalget «Demomanus 103–…» og tittelen på panelet med manusene får nummeret på det siste manuset som finnes, og linjen under tittelen får nummeret på denne oppfølgingen. Hvert manus skal kunne spilles alene fra start til slutt, med tilstanden fra de forrige satt på forhånd.

**231 – Kontaktpersonene står øverst.** Maria åpner Aktører i Bergen Sjømatfestival og trykker raden til Fitjar Bær. Toppen av kortet viser «Org.nr. 966 777 605 · Organisasjon» og merkene for Checkin og PowerOffice. Under står «Kontaktpersoner», «I år», «Om aktøren», «Økonomi», «Checkin», «Oppgaver», «Forespørsler», «Tidligere år» og «Notater». Raden «Kontaktperson: Mina Ask» med linjen «E-post og telefon er lagret på aktøren» finnes ikke lenger. «Kontaktpersoner» har to rader. Den første viser «Mina Ask», «Daglig leder» og merket «Hovedkontakt». Den andre viser «Marte Fitjar», «Salg», «marte@fitjarbaer.example» og «900 00 112». E-postadressen og telefonnummeret er lenker.

**232 – Endre, legg til og bytt hovedkontakt.** Maria trykker «Endre» på raden til Marte Fitjar. Raden åpnes med «Navn», «Tittel», «E-post» og «Telefon», avkryssingen «Vil ikke ha SMS», og knappene «Lagre», «Avbryt», «Gjør til hovedkontakt» og «Fjern». Hun bytter tittelen til «Salg og marked» og skriver «marte@» i «E-post». Linjen «Skriv e-postadressen slik: navn@eksempel.no.» vises, og ingenting lagres. Hun retter adressen og trykker «Lagre». Blokken sier «Lagret kl. 11.14». Hun åpner raden igjen og trykker «Gjør til hovedkontakt». Marte står øverst med merket. Hun trykker «Legg til kontaktperson», skriver «Ola Fitjar» og «Lager», og trykker «Lagre». Blokken har tre rader, og den nye har «Mangler e-post» i gult. Hun åpner raden til Mina Ask. «Fjern» er grå, med linjen om oppgaven som utføres av kontaktpersonen. Hun åpner raden til Ola Fitjar, trykker «Fjern», får spørsmålet «Vil du fjerne Ola Fitjar som kontaktperson?» og trykker «Fjern».

**233 – Mangler e-post.** Maria velger filteret «Mangler e-post» i Aktører og ser tre aktører. Hun åpner Sveio Urter. «Mangler e-post» står i gult ved overskriften «Kontaktpersoner» og på raden til Ada Nes. Hun trykker «Endre», skriver «ada@sveiourter.example» i «E-post» og trykker «Lagre». Begge merkene er borte, og filteret viser to aktører. Bytt til Ingerid. Hun åpner utkastet sitt fra fanen «Utkast» i Forespørsler og går til steg 2. Står ikke Masfjorden Geit i listen, trykker hun først «Legg dem til» i linjen om nye aktører. Raden til Masfjorden Geit har «Mangler e-post» og lenken «Legg til». Hun trykker lenken. Aktørkortet åpnes med blokken «Kontaktpersoner» åpen.

**234 – «Om aktøren».** Maria åpner Fitjar Bær og trykker «Endre» i «Om aktøren». Alle feltene åpnes, og «Lagre» i blokken er hovedknappen i kortet. Hun sletter det siste sifferet i «Organisasjonsnummer» og får linjen «Organisasjonsnummeret har ni siffer.» Hun retter det. Hun skriver «Fitjar Bær AS, Fitjarvegen 12, 5419 Fitjar» i «Fakturaadresse» og «Vil gjerne stå ved siden av Kvinnherad Frukt.» i «Notat om aktøren». Hun trykker «Lagre». Blokken sier «Lagret kl. 11.20», og linjen «Lagret.» med «Angre» står nederst. Hun trykker «Endre avtalen» på kortet «Utstiller» under «I år». Arket «Avtale» viser den samme fakturaadressen.

**235 – Ulagrede endringer, og en aktør i flere grener.** Maria åpner Lerøy og trykker «Endre» på kontaktpersonen. Den åpne raden har linjen «Aktøren er med i flere grener. Endringen gjelder alle.» Hun endrer tittelen og trykker krysset som lukker kortet. Panelet spør «Du har endringer som ikke er lagret.», med «Lagre», «Forkast» og «Avbryt». Hun trykker «Lagre». Blokken sier «Lagret kl. 11.22». Bytt til Ingerid, som har hatt det samme kortet åpent siden kl. 11.20, med en endring i telefonnummeret. Hun trykker «Lagre» og får linjen «Maria endret denne aktøren kl. 11.22. Last inn på nytt.» Ingenting er overskrevet. Hun trykker «Last inn på nytt» og ser tittelen Maria skrev.

**236 – Filer fra aktøren, og «Vil ikke ha SMS».** Maria åpner Fjordkroa. Blokken «Filer fra aktøren» har fire rader, alle med «Restaurantkonsept» under «Utsending» og «tor. 28. jan.» under «Mottatt». Hun trykker «Åpne» på «Meny Fjordkroa.pdf» og ser menyen. Hun trykker navnet på utsendingen, og svaret fra Fjordkroa åpnes. Hun går tilbake og åpner Smauet Spiseri. Under telefonnummeret til kontaktpersonen står «Vil ikke ha SMS» og «Satt av mottakeren man. 1. feb.»

**237 – Importer, med «Oppdater» og «Avvik».** Maria trykker «Importer» i Aktører og velger «Festivalrestauranter 2027.xlsx». Hun går gjennom stegene. Under «Hva slags aktører er dette?» er «Festivalrestaurant» valgt. Steget «Se over» har linjen «20 finnes fra før · 16 får e-post og telefon til kontaktpersonen · 3 er uendret · 1 har avvik · 0 nye». Gruppen «Oppdater · 16» har seksten rader, alle krysset av. Ingen rad har merket «Duplikat». Gruppen «Avvik · 1» viser Fjordkroa, med «I panelet: post@fjordkroa.example» og «I listen: booking@fjordkroa.example». Raden er ikke krysset av, og hun lar den stå. Hovedknappen er «Oppdater 16 aktører». Hun trykker den. Linjen «16 aktører er oppdatert.» med «Angre» står nederst. Hun åpner Tarekjøkkenet, som nå har e-post og telefon på kontaktpersonen. Fjordkroa har fortsatt post@fjordkroa.example.

**238 – Gjesten og mobilen.** Bytt til Matthijs, som er gjest. Han åpner Fitjar Bær. «Kontaktpersoner» viser navnene og titlene, og linjen «Kontaktinformasjon vises ikke for gjester.» Det finnes ingen «Endre», og blokken «Filer fra aktøren» vises ikke på Fjordkroa. Bytt tilbake til Maria, og vis panelet på mobil. Kortet til Fitjar Bær fyller skjermen, og hver kontaktperson er et lite kort. Hun trykker «Endre». Feltene står under hverandre, og «Lagre» står i hele bredden.

## 13. Ikke gjør, og sjekk dette

**Ikke gjør dette**

- Ikke lag en ny prototype, en ny fil eller en ny utgave. Alt bygges inn i «Matarena-panelet v7».
- Ikke endre delene «I år», «Økonomi», «Checkin», «Oppgaver», «Forespørsler», «Tidligere år» og «Notater» i kortet.
- Ikke endre navnene på aktørene eller kontaktpersonene som ligger i v7.
- Ikke vis e-post, telefon, adresse, fakturafelt, notat eller filer til en gjest.
- Ikke vis navnet på en annen gren i linjen om flere grener.
- Ikke vis beløp i «Om aktøren».
- Ikke la to blokker være åpne samtidig.
- Ikke la en lagring overskrive det en kollega har lagret i mellomtiden.
- Ikke la en import endre et felt som er fylt ut, uten at raden under «Avvik» er krysset av.
- Ikke merk en aktør som finnes, som «Duplikat».
- Ikke la en fil slettes fra «Filer fra aktøren».
- Ikke bruk ordene «KI», «agenter» eller «Assistenten».

**Sjekk dette før du er ferdig**

- Blokkene står i rekkefølgen fra del 3, og linjen «E-post og telefon er lagret på aktøren» er borte.
- Hovedkontakten står først, med merket.
- De fire feltene sjekkes som i del 4, og en feil stopper lagringen.
- «Gjør til hovedkontakt», «Fjern» og spørsmålet før en kontaktperson fjernes, virker.
- En kontaktperson som en oppgave peker på, kan ikke fjernes.
- «Mangler e-post» står på raden og ved overskriften, og forsvinner når adressen er lagt inn. Filteret i Aktører følger med.
- «Om aktøren» åpner alle feltene på én gang, og lagres for seg.
- Spørsmålet om ulagrede endringer kommer når kortet lukkes.
- «Filer fra aktøren» viser de samme filene og merkene som svaret.
- Steget «Se over» i «Importer aktører» har de fire gruppene, og hovedknappen følger kryssene.
- En gjest ser bare navn og tittel.
- Ingen knapp står uten virkning. Alt virker på mobil.
- Demomanus 231 til 238 kan spilles, hvert for seg.
