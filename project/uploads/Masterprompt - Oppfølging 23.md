# Masterprompt – Oppfølging 23: Ny forespørsel, del 3 – se over, send og følg opp (Matarena-panelet v7)

Dec 3, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7», etter oppfølging 22. Den bygger steg 5 «Se over og send», det godkjenneren ser, og siden til en utsending som er sendt. Etter denne oppfølgingen virker hele flyten for en invitasjon, fra «Ny forespørsel» til purringene.

## 1. Mål

Du skal bygge dette rett inn i prototypen «Matarena-panelet v7», slik den står etter oppfølging 22. Ikke lag en ny prototype, en ny fil eller en ny utgave. Endre bare det som står her.

**Sjekk først.** Steg 1 til 4 på siden «Ny forespørsel», vinduet «Forhåndsvisning» med e-posten fra oppfølging 21, og skjemaet med det gule båndet fra oppfølging 22 skal finnes. Finnes de ikke, stopp og si fra. Ikke bygg dem på nytt.

I steg 5 ser den ansatte alt samlet før noe går ut: e-posten, hver purring, SMS-en og skjemaet, slik én navngitt mottaker får dem. Hun ser hver mottaker ved navn, og kan rette alt uten å forlate siden. Så sender hun til godkjenning, eller sender.

Fem nye ting:

1. **Steg 5 «Se over og send»** i to kolonner: forhåndsvisningen til venstre, og kortene «Mottakere», «Dette sendes» og «Sjekk før sending» til høyre.
2. **Redigering på siden.** «Rediger teksten», «Rediger spørsmålene», «Endre mottakere» og «Endre» åpner et ark fra høyre med de samme feltene som steget har.
3. **Knappene som sender:** «Send til godkjenning» eller «Send nå», med linjen «Sendes til 28 aktører.» over.
4. **Det godkjenneren ser:** den samme siden, i lesemodus.
5. **Siden til en utsending,** med listene «Fikk den», «Tatt ut» og «Ikke nådd», kortet «Purringer» og vinduet «Purr».

Tre regler styrer alt:

- **Ingenting går ut før en ansatt trykker «Send nå».** «Send til godkjenning» sender ingenting, og «Godkjenn» sender ingenting.
- **Det den ansatte ser i forhåndsvisningen, er det mottakeren får.**
- **En endring etter godkjenning gjør at godkjenningen faller bort.**

## 2. Behold, og det som endres

**Behold**

- **Designet og lesbarheten** fra v7. Minst 17 px tekst, maks fem kolonner i en tabell, én hovedknapp på hver skjerm, gult for det som mangler og rødt bare for det som er forfalt.
- **Steg 1 til 4** på siden «Ny forespørsel», med overskriftsraden, stegraden, lagringen og bunnlinjen.
- **E-posten** fra vinduet «Forhåndsvisning» i oppfølging 21. Den samme komponenten brukes i steg 5.
- **Skjemaet og det gule båndet** fra oppfølging 22.
- **Reglene for godkjenning** fra oppfølging 17: «Godkjenning før utsending» i brukermenyen, «Godkjenninger» med tallet, gruppen «Til godkjenning» i Arbeidsplan, og statusene «Til godkjenning hos Alexandra», «Godkjent av Alexandra», «Sendt tilbake» og «Sendt uten godkjenning».
- **Alt kan angres. Alt fra oppfølging 16 til 22 gjelder.**

**Dette endres**

- Steg 5 får innhold. Linjen «Dette steget bygges i oppfølging 23.» fjernes.
- Arket godkjenneren åpner fra «Godkjenninger», byttes med siden i lesemodus (del 8).
- Sendesteget fra oppfølging 17, som åpnes fra en oppgave, byttes med siden «Ny forespørsel» (del 11).
- Forespørsler får fanen «Utsendinger», mellom «Besvart» og «Utkast» (del 9).
- Knappen «Forhåndsvis» i steg 3 og «Se e-posten» i steg 4 står som før, og åpner det samme vinduet.

Ingenting annet fjernes.

## 3. Hvor det nye står

| Nytt | Hvor |
| --- | --- |
| Steg 5 «Se over og send» | Siden «Ny forespørsel», der den tomme siden for steg 5 står i dag |
| Arkene «Mottakere», «Tekst», «Spørsmål» og «Frist og purring» | Ark fra høyre, over steg 5 |
| Vinduet «Lagre som ny mal» | Et lite vindu over siden |
| Siden godkjenneren ser | Den samme siden, i lesemodus. Åpnes fra «Godkjenninger» |
| Fanen «Utsendinger» | Forespørsler, mellom «Besvart» og «Utkast» |
| Siden til en utsending | En egen side under toppmenyen, åpnet fra fanen «Utsendinger» og rett etter sending |
| Vinduet «Purr» | Et vindu over siden til en utsending |

Siden, arkene og vinduene er de samme i alle grener. Eksempeldataene i del 13 gjelder Bergen Sjømatfestival.

## 4. Steg 5 «Se over og send»

Steget har to kolonner på en bred skjerm. Under 1 000 px er det én kolonne, med kortene først og forhåndsvisningen under.

| Kolonne | Inneholder |
| --- | --- |
| Venstre, om lag tre femdeler | «Vis som», fanene og forhåndsvisningen |
| Høyre, om lag to femdeler | Kortene «Mottakere», «Dette sendes» og «Sjekk før sending» (del 5) |

**«Vis som»**

- Velgeren står øverst i venstre kolonne. Den viser de fem første mottakerne og har et søkefelt for resten.
- Den starter på den første mottakeren. Alt i venstre kolonne viser utgaven til den som er valgt.
- Uten mottakere står «Eksempel», med «Kari» og «Eksempel AS».

**Fanene**

| Fane | Viser | Når den finnes |
| --- | --- | --- |
| «Første e-post» | E-posten fra oppfølging 21, med linjene «Fra», «Svar går til», «Til» og «Emne» over, og vedleggene under | Alltid |
| «Purring 1», «Purring 2» og videre | Purringen, med sin egen kommentar og linjen «Sendes». Under navnet på fanen står datoen: «fre. 12. feb.» | Én fane for hver purrerad i steg 4 |
| «SMS» | SMS-en i mobilrammen, med avsendernavnet «Matarena», teksten og telleren. Har purringene SMS, står purre-SMS-en under | Når «Send også på SMS» er på |
| «Skjemaet» | Skjemaet fra oppfølging 22, vist på siden slik mottakeren får det | Når utsendingen har et skjema |

- I e-postfanene står visningene «PC», «Mobil» og «Ren tekst» til høyre for fanene. I fanen «Skjemaet» står «PC» og «Mobil».
- Over e-posten står lenken «Rediger teksten». Over skjemaet står «Rediger spørsmålene» og «Åpne i full skjerm».
- Knappen i e-posten, «Meld dere på», virker. Den åpner skjemaet på en hel side i samme fane, med det gule båndet. «Åpne i full skjerm» gjør det samme.
- «Tilbake til utsendingen» i båndet går tilbake til steg 5, med samme mottaker i «Vis som».
- Fanen «Skjemaet» viser selve skjemaet, ikke en liste med navn på spørsmål.
- Er malen «Påmelding · Utstillere (Checkin)», finnes ikke fanen «Skjemaet». Under knappen i e-posten står «Knappen går til Checkin.»

**Fanen «SMS»**

- Under mobilrammen står knappen «Send test-SMS til meg». Etter et trykk sier en linje: «Test-SMS er sendt til nummeret i signaturen din. Teksten starter med ‹Test: ›.»
- Under står linjen «Går til 22 av 30 mottakere. 8 mangler mobilnummer.»
- Har mottakeren i «Vis som» ikke mobilnummer, viser rammen ingen boble. Det står i stedet: «Undredal Gardsysteri har ikke mobilnummer og får bare e-posten.»

## 5. Kortene «Mottakere», «Dette sendes» og «Sjekk før sending»

**Kortet «Mottakere»**

- Overskriften har tallet: «Mottakere · 30».
- Hver avkrysset aktør er én rad, med navnet, kontaktpersonen og adressen. En aktør uten adresse har «Mangler e-post» i gult der adressen skulle stått.
- Kortet viser ti rader og ruller. Med flere enn ti står feltet «Søk i mottakerne» over radene.
- Et trykk på en rad setter «Vis som» til den aktøren. Raden er markert.
- Et kryss til høyre på raden tar aktøren ut. En linje nederst sier «Os Østers er tatt ut.» med «Angre». Krysset i steg 2 er tatt bort. Aktøren står fortsatt i listen der, i grått.
- Under radene står «1 er tatt ut · Vis» når noen er tatt ut her. «Vis» viser dem, hver med «Ta med igjen».
- Under står de gule linjene fra steg 2 som gjelder, og lenken «Endre mottakere».

**Kortet «Dette sendes»**

| Rad | Viser | Lenke |
| --- | --- | --- |
| «Mal» | «Invitasjon til påmelding · Restaurant/utstiller, versjon 1 · 12 spørsmål · endret» | «Endre» åpner arket «Spørsmål» |
| «Frist» | «fre. 19. feb. 2027 kl. 23.59» | «Endre» åpner arket «Frist og purring» |
| «Purringer» | «fre. 12. feb. kl. 09.00 · tir. 16. feb. kl. 14.00 · søn. 21. feb. kl. 09.00» | «Endre» åpner arket «Frist og purring» |
| «SMS» | «22 mottakere · 1 SMS hver». Raden vises bare når SMS er på | Ingen |
| «Fra» | «Matarena AS · post@matarena.no. Svar går til post@matarena.no» | Ingen |

Kortet har ingen rad «Til». Kortet «Mottakere» viser hvem som får utsendingen.

**Kortet «Sjekk før sending»**

Kortet viser bare radene som gjelder. Uten rader sier det: «Ingenting stopper utsendingen.»

| Rad | Stopper sendingen |
| --- | --- |
| «Avsenderadressen er ikke satt opp. Si fra til en administrator.» | Ja |
| «To purringer har samme tidspunkt.» | Ja |
| «Purringen ligger mer enn 90 dager etter fristen.» | Ja |
| «Teksten mangler {lenke}. Mottakerne får ikke påmeldingslenken.» | Ja |
| «{pris} er ikke et felt panelet kjenner.» | Ja |
| «SMS-teksten mangler {lenke}.» | Ja |
| «Teksten har felt som ikke er fylt ut: \[sted\].» | Ja, til feltene er fylt ut eller «Send likevel» er trykket |
| «Vedlegget ‹Invitasjon utstillere 2027.pdf› har felt som ikke er fylt ut: \[PRIS\].» | Ja, til «Send likevel» er trykket |
| «Teksten nevner et vedlegg, men ingen fil er lagt ved.» | Ja, til en fil er lagt ved eller «Send likevel» er trykket |
| «3 mottakere mangler e-post og får ikke e-posten.» Med SMS på står det i tillegg «1 av dem får SMS.» | Nei |
| «3 mottakere mangler fornavn. De får ‹Hei,›.» | Nei |
| «1 mottaker er samarbeidspartner. Malen er laget for utstillere og festivalrestauranter.» | Nei |
| «23 mottakere er ikke i Utgave 2027. De legges til som Utstillere når du sender.» | Nei |
| «1 purring har et tidspunkt som har vært, og blir ikke sendt.» | Nei |
| «Teksten slutter med en hilsen. Signaturen kommer i tillegg.» | Nei |
| «Teksten ber mottakeren ringe, og signaturen har ikke telefonnummer.» | Nei |
| «SMS-grensen for måneden er nådd. Utsendingen går bare på e-post.» | Nei |

- En rad som stopper sendingen, har en gul prikk og gjør hovedknappen grå.
- Et trykk på en rad åpner arket der det rettes.
- En rad der «Send likevel» er trykket, er grå og sier «Sendes likevel · Maria, i dag kl. 10.39», med «Angre». Den stopper ikke lenger.
- Radene er de samme som under «Mangler» i steg 3, med de samme knappene.

## 6. Redigering i ark fra steg 5

Den ansatte retter det hun ser, uten å forlate steg 5. Et trykk åpner et ark fra høyre, over siden. Arket har feltene fra ett steg. Det er de samme feltene som i steget, bygget én gang.

| Trykk | Arket | Inneholder |
| --- | --- | --- |
| «Endre mottakere» på kortet «Mottakere» | «Mottakere» | Alt fra steg 2 |
| «Rediger teksten» over e-posten | «Tekst» | Alt fra steg 3, med fanen som var åpen i forhåndsvisningen |
| «Rediger spørsmålene» over skjemaet, og «Endre» på raden «Mal» | «Spørsmål» | Listen «Spørsmål i skjemaet» fra steg 1 |
| «Endre» på radene «Frist» og «Purringer» | «Frist og purring» | Alt fra steg 4 |

- Arket er bredt nok til feltene, om lag 720 px. Arket «Mottakere» er bredere, om lag 960 px.
- Arket har én knapp, «Ferdig», nederst. Endringene lagres mens de gjøres, som på resten av siden.
- Forhåndsvisningen og kortene viser endringen med en gang, bak arket og etter at det er lukket.
- Stegene øverst på siden virker fortsatt. Den ansatte kan gå til et steg i stedet.
- På mobil dekker arket skjermen.

## 7. Knappene i steg 5

Bunnlinjen har «Tilbake» til venstre. Til høyre står «Send test til meg», lenken «Lagre som ny mal» og hovedknappen.

**«Send test til meg»**

- Knappen sender e-posten i fanen som er åpen, første e-post eller en purring, til den ansatte selv, med vedleggene.
- En linje sier: «Testen er sendt til maria@matarena.no. Emnet starter med \[Test\].»
- I fanen «SMS» og fanen «Skjemaet» er knappen grå, med linjen «Velg en e-post for å sende en test.»

**«Lagre som ny mal»**

- Lenken åpner et lite vindu med «Navn på malen» og «Gjelder for», der gruppene fra steg 1 kan krysses av. Knappene er «Lagre mal» og «Avbryt».
- Malen får spørsmålene, begge tekstene og purringene fra denne utsendingen. Purringene lagres som dager før og etter fristen.
- Etterpå sier en linje nederst: «Malen er lagret. Den står under Utstillere i steg 1.» med «Angre».
- Utsendingen endres ikke.

**Linjen over hovedknappen**

- Linjen sier hvor mange som nås: «Sendes til 28 aktører.» Med én mottaker står det «Sendes til 1 aktør.»
- Med SMS på står det under, i liten skrift: «27 på e-post · 22 på SMS».
- En aktør uten e-post og uten mobilnummer telles ikke med.

**Hovedknappen**

| Tilfelle | Knappen | Over knappen |
| --- | --- | --- |
| Utsendingen trenger godkjenning | «Send til godkjenning» | «Alexandra godkjenner før dette kan sendes.» |
| Avkryssingen er krysset av, med begrunnelse | «Send nå» | «Sendes uten godkjenning. Begrunnelsen følger utsendingen.» |
| Utsendingen er godkjent | «Send nå» | «Godkjent av Alexandra i dag kl. 10.58.» |
| Typen trenger ikke godkjenning | «Send nå» | Ingenting |

- Over knappen står feltet «Beskjed til Alexandra», som kan stå tomt, og avkryssingen «Trenger ikke godkjenning av daglig leder». Krysses den av, åpnes feltet «Begrunnelse», som må fylles ut.
- Bruk reglene i «Godkjenning før utsending» fra oppfølging 17 for å avgjøre om en utsending trenger godkjenning. En invitasjon gjør det.
- Knappen er grå når en rad i «Sjekk før sending» stopper, med linjen «Rett det som står under ‹Sjekk før sending›.»
- Teksten «Send til 1» finnes ikke noe sted. «Planlegg tidspunkt» fra sendesteget i v7 er med videre: når hovedknappen er «Send nå», står «Planlegg tidspunkt» ved siden av. Den åpner «Dato» og «Klokkeslett», som i dag, og utsendingen får statusen «Planlagt tor. 4. feb. kl. 08.00» til den går ut. Purringene følger fristen og endres ikke.

**Etter trykket**

- «Send til godkjenning» sender ingenting. Den ansatte lander på siden til utsendingen, med linjen «Til godkjenning hos Alexandra.» øverst.
- «Send nå» sender. Den ansatte lander på siden til utsendingen, med linjen «Sendt til 28 aktører kl. 11.05.»
- Utkastet forsvinner fra fanen «Utkast» og står under «Utsendinger».
- Aktørene som ikke var i Utgave 2027, ligger nå i Aktører som Utstillere, med statusen «Invitert». Før «Send nå» er ingen av dem lagt dit.

## 8. Det godkjenneren ser

Godkjenneren åpner utsendingen fra «Godkjenninger», eller fra gruppen «Til godkjenning» i Arbeidsplan. Hun ser den samme siden som avsenderen, i lesemodus. Arket som åpnes derfra i dag, brukes ikke lenger.

| Del | I lesemodus |
| --- | --- |
| Overskriftsraden | Navnet på utsendingen og linjen «Til godkjenning · sendt inn av Maria i dag kl. 10.46». Under står beskjeden fra Maria, når hun har skrevet en |
| Stegraden | Vises ikke |
| Venstre kolonne | «Vis som», alle fanene og visningene, som i steg 5. Knappen i e-posten åpner skjemaet |
| Kortet «Mottakere» | Hver mottaker ved navn, uten kryss. «1 er tatt ut · Vis» viser dem som er tatt ut |
| Kortet «Dette sendes» | Alle radene, uten «Endre» |
| Kortet «Sjekk før sending» | Alle radene. En rad der «Send likevel» er trykket, viser hvem som gjorde det |
| Bunnlinjen | «Send tilbake» og hovedknappen «Godkjenn». Over står «Godkjenning sender ingenting. Maria sender etterpå.» |

- Godkjenneren kan rette teksten. Over e-posten står lenken «Rett teksten», som åpner arket «Tekst» med emnet og teksten i begge fanene. Alt annet er låst.
- «Send tilbake» krever en kommentar i feltet «Kommentar til Maria». Uten den står det: «‹Send tilbake› krever en kommentar.»
- Etter «Godkjenn» sier siden «Godkjent av Alexandra i dag kl. 10.58.» Maria får et varsel, og hovedknappen hennes er «Send nå».
- Etter «Send tilbake» står utsendingen under «Utkast» hos Maria, med statusen «Sendt tilbake» og kommentaren øverst på siden.
- En kollega som ikke er godkjenner, ser siden uten knappene, med linjen «Bare Alexandra kan godkjenne eller sende tilbake.»

**Når godkjenningen faller bort**

En endring etter at utsendingen er sendt inn eller godkjent, gjør at godkjenningen faller bort. Hovedknappen er «Send til godkjenning» igjen, og en gul linje øverst sier hva som ble endret.

| Endring | Linjen |
| --- | --- |
| En mottaker tatt ut eller lagt til | «Godkjenningen falt bort. Mottakerne er endret.» |
| Emnet, teksten, purreteksten eller en kommentar | «Godkjenningen falt bort. Teksten er endret.» |
| Et spørsmål | «Godkjenningen falt bort. Spørsmålene er endret.» |
| Utseendet | «Godkjenningen falt bort. Utseendet er endret til Vanlig e-post.», eller «… til Med profil.» |
| Overskriften, knappen eller faktaboksen | «Godkjenningen falt bort. Overskriften, knappen eller faktaboksen er endret.» |
| Et vedlegg byttet | «Godkjenningen falt bort. Vedlegget er byttet.» |
| Et vedlegg lagt til eller fjernet | «Godkjenningen falt bort. Vedleggene er endret.» |
| SMS slått på, eller SMS-teksten endret | «Godkjenningen falt bort. SMS-en er endret.» |

Å flytte eller fjerne en purring gjør ikke at godkjenningen faller bort. Sendes utsendingen inn på nytt, ser godkjenneren den andre setningen øverst på siden, for eksempel «Vedlegget er byttet.»

## 9. Siden til en utsending, og fanen «Utsendinger»

**Fanen «Utsendinger» i Forespørsler**

Fanen står mellom «Besvart» og «Utkast», med tall. Hver rad er én utsending som er sendt inn til godkjenning, godkjent eller sendt.

| Kolonne | Viser |
| --- | --- |
| «Utsending» | Navnet på utsendingen |
| «Status» | «Til godkjenning hos Alexandra», «Godkjent av Alexandra», «Planlagt tor. 4. feb. kl. 08.00», «Sendt» eller «Sendt uten godkjenning» |
| «Sendt» | «man. 1. feb. kl. 11.05», eller tomt |
| «Svar» | «0 av 28 har svart» |
| «Neste purring» | «fre. 12. feb. kl. 09.00», eller «Ingen» |

Et trykk på raden åpner siden til utsendingen. Fanen følger bryteren «Mitt» og «Hele grenen».

**Siden til en utsending**

Siden står under toppmenyen, med grenens faner synlige. Den har en lenke øverst, «Tilbake til Forespørsler».

| Del | Inneholder |
| --- | --- |
| Overskriften | Navnet på utsendingen, og statuslinjen: «Sendt til 28 aktører man. 1. feb. kl. 11.05.» |
| Raden med tall | «Svar: 0 av 28», «Frist: fre. 19. feb. 2027 kl. 23.59» med «Endre», og «SMS: 21 levert · 1 feilet» når SMS er på |
| Kortet «Mottakere» | Tre lister, som faner i kortet |
| Kortet «Purringer» | Radene fra steg 4 (del 10) |
| Kortet «Det som ble sendt» | «Se e-posten», «Se skjemaet» og «Rett skrivefeil» |

Før utsendingen er sendt, sier statuslinjen «Til godkjenning hos Alexandra.» eller «Godkjent av Alexandra i dag kl. 10.58.» Siden har da knappen «Åpne utsendingen», som åpner steg 5. Kortet «Mottakere» viser bare listen over dem som skal få den.

**De tre listene i kortet «Mottakere»**

| Liste | Viser |
| --- | --- |
| «Fikk den · 28» | Aktøren, kontaktpersonen, adressen den gikk til, og statusen: «Ikke svart» eller «Svart». Med SMS på står «SMS sendt», «SMS levert» eller «SMS feilet» under statusen |
| «Tatt ut · 2» | Aktøren, hvem som tok den ut, og når |
| «Ikke nådd · 2» | Aktørene som var krysset av, men ikke hadde noen adresse: «Mangler e-post» |

- En rad i «Fikk den» med «Svart» åpner svaret fra oppfølging 22.
- En rad med «Ikke svart» har knappen «Purr». Radene kan krysses av, og over listen står da «Purr de valgte».
- En aktør som bare fikk SMS, har «Bare SMS» der adressen skulle stått.
- Under «Ikke nådd» står knappen «Send til dem som ikke ble nådd». Den åpner siden «Ny forespørsel» med samme mal og de aktørene krysset av. Ingenting sendes før den ansatte har gått gjennom stegene og trykket «Send nå».
- «Tatt ut» viser dem som ble tatt ut med krysset i steg 5.

**Kortet «Det som ble sendt»**

- «Se e-posten» åpner vinduet «Forhåndsvisning» med e-posten slik den gikk ut, med «Vis som».
- «Se skjemaet» åpner skjemaet med det gule båndet.
- Spørsmålene er låst etter at første e-post er sendt. Kortet sier: «Spørsmålene er låst, så alle svarer på det samme skjemaet.»
- «Rett skrivefeil» åpner arket «Spørsmål», der bare teksten og hjelpeteksten til hvert spørsmål kan endres. «Legg til spørsmål», «Fjern» og flytteknappene finnes ikke der.

## 10. Kortet «Purringer» og vinduet «Purr»

**Kortet «Purringer»**

Kortet på siden til en utsending har de samme radene som steg 4.

| Rad | Viser | Knapper |
| --- | --- | --- |
| En purring som er sendt | «Sendt fre. 12. feb. kl. 09.02 til 21 aktører». Raden er låst | «Se e-posten» |
| En purring som er planlagt | Datoen, klokkeslettet, «I forhold til fristen» og kommentaren | «Se e-posten», «Endre» og «Fjern» |
| En ekstra purring til én mottaker | «Ekstra purring til Fitjar Bær · tor. 11. feb. kl. 09.00» | «Se e-posten», «Endre» og «Fjern» |
| En purring som ble hoppet over | «Hoppet over. Tidspunktet hadde vært da utsendingen gikk ut.» | Ingen |

- «Endre» gjør datoen og klokkeslettet til felt, som i steg 4. Å flytte eller fjerne en planlagt purring trenger ingen ny godkjenning.
- «Legg til purring» står under radene. For en utsending som trengte godkjenning, sender knappen den nye purringen til godkjenning, med linjen «Alexandra godkjenner før purringen kan sendes.»
- «Endre kommentar» på en planlagt rad sender også kommentaren til godkjenning.
- «Se e-posten» på en sendt rad viser e-posten slik den gikk ut.
- Under radene står de to linjene fra steg 4, og raden «Si fra til Maria etter 3 purringer uten svar.»
- Hver endring gir en linje nederst med «Angre».

**Vinduet «Purr»**

«Purr» på én rad, eller «Purr de valgte», åpner et vindu med tre deler.

| Del | Inneholder |
| --- | --- |
| «Når» | «Nå», som er valgt, eller en dato og et klokkeslett, skrevet eller valgt som i steg 4 |
| «Kommentar» | Et felt på høyst 500 tegn. Det kan stå tomt |
| Forhåndsvisningen | Hele purringen ved siden av feltet, slik mottakeren får den. Den endres mens kommentaren skrives |

- Under forhåndsvisningen står «Send test til meg».
- Hovedknappen er «Send purring» når «Nå» er valgt, og «Planlegg purring» for et senere tidspunkt.
- Uten kommentar trenger purringen ingen godkjenning. Den er den godkjente teksten, til en som ikke har svart.
- Med kommentar, for en utsending som trengte godkjenning, er hovedknappen «Send til godkjenning».
- En planlagt ekstra purring står som en egen rad i kortet «Purringer». Den sendes ikke hvis mottakeren svarer før tidspunktet.
- Med flere mottakere valgt sier vinduet øverst «Purring til 3 aktører», og «Vis som» velger hvem forhåndsvisningen viser.

## 11. Utsendinger fra en oppgave og fra Claude

Alle utsendinger lages nå på siden «Ny forespørsel».

**Fra en oppgave**

- Knappen som i dag åpner sendesteget fra oppfølging 17 på en oppgave, åpner nå siden «Ny forespørsel».
- Overskriftsraden har linjen «Fra oppgaven ‹Invitasjon utstillere›», med navnet som lenke tilbake til oppgaven.
- Mottakerne og teksten som lå i sendesteget, er fylt inn i steg 2 og steg 3.
- En melding uten skjema har «Uten skjema» i steg 1, der malkortene ellers står, med linjen «Denne utsendingen er en melding. Den har ingen spørsmål og ingen knapp til et skjema.» Steg 5 har da ikke fanen «Skjemaet».
- «Lukk» går tilbake til oppgaven.
- Utsendingene som ligger under «Godkjenninger» fra før, åpnes også på den nye siden, i lesemodus, som utsendinger «Uten skjema».

**Fra Claude**

- Et utkast som er lagret fra Claude, står under fanen «Utkast» som de andre.
- Det åpnes på steg 5. Øverst på siden står linjen «Utkast lagret fra Claude av Maria, i dag kl. 11.32».
- Alle stegene kan åpnes og endres.
- Radene i «Sjekk før sending» gjelder som ellers. Et utkast fra Claude med «\[sted\]» i teksten har raden om felt som ikke er fylt ut.
- Claude kan ikke sende, godkjenne, krysse av for å hoppe over godkjenning eller trykke «Send likevel». Det gjør bare en ansatt, i panelet.

## 12. Tomme tilstander, gjest og mobil

**Tomme tilstander**

| Tilfelle | Det som vises |
| --- | --- |
| Ingen mottakere er valgt | Kortet «Mottakere · 0» sier «Ingen mottakere er valgt.» med «Endre mottakere». Hovedknappen er grå, med linjen «Velg minst én mottaker.» |
| Ingen purringer | Fanene for purringer finnes ikke. Raden «Purringer» sier «Ingen» |
| SMS er av | Fanen «SMS» og raden «SMS» finnes ikke |
| Utsendingen er «Uten skjema» | Fanen «Skjemaet» finnes ikke, og e-posten har ingen knapp |
| Ingenting i «Sjekk før sending» | «Ingenting stopper utsendingen.» |
| Fanen «Utsendinger» uten rader | «Ingen utsendinger ennå.» |
| Listen «Tatt ut · 0» eller «Ikke nådd · 0» | «Ingen.» Knappen «Send til dem som ikke ble nådd» vises ikke |
| Alle har svart | Ingen rad har «Purr». Kortet «Purringer» sier «Alle har svart. Ingen flere purringer sendes.» |

**Gjesten**

En gjest har ikke fanen «Utsendinger», kommer ikke inn på siden til en utsending, og kan ikke godkjenne.

**Mobil**

- Steg 5 er én kolonne. Kortene står først, og forhåndsvisningen under.
- Fanene kan rulles sideveis inne i raden sin. Selve siden kan ikke dras sideveis.
- «Mobil» er valgt i forhåndsvisningen, uten ramme rundt.
- Arkene dekker skjermen.
- Linjen «Sendes til 28 aktører.» og hovedknappen står fast nederst. «Send test til meg» og «Lagre som ny mal» ligger bak knappen «Mer».
- På siden til en utsending er hver mottaker et kort, og kortet «Purringer» har ett kort for hver purring.

## 13. Eksempeldata

Bruk disse dataene sammen med eksempeldataene fra oppfølging 20, 21 og 22. Dagen er fortsatt mandag 1. februar 2027, i grenen Bergen Sjømatfestival.

**Utkastet til Maria når steg 5 åpnes**

Utkastet er som det sto etter demomanus 209 i oppfølging 21.

| Felt | Verdi |
| --- | --- |
| Navn | «Invitasjon til påmelding · Restaurant/utstiller · Bergen Sjømatfestival 2027» |
| Mottakere | 30. Tre mangler e-post: Masfjorden Geit, Sveio Urter og Hernar Hummer. Sveio Urter har mobilnummer |
| Nås | 28 aktører: 27 på e-post og 22 på SMS |
| Ikke i Utgave 2027 | 23 av mottakerne. De er fra 2026 |
| Frist | fre. 19. feb. 2027 kl. 23.59 |
| Purringer | fre. 12. feb. kl. 09.00, tir. 16. feb. kl. 14.00 og søn. 21. feb. kl. 09.00. Den siste har kommentaren «Vi har fortsatt noen ledige plasser, og holder av én til dere ut uken.» |
| Varsel | «Si fra til Maria etter 3 purringer uten svar.» |
| Utseende | «Med profil», med overskriften «Bli med på Bergen Sjømatfestival 2027», knappen «Meld dere på» og tre rader i faktaboksen |
| Vedlegg | «Invitasjon utstillere 2027.pdf» · 1,2 MB, og «Kart over Festplassen.pdf» · 0,9 MB |
| SMS | På, også for purringene |
| Signatur | Maria |
| «Sjekk før sending» | Tre rader: «3 mottakere mangler e-post og får ikke e-posten. 1 av dem får SMS.», «23 mottakere er ikke i Utgave 2027. De legges til som Utstillere når du sender.», og raden om vedlegget, som er grå med «Sendes likevel · Maria, i dag kl. 10.39» |

Teksten i første e-post er nå:

```text
Hei {fornavn},

Vi inviterer {aktør} til å være med på {utgave}.

{personlig}

Dere melder dere på og sier hva dere trenger her:
{lenke}

Fristen er {frist}. Festivalen er på Festplassen.

Invitasjonen ligger vedlagt.

Ring eller skriv til oss om det er noe dere lurer på.
```

**Tallene etter at Os Østers er tatt ut i demomanus 221**

| Sted | Viser |
| --- | --- |
| Kortet | «Mottakere · 29» og «1 er tatt ut · Vis» |
| Linjen over hovedknappen | «Sendes til 27 aktører.» og «26 på e-post · 21 på SMS» |
| Raden «SMS» | «21 mottakere · 1 SMS hver» |
| Raden i «Sjekk før sending» | «22 mottakere er ikke i Utgave 2027. De legges til som Utstillere når du sender.» |

**Tidslinjen mandag 1. februar**

| Klokken | Hva som skjer |
| --- | --- |
| 10.46 | Maria trykker «Send til godkjenning» |
| 10.58 | Alexandra godkjenner |
| 11.05 | Maria trykker «Send nå» |

**Etter sendingen**

| Sted | Viser |
| --- | --- |
| Statuslinjen | «Sendt til 27 aktører man. 1. feb. kl. 11.05.» |
| «Fikk den · 27» | De 26 som fikk e-posten, og Sveio Urter med «Bare SMS». Alle har «Ikke svart» |
| «Tatt ut · 1» | «Os Østers · Maria · i dag kl. 10.44» |
| «Ikke nådd · 2» | Masfjorden Geit og Hernar Hummer, begge med «Mangler e-post» |
| Raden med tall | «Svar: 0 av 27» og «SMS: 20 levert · 1 feilet». Den som feilet, er Kvinnherad Frukt |
| Aktører | «Utstillere 46». De 22 fra 2026 er lagt til. 21 har «Invitert», og Hernar Hummer har «Ikke invitert». Os Østers er ikke lagt til |

**Fanen «Utsendinger»**

| Utsending | Status | Sendt | Svar | Neste purring |
| --- | --- | --- | --- | --- |
| «Påmelding · Utstillere (Checkin) · Bergen Sjømatfestival 2027» | Sendt | tir. 12. jan. kl. 10.30 | «17 av 21 har svart» | man. 8. feb. kl. 09.00 |
| «Invitasjon til påmelding · Partner · Bergen Sjømatfestival 2027» | Sendt | ons. 20. jan. kl. 13.15 | «5 av 9 har svart» | Ingen |

- De fire utsendingene som står under «Godkjenninger» i v7, står også her: «Invitasjon til kursholdere 2027» og «Informasjon om rigg til påmeldte utstillere» med «Til godkjenning hos Alexandra», «Invitasjon til festivalrestauranter 2027» med «Sendt» og man. 11. jan., og «Purring til 2 utstillere» med «Sendt uten godkjenning» og fre. 29. jan. De er laget i sendesteget fra oppfølging 17, og åpnes som utsendinger «Uten skjema».
- Utsendingen til Maria kommer inn øverst når hun sender den til godkjenning. «Godkjenninger» viser da tallet 3.

**Utsendingen fra 12. januar**

| Felt | Verdi |
| --- | --- |
| Frist | tir. 26. jan. 2027 kl. 23.59 |
| «Fikk den · 21» | 17 har «Påmeldt». 4 har «Ikke svart»: Undredal Gardsysteri, Fitjar Bær, Kvinnherad Frukt og Tysnes Eplemost |
| «Tatt ut · 0» og «Ikke nådd · 0» | «Ingen.» |
| Purring 1 | «Sendt tir. 19. jan. kl. 09.02 til 9 aktører» |
| Purring 2 | «Sendt man. 25. jan. kl. 09.01 til 5 aktører» |
| Purring 3 | «Sendt tor. 28. jan. kl. 09.02 til 4 aktører» |
| Purring 4 | Planlagt man. 8. feb. 2027 kl. 09.00, «13 dager etter», uten kommentar |
| Varsel | «Si fra til Alexandra etter 3 purringer uten svar.» |

Utsendingen har ikke SMS, og malen har ikke noe skjema.

**Utkastet fra Claude**

| Felt | Verdi |
| --- | --- |
| Navn | «Kurs og aktiviteter · Kursholdere · Bergen Sjømatfestival 2027» |
| Linjen øverst | «Utkast lagret fra Claude av Maria, i dag kl. 11.32» |
| Mottakere | De 8 kursholderne |
| Teksten | Teksten fra malen, med setningen «Kurset holdes \[dag og klokkeslett\] i \[sted\].» lagt til |
| «Sjekk før sending» | «Teksten har felt som ikke er fylt ut: \[dag og klokkeslett\], \[sted\].» |

Personene er de samme som før. Alexandra er godkjenner. Matthijs er gjest.

## 14. Tekster

Bruk tekstene ordrett. Linjene som står i del 4 til 12, gjelder også.

| Sted | Tekster |
| --- | --- |
| Fanene i steg 5 | «Første e-post», «Purring 1», «Purring 2», «Purring 3», «SMS», «Skjemaet» |
| Venstre kolonne | «Vis som», «PC», «Mobil», «Ren tekst», «Rediger teksten», «Rediger spørsmålene», «Åpne i full skjerm», «Send test-SMS til meg» |
| Kortene | «Mottakere», «Dette sendes», «Sjekk før sending», «Søk i mottakerne», «Endre mottakere», «Ta med igjen», «Endre» |
| Radene i «Dette sendes» | «Mal», «Frist», «Purringer», «SMS», «Fra» |
| Arkene | «Mottakere», «Tekst», «Spørsmål», «Frist og purring», «Ferdig» |
| Bunnlinjen | «Tilbake», «Send test til meg», «Lagre som ny mal», «Send til godkjenning», «Send nå», «Mer» |
| Godkjenning | «Beskjed til Alexandra», «Trenger ikke godkjenning av daglig leder», «Begrunnelse», «Godkjenn», «Send tilbake», «Kommentar til Maria», «Rett teksten» |
| Vinduet «Lagre som ny mal» | «Navn på malen», «Gjelder for», «Lagre mal», «Avbryt» |
| Fanen «Utsendinger» | «Utsending», «Status», «Sendt», «Svar», «Neste purring» |
| Siden til en utsending | «Tilbake til Forespørsler», «Åpne utsendingen», «Fikk den», «Tatt ut», «Ikke nådd», «Bare SMS», «Purr», «Purr de valgte», «Send til dem som ikke ble nådd», «Det som ble sendt», «Se e-posten», «Se skjemaet», «Rett skrivefeil» |
| Kortet «Purringer» | «Legg til purring», «Endre», «Fjern», «Endre kommentar» |
| Vinduet «Purr» | «Når», «Nå», «Kommentar», «Send purring», «Planlegg purring», «Send til godkjenning», «Avbryt» |
| Statusene til en SMS | «SMS sendt», «SMS levert», «SMS feilet» |

**Ord på skjermen.** Bruk: utsending, mottaker, aktør, purring, godkjenning. Bruk ikke: kampanje, segment, målgruppe, eskalering, Assistenten, KI, agent.

## 15. Demomanus

Legg manusene inn etter dem som finnes, med samme oppsett som før. Menyvalget «Demomanus 103–…» og tittelen på panelet med manusene får nummeret på det siste manuset som finnes, og linjen under tittelen får nummeret på denne oppfølgingen. Manus 219 til 226 er én fortelling som fortsetter der manus 209 sluttet. Hvert manus skal likevel kunne spilles alene fra start til slutt, med tilstanden fra de forrige satt på forhånd.

**219 – Alt samlet i steg 5.** Maria åpner utkastet sitt fra fanen «Utkast». Raden viser «Steg 5 av 5 · Se over og send». Steget har to kolonner. Til venstre står «Vis som» på Fitjar Bær, og fanene «Første e-post», «Purring 1», «Purring 2», «Purring 3», «SMS» og «Skjemaet». Under hver purrefane står datoen. E-posten vises med toppbåndet, overskriften, «Hei Marte,», knappen «Meld dere på», faktaboksen og signaturen til Maria, og de to vedleggene står under. Til høyre står kortene. «Mottakere · 30» viser ti rader og feltet «Søk i mottakerne». «Dette sendes» har radene «Mal», «Frist», «Purringer», «SMS» og «Fra». «Sjekk før sending» har tre rader, og ingen av dem stopper. Over hovedknappen står «Sendes til 28 aktører.», «27 på e-post · 22 på SMS» og «Alexandra godkjenner før dette kan sendes.» Hovedknappen er «Send til godkjenning».

**220 – Fanene.** Maria trykker «Purring 3». Linjen «Sendes: søn. 21. feb. 2027 kl. 09.00» står over e-posten, toppbåndet har overskriften «Påminnelse», og kommentaren står i en boks etter «Hei Marte,». Hun trykker «Purring 1», som ikke har noen boks. Hun trykker «SMS». Mobilrammen viser «Matarena» og boblen med teksten til Marte, og under står «129 tegn · 1 SMS» og «Går til 22 av 30 mottakere. 8 mangler mobilnummer.» Hun trykker «Send test-SMS til meg» og får linjen om at testen er sendt. Hun trykker «Skjemaet». Skjemaet med de tolv spørsmålene vises på siden, med «Fitjar Bær» og «Marte Fitjar» fylt inn. Hun trykker «Mobil», og så «Åpne i full skjerm». Skjemaet åpnes på en hel side med det gule båndet. Hun trykker «Tilbake til utsendingen» og står i steg 5, med Fitjar Bær i «Vis som». Hun åpner «Første e-post» og trykker knappen «Meld dere på» i e-posten. Det samme skjemaet åpnes, og hun går tilbake.

**221 – Hver mottaker ved navn.** I kortet «Mottakere» trykker Maria raden til Tysnes Eplemost. Raden er markert, «Vis som» bytter, og e-posten viser navnet på kontaktpersonen der. Hun skriver «os» i «Søk i mottakerne» og ser Os Østers. Hun trykker krysset på raden. Linjen «Os Østers er tatt ut.» med «Angre» står nederst. Kortet viser «Mottakere · 29» og «1 er tatt ut · Vis». Over hovedknappen står «Sendes til 27 aktører.» og «26 på e-post · 21 på SMS». Raden i «Sjekk før sending» sier nå «22 mottakere er ikke i Utgave 2027. De legges til som Utstillere når du sender.» Hun trykker «Vis», og Os Østers står der med «Ta med igjen». Hun lar den stå.

**222 – Rett uten å forlate siden.** Maria trykker «Rediger teksten» over e-posten. Arket «Tekst» åpnes fra høyre, med fanen «Første e-post». Hun bytter «Invitasjonen ligger vedlagt.» med «Invitasjonen og et kart ligger vedlagt.» E-posten bak arket viser den nye setningen med en gang. Hun trykker «Ferdig». Hun trykker «Endre» på raden «Purringer». Arket «Frist og purring» åpnes. Hun setter den andre purringen til «12.2» og «9». Kortet «Sjekk før sending» får raden «To purringer har samme tidspunkt.» med gul prikk, og hovedknappen er grå, med linjen «Rett det som står under ‹Sjekk før sending›.» Hun setter purringen tilbake til «16.2» og «14». Raden forsvinner, og hun trykker «Ferdig». Hun åpner fanen «Skjemaet» og trykker «Rediger spørsmålene». Arket «Spørsmål» viser de tolv spørsmålene med «Endre», «Fjern» og flytteknappene. Hun trykker «Ferdig».

**223 – En test, og en ny mal.** Maria åpner fanen «Purring 3» og trykker «Send test til meg». Linjen sier «Testen er sendt til maria@matarena.no. Emnet starter med \[Test\].» Hun trykker «Lagre som ny mal». Vinduet viser «Navn på malen» og «Gjelder for», med Utstillere krysset av. Hun skriver «Invitasjon til utstillere 2027» og trykker «Lagre mal». Linjen «Malen er lagret. Den står under Utstillere i steg 1.» med «Angre» står nederst.

**224 – Send til godkjenning.** Maria skriver «Kan du se på denne før lunsj?» i «Beskjed til Alexandra». Hun krysser av «Trenger ikke godkjenning av daglig leder». Feltet «Begrunnelse» åpnes, og hovedknappen er grå til det er fylt ut. Hun tar krysset bort igjen. Hun trykker «Send til godkjenning». Hun lander på siden til utsendingen, med linjen «Til godkjenning hos Alexandra.» og knappen «Åpne utsendingen». Ingenting er sendt. Hun trykker «Tilbake til Forespørsler». Fanen «Utkast» har ikke utsendingen lenger. Fanen «Utsendinger» har den øverst, med statusen «Til godkjenning hos Alexandra». I Aktører står det fortsatt «Utstillere 24».

**225 – Alexandra godkjenner.** Bytt til Alexandra. Brukermenyen viser «Godkjenninger (3)». Hun åpner den og trykker utsendingen til Maria. Siden åpnes i lesemodus, uten stegraden. Øverst står «Til godkjenning · sendt inn av Maria i dag kl. 10.46» og beskjeden «Kan du se på denne før lunsj?» Hun blar gjennom fanene og ser kommentaren i «Purring 3». Kortet «Mottakere · 29» har ingen kryss, og «1 er tatt ut · Vis» viser Os Østers. I «Sjekk før sending» står «Sendes likevel · Maria, i dag kl. 10.39» på raden om vedlegget. Hun trykker «Rett teksten», bytter «Ring eller skriv til oss» med «Skriv til oss», og trykker «Ferdig». Over knappene står «Godkjenning sender ingenting. Maria sender etterpå.» Hun trykker «Send tilbake» uten kommentar og får linjen «‹Send tilbake› krever en kommentar.» Hun trykker «Godkjenn». Siden sier «Godkjent av Alexandra i dag kl. 10.58.»

**226 – Maria sender.** Bytt til Maria. Hun har et varsel om at utsendingen er godkjent. Hun åpner fanen «Utsendinger», trykker raden, og så «Åpne utsendingen». I steg 5 står «Godkjent av Alexandra i dag kl. 10.58.» over hovedknappen, som nå er «Send nå». Hun trykker den. Hun lander på siden til utsendingen, med linjen «Sendt til 27 aktører man. 1. feb. kl. 11.05.» Raden med tall viser «Svar: 0 av 27» og «SMS: 20 levert · 1 feilet». Kortet «Mottakere» har listene «Fikk den · 27», «Tatt ut · 1» og «Ikke nådd · 2». I den første har Sveio Urter «Bare SMS», og Kvinnherad Frukt har «SMS feilet». Den andre viser «Os Østers · Maria · i dag kl. 10.44». Den tredje viser Masfjorden Geit og Hernar Hummer, og knappen «Send til dem som ikke ble nådd». Kortet «Purringer» har tre planlagte rader. Hun åpner Aktører. Der står det «Utstillere 46», og Bekkjarvik Røykeri har statusen «Invitert».

**227 – Godkjenningen faller bort.** Sett tilstanden slik den var etter manus 225: utsendingen er godkjent og ikke sendt. Maria åpner steg 5 og trykker krysset på Lerøy i kortet «Mottakere». En gul linje øverst sier «Godkjenningen falt bort. Mottakerne er endret.» Hovedknappen er «Send til godkjenning» igjen. Hun trykker «Angre» på linjen om Lerøy. Lerøy er med igjen. Hovedknappen er fortsatt «Send til godkjenning», så Alexandra ser utsendingen en gang til.

**228 – Purringene på en utsending som er ute.** Maria åpner fanen «Utsendinger» og trykker «Påmelding · Utstillere (Checkin) · Bergen Sjømatfestival 2027». Statuslinjen sier at den ble sendt til 21 aktører tir. 12. jan. Kortet «Purringer» har tre låste rader, den første med «Sendt tir. 19. jan. kl. 09.02 til 9 aktører», og én planlagt rad, «man. 8. feb. 2027» kl. 09.00. Hun trykker «Se e-posten» på den første raden og ser purringen slik den gikk ut. Hun trykker «Endre» på den planlagte raden, skriver «5.2», og raden viser «fre. 5. feb. 2027» og «10 dager etter». En linje nederst har «Angre». I listen «Fikk den · 21» har fire rader «Ikke svart» og knappen «Purr». Hun trykker «Purr» på Fitjar Bær. Vinduet har «Når» med «Nå» valgt, et tomt felt «Kommentar» og forhåndsvisningen ved siden av. Hovedknappen er «Send purring». Hun skriver «Vi holder av plassen deres til fredag.» Forhåndsvisningen viser kommentaren i en boks, og hovedknappen er nå «Send til godkjenning». Hun sletter kommentaren, velger en dato, skriver «4.2» og «9», og trykker «Planlegg purring». Kortet «Purringer» får raden «Ekstra purring til Fitjar Bær · tor. 4. feb. kl. 09.00».

**229 – Et utkast fra Claude, og en utsending fra en oppgave.** Maria åpner fanen «Utkast» og trykker «Fortsett» på «Kurs og aktiviteter · Kursholdere · Bergen Sjømatfestival 2027». Siden åpnes på steg 5, med linjen «Utkast lagret fra Claude av Maria, i dag kl. 11.32» øverst. «Sjekk før sending» har raden «Teksten har felt som ikke er fylt ut: \[dag og klokkeslett\], \[sted\].», og hovedknappen er grå. Hun trykker raden. Arket «Tekst» åpnes med de to feltene merket. Hun fyller dem ut og trykker «Ferdig». Raden er borte. Hun trykker «Lukk». Hun åpner så en oppgave i Arbeidsplan og trykker knappen som sender en melding fra oppgaven. Siden «Ny forespørsel» åpnes, med linjen «Fra oppgaven» og navnet på oppgaven i overskriftsraden. Steg 1 viser «Uten skjema». Hun trykker «Lukk» og er tilbake på oppgaven.

**230 – Gjesten og mobilen.** Bytt til Matthijs, som er gjest. Han har ikke fanen «Utsendinger» og ikke «Godkjenninger». Bytt tilbake til Maria, og vis panelet på mobil. Hun åpner et utkast på steg 5. Kortene står først, og forhåndsvisningen under. Fanene ruller sideveis inne i raden sin, og siden kan ikke dras sideveis. Hun trykker «Rediger teksten», og arket dekker skjermen. Hun trykker «Ferdig». Linjen med antall aktører og hovedknappen står fast nederst, og «Mer» viser «Send test til meg» og «Lagre som ny mal». Hun åpner siden til utsendingen fra 12. januar. Hver mottaker er et kort, og kortet «Purringer» har ett kort for hver purring.

## 16. Ikke gjør, og sjekk dette

**Ikke gjør dette**

- Ikke lag en ny prototype, en ny fil eller en ny utgave. Alt bygges inn i «Matarena-panelet v7».
- Ikke endre steg 1 til 4. Arkene i steg 5 bruker de samme feltene, de bygges ikke på nytt.
- Ikke bygg e-posten på nytt. Bruk komponenten fra oppfølging 21.
- Ikke la «Send til godkjenning» eller «Godkjenn» sende noe.
- Ikke la en medhjelper eller Claude sende, godkjenne eller trykke «Send likevel».
- Ikke legg en aktør fra en tidligere utgave inn i Aktører før «Send nå» er trykket.
- Ikke vis en rad «Til» i «Dette sendes».
- Ikke vis en liste med navn på spørsmål i fanen «Skjemaet». Vis skjemaet.
- Ikke åpne skjemaet i en ny fane i nettleseren.
- Ikke fjern en aktør fra listen i steg 2 når krysset i steg 5 trykkes. Aktøren står der i grått.
- Ikke la spørsmål legges til, fjernes eller flyttes etter at første e-post er sendt.
- Ikke behold arket godkjenneren hadde, eller sendesteget fra oppfølging 17.
- Ikke skriv «Send til 1» noe sted, og ikke bruk ordene «kampanje», «KI», «agenter» eller «Assistenten».
- Ikke bygg «Maler», «Avsender», «Profil for e-post» eller «Min signatur». De kommer i oppfølging 27.

**Sjekk dette før du er ferdig**

- Steg 5 har to kolonner på bred skjerm og én kolonne under 1 000 px.
- Det er én fane for hver purring, med datoen under navnet, og kommentaren vises bare i sin egen purring.
- Alt i venstre kolonne følger «Vis som», og et trykk på en rad i «Mottakere» bytter «Vis som».
- Krysset på en rad tar aktøren ut, og tallene i kortet, på linjen over hovedknappen og i «Sjekk før sending» følger med.
- Hvert av de fire arkene åpnes fra riktig sted, og forhåndsvisningen viser endringen med en gang.
- En rad som stopper sendingen, gjør hovedknappen grå, og et trykk på raden åpner riktig ark.
- Hovedknappen er «Send til godkjenning» eller «Send nå» etter tabellen i del 7.
- Godkjenneren ser hver mottaker, de som er tatt ut, alle purringene og SMS-en, og kan bare rette teksten.
- En endring etter godkjenning gir den gule linjen og knappen «Send til godkjenning».
- Etter «Send nå» stemmer tallene i «Fikk den», «Tatt ut» og «Ikke nådd» med kortet i steg 5, og Aktører viser «Utstillere 46».
- En sendt purring er låst. En planlagt purring kan flyttes og fjernes uten ny godkjenning.
- Vinduet «Purr» viser forhåndsvisningen mens kommentaren skrives, og bytter hovedknapp etter reglene i del 10.
- Et utkast fra Claude åpnes på steg 5, med linjen øverst.
- Knappen på en oppgave åpner siden «Ny forespørsel», og «Lukk» går tilbake til oppgaven.
- Ingen knapp står uten virkning. Alt virker på mobil.
- Demomanus 219 til 230 kan spilles, hvert for seg.
