# Masterprompt – Oppfølging 21: Ny forespørsel, del 2 – tekst, vedlegg, SMS, frist og purring (Matarena-panelet v7)

Dec 3, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7», etter oppfølging 20. Den bygger steg 3 «Tekst» og steg 4 «Frist og purring» på siden «Ny forespørsel», og vinduet der den ansatte ser e-posten slik én mottaker får den. Skjemaet hos mottakeren kommer i oppfølging 22, og steg 5 i oppfølging 23.

## 1. Mål

Du skal bygge dette rett inn i prototypen «Matarena-panelet v7», slik den står etter oppfølging 20. Ikke lag en ny prototype, en ny fil eller en ny utgave. Endre bare det som står her.

**Sjekk først.** Siden «Ny forespørsel» med fem steg, steg 1 «Mal og spørsmål» og steg 2 «Mottakere» skal finnes fra oppfølging 20. Finnes de ikke, stopp og si fra. Ikke bygg dem på nytt.

Etter oppfølging 20 er steg 3 og steg 4 to tomme sider. Nå fylles de. Teksten i e-posten kommer ferdig utfylt fra malen, og den ansatte kan endre hvert ord. Fristen og purringene kommer også fra malen, og hver purring får sin egen dato, sitt eget klokkeslett og sin egen kommentar.

Tre nye ting:

1. **Steg 3 «Tekst»**, med emne og tekst for første e-post og for purringen, utseendet, vedleggene, signaturen og SMS.
2. **Steg 4 «Frist og purring»**, med fristen, én rad for hver purring, og hvem som får beskjed når ingen svarer.
3. **Vinduet «Forhåndsvisning»**, som viser e-posten slik én mottaker får den, på PC, på mobil og som ren tekst.

To regler styrer alt:

- **Alt er fylt ut fra malen, og alt kan endres.** En endring gjelder bare denne utsendingen. Malen endres aldri herfra.
- **Ingenting sendes til mottakerne i denne oppfølgingen.** Steg 5 er fortsatt en tom side, og siden har ingen sendeknapp.

## 2. Behold, og det som endres

**Behold**

- **Designet.** Farger, typografi, kort, knapper, merker og faner er som i v7. Bruk komponentene som finnes. Lag ingen nye farger og ingen nye typer knapper.
- **Lesbarhet.** Minst 17 px tekst, høye rader, maks fem kolonner i en tabell, én hovedknapp på hver skjerm. Rødt brukes bare for det som er forfalt. Gult brukes for det som mangler.
- **Siden «Ny forespørsel» fra oppfølging 20:** overskriftsraden, de fem stegene, linjen «Lagret som utkast kl. …», «Lukk», «Slett utkastet» og bunnlinjen med «Tilbake» og «Neste».
- **Steg 1 og steg 2,** helt som de er.
- **Fanen «Utkast»** i Forespørsler.
- **Steg 5.** Det er fortsatt en tom side med linjen «Dette steget bygges i oppfølging 23.»
- **Sendesteget fra oppfølging 17,** som åpnes fra en oppgave. Det byttes først i oppfølging 23.
- **Ingenting sendes** til eksterne uten at en ansatt trykker. **Alt kan angres.**
- **Alt fra oppfølging 16 til 20 gjelder.**
- **Språk.** Norsk bokmål, fornavn, datoer som «man. 15. feb. 2027» og klokkeslett som «kl. 09.00».

**Dette endres**

- Steg 3 og steg 4 får innhold. Linjen «Dette steget bygges i oppfølging 21.» fjernes fra begge.
- «Neste» er hovedknappen i steg 3 og steg 4. «Neste» i steg 4 åpner steg 5, som er tomt.
- Stegraden får tre nye linjer for det som mangler: «Mangler: emne», «Mangler: tekst» og «Mangler: frist».
- Et utkast som åpnes fra fanen «Utkast», kan nå stå på «Steg 3 av 5 · Tekst» og «Steg 4 av 5 · Frist og purring».

Ingenting annet fjernes eller flyttes.

## 3. Hvor det nye står

| Nytt | Hvor |
| --- | --- |
| Steg 3 «Tekst» | Siden «Ny forespørsel», der den tomme siden for steg 3 står i dag |
| Steg 4 «Frist og purring» | Siden «Ny forespørsel», der den tomme siden for steg 4 står i dag |
| Vinduet «Forhåndsvisning» | Et vindu midt på skjermen, over siden. Det åpnes fra «Forhåndsvis» i steg 3 og fra «Se e-posten» i steg 4 |
| Vinduet «SMS-en» | Et lite vindu over siden, åpnet fra «Vis SMS-en» i steg 3 |
| Skuffen «Velg fra Dokumenter» | Skuff fra høyre, over siden, som «Hent spørsmål fra en annen mal» fra oppfølging 20 |

**Grenene**

- Steg 3 og steg 4 er de samme i alle grener.
- Eksempeldataene i del 11 gjelder Bergen Sjømatfestival.
- Ingen skjerm utenfor siden «Ny forespørsel» endres.

## 4. Steg 3 «Tekst»

Steg 3 viser emnet og teksten i e-posten, ferdig utfylt fra malen. Den ansatte kan endre alt.

**Oppsettet på PC**

| Sted | Inneholder |
| --- | --- |
| Øverst i steget | Fanene «Første e-post» og «Purring» til venstre. Knappen «Forhåndsvis» til høyre |
| Venstre kolonne, om lag to tredeler | Linjen om hvor teksten kommer fra, «Emne i e-posten», «E-posttekst», de gule radene og «Signatur fra» |
| Høyre kolonne, om lag en tredel | «Overskrift», «Tekst på knappen» og «Faktaboks» (del 5) |
| Under, i hele bredden | Seksjonene «Utseende», «Vedlegg» og «SMS», i den rekkefølgen (del 5, 6 og 7) |

**Fanene**

- «Første e-post» og «Purring» har hvert sitt emne og hver sin tekst.
- En utsending har én purretekst. Alle purringene bruker den. Det som skiller purringene, er kommentaren i steg 4.
- Høyre kolonne vises bare i fanen «Første e-post». I fanen «Purring» står én stille linje der: «Purringen har overskriften ‹Påminnelse› og samme knapp som første e-post.»
- «Utseende», «Vedlegg» og «SMS» gjelder hele utsendingen og står under begge fanene.

**Feltene**

| Felt | Regel |
| --- | --- |
| «Emne i e-posten» | Må fylles ut. Feltet tar ikke imot mer enn 150 tegn |
| «E-posttekst» | Må fylles ut. Feltet er minst 14 linjer høyt, med 17 px tekst. Det tar ikke imot mer enn 10 000 tegn |

- Over «E-posttekst» står fire knapper på én rad: «Overskrift», «Fet», «Punktliste» og «Sett inn felt».
- «Overskrift» setter «## » først på linjen. «Fet» setter «\*\*» rundt de merkede ordene. «Punktliste» setter «- » først på linjen. Feltet viser merkene som de er.
- Feltene i krøllparenteser, som {fornavn}, står som vanlig tekst i feltet.

**Menyen «Sett inn felt»**

Menyen setter feltet inn der markøren står. Hver rad har feltet og én linje.

| Felt | Linje i menyen |
| --- | --- |
| {fornavn} | «Fornavnet til kontaktpersonen» |
| {aktør} | «Navnet på aktøren» |
| {utgave} | «Navnet på festivalen og året» |
| {frist} | «Fristen, skrevet helt ut» |
| {lenke} | «Lenken til skjemaet» |
| {avsender} | «Navnet på avsenderen» |
| {personlig} | «Den personlige linjen til hver mottaker» |
| {kommentar} | «Kommentaren til denne purringen». Raden vises bare i fanen «Purring» |

**Hvor teksten kommer fra**

- Over «Emne i e-posten» står linjen: «Teksten kommer fra malen ‹Invitasjon til påmelding · Restaurant/utstiller›, versjon 1. Det du endrer her, gjelder bare denne utsendingen.»
- Etter en endring står det i tillegg «Endret av Maria i dag kl. 10.34», og lenken «Tilbakestill til malens tekst».
- Lenken spør først: «Vil du bytte ut teksten din med malens tekst?» Svarene er «Ja, tilbakestill» og «Avbryt».
- Linjen og lenken gjelder fanen som er åpen. Hver fane har sin egen.
- For «Tomt skjema» sier linjen: «Utsendingen har ingen mal. Skriv emnet og teksten selv.» Feltene er da tomme.

**Knappene i steget**

- «Forhåndsvis» åpner vinduet «Forhåndsvisning» (del 9) med e-posten til fanen som er åpen.
- «Neste» er hovedknappen. Den er grå når emnet eller teksten er tom i en av fanene, med linjen «Skriv emne og tekst i begge fanene.»

## 5. «Utseende», «Overskrift», «Tekst på knappen» og «Faktaboks»

Teksten skrives én gang. Utseendet bestemmer hvordan den vises, og et bytte av utseende endrer aldri teksten.

**Seksjonen «Utseende»**

To store valg står side om side. Hvert har et lite bilde av resultatet.

| Valg | Mottakeren får |
| --- | --- |
| «Med profil» | Teksten i en ramme med logo, farger, knapp og bunntekst. Dette er valgt når steget åpnes |
| «Vanlig e-post» | Teksten som en vanlig e-post, uten logo og farger |

- Under valgene står én stille linje: «Utseendet følger profilen til Bergen Sjømatfestival.»
- Den ansatte kan bytte fram og tilbake. Teksten, feltene og vedleggene står urørt.

**De tre feltene i høyre kolonne**

| Felt | Regel | I «Med profil» | I «Vanlig e-post» |
| --- | --- | --- | --- |
| «Overskrift» | Høyst 80 tegn. Kan stå tom | En stor overskrift øverst i e-posten | Vises ikke. Emnet gjør jobben |
| «Tekst på knappen» | Høyst 30 tegn. Kommer utfylt som «Meld dere på» | En linje i teksten som bare har {lenke}, blir en knapp med denne teksten | {lenke} vises som adressen |
| «Faktaboks» | Høyst 6 rader. Hver rad har en ledetekst og en verdi | En boks med radene, under knappen | Radene står som linjer etter teksten: «Sted: Festplassen, Bergen» |

- «Tekst på knappen» vises bare når teksten har {lenke}.
- «Faktaboks» har knappen «Legg til rad». Hver rad har «Fjern». Ved seks rader er knappen grå, med linjen «Faktaboksen kan ha seks rader.»
- En verdi i faktaboksen kan ha et felt, som «Påmeldingsfrist: {frist}».
- Over de tre feltene står én stille linje: «Her hører pris, sted, frist og kontakt hjemme.»
- Er «Vanlig e-post» valgt, er feltet «Overskrift» grått, med linjen «Vises bare med profil.»

## 6. «Vedlegg», «Signatur fra» og de gule radene

**Seksjonen «Vedlegg»**

En fil som legges til her, går ut som et vanlig vedlegg til hver mottaker. Seksjonen står under «Utseende».

| Måte | Hvordan |
| --- | --- |
| Slipp | Dra én eller flere filer inn på seksjonen. Hele seksjonen lyser mens en fil holdes over den |
| «Velg fil» | Filvelgeren på maskinen |
| «Velg fra Dokumenter» | Åpner en skuff fra høyre med filene i grenen, med «Søk i dokumenter» øverst og «Legg ved» på hver rad. v7 har ingen egen skjerm «Dokumenter» i Bergen Sjømatfestival. Skuffen viser filene i tabellen i del 11, og ingen ny skjerm bygges |

Hver fil er én rad: filnavnet, størrelsen, hvem som la den til og når, og knappene «Se» og «Fjern».

- Et klikk på navnet gjør det til et felt. Navnet er det mottakeren ser. Endelsen, som «.pdf», kan ikke endres.
- Radene kan dras i rekkefølge. Rekkefølgen er den mottakeren får.
- Under radene står summen: «2 filer · 1,8 MB av 7 MB».
- «Fjern» tar filen av utsendingen. En linje nederst sier «Vedlegget er fjernet.» med «Angre».
- En fil hentet fra en lenke i «Dokumenter» har linjen «Kopi fra i dag kl. 10.40» under navnet.
- Nederst i seksjonen står bryteren «Legg ved filene i purringen også». Den er av.
- Uten filer sier seksjonen: «Ingen vedlegg. Slipp en fil her, eller velg en.»

| Grense | Verdi | Linjen som vises |
| --- | --- | --- |
| Typer | PDF, PNG, JPG, DOCX, XLSX og PPTX | «Denne filtypen kan ikke legges ved. Bruk PDF, bilde, Word, Excel eller PowerPoint.» |
| Én fil | 5 MB | «Filen er større enn 5 MB. Lagre den i lavere kvalitet og prøv igjen.» |
| Alle filene | 7 MB | «Vedleggene er til sammen større enn 7 MB.» |
| Antall | 5 | «En utsending kan ha fem vedlegg.» |

En fil som blir avvist, legges ikke til. Linjen står i gult under radene til neste fil legges til.

**«Signatur fra»**

Panelet legger signaturen under teksten i hver e-post. Den ansatte skriver den ikke selv.

- Under «E-posttekst» står velgeren «Signatur fra», med kollegene i grenen. Den kommer utfylt med den som lager utsendingen.
- Under velgeren vises signaturen slik den blir, i liten skrift: hilsenen, navnet, tittelen, telefonnummeret og e-postadressen, og under dem logoen og linjen til grenen.
- Feltet {avsender} i teksten skriver navnet på den samme kollegaen.
- Alle purringene får samme signatur som første e-post.
- Har den valgte kollegaen ikke fylt ut tittel og telefon, står det i gult under velgeren: «Ingerid har ikke fylt ut signaturen sin.» Lenken «Fyll ut» og skjermen «Min signatur» kommer i oppfølging 27. Ikke tegn lenken nå.

**De gule radene under teksten**

Panelet leser emnet, teksten, purreteksten, faktaboksen og vedleggene, og viser én gul rad for hvert funn. Radene står under «E-posttekst», under overskriften «Mangler».

| Funn | Teksten på raden | Knapp eller lenke på raden |
| --- | --- | --- |
| Hakeparenteser i emnet, teksten, purreteksten eller faktaboksen | «Teksten har felt som ikke er fylt ut: \[sted\], \[pris\].» | «Gå til teksten» og «Send likevel» |
| Hakeparenteser i teksten til en PDF som er lagt ved | «Vedlegget ‹Invitasjon utstillere 2027.pdf› har felt som ikke er fylt ut: \[PRIS\].» | «Send likevel» |
| Et felt panelet ikke kjenner | «{pris} er ikke et felt panelet kjenner.» | «Gå til teksten» |
| Utsendingen har et skjema, og teksten mangler {lenke} | «Teksten mangler {lenke}. Mottakerne får ikke påmeldingslenken.» | «Sett inn {lenke}» |
| Teksten sier «vedlagt» eller «vedlegg», og ingen fil er lagt ved | «Teksten nevner et vedlegg, men ingen fil er lagt ved.» | «Legg ved fil» og «Send likevel» |
| Teksten slutter med en hilsen | «Teksten slutter med en hilsen. Signaturen kommer i tillegg.» | «Fjern hilsenen fra teksten» |
| Teksten sier «ring meg» eller «ringe meg», og signaturen har ikke telefonnummer | «Teksten ber mottakeren ringe, og signaturen har ikke telefonnummer.» | Ingen |

- «Gå til teksten» åpner riktig fane, merker hvert funn i teksten og setter markøren på det første.
- «Fjern hilsenen fra teksten» fjerner teksten fra linjen med hilsenen og ut. Hilsener som fanges: «Vennlig hilsen», «Med vennlig hilsen», «Hilsen», «Beste hilsen» og «Mvh», i de fem siste linjene.
- «Send likevel» løfter den ene raden for denne utsendingen. Raden blir grå og sier «Sendes likevel · Maria, i dag kl. 10.41», med «Angre».
- Radene stopper ikke «Neste». De kommer igjen i steg 5.
- Uten funn vises ikke overskriften «Mangler».

## 7. Seksjonen «SMS»

En utsending kan også gå ut som en SMS med den personlige lenken til skjemaet. Seksjonen står nederst i steg 3, under «Vedlegg». SMS er av til den ansatte slår det på.

**Med bryteren av**

Seksjonen viser overskriften «SMS», bryteren «Send også på SMS» og én linje: «Skjemaet sendes bare på e-post.»

**Med bryteren på**

| Del | Hva det er |
| --- | --- |
| «SMS-tekst» | Teksten i SMS-en, ferdig utfylt fra malen. Feltet er fire linjer høyt |
| Telleren under feltet | «129 tegn · 1 SMS» |
| Linjen under telleren | «Mottakeren kan ikke svare på SMS-en. Svaret gis i skjemaet.» |
| «Send purringene på SMS også» | En avkryssing, som er av. Krysset av åpner den feltet «SMS-tekst for purring», med sin egen teller |
| «Legg til avmeldingslinje» | En avkryssing, som er av. Krysset av legger den «Ikke flere SMS? {avmelding}» sist i teksten |
| Linjen om mottakere | «Går til 22 av 30 mottakere. 8 mangler mobilnummer.», med lenken «Vis hvem» |
| «Vis SMS-en» | Åpner vinduet «SMS-en» |

**Teksten og telleren**

- Teksten er ren tekst. Den tar {fornavn}, {aktør}, {utgave}, {frist} og {lenke}. Knappen «Sett inn felt» over feltet har bare disse fem.
- Teksten må ha {lenke}. Uten den står det i gult under feltet: «SMS-teksten mangler {lenke}.»
- Telleren bruker den lengste teksten etter at feltene er fylt ut for mottakerne.
- En SMS har 160 tegn. En lengre tekst deles i deler på 153 tegn, og telleren sier «212 tegn · 2 SMS».
- Teksten kan være høyst tre deler. Feltet tar ikke imot mer.
- Et tegn utenfor vanlige bokstaver og tall, som en emoji, merkes i feltet. Under står det: «Dette tegnet deler SMS-en i flere. Bytt det ut.» Telleren regner da 70 tegn i én SMS. Bokstavene æ, ø og å er vanlige tegn.

**«Vis hvem»**

Lenken åpner en liten liste over mottakerne som ikke får SMS, med grunnen på hver rad: «Mangler mobilnummer» eller «Vil ikke ha SMS». Under listen står én linje: «En mottaker uten mobilnummer får bare e-posten.»

**Vinduet «SMS-en»**

- Vinduet viser SMS-en i mobilrammen fra v7, som én boble.
- Øverst i rammen står avsendernavnet «Matarena», der et telefonnummer ellers ville stått.
- Feltene er fylt ut for mottakeren i «Vis som», som står over rammen. {frist} er kort i en SMS: «15. feb.» {lenke} vises som en kort lenke.
- Under rammen står telleren, og linjen «SMS sendes ikke mellom kl. 20.00 og kl. 08.00. En SMS som faller der, venter til kl. 08.00.»
- Vinduet har knappen «Lukk» og ingen sendeknapp.

**Det som ikke bygges nå**

Bryteren «SMS fra panelet» for hele Matarena, grensen for måneden og «Avsendernavn på SMS» kommer i oppfølging 27. Til da er SMS slått på for Matarena i eksempeldataene.

## 8. Steg 4 «Frist og purring»

Steg 4 viser fristen og én rad for hver purring. Den ansatte kan skrive en dato og et klokkeslett i hver rad.

**Fristen**

- Øverst står «Frist», med ett felt for dato og ett for klokkeslett.
- Fristen kommer utfylt fra malen: 14 dager fram, kl. 23.59. I eksempelet er det «man. 15. feb. 2027» og «23.59».
- Fristen må fylles ut, og den kan ikke ligge i fortiden. Da står det i gult under feltet: «Fristen må ligge fram i tid.»

**Tabellen «Purringer»**

| Kolonne | Viser | Kan endres |
| --- | --- | --- |
| «Dato» | Datoen purringen går ut | Ja, skrevet eller valgt |
| «Klokkeslett» | Klokkeslettet | Ja, skrevet eller valgt |
| «I forhold til fristen» | «7 dager før», «1 dag før», «Samme dag» eller «2 dager etter» | Nei. Panelet regner det ut fra datoen |
| «Kommentar» | Lenken «Legg til kommentar», eller de første ordene i kommentaren og lenken «Endre kommentar» (del 9) | Ja |
| Uten overskrift | «Se e-posten» og «Fjern» |  |

- Radene kommer fra malen. Standardplanen gir tre: 7 dager før fristen, 1 dag før og 2 dager etter, alle kl. 09.00.
- Radene står alltid sortert etter tidspunkt.
- «Legg til purring» står under tabellen. Den legger til en rad 3 dager etter den siste, med samme klokkeslett. Uten rader legger den til én rad 3 dager før fristen, kl. 09.00.
- En utsending kan ha seks purringer. Ved seks er knappen grå, med linjen «En utsending kan ha seks purringer.»
- «Fjern» tar bort raden. En linje nederst sier «Purringen er fjernet.» med «Angre».
- Uten rader sier steget: «Ingen purringer. Panelet minner ingen på fristen.»
- Under tabellen står to stille linjer: «Purringer sendes automatisk fra post@matarena.no.» og «En purring går bare til dem som ikke har svart.»

**Å skrive dato og klokkeslett**

| Felt | Den ansatte kan skrive | Panelet viser |
| --- | --- | --- |
| Dato | «12.02.2027», «12.2» eller «12. feb» | «fre. 12. feb. 2027» |
| Klokkeslett | «14.00», «14», «1400» eller «14:00» | «14.00» |

- En dato uten år er neste slike dato.
- Hvert felt har også en velger: en kalender for datoen, og en liste med hele og halve timer for klokkeslettet.
- Kan ikke panelet lese det som er skrevet, blir teksten stående, og en gul linje sier hvordan: «Skriv datoen slik: 16.12.2026.» eller «Skriv klokkeslettet slik: 09.00.»

**Det panelet sjekker**

| Tilfelle | Det den ansatte ser | Stopper «Neste» |
| --- | --- | --- |
| To purringer har samme tidspunkt | «To purringer har samme tidspunkt.» i gult under tabellen | Ja |
| En purring ligger mer enn 90 dager etter fristen | «Purringen ligger mer enn 90 dager etter fristen.» | Ja |
| Tidspunktet for en purring har vært | Raden er gul: «Tidspunktet har vært. Purringen blir ikke sendt.» | Nei |
| Det er under ett døgn mellom to purringer | «Det er under ett døgn mellom to purringer.» | Nei |
| En purring går ut mellom kl. 20.00 og kl. 07.00 | «Purringen går ut utenom vanlig arbeidstid.» på raden | Nei |

**Når fristen flyttes**

- Endrer den ansatte «Frist» mens det finnes purrerader, spør panelet: «Fristen er flyttet 4 dager. Flytt purringene like langt?»
- Svarene er «Flytt purringene», som er hovedknappen, og «La dem stå».
- Etter svaret viser kolonnen «I forhold til fristen» de nye avstandene.

**Hvem som får beskjed når ingen svarer**

- Under tabellen står raden: «Si fra til Alexandra etter 3 purringer uten svar.» Navnet og tallet er velgere.
- En avkryssing foran raden slår den av og på. Den er på når steget åpnes.
- Velgeren for navn lister kollegene i grenen. Den kommer utfylt med koordinatoren for malen.
- Tallet går fra 1 til antall purrerader. Fjernes rader så tallet blir for høyt, følger tallet med ned, og en linje sier: «Varselet kommer nå etter 2 purringer.»

**Knappene i steget**

- «Neste» er hovedknappen. Den er grå når fristen mangler eller en sjekk stopper, med linjen «Rett det som står i gult.»
- «Neste» åpner steg 5, som fortsatt er tomt.

## 9. Kommentaren på en purring, og vinduet «Forhåndsvisning»

**Kommentaren på en rad**

Hver purring kan ha sin egen kommentar. Purreteksten er den samme for alle, og kommentaren er det som skiller dem.

- «Legg til kommentar» på en rad åpner feltet «Kommentar» under raden, med knappene «Ferdig» og «Avbryt».
- Kommentaren er ren tekst, høyst 500 tegn. Den tar de samme feltene som teksten.
- En rad med kommentar viser de første ordene i kolonnen «Kommentar», og lenken heter «Endre kommentar».
- En tom kommentar gir ingenting i e-posten.
- Under feltet står én stille linje: «Kommentaren står i en egen boks i purringen, rett etter hilsenen.»

**Vinduet «Forhåndsvisning»**

Vinduet viser hele e-posten slik én mottaker får den. Det åpnes fra «Forhåndsvis» i steg 3 og fra «Se e-posten» på en rad i steg 4. Bygg e-posten som én komponent. Den brukes igjen i steg 5 i oppfølging 23.

| Del av vinduet | Inneholder |
| --- | --- |
| Tittelen | «Forhåndsvisning · Første e-post» eller «Forhåndsvisning · Purring 3» |
| Raden øverst | «Vis som» med de fem første mottakerne, og visningene «PC», «Mobil» og «Ren tekst» |
| Linjene over e-posten | «Fra», «Svar går til», «Til» og «Emne». En purring har også «Sendes», med dato og klokkeslett |
| E-posten | Som mottakeren får den, med feltene fylt ut |
| Under e-posten | «Vedlegg», med én rad for hver fil og «Se» |
| Nederst | «Send test til meg» til venstre og «Lukk» til høyre |

- «PC» viser e-posten i en kolonne på 600 px. «Mobil» viser den i mobilrammen fra v7. «Ren tekst» viser den uten farger, logo og knapp, med lenken som en adresse.
- Uten mottakere viser «Vis som» «Eksempel», med «Kari» og «Eksempel AS», og e-posten har merket «Eksempel».
- En mottaker uten fornavn får «Hei,». En mottaker uten personlig linje får ingen tom linje der {personlig} sto.
- «Send test til meg» sender ingenting til mottakerne. En linje i vinduet sier: «Testen er sendt til maria@matarena.no. Emnet starter med \[Test\].»
- En purring med bryteren «Legg ved filene i purringen også» av viser ingen vedlegg.

**E-posten i «Med profil», ovenfra**

| Del | Første e-post | Purring |
| --- | --- | --- |
| Topp | Et bånd i grenens farge fra v7, med navnet «Bergen Sjømatfestival» der logoen skal stå, og overskriften fra feltet «Overskrift» | Det samme båndet, med overskriften «Påminnelse» |
| Kommentar | Finnes ikke | Kommentaren i en myk boks i en lys tone, rett etter «Hei Marte,». Har purreteksten {kommentar}, står boksen der |
| Tekst | Teksten, med overskrifter, fete ord og lister | Purreteksten |
| Knapp | Én knapp i grenens farge, med teksten fra «Tekst på knappen» | Den samme knappen |
| Faktaboks | Radene i en boks i en lys tone | Finnes ikke |
| Signatur | «Vennlig hilsen», navnet, tittelen, «telefon · e-post», og under dem navnet på grenen der logoen skal stå, og linjen «Bergen Sjømatfestival v/ Matarena AS · matfest.no» | Den samme |
| Bunn | Bunnteksten i liten skrift. Sist står «Vil du ikke få flere e-poster fra oss? Meld deg av her.» | Den samme |

- Én kolonne, 600 px bred, med 17 px tekst og linjehøyde 1,5. På mobil fyller den bredden.
- En del uten innhold vises ikke. Uten faktaboks er det ingen tom boks, og uten overskrift står bare navnet i toppbåndet.
- Ikke tegn en logo. Sett navnet på grenen i fet skrift der logoen skal stå. Matarena legger inn logoen selv i oppfølging 27.
- Bruk fargene grenen har i v7. Lag ingen nye.

**E-posten i «Vanlig e-post»**

- Teksten står som en vanlig e-post, uten toppbånd og farger.
- {lenke} vises som adressen. Radene i faktaboksen står som linjer etter teksten.
- Kommentaren i en purring er et eget avsnitt.
- Signaturen står under teksten, med de samme linjene. Avmeldingslinjen står sist.

## 10. Tomme tilstander, gjest og mobil

**Tomme tilstander**

| Tilfelle | Det som vises |
| --- | --- |
| Utsendingen er laget fra «Tomt skjema» | Emne og tekst er tomme. Linjen over sier «Utsendingen har ingen mal. Skriv emnet og teksten selv.» Fristen er 14 dager fram, og standardplanen gir tre purringer |
| Malen er «Påmelding · Utstillere (Checkin)» | Under «Tekst på knappen» står linjen «Knappen går til Checkin.» Seksjonen «SMS» er som ellers |
| Ingen mottakere er valgt i steg 2 | Forhåndsvisningen viser «Eksempel». Linjen om mottakere i «SMS» sier «Ingen mottakere er valgt ennå.» |
| Ingen vedlegg | «Ingen vedlegg. Slipp en fil her, eller velg en.» |
| Ingen purringer | «Ingen purringer. Panelet minner ingen på fristen.» Raden «Si fra til …» vises ikke |
| Skuffen «Velg fra Dokumenter» uten treff | «Ingen dokumenter passer.» |

**Gjesten**

En gjest har ikke knappen «Ny forespørsel» og kommer ikke inn på siden. Det er som i oppfølging 20.

**Mobil**

- Steg 3 er én kolonne: fanene, emnet, teksten, de gule radene, «Signatur fra», så «Overskrift», «Tekst på knappen» og «Faktaboks», så «Utseende», «Vedlegg» og «SMS».
- De fire knappene over teksten står på to rader. «Forhåndsvis» står under fanene, i hele bredden.
- De to valgene i «Utseende» står under hverandre.
- Vinduet «Forhåndsvisning» fyller skjermen. «Mobil» er valgt, og e-posten vises uten ramme rundt.
- I steg 4 er hver purring et kort, med datoen, klokkeslettet, «I forhold til fristen», kommentaren, «Se e-posten» og «Fjern».
- Siden kan ikke dras sideveis, og bunnlinjen med «Tilbake» og «Neste» står fast nederst.

## 11. Eksempeldata

Bruk disse dataene sammen med eksempeldataene fra oppfølging 20. Dagen er fortsatt mandag 1. februar 2027, i grenen Bergen Sjømatfestival.

**Utkastet til Maria**

Utkastet er det hun laget i demomanus 184 til 192 i oppfølging 20.

| Felt | Verdi |
| --- | --- |
| Navn | «Invitasjon til påmelding · Restaurant/utstiller · Bergen Sjømatfestival 2027» |
| Spørsmål | 12 |
| Mottakere | 30 av 50 er valgt. 3 mangler e-post, så e-posten går til 27 |
| Første mottaker i «Vis som» | Fitjar Bær, med Marte Fitjar som kontaktperson |
| Mobilnummer | 22 av de 30 har mobilnummer. 8 mangler det. Sveio Urter mangler e-post, men har mobilnummer |

Ingen mottaker har en personlig linje. Linjen med {personlig} faller da bort i forhåndsvisningen, uten en tom linje.

**Teksten fra malen «Invitasjon til påmelding · Restaurant/utstiller»**

Emnet i første e-post er «Invitasjon til {utgave}». Teksten er:

```text
Hei {fornavn},

Vi inviterer {aktør} til å være med på {utgave}.

{personlig}

Dere melder dere på og sier hva dere trenger her:
{lenke}

Fristen er {frist}.

Ta kontakt om det er noe dere lurer på.
```

Emnet i purringen er «Påminnelse: Invitasjon til {utgave}». Teksten er:

```text
Hei {fornavn},

Vi har ikke fått påmelding fra {aktør} til {utgave} ennå.

Svar her:
{lenke}

Fristen er {frist}. Si fra om dette ikke gjelder dere, så slutter vi å minne dere på det.
```

- Ingen av tekstene slutter med en hilsen. Signaturen kommer fra panelet.
- {utgave} skrives «Bergen Sjømatfestival 2027». {frist} skrives «mandag 15. februar 2027». Har fristen et annet klokkeslett enn 23.59, skrives det med: «mandag 15. februar 2027 kl. 12.00».
- «Overskrift» og «Faktaboks» er tomme når steget åpnes. «Tekst på knappen» er «Meld dere på».
- De andre malene har samme oppsett. Bytt bare ut setningen om hva utsendingen gjelder, slik at den passer navnet på malen.

**SMS-tekstene fra malen**

```text
Hei {fornavn}. Matarena har sendt deg en forespørsel om {utgave}. Svar her innen {frist}: {lenke}

Påminnelse fra Matarena: svar om {utgave} innen {frist}: {lenke}
```

Den første gir «129 tegn · 1 SMS». Den andre gir «94 tegn · 1 SMS».

**Fristen og purringene når steg 4 åpnes**

| Rad | Dato | Klokkeslett | I forhold til fristen |
| --- | --- | --- | --- |
| Frist | man. 15. feb. 2027 | 23.59 |  |
| Purring 1 | man. 8. feb. 2027 | 09.00 | 7 dager før |
| Purring 2 | søn. 14. feb. 2027 | 09.00 | 1 dag før |
| Purring 3 | ons. 17. feb. 2027 | 09.00 | 2 dager etter |

Raden under sier «Si fra til Alexandra etter 3 purringer uten svar.», og den er på.

**Avsenderen og signaturene**

- «Fra» er «Matarena AS · post@matarena.no». «Svar går til» er «post@matarena.no».
- Bunnteksten i profilen er «Bergen Sjømatfestival arrangeres av Matarena AS.»
- Linjen i signaturen er «Bergen Sjømatfestival v/ Matarena AS · matfest.no».

| Kollega | Tittel | Telefon | E-post |
| --- | --- | --- | --- |
| Maria | Prosjektleder | 55 00 00 01 | maria@matarena.no |
| Alexandra | Daglig leder | 55 00 00 02 | alexandra@matarena.no |
| Marita | Prosjektansvarlig | 55 00 00 03 | marita@matarena.no |
| Ingerid | Ikke fylt ut | Ikke fylt ut | ingerid@matarena.no |

Titlene og numrene er eksempler.

**Filene**

| Fil | Størrelse | Hvor den kommer fra |
| --- | --- | --- |
| «Invitasjon utstillere 2027.pdf» | 1,2 MB | Maria slipper den inn fra maskinen |
| «Utstillerhåndbok 2027.pdf» | 0,6 MB | «Dokumenter» i grenen |
| «Kart over Festplassen.pdf» | 0,9 MB | «Dokumenter» i grenen, som en lenke fra SharePoint |
| «Praktisk info 2027.pdf» | 0,3 MB | «Dokumenter» i grenen |
| «Standkart v7.pdf» | 6,4 MB | «Dokumenter» i grenen. Den er for stor til å legges ved |

Personene er de samme som før. Matthijs er gjest.

## 12. Tekster

Bruk tekstene ordrett. Linjene som står i del 4 til 10, gjelder også.

| Sted | Tekster |
| --- | --- |
| Fanene i steg 3 | «Første e-post», «Purring» |
| Feltene i steg 3 | «Emne i e-posten», «E-posttekst», «Signatur fra», «Overskrift», «Tekst på knappen», «Faktaboks» |
| Knappene over teksten | «Overskrift», «Fet», «Punktliste», «Sett inn felt» |
| Knappene i steg 3 | «Forhåndsvis», «Tilbakestill til malens tekst», «Ja, tilbakestill», «Avbryt», «Legg til rad», «Fjern» |
| Seksjonene | «Utseende», «Vedlegg», «SMS», og overskriften «Mangler» over de gule radene |
| «Utseende» | «Med profil», «Vanlig e-post» |
| «Vedlegg» | «Velg fil», «Velg fra Dokumenter», «Søk i dokumenter», «Legg ved», «Se», «Fjern», «Legg ved filene i purringen også» |
| De gule radene | «Gå til teksten», «Send likevel», «Sett inn {lenke}», «Legg ved fil», «Fjern hilsenen fra teksten», «Angre» |
| «SMS» | «Send også på SMS», «SMS-tekst», «Send purringene på SMS også», «SMS-tekst for purring», «Legg til avmeldingslinje», «Vis hvem», «Vis SMS-en» |
| Steg 4 | «Frist», «Purringer», «Dato», «Klokkeslett», «I forhold til fristen», «Kommentar», «Legg til purring», «Legg til kommentar», «Endre kommentar», «Se e-posten», «Fjern», «Ferdig» |
| Spørsmålet om fristen | «Flytt purringene», «La dem stå» |
| Vinduet «Forhåndsvisning» | «Vis som», «PC», «Mobil», «Ren tekst», «Fra», «Svar går til», «Til», «Emne», «Sendes», «Vedlegg», «Send test til meg», «Lukk» |
| Stegraden | «Mangler: emne», «Mangler: tekst», «Mangler: frist» |
| I forhold til fristen | «1 dag før», «7 dager før», «Samme dag», «1 dag etter», «2 dager etter» |

## 13. Demomanus

Legg manusene inn etter dem som finnes, med samme oppsett som før. Menyvalget «Demomanus 103–…» og tittelen på panelet med manusene får nummeret på det siste manuset som finnes, og linjen under tittelen får nummeret på denne oppfølgingen. Manus 199 til 209 er én fortelling som fortsetter der manus 192 sluttet. Hvert manus skal likevel kunne spilles alene fra start til slutt, med tilstanden fra de forrige satt på forhånd.

**199 – Teksten kommer fra malen.** Maria åpner fanen «Utkast» i Forespørsler i Bergen Sjømatfestival. Raden viser «Invitasjon til påmelding · Restaurant/utstiller · Bergen Sjømatfestival 2027» og «Steg 3 av 5 · Tekst». Hun trykker «Fortsett». Steg 3 åpnes med fanen «Første e-post». Linjen over feltene sier «Teksten kommer fra malen ‹Invitasjon til påmelding · Restaurant/utstiller›, versjon 1. Det du endrer her, gjelder bare denne utsendingen.» Emnet er «Invitasjon til {utgave}», og teksten starter med «Hei {fornavn},». Hun bytter setningen «Ta kontakt om det er noe dere lurer på.» med «Ring eller skriv til oss om det er noe dere lurer på.» Linjen får tillegget «Endret av Maria i dag kl. 10.34» og lenken «Tilbakestill til malens tekst». Overskriftsraden sier «Lagret som utkast kl. 10.34». Hun trykker lenken, får spørsmålet «Vil du bytte ut teksten din med malens tekst?», og trykker «Avbryt».

**200 – Felt og gule rader.** Maria skriver «Festivalen er på \[sted\].» etter «Fristen er {frist}.» Under teksten kommer overskriften «Mangler» og raden «Teksten har felt som ikke er fylt ut: \[sted\].», med «Gå til teksten» og «Send likevel». Hun trykker «Gå til teksten», og «\[sted\]» er merket. Hun skriver «Festplassen» over, og raden forsvinner. Hun skriver «{pris}» og får raden «{pris} er ikke et felt panelet kjenner.» Hun sletter det. Hun trykker «Sett inn felt». Menyen har sju rader, og hun lukker den. Nederst i teksten skriver hun «Vennlig hilsen Maria». Raden «Teksten slutter med en hilsen. Signaturen kommer i tillegg.» vises. Hun trykker «Fjern hilsenen fra teksten», og linjen er borte fra teksten.

**201 – Vedlegg.** Maria skriver «Invitasjonen ligger vedlagt.» i teksten. Raden «Teksten nevner et vedlegg, men ingen fil er lagt ved.» vises. Hun trykker «Legg ved fil», og siden ruller til «Vedlegg», som sier «Ingen vedlegg. Slipp en fil her, eller velg en.» Hun slipper «Invitasjon utstillere 2027.pdf». Raden viser navnet, «1,2 MB», «Maria · i dag kl. 10.38», «Se» og «Fjern», og summen sier «1 fil · 1,2 MB av 7 MB». Raden om vedlegg er borte. En ny gul rad sier «Vedlegget ‹Invitasjon utstillere 2027.pdf› har felt som ikke er fylt ut: \[PRIS\].» Hun trykker «Send likevel». Raden blir grå og sier «Sendes likevel · Maria, i dag kl. 10.39», med «Angre». Hun trykker «Velg fra Dokumenter», skriver «kart» i «Søk i dokumenter», og trykker «Legg ved» på «Kart over Festplassen.pdf». Raden har linjen «Kopi fra i dag kl. 10.40», og summen sier «2 filer · 2,1 MB av 7 MB». Hun prøver «Standkart v7.pdf» og får linjen «Filen er større enn 5 MB. Lagre den i lavere kvalitet og prøv igjen.» Filen legges ikke til.

**202 – Utseende, overskrift, knapp og faktaboks.** I «Utseende» er «Med profil» valgt. I høyre kolonne skriver Maria «Bli med på Bergen Sjømatfestival 2027» i «Overskrift». «Tekst på knappen» viser «Meld dere på». Hun trykker «Legg til rad» tre ganger og fyller ut «Når» med «10.–13. mars 2027», «Sted» med «Festplassen, Bergen» og «Påmeldingsfrist» med «{frist}». Hun velger «Vanlig e-post». Feltet «Overskrift» blir grått, med linjen «Vises bare med profil.» Hun velger «Med profil» igjen. Overskriften, knappeteksten, de tre radene og de to vedleggene står som før.

**203 – Forhåndsvis.** Maria trykker «Forhåndsvis». Vinduet heter «Forhåndsvisning · Første e-post», og «Vis som» står på Fitjar Bær. Over e-posten står «Fra: Matarena AS · post@matarena.no», «Svar går til: post@matarena.no», «Til: Marte Fitjar · marte@fitjarbaer.example» og «Emne: Invitasjon til Bergen Sjømatfestival 2027». E-posten har toppbåndet med «Bergen Sjømatfestival» og overskriften, så «Hei Marte,» og «Vi inviterer Fitjar Bær til å være med på Bergen Sjømatfestival 2027.» Der {lenke} sto, står knappen «Meld dere på». Teksten sier «Fristen er mandag 15. februar 2027.» Faktaboksen har tre rader, og den siste sier «Påmeldingsfrist: mandag 15. februar 2027». Under står signaturen til Maria, bunnteksten og avmeldingslinjen. Under e-posten står de to vedleggene, hvert med «Se». Hun trykker «Mobil», og e-posten vises i mobilrammen. Hun trykker «Ren tekst», og e-posten vises uten farger, med lenken som en adresse og faktaboksen som tre linjer. Hun bytter «Vis som» til Undredal Gardsysteri, og navnet og aktøren i e-posten følger med. Hun trykker «Send test til meg» og får linjen «Testen er sendt til maria@matarena.no. Emnet starter med \[Test\].» Hun trykker «Lukk».

**204 – Signatur fra.** Under teksten står «Signatur fra» med Maria valgt, og signaturen hennes under: «Vennlig hilsen», «Maria», «Prosjektleder» og «55 00 00 01 · maria@matarena.no». Hun velger Alexandra, og linjene bytter til «Alexandra», «Daglig leder» og «55 00 00 02 · alexandra@matarena.no». Hun velger Ingerid. Signaturen viser bare navnet og linjen til grenen, og under velgeren står det i gult: «Ingerid har ikke fylt ut signaturen sin.» Maria skriver «Ring meg gjerne.» i teksten og får raden «Teksten ber mottakeren ringe, og signaturen har ikke telefonnummer.» Hun velger Maria igjen, og raden forsvinner. Hun sletter setningen.

**205 – Purreteksten.** Maria åpner fanen «Purring». Emnet er «Påminnelse: Invitasjon til {utgave}», og teksten starter med «Hei {fornavn},» og «Vi har ikke fått påmelding fra {aktør} til {utgave} ennå.» Høyre kolonne viser bare linjen «Purringen har overskriften ‹Påminnelse› og samme knapp som første e-post.» «Sett inn felt» har åtte rader, og den siste er «Kommentaren til denne purringen». «Utseende», «Vedlegg» og «SMS» står under som før. Bryteren «Legg ved filene i purringen også» er av. Hun trykker «Forhåndsvis». Vinduet heter «Forhåndsvisning · Purring 1» og har linjen «Sendes: man. 8. feb. 2027 kl. 09.00». Toppbåndet har overskriften «Påminnelse». E-posten har ingen faktaboks, og ingen vedlegg står under. Hun trykker «Lukk» og åpner fanen «Første e-post» igjen.

**206 – SMS.** Nederst i steg 3 står «SMS», med bryteren «Send også på SMS» av og linjen «Skjemaet sendes bare på e-post.» Maria slår bryteren på. «SMS-tekst» kommer utfylt, og telleren sier «129 tegn · 1 SMS». Linjen under sier «Går til 22 av 30 mottakere. 8 mangler mobilnummer.» Hun trykker «Vis hvem» og ser åtte rader, hver med «Mangler mobilnummer». Hun skriver en emoji i teksten. Tegnet er merket, linjen «Dette tegnet deler SMS-en i flere. Bytt det ut.» vises, og telleren sier «130 tegn · 2 SMS». Hun sletter emojien. Hun sletter {lenke} og får «SMS-teksten mangler {lenke}.» Hun setter feltet inn igjen med «Sett inn felt», som her har fem rader. Hun krysser av «Send purringene på SMS også». Feltet «SMS-tekst for purring» åpnes, med «94 tegn · 1 SMS». Hun trykker «Vis SMS-en». Mobilrammen viser «Matarena» øverst og boblen «Hei Marte. Matarena har sendt deg en forespørsel om Bergen Sjømatfestival 2027. Svar her innen 15. feb.:» med en kort lenke etter. Under står linjen om at SMS ikke sendes mellom kl. 20.00 og kl. 08.00. Hun trykker «Lukk».

**207 – Frist og purringer.** Maria trykker «Neste». Steg 4 viser «Frist» med «man. 15. feb. 2027» og «23.59». Tabellen «Purringer» har tre rader: «man. 8. feb. 2027», «søn. 14. feb. 2027» og «ons. 17. feb. 2027», alle kl. 09.00, med «7 dager før», «1 dag før» og «2 dager etter». Under står «Purringer sendes automatisk fra post@matarena.no.» og «En purring går bare til dem som ikke har svart.» I den andre raden skriver hun «fredag» i datoen. Teksten blir stående, og en gul linje sier «Skriv datoen slik: 16.12.2026.» Hun skriver «12.2» i datoen og «14» i klokkeslettet. Raden viser «fre. 12. feb. 2027», «14.00» og «3 dager før». Hun trykker «Legg til purring». En fjerde rad kommer: «lør. 20. feb. 2027», «09.00» og «5 dager etter». Hun endrer datoen til «17.2». Under tabellen står «To purringer har samme tidspunkt.», og «Neste» er grå, med linjen «Rett det som står i gult.» Hun trykker «Fjern» på raden. Linjen «Purringen er fjernet.» med «Angre» står nederst, og tre rader står igjen.

**208 – Kommentar på en purring, og «Se e-posten».** På raden «ons. 17. feb. 2027» trykker Maria «Legg til kommentar». Feltet «Kommentar» åpnes under raden. Hun skriver «Vi har fortsatt noen ledige plasser, og holder av én til dere ut uken.» og trykker «Ferdig». Kolonnen «Kommentar» viser «Vi har fortsatt noen ledige …» og lenken «Endre kommentar». Hun trykker «Se e-posten» på raden. Vinduet heter «Forhåndsvisning · Purring 3». Over e-posten står «Sendes: ons. 17. feb. 2027 kl. 09.00» og «Emne: Påminnelse: Invitasjon til Bergen Sjømatfestival 2027». Toppbåndet har overskriften «Påminnelse». Etter «Hei Marte,» står kommentaren i en myk boks, og så purreteksten, knappen «Meld dere på» og signaturen. Hun lukker vinduet og trykker «Se e-posten» på den første raden. Den e-posten har ingen boks.

**209 – Fristen flyttes, og hvem som får beskjed.** Maria skriver «19.2» i «Frist». Feltet viser «fre. 19. feb. 2027», og panelet spør: «Fristen er flyttet 4 dager. Flytt purringene like langt?» Hun trykker «Flytt purringene». Radene viser nå «fre. 12. feb. 2027» kl. 09.00, «tir. 16. feb. 2027» kl. 14.00 og «søn. 21. feb. 2027» kl. 09.00, med «7 dager før», «3 dager før» og «2 dager etter». Kommentaren står fortsatt på den siste raden. Under tabellen står «Si fra til Alexandra etter 3 purringer uten svar.» Hun bytter navnet til Maria. Hun trykker «Fjern» på den første raden. Tallet i raden blir 2, og en linje sier «Varselet kommer nå etter 2 purringer.» Hun trykker «Angre», og raden og tallet 3 er tilbake. Hun trykker «Neste». Steg 5 viser «Se over og send» og linjen «Dette steget bygges i oppfølging 23.» Ingenting er sendt.

**210 – Gjesten og mobilen.** Bytt til Matthijs, som er gjest. Han har ikke knappen «Ny forespørsel» og ikke fanen «Utkast». Bytt tilbake til Maria, og vis panelet på mobil. Hun åpner fanen «Utkast». Raden viser «Steg 5 av 5 · Se over og send», og hun trykker «Fortsett» og så «Tilbake». I steg 4 er hver purring et kort, med datoen, klokkeslettet, «I forhold til fristen», kommentaren, «Se e-posten» og «Fjern». Hun trykker «Tilbake». Steg 3 er én kolonne, og de to valgene i «Utseende» står under hverandre. Hun trykker «Forhåndsvis». Vinduet fyller skjermen, og «Mobil» er valgt. Siden kan ikke dras sideveis, og bunnlinjen står fast nederst.

## 14. Ikke gjør, og sjekk dette

**Ikke gjør dette**

- Ikke lag en ny prototype, en ny fil eller en ny utgave. Alt bygges inn i «Matarena-panelet v7».
- Ikke endre steg 1, steg 2, overskriftsraden, stegraden eller bunnlinjen fra oppfølging 20.
- Ikke bygg steg 5 nå. Det beholder linjen «Dette steget bygges i oppfølging 23.»
- Ikke lag en sendeknapp. «Send test til meg» er den eneste knappen som sender noe, og den sender bare til den ansatte selv.
- Ikke la en endring i steg 3 eller steg 4 endre malen.
- Ikke la et bytte av utseende endre teksten, feltene eller vedleggene.
- Ikke tegn en logo, og ikke lag nye farger. Navnet på grenen står der logoen skal stå.
- Ikke la den ansatte skrive signaturen i teksten. Panelet legger den til.
- Ikke vis en fil inne i e-posten. En fil er et vedlegg.
- Ikke la panelet bytte ut en kopi av en fil av seg selv.
- Ikke la en gul rad stoppe «Neste» i steg 3.
- Ikke la kommentaren til én purring vises i en annen purring.
- Ikke ta med kommentaren i SMS-en.
- Ikke bygg «Min signatur», «Profil for e-post», «Avsender» eller bryteren «SMS fra panelet». De kommer i oppfølging 27.
- Ikke bruk ordene «KI», «agenter» eller «Assistenten».

**Sjekk dette før du er ferdig**

- Steg 3 og steg 4 har innhold, og linjen «Dette steget bygges i oppfølging 21.» finnes ikke lenger.
- Fanene «Første e-post» og «Purring» har hvert sitt emne og hver sin tekst, og begge kommer utfylt fra malen.
- «Sett inn felt» har sju rader i «Første e-post», åtte i «Purring» og fem i «SMS-tekst».
- «Tilbakestill til malens tekst» spør før den bytter teksten.
- Hver av de sju gule radene kan vises, og hver knapp på dem gjør det den sier.
- «Med profil» er valgt når steget åpnes. Et bytte til «Vanlig e-post» og tilbake endrer ingenting annet.
- «Vedlegg» tar imot en fil som slippes, viser summen, og avviser en fil over 5 MB med riktig linje.
- Forhåndsvisningen viser riktig navn, aktør og frist for mottakeren i «Vis som», i «PC», «Mobil» og «Ren tekst».
- En purring har overskriften «Påminnelse», linjen «Sendes» og sin egen kommentar i en boks.
- Signaturen i e-posten følger velgeren «Signatur fra».
- Telleren i «SMS» viser «129 tegn · 1 SMS» for teksten fra malen, og en emoji gir to SMS.
- En dato skrevet som «12.2» blir «fre. 12. feb. 2027», og et klokkeslett skrevet som «14» blir «14.00».
- Kolonnen «I forhold til fristen» regnes ut på nytt når datoen eller fristen endres.
- To purringer med samme tidspunkt gjør «Neste» grå.
- Spørsmålet «Fristen er flyttet 4 dager. Flytt purringene like langt?» kommer når fristen endres.
- Tallet i raden «Si fra til …» er aldri høyere enn antall purrerader.
- Ingen knapp i steg 3, steg 4 eller de to vinduene står uten virkning.
- Alt virker på mobil, uten at siden kan dras sideveis.
- Demomanus 199 til 210 kan spilles, hvert for seg.
