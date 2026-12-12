# Masterprompt – Oppfølging 19: Notater og Claude-kobling (Matarena-panelet v7)

Nov 30, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7», etter oppfølging 18. Den gir oppgavesiden en ny del, «Notater», gir grenen en side med alle notatene, og legger kortet «Claude» under grenens innstillinger. I tillegg kommer fire små merker som viser hva som er lagret eller bedt om fra Claude.

## 1. Mål

Du skal bygge dette rett inn i prototypen «Matarena-panelet v7», slik den står etter oppfølging 18. Ikke lag en ny prototype, en ny fil eller en ny utgave. Endre bare det som står her.

De ansatte i Matarena gjør mye av arbeidet i Claude. Et referat, en beslutning eller en plan som lages der, lagres nå i panelet som et notat. Prototypen skal vise hvordan det ser ut i panelet.

Tre nye ting:

1. **«Notater» på oppgavesiden**, med en skuff der notatet leses, skrives og endres.
2. **«Notater» i grenens meny**, med alle notatene i utgaven.
3. **Kortet «Claude»** under grenens «Innstillinger», med en tekst som kopieres til Claude-prosjektet.

Fire små tillegg:

- En linje i sendesteget når utkastet er lagret fra Claude.
- En tilføyelse på jobbkortet når jobben er bedt om eller besvart fra Claude.
- Merket «via Claude» på linjer i «Det som har skjedd».
- Antall notater i arket.

Én regel styrer alt: Panelet viser det som er lagret. Det viser aldri Claude, en samtale eller et bilde av Claude.

## 2. Behold, og det som endres

**Behold**

- **Designet.** Farger, typografi, kort, knapper, merker, toppmeny og faner er som i v7. Bruk komponentene som finnes. Lag ingen nye farger og ingen nye typer knapper.
- **Lesbarhet.** Minst 17 px tekst, høye rader, maks fem kolonner i en tabell, én hovedknapp på hver skjerm. Rødt brukes bare for det som er forfalt. Gult brukes for det som mangler.
- **Oppgavesiden og arket** fra oppfølging 18, med hode, hopplenker, «Slik står det» og to kolonner.
- **Medhjelperne** heter Innhenteren, Sammenstilleren, Referenten og Evaluereren.
- **Ingenting sendes** til eksterne uten at en ansatt trykker. Godkjenningen fra oppfølging 17 gjelder.
- **Alt kan angres.**
- **Alt fra oppfølging 16, 17 og 18 gjelder.**
- **Språk.** Norsk bokmål, fornavn, datoer som «fre. 5. feb.».

**Dette endres**

- Venstre kolonne på oppgavesiden får åtte deler i stedet for sju. «Notater» er nummer seks.
- Hopplenkene får «Notater» med tall.
- Linjen under kortene i arket får antall notater.
- Grenens meny får valget «Notater».
- Grenens «Innstillinger» får kortet «Claude». Administrasjon får innstillingen «Claude».
- Sendesteget, jobbkortet og «Det som har skjedd» får hver sin lille tilføyelse.

## 3. Hvor det nye står

Alt det nye legges inn på steder som finnes i v7.

| Nytt | Hvor i v7 |
| --- | --- |
| «Notater» på oppgavesiden | Venstre kolonne, etter «Medhjelperne på oppgaven» og før «Dokumenter og verktøy» |
| Notatskuffen | Skuff fra høyre, over høyre kolonne, som skuffen i «Aktører og svar» |
| «Notater» for grenen | Nytt valg i grenens meny |
| Kortet «Claude» | Grenens «Innstillinger» |
| Innstillingen «Claude» for hele Matarena | Administrasjon, ved siden av «Godkjenning» |
| Linjen om utkast fra Claude | Øverst i sendesteget |
| Tilføyelsen på jobbkortet | Øverste linje på kortet i «Medhjelperne på oppgaven» |
| Merket «via Claude» | På linjer i «Det som har skjedd» |
| Antall notater i arket | Linjen under de fire kortene |

**Venstre kolonne på oppgavesiden, ny rekkefølge**

1. «Gjenstår»
2. «Deloppgaver»
3. «Aktører og svar»
4. «Folk på oppgaven»
5. «Medhjelperne på oppgaven»
6. «Notater», ny
7. «Dokumenter og verktøy»
8. «Detaljer»

**Hopplenkene**

- Raden får én lenke til: «Gjenstår 7 · Deloppgaver 0 · Aktører og svar 20 · Folk 2 · Medhjelpere 1 · Notater 3 · Dokumenter 1 · Detaljer».

**Grenens meny og innstillinger**

- «Notater» er et nytt valg i menyen for grenen. Har grenen «Innstillinger» i menyen, står «Notater» rett foran. Ellers står «Notater» sist.
- Kortet «Claude» står på siden for grenens innstillinger, slik den er i v7. Har grenen ingen slik side, legg til «Innstillinger» som siste valg i grenens meny, med kortet «Claude» som eneste kort.

## 4. «Notater» på oppgavesiden

Delen viser det som er skrevet ned om oppgaven: referater, beslutninger og andre notater. Den har samme oppsett som de andre delene på siden.

**Overskriften**

- «Notater» med tall, og pilen som slår delen sammen.
- Til høyre i overskriften står knappen «Nytt notat». Den er ikke hovedknapp.

**Raden**

Hvert notat er én høy rad. Dette er ikke en tabell.

| Del av raden | Viser |
| --- | --- |
| Første linje | Tittelen, i halvfet |
| Etter tittelen | Merket for typen: «Notat», «Referat», «Beslutning» eller «Dokument» |
| Etter typen | Merket «fra Claude», bare når notatet er lagret fra Claude |
| Andre linje | Starten av teksten på én linje, kuttet med tre prikker |
| Til høyre | Hvem og når: «Maria · tor. 28. jan.» |

- Hele raden kan trykkes. Et trykk åpner notatet i skuffen (del 5).
- De nyeste står øverst.
- Delen viser fem rader. Finnes det flere, står «Vis alle 8» under.
- Merkene er de nøytrale merkene fra v7. Rødt og gult brukes ikke i denne delen.
- Et notat som er endret, viser «endret» etter datoen: «Maria · tor. 28. jan. · endret».

**Merket «fra Claude»**

- Merket står bare på notater som er lagret fra Claude.
- Et notat som er skrevet i panelet, har ikke merket.
- Merket blir stående selv om noen endrer notatet i panelet etterpå.

**Når et notat kommer inn**

- Kommer et nytt notat mens siden er åpen, legger raden seg øverst med en svak markering i noen sekunder.
- Tallet i overskriften og i hopplenken øker med én.

**Arket**

- Arket får ingen ny del. Linjen under de fire kortene får antall notater til slutt: «16 av 20 svar · 3 notater».
- Uten notater står det ingenting om notater i arket.

## 5. Notatskuffen

Et trykk på en rad åpner notatet i en skuff fra høyre. Skuffen legger seg over høyre kolonne, som skuffen i «Aktører og svar». Bare én skuff er åpen om gangen.

**Lese**

| Del av skuffen | Viser |
| --- | --- |
| Øverst | Merket for typen, merket «fra Claude» når det gjelder, og krysset som lukker |
| Tittelen | Stor, på opptil to linjer |
| Linjen under | «Lagret av Maria fra Claude · tor. 28. jan. kl. 15.10». For et notat skrevet i panelet: «Skrevet av Alexandra · fre. 29. jan. kl. 09.05» |
| Hører til | «Hører til: Sende ut invitasjon til restaurantene» |
| Teksten | Hele notatet, med overskrifter, avsnitt og punktlister. Minst 17 px, og linjer på høyst 70 tegn |
| Nederst | «Rediger» som hovedknapp, og «Slett» som stille knapp til venstre |

- Er notatet endret, står en linje til: «Sist endret av Alexandra · i dag kl. 13.05».
- På et notat av typen «Referat» står én knapp til: «Be Referenten lage deloppgaver». Den starter jobben «Lag deloppgaver fra referatet» fra oppfølging 18, med dette referatet. Skuffen lukkes, og siden ruller til kortet i «Medhjelperne på oppgaven».

**Skrive og endre**

«Nytt notat» og «Rediger» åpner det samme skjemaet i skuffen.

| Felt | Slik |
| --- | --- |
| «Tittel» | Én linje. Må fylles ut |
| «Type» | Fire store valg ved siden av hverandre: «Notat», «Referat», «Beslutning», «Dokument». «Notat» er valgt i et nytt notat |
| «Hører til» | På oppgavesiden står oppgaven her, og kan ikke endres. På siden «Notater» for grenen velges det (del 6) |
| «Tekst» | Et stort skrivefelt. Over feltet står tre knapper: «Overskrift», «Fet» og «Punktliste» |

- Knappene er «Lagre» som hovedknapp, og «Avbryt».
- «Lagre» er grå til tittelen er fylt ut.
- Under knappene står én stille linje: «Alle som ser oppgaven, kan lese notatet.»
- Etter «Lagre» vises notatet i lesevisning. En linje nederst på skjermen sier «Notatet er lagret.» med «Angre».
- Et notat som en ansatt skriver i panelet, får ikke merket «fra Claude».
- Nær grensen vises en teller under feltet: «19 200 av 20 000 tegn».
- Lukkes skuffen med endringer som ikke er lagret, spør panelet: «Vil du lagre endringene?» med «Lagre», «Forkast» og «Avbryt».

**Slette**

- «Slett» spør: «Slette notatet ‹Tone i purringen›?» med «Slett» og «Avbryt».
- Etterpå sier en linje «Notatet er slettet.» med «Angre».

**Det som ikke finnes**

- Ingen sendeknapp, ingen deling og ingen kommentarer i notatet. Kommentarer skrives i «Det som har skjedd».
- Ingen private notater. Alle kolleger som ser oppgaven, ser notatet.

## 6. «Notater» i grenens meny

Siden viser alle notatene i utgaven på ett sted, uansett hvilken oppgave de hører til.

**Øverst**

- Tittelen «Notater», og under den grenen og utgaven: «Bergen Sjømatfestival 2027».
- Til høyre står hovedknappen «Nytt notat».

**Filtrene**

- Én rad med fire filtre, med tall: «Alle 8 · Referat 2 · Beslutning 3 · Dokument 1».
- Ved siden av står et søkefelt: «Søk i notater». Søket går i tittel og tekst.

**Tabellen**

| Kolonne | Viser |
| --- | --- |
| «Tittel» | Tittelen, og merket «fra Claude» når det gjelder |
| «Type» | Merket for typen |
| «Hører til» | Navnet på oppgaven, området eller aktøren, som lenke. Et notat for hele utgaven viser «Hele utgaven» |
| «Lagret av» | Fornavnet |
| «Dato» | «tor. 28. jan.» |

- Tabellen har disse fem kolonnene, og ikke flere.
- De nyeste står øverst. Et trykk på «Dato» snur rekkefølgen.
- Et trykk på en rad åpner notatskuffen fra del 5. Et trykk på lenken i «Hører til» åpner oppgavesiden.
- Radene er høye, som i de andre tabellene i v7.

**«Nytt notat» på denne siden**

- Skjemaet er det samme som i del 5.
- Feltet «Hører til» er et valg her. «Hele utgaven» står først og er valgt. Under kan den ansatte søke opp en oppgave, et område eller en aktør.
- Den stille linjen under knappene følger valget: «Alle i grenen kan lese notatet.»

**Notater for hele utgaven**

- En beslutning som gjelder hele festivalen, hører til «Hele utgaven». Den vises på denne siden, og ikke på en oppgaveside.

## 7. Kortet «Claude» under «Innstillinger»

Kortet gir den ansatte en ferdig tekst som limes inn i Claude-prosjektet for grenen. Da vet Claude hvilken gren prosjektet hører til.

**Kortet, ovenfra og ned**

| Del | Viser |
| --- | --- |
| Tittel | «Claude» |
| Forklaring | «Koble et Claude-prosjekt til denne grenen. Da henter Claude status fra panelet selv, og lagrer notater og utkast her når du ber om det.» |
| Tekstfeltet | Instruksen under, i en ramme. Teksten kan leses og merkes, men ikke endres |
| Hovedknappen | «Kopier instruks til Claude-prosjektet» |
| Tre nummererte linjer | «1. Åpne prosjektet i Claude.» «2. Lim inn teksten under prosjektinstrukser.» «3. Ferdig. Claude henter status fra panelet selv.» |
| Nederst, stille | «Panelet ser ikke inn i Claude. Bare det du ber Claude lagre, kommer hit.» |

**Teksten i feltet**

Vis teksten ordrett. Den er skrevet til Claude, og skal ikke forenkles, forkortes eller oversettes. Ordet get\_briefing skal stå som det står.

```text
Dette Claude-prosjektet hører til grenen «Bergen Sjømatfestival» i Matarena-panelet.
Instruksversjon: 1

- Bruk koblingen «Matarena-panelet» for alt som gjelder oppgaver, aktører, forespørsler og frister i denne grenen.
- Kall get_briefing for grenen «Bergen Sjømatfestival», med instruksversjon 1, før du svarer første gang i en samtale om arbeidet. Nevn gren og utgave i svaret.
- Følg «Slik jobber vi», som følger med svaret fra get_briefing.
- Når vi lager noe her som andre trenger, for eksempel et referat, en beslutning, en plan eller en tekst som skal ut, spør om det skal lagres i panelet. Lagre bare når jeg sier ja. Si hvor det ble lagret, og hvem som kan se det.
- Ingenting sendes fra Claude. Et utkast i sendesteget er ikke sendt. Si hvilken knapp jeg må trykke på i panelet.
- Sier get_briefing at instruksen er utdatert, si det én gang, og be meg kopiere den nye fra panelet.
```

**Etter et trykk på knappen**

- Knappen viser «Kopiert» i tre sekunder, og blir så som før.
- Under knappen står «Sist kopiert av Maria, man. 1. feb.».

**Rammer**

- Kortet har ingen bryter, ingen status og ingen linje som «Tilkoblet». Panelet vet ikke om teksten er limt inn.
- Kortet viser ikke Claude, og har ingen lenke som åpner en samtale.
- Navnet på grenen i teksten følger grenen kortet står i.

**For hele Matarena**

- Under Administrasjon, ved siden av innstillingen «Godkjenning», kommer innstillingen «Claude». Den har det samme kortet, med en tekst uten gren.
- Forklaringen der er: «Koble et Claude-prosjekt til hele Matarena.»
- Første linje i teksten er: «Dette Claude-prosjektet hører til Matarena-panelet.»
- Linjen om get\_briefing er: «Kall get\_briefing uten gren før du svarer første gang i en samtale om arbeidet.»

## 8. Små tillegg på skjermer som finnes

Tre skjermer får en liten tilføyelse. Ingen av dem får en ny knapp eller en ny del.

**Sendesteget**

- Når teksten i utkastet er lagret fra Claude, står én stille linje øverst i sendesteget, over emnefeltet: «Utkast lagret fra Claude av Maria, i dag kl. 11.32».
- Linjen har ingen knapp.
- Alt annet i sendesteget er som i oppfølging 17. Hovedknappen er «Send til godkjenning» når typen krever det.

**Jobbkortet i «Medhjelperne på oppgaven»**

- Er jobben bedt om fra Claude, sier øverste linje det: «Sammenstilleren · Sett sammen status · bedt om av Maria fra Claude i dag kl. 08.40».
- Fulgte det en beskjed med fra Claude, står den på en egen stille linje under: «Maria skrev: ‹Kort, til møtet med Alexandra i morgen.›»
- Er spørsmålet på kortet besvart fra Claude, står svaret der knappene sto: «Besvart av Maria fra Claude: ‹Lag utkast›».
- Kortet er ellers som i oppfølging 18, med de samme merkene og de samme knappene.
- En jobb som er bedt om i panelet, ser ut som før.

**«Det som har skjedd»**

- En linje om noe som er gjort fra Claude, får merket «via Claude» til slutt.
- Linjene skrives som de andre linjene i listen:
  - «Maria lagret referatet ‹Planleggingsmøte om restaurantene 28. jan.›»
  - «Maria lagret et utkast til purring»
  - «Maria ga Sammenstilleren jobben ‹Sett sammen status›»
  - «Maria svarte Innhenteren: ‹Lag utkast›»
- En linje om et notat skrevet i panelet har ikke merket: «Alexandra skrev notatet ‹Tarekjøkkenet nås best på telefon›».
- Linjene ligger under de samme filtrene som andre endringer gjort av ansatte. Filtrene er som før.

**To merker, to steder**

- «fra Claude» står på notater, i sendesteget og på jobbkortet.
- «via Claude» står bare på linjer i «Det som har skjedd».
- Begge er nøytrale merker fra v7, uten farge.

## 9. Tomme tilstander, gjest og mobil

**Tomme tilstander**

| Sted | Tekst | Knapp |
| --- | --- | --- |
| «Notater» på en oppgave uten notater | «Ingen notater ennå.» | «Nytt notat» |
| Siden «Notater» uten notater i utgaven | «Ingen notater i denne utgaven ennå.» | «Nytt notat» |
| Et filter uten treff | «Ingen notater av denne typen.» | Ingen |
| Et søk uten treff | «Ingen notater inneholder ‹telt›.» | «Tøm søket» |

- Hopplenken viser «Notater 0» på en oppgave uten notater.

**Gjesten**

- En gjest ser ikke «Notater» på oppgavesiden, ikke hopplenken «Notater», og ikke antall notater i arket.
- En gjest har ikke «Notater» i grenens meny, og ser ikke kortet «Claude».
- På jobbkortet ser gjesten øverste linje, men ikke linjen «Maria skrev: …».
- I «Det som har skjedd» ser gjesten ikke linjer om notater.

**Hvem kan hva**

| Handling | Kollega | Gjest |
| --- | --- | --- |
| Lese notater | Ja | Nei |
| Skrive, endre og slette notater | Ja | Nei |
| Se kortet «Claude» og kopiere teksten | Ja, i grener kollegaen er med i | Nei |

**Mobil**

- «Notater» står på sin plass i den ene kolonnen, mellom «Medhjelperne på oppgaven» og «Dokumenter og verktøy».
- Notatskuffen fyller hele skjermen, med krysset øverst.
- Tabellen på siden «Notater» blir kort, ett per notat, med tittel, merker, «Hører til» og dato.
- På kortet «Claude» står knappen i full bredde under tekstfeltet.

## 10. Eksempeldata

Bruk disse dataene sammen med eksempeldataene fra oppfølging 18. Dagen er fortsatt mandag 1. februar 2027, i grenen Bergen Sjømatfestival. Utgaven har åtte notater.

**Notatene**

| Tittel | Type | Hører til | Lagret av | Dato |
| --- | --- | --- | --- | --- |
| Tone i purringen | Notat | Sende ut invitasjon til restaurantene | Maria, fra Claude | i dag kl. 09.55 |
| Tarekjøkkenet nås best på telefon | Notat | Sende ut invitasjon til restaurantene | Alexandra, skrevet i panelet | fre. 29. jan. kl. 09.05 |
| Planleggingsmøte om restaurantene 28. jan. | Referat | Sende ut invitasjon til restaurantene | Maria, fra Claude | tor. 28. jan. kl. 15.10 |
| Praktisk informasjon til restaurantene, utkast | Dokument | Området som invitasjonsoppgaven ligger i | Marita, fra Claude | tir. 26. jan. |
| Vi leier samme teltstørrelse som i fjor | Beslutning | Bestille telt | Alexandra, fra Claude | tor. 21. jan. |
| Møte med Jippi 20. jan. | Referat | Bestille telt | Maria, fra Claude | ons. 20. jan. |
| Vi inviterer ikke restauranter utenfor Bergen i år | Beslutning | Hele utgaven | Alexandra, fra Claude | man. 4. jan. |
| En aktør purres høyst to ganger | Beslutning | Hele utgaven | Alexandra, skrevet i panelet | man. 4. jan. |

- Filtrene viser «Alle 8 · Referat 2 · Beslutning 3 · Dokument 1».
- «Sende ut invitasjon til restaurantene» har «Notater 3». «Bestille telt» har «Notater 2». Andre oppgaver har «Notater 0».
- Et søk på «telt» gir to treff: beslutningen om teltstørrelse og referatet fra møtet med Jippi.

**Teksten i referatet «Planleggingsmøte om restaurantene 28. jan.»**

```text
Til stede: Maria, Alexandra og Marita.

Status
- 15 av 20 restauranter har meldt seg på.
- Tarekjøkkenet mangler e-postadresse.

Beslutninger
- De som ikke har svart, får en purring mandag 1. februar.
- Fristen for påmelding står fast: fredag 5. februar.

Oppgaver
- Maria lager purringen. Frist mandag 1. februar.
- Alexandra ringer Tarekjøkkenet. Frist onsdag 3. februar.
- Marita oppdaterer restaurantsiden på nettet. Frist fredag 5. februar.
```

**Teksten i de andre notatene**

| Notat | Tekst |
| --- | --- |
| Tone i purringen | «Vennlig og kort. Nevn fristen fredag 5. februar. Ikke nevn hvem som allerede har svart.» |
| Tarekjøkkenet nås best på telefon | «De leser sjelden e-post. Ring etter klokken 14.» |
| Vi inviterer ikke restauranter utenfor Bergen i år | «Besluttet på oppstartsmøtet 4. januar. Gjelder festivalrestaurantene. Utstillere fra hele Vestlandet er velkomne som før.» |
| En aktør purres høyst to ganger | «Etter to purringer ringer den ansvarlige.» |
| Vi leier samme teltstørrelse som i fjor | «Teltet fra i fjor passet. Vi bestiller samme størrelse hos Jippi.» |
| Møte med Jippi 20. jan. | Et kort referat med «Til stede», «Status» og «Oppgaver», der ordet telt er med |
| Praktisk informasjon til restaurantene, utkast | Et utkast på tre korte avsnitt om oppmøte, varelevering og åpningstider |

**Jobbkort på «Bestille telt»**

- Øverst: «Sammenstilleren · Sett sammen status · bedt om av Maria fra Claude i dag kl. 08.40». Status: «Ferdig».
- Under: «Maria skrev: ‹Kort, til møtet med Alexandra i morgen.›»
- Det jeg har gjort: 1. «Leste deloppgavene.» 2. «Leste hvem som har åpent: Alexandra har 1 over frist.» 3. «Skrev status under ‹Slik står det›.»

**Nye linjer i «Det som har skjedd» på «Sende ut invitasjon til restaurantene»**

| Når | Linje |
| --- | --- |
| I dag kl. 09.55 | Maria lagret notatet «Tone i purringen», med merket «via Claude» |
| fre. 29. jan. | Alexandra skrev notatet «Tarekjøkkenet nås best på telefon» |
| tor. 28. jan. | Maria lagret referatet «Planleggingsmøte om restaurantene 28. jan.», med merket «via Claude» |

Linjene legges inn på riktig plass etter tid, mellom linjene fra oppfølging 18.

- På «Bestille telt» står linjen «Maria ga Sammenstilleren jobben ‹Sett sammen status›», i dag kl. 08.40, med merket «via Claude».

**Notatet som kommer inn i manus 173**

- «Sjekkliste etter purringen» · Notat · lagret av Maria fra Claude · i dag kl. 11.45.
- Teksten er tre punkter: «Se hvem som har svart, onsdag.» «Ring de som ikke har svart, torsdag.» «Meld status til Alexandra, fredag.»

**Kortet «Claude»**

- Før noen trykker, står «Sist kopiert av Maria, man. 25. jan.».

Personene er de samme som før. Matthijs er gjest.

## 11. Tekster

Bruk disse tekstene ordrett.

| Sted | Tekst |
| --- | --- |
| Overskriften på delen og på siden | «Notater» |
| Knappen i delen og på siden | «Nytt notat» |
| Typene | «Notat», «Referat», «Beslutning», «Dokument» |
| Merket på et notat lagret fra Claude | «fra Claude» |
| Flere enn fem notater på en oppgave | «Vis alle 8» |
| Skuffen, notat lagret fra Claude | «Lagret av Maria fra Claude · tor. 28. jan. kl. 15.10» |
| Skuffen, notat skrevet i panelet | «Skrevet av Alexandra · fre. 29. jan. kl. 09.05» |
| Skuffen, endret notat | «Sist endret av Alexandra · i dag kl. 13.05» |
| Skuffen, hvor notatet hører til | «Hører til: Sende ut invitasjon til restaurantene», eller «Hører til: Hele utgaven» |
| Knappene i skuffen | «Rediger», «Slett», «Be Referenten lage deloppgaver» |
| Feltene i skjemaet | «Tittel», «Type», «Hører til», «Tekst» |
| Knappene over tekstfeltet | «Overskrift», «Fet», «Punktliste» |
| Knappene i skjemaet | «Lagre», «Avbryt» |
| Under knappene, på en oppgave | «Alle som ser oppgaven, kan lese notatet.» |
| Under knappene, for hele utgaven | «Alle i grenen kan lese notatet.» |
| Etter lagring | «Notatet er lagret.» med «Angre» |
| Spørsmålet før sletting | «Slette notatet ‹Tone i purringen›?» med «Slett» og «Avbryt» |
| Etter sletting | «Notatet er slettet.» med «Angre» |
| Endringer som ikke er lagret | «Vil du lagre endringene?» med «Lagre», «Forkast» og «Avbryt» |
| Filtrene på siden | «Alle», «Referat», «Beslutning», «Dokument» |
| Søkefeltet | «Søk i notater» |
| Kolonnene | «Tittel», «Type», «Hører til», «Lagret av», «Dato» |
| Kortet «Claude», hovedknappen | «Kopier instruks til Claude-prosjektet», og «Kopiert» i tre sekunder |
| Kortet «Claude», etter kopiering | «Sist kopiert av Maria, man. 1. feb.» |
| Kortet «Claude», nederst | «Panelet ser ikke inn i Claude. Bare det du ber Claude lagre, kommer hit.» |
| Sendesteget | «Utkast lagret fra Claude av Maria, i dag kl. 11.32» |
| Jobbkortet, bedt om fra Claude | «… · bedt om av Maria fra Claude i dag kl. 08.40» |
| Jobbkortet, beskjed fra Claude | «Maria skrev: ‹Kort, til møtet med Alexandra i morgen.›» |
| Jobbkortet, besvart fra Claude | «Besvart av Maria fra Claude: ‹Lag utkast›» |
| Merket i «Det som har skjedd» | «via Claude» |
| Arket, linjen under kortene | «16 av 20 svar · 3 notater» |

De tomme tilstandene står i del 9.

**Ord på skjermen.** Bruk: notat, referat, beslutning, dokument, hører til, hele utgaven, lagret av, skrevet av, fra Claude, via Claude, instruks, Claude-prosjektet. Bruk ikke: Assistenten, arbeidsområde, KI, agent, chatbot, integrasjon, synkronisering, tilkoblet, MCP, API, token, logg.

## 12. Demomanus

Legg manusene inn etter de som finnes, med samme oppsett som før. Hvert manus skal kunne spilles fra start til slutt, ut fra eksempeldataene i del 10 og i oppfølging 18.

**171 – «Notater» på oppgavesiden.** Maria åpner «Sende ut invitasjon til restaurantene» i full skjerm. Hopplenkene viser «Notater 3». Hun trykker lenken, og siden ruller til delen. Tre rader står under hverandre, med det nyeste øverst. To av dem har merket «fra Claude». Notatet fra Alexandra har ikke merket. Hun slår delen sammen med pilen og åpner den igjen.

**172 – Les et referat.** Hun trykker på «Planleggingsmøte om restaurantene 28. jan.». Skuffen åpnes over høyre kolonne. Øverst står merkene «Referat» og «fra Claude», og linjen «Lagret av Maria fra Claude · tor. 28. jan. kl. 15.10». Teksten viser «Til stede», «Status», «Beslutninger» og «Oppgaver» med punktlister. Hun lukker med krysset, og høyre kolonne er som før.

**173 – Et notat kommer inn fra Claude.** Maria har oppgavesiden åpen. Notatet «Sjekkliste etter purringen» legger seg øverst i «Notater», med merket «fra Claude» og en svak markering i noen sekunder. Hopplenken går fra «Notater 3» til «Notater 4». Øverst i «Det som har skjedd» står «Maria lagret notatet ‹Sjekkliste etter purringen›», med merket «via Claude». Claude vises ikke noe sted.

**174 – Skriv, endre og slett for hånd.** Maria trykker «Nytt notat». «Hører til» viser oppgaven og kan ikke endres. Hun skriver tittelen «Husk varelevering før kl. 10», lar typen stå på «Notat», skriver to linjer og trykker «Lagre». Raden står øverst, uten merket «fra Claude». Hun åpner notatet, trykker «Rediger», endrer en linje og lagrer. Raden viser «endret». Hun trykker «Slett» og bekrefter. Linjen «Notatet er slettet.» vises, og «Angre» henter notatet tilbake.

**175 – Fra referat til deloppgaver.** Maria åpner referatet igjen og trykker «Be Referenten lage deloppgaver». Skuffen lukkes, og siden ruller til «Medhjelperne på oppgaven». Et nytt kort har merket «Jobber»: «Referenten · Lag deloppgaver fra referatet · bedt om av Maria i dag». Stegene kommer ett og ett: «Leste referatet ‹Planleggingsmøte om restaurantene 28. jan.›.» «Fant 3 oppgaver med ansvarlig og frist.» Kortet får merket «Venter på deg» og viser tre forslag med avkrysning: «Lage purring til de som ikke har svart · Maria · man. 1. feb.», «Ringe Tarekjøkkenet · Alexandra · ons. 3. feb.» og «Oppdatere restaurantsiden på nettet · Marita · fre. 5. feb.». Hun trykker «Legg til valgte». Hopplenken viser «Deloppgaver 3», og tellerne i «Slik står det» følger med.

**176 – Svar og utkast fra Claude.** På kortet til Innhenteren står spørsmålet «Skal jeg lage en purring til de fire?». Så kommer svaret fra Claude. Der knappene sto, står «Besvart av Maria fra Claude: ‹Lag utkast›». Et fjerde steg kommer: «Skrev utkast til purring til 4 restauranter.» Merket blir «Ferdig». Maria trykker «Se utkastet» og kommer til sendesteget. Øverst står «Utkast lagret fra Claude av Maria, i dag kl. 11.32». Det er fire mottakere, og hovedknappen er «Send til godkjenning». Ingenting er sendt. Hun går tilbake. I «Det som har skjedd» har linjene «Maria svarte Innhenteren: ‹Lag utkast›» og «Maria lagret et utkast til purring» merket «via Claude».

**177 – En jobb bedt om fra Claude.** Maria åpner «Bestille telt» i full skjerm. Kortet til Sammenstilleren viser «Sammenstilleren · Sett sammen status · bedt om av Maria fra Claude i dag kl. 08.40», og under står «Maria skrev: ‹Kort, til møtet med Alexandra i morgen.›». Merket er «Ferdig», og de tre stegene står under «Det jeg har gjort». I «Det som har skjedd» står «Maria ga Sammenstilleren jobben ‹Sett sammen status›», med merket «via Claude». Under «Notater 2» står beslutningen om teltstørrelse og referatet fra møtet med Jippi.

**178 – «Notater» for hele grenen.** Maria velger «Notater» i grenens meny. Siden viser åtte notater i fem kolonner, med det nyeste øverst. Filtrene viser «Alle 8 · Referat 2 · Beslutning 3 · Dokument 1». Hun trykker «Beslutning» og ser tre rader. Hun åpner «Vi inviterer ikke restauranter utenfor Bergen i år», og skuffen viser «Hører til: Hele utgaven». Hun lukker, trykker «Alle» og søker på «telt». To notater står igjen. Hun trykker lenken «Bestille telt» i kolonnen «Hører til» og kommer til oppgavesiden. Tilbake på «Notater» trykker hun «Nytt notat». «Hører til» står på «Hele utgaven», og linjen under knappene sier «Alle i grenen kan lese notatet.» Hun trykker «Avbryt».

**179 – Kortet «Claude».** Maria åpner grenens «Innstillinger». Kortet «Claude» viser forklaringen, teksten med «Bergen Sjømatfestival» og «Instruksversjon: 1», og de tre nummererte linjene. Under knappen står «Sist kopiert av Maria, man. 25. jan.». Hun trykker «Kopier instruks til Claude-prosjektet». Knappen viser «Kopiert» i tre sekunder, og linjen blir «Sist kopiert av Maria, man. 1. feb.». Kortet har ingen bryter og ingen status. Bytt til Alexandra: under Administrasjon står innstillingen «Claude» ved siden av «Godkjenning», med teksten uten gren.

**180 – Gjesten og mobilen.** Bytt til Matthijs, som er gjest. På oppgavesiden finnes ikke «Notater», og hopplenken mangler. Arket viser ikke antall notater. Grenens meny har ikke «Notater», og han ser ikke kortet «Claude». På jobbkortet ser han øverste linje, men ikke «Maria skrev: …». Bytt tilbake til Maria, og vis «Sende ut invitasjon til restaurantene» på mobil. «Notater» står mellom «Medhjelperne på oppgaven» og «Dokumenter og verktøy». Et trykk på et notat åpner det i full skjerm. Siden «Notater» viser ett kort per notat.

## 13. Ikke gjør, og sjekk dette

**Ikke gjør dette**

- Ikke lag en ny prototype, en ny fil eller en ny utgave. Alt bygges inn i «Matarena-panelet v7».
- Ikke vis Claude, en samtale, et bilde av Claude eller en knapp som åpner Claude.
- Ikke bruk ordet «Assistenten» noe sted.
- Ikke gi kortet «Claude» en bryter, en status eller en linje som «Tilkoblet».
- Ikke endre, forkort eller oversett instruksteksten i kortet «Claude».
- Ikke sett merket «fra Claude» på noe som er skrevet i panelet.
- Ikke lag private notater, mapper, etiketter, deling eller kommentarer i notater.
- Ikke gi et notat en sendeknapp.
- Ikke vis det samme notatet to steder på oppgavesiden.
- Ikke la arket vokse. Det får bare tallet i linjen under kortene.
- Ikke bruk rødt eller gult i «Notater».
- Ikke lag faner på oppgavesiden. «Notater» er en del på siden, med hopplenke.
- Ikke vis «Notater», antall notater eller kortet «Claude» til en gjest.
- Ikke gjør teksten mindre enn 17 px, og ikke lag en tabell med mer enn fem kolonner.
- Ikke endre navigasjonen, fargene eller skjermer som finnes fra før, utover det som står her.

**Sjekk dette før du er ferdig**

- [ ] Alt er bygget inn i «Matarena-panelet v7», og alt fra oppfølging 16, 17 og 18 virker som før.
- [ ] Ordet «Assistenten» finnes ikke i prototypen, og Claude vises ikke noe sted.
- [ ] Oppgavesiden har åtte deler i venstre kolonne, med «Notater» som nummer seks, og to deler i høyre.
- [ ] Hopplenkene har «Notater» med tall, og tallet stemmer med antall rader.
- [ ] «Sende ut invitasjon til restaurantene» viser tre notater, og to av dem har merket «fra Claude».
- [ ] Skuffen viser hele notatet med overskrifter og punktlister, og legger seg over høyre kolonne.
- [ ] «Nytt notat», «Rediger» og «Slett» virker, og «Angre» virker etter lagring og etter sletting.
- [ ] Et notat skrevet i panelet har ikke merket «fra Claude».
- [ ] «Be Referenten lage deloppgaver» står bare på referater, og starter jobben på kortet.
- [ ] Siden «Notater» har fem kolonner, fire filtre med tall, søk, og «Nytt notat» som hovedknapp.
- [ ] Et notat for «Hele utgaven» vises på siden «Notater», og ikke på en oppgaveside.
- [ ] Kortet «Claude» viser teksten ordrett, og knappen gir «Kopiert» og «Sist kopiert av …».
- [ ] Innstillingen «Claude» står under Administrasjon, med teksten uten gren.
- [ ] Sendesteget viser «Utkast lagret fra Claude av …» øverst, og hovedknappen er som før.
- [ ] Jobbkortet viser «fra Claude», beskjeden og svaret slik del 8 sier.
- [ ] Linjer fra Claude i «Det som har skjedd» har merket «via Claude».
- [ ] Arket viser antall notater i linjen under kortene, og har ingen ny del.
- [ ] En gjest ser ikke «Notater», ikke antall notater og ikke kortet «Claude».
- [ ] En tom del viser én setning og én knapp.
- [ ] På mobil åpnes notatet i full skjerm, og siden «Notater» viser kort.
- [ ] Demomanus 171–180 kan spilles fra start til slutt.
