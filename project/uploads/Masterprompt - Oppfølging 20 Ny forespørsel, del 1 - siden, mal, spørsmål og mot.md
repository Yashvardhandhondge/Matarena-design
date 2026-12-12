# Masterprompt – Oppfølging 20: Ny forespørsel, del 1 – siden, mal, spørsmål og mottakere (Matarena-panelet v7)

Dec 2, 2026 · @Didrik

Lim inn hele teksten under i Claude Design, i prosjektet «Matarena-panelet v7», etter oppfølging 19. Den bytter de to gamle knappene «+ Forespørsel» og «+ Invitasjon» med én knapp, «Ny forespørsel», som åpner en egen side med fem steg. Denne oppfølgingen bygger siden, steg 1 «Mal og spørsmål» og steg 2 «Mottakere». Steg 3 og 4 kommer i oppfølging 21, skjemaet hos mottakeren i oppfølging 22, og steg 5 i oppfølging 23.

## 1. Mål

Du skal bygge dette rett inn i prototypen «Matarena-panelet v7», slik den står etter oppfølging 19. Ikke lag en ny prototype, en ny fil eller en ny utgave. Endre bare det som står her.

Matarena sender invitasjoner og forespørsler til utstillere, restauranter, samarbeidspartnere og kursholdere. I dag har prototypen to flyter for dette, og begge åpner et smalt ark fra høyre. Der er det ikke plass til en liste med førti mottakere. Nå blir det én flyt på en egen side. Den ansatte velger en mal, ser og endrer spørsmålene, og krysser av hvem som skal få utsendingen.

Tre nye ting:

1. **Siden «Ny forespørsel»**, med fem steg på én rad, en linje som viser at utkastet er lagret, og en bunnlinje med «Tilbake» og «Neste».
2. **Steg 1 «Mal og spørsmål»**, der den ansatte velger gruppe og mal, og kan endre, fjerne, legge til og flytte spørsmålene for denne ene utsendingen.
3. **Steg 2 «Mottakere»**, der hele gruppen kommer opp ferdig krysset av, og den ansatte tar ut dem som ikke skal ha utsendingen.

Fem små tillegg:

- Fanen «Utkast» i Forespørsler, der en påbegynt utsending kan åpnes igjen.
- En første utgave av forhåndsvisningen av skjemaet, bak «Se skjemaet».
- «Send invitasjon» i Aktører åpner den nye siden.
- Ordene «KI» og «agenter» byttes ut på skjermene der de står.
- Toppraden får plass på mobil, og fanen i nettleseren får riktig navn.

To regler styrer alt:

- **Alle i en valgt gruppe kommer inn krysset av.** Den ansatte tar ut. Panelet tar aldri noen ut selv, og legger aldri noen til selv.
- **Ingenting sendes i denne oppfølgingen.** Siden har ingen sendeknapp før steg 5 er bygget.

## 2. Behold, og det som endres

**Behold**

- **Designet.** Farger, typografi, kort, knapper, merker, toppmeny og faner er som i v7. Bruk komponentene som finnes. Lag ingen nye farger og ingen nye typer knapper.
- **Lesbarhet.** Minst 17 px tekst, høye rader, maks fem kolonner i en tabell, én hovedknapp på hver skjerm. Rødt brukes bare for det som er forfalt. Gult brukes for det som mangler.
- **Resten av Forespørsler:** listen, fanene «Alle», «Uten svar» og «Besvart», bryteren «Mitt» og «Hele grenen», knappen «Godkjenninger (2)» og arket godkjenneren ser.
- **Sendesteget fra oppfølging 17**, som åpnes fra en oppgave. Det byttes først i oppfølging 23.
- **Aktører**, med fanene, radene, statusene og aktørkortet. Tallene og navnene der er grunnlaget for alt i denne oppfølgingen.
- **Medhjelperne** heter Innhenteren, Sammenstilleren, Referenten og Evaluereren.
- **Ingenting sendes** til eksterne uten at en ansatt trykker. Godkjenningen fra oppfølging 17 gjelder.
- **Alt kan angres.**
- **Alt fra oppfølging 16, 17, 18 og 19 gjelder.**
- **Språk.** Norsk bokmål, fornavn, datoer som «fre. 5. feb.» og klokkeslett som «kl. 10.12».

**Dette fjernes**

- Knappene «+ Forespørsel» og «+ Invitasjon» i Forespørsler, i alle grener som har skjermen.
- Arket «Legg til forespørsel», med trinnene «Grunninfo», «Detaljer», «Innhenteren sjekker» og «Bekreft».
- Arket «Invitasjon til påmelding», med trinnene «Mottakere», «E-posten», «Frist og purreplan» og «Forløp».
- Utvalgene «Alle utstillere fra 2026», «Utstillere fra 2025 som ikke var med i 2026», «Nye i registeret siden sist» og «Velg selv», valget «Kategori», og knappen «Send til 15». De forsvinner sammen med arket.

**Dette endres**

- Forespørsler får én hovedknapp, «Ny forespørsel», og en fjerde fane, «Utkast». I en gren med andre faner enn Bergen Sjømatfestival, som Bergen Matfestival, står «Utkast» sist, og de andre fanene er som før.
- «Send invitasjon» under «Neste steg» i Aktører åpner siden «Ny forespørsel».
- Knappen «Lag forespørsel» på kortet «Innhenteren foreslår» nederst i Forespørsler åpner siden «Ny forespørsel».
- Tekstene med ordene «KI» og «agenter» byttes (del 9).
- Toppraden på mobil og tittelen på fanen i nettleseren rettes (del 9).

## 3. Hvor det nye står

Alt det nye legges inn på steder som finnes i v7.

| Nytt | Hvor i v7 |
| --- | --- |
| Knappen «Ny forespørsel» | Forespørsler, der «+ Forespørsel» og «+ Invitasjon» står i dag |
| Siden «Ny forespørsel» | En egen side under toppmenyen. Raden med grenens faner er skjult mens siden er åpen |
| Fanen «Utkast» | Forespørsler, etter fanen «Besvart» |
| Forhåndsvisningen av skjemaet | En egen side i hele skjermen, åpnet fra «Se skjemaet» |
| Skuffen «Hent spørsmål fra en annen mal» | Skuff fra høyre, over siden, som notatskuffen fra oppfølging 19 |
| «Send invitasjon» | Aktører, kolonnen «Neste steg». Knappen finnes, og åpner nå den nye siden |
| «Lag forespørsel» | Kortet «Innhenteren foreslår», nederst i Forespørsler. Knappen finnes, og åpner nå den nye siden |

**Grenene**

- Knappen «Ny forespørsel» og siden er de samme i alle grener som har skjermen Forespørsler.
- Siden leser gruppene og aktørene fra Aktører i grenen den åpnes i. Malene er de samme i alle grenene.
- Eksempeldataene i del 11 gjelder Bergen Sjømatfestival. Ett demomanus bruker One Ocean Week.
- Ingen annen skjerm i de andre grenene endres.

## 4. Siden «Ny forespørsel»

«Ny forespørsel» er en side for seg. Den er ikke et ark, ikke et vindu og ikke en skuff.

**Åpne siden**

- Et trykk på «Ny forespørsel» lager et utkast og åpner siden på steg 1.
- «Fortsett» på et utkast åpner siden på steget utkastet stoppet på.
- Siden åpnes på samme måte fra Forespørsler, fra «Send invitasjon» i Aktører og fra kortet «Innhenteren foreslår».
- Knappen «Ny forespørsel» er hovedknappen i Forespørsler. Den kan ha pluss-ikonet foran, som «+ Ny aktør» har.

**Det siden inneholder**

| Del | Inneholder |
| --- | --- |
| Toppmenyen | Som i dag, med grenen. Raden med grenens faner («Hjem», «Rom», «Arbeidsplan» og resten) er skjult mens siden er åpen |
| Overskriftsraden | «Ny forespørsel» til venstre, og navnet på utsendingen under. Til høyre står linjen «Lagret som utkast kl. 10.12», lenken «Slett utkastet» og knappen «Lukk» |
| Stegene | De fem stegene på én rad tvers over siden: «1 Mal og spørsmål», «2 Mottakere», «3 Tekst», «4 Frist og purring», «5 Se over og send» |
| Innholdet | Steget, i hele bredden opp til 1 280 px, midtstilt |
| Bunnlinjen | «Tilbake» til venstre og «Neste» til høyre. Den står fast nederst mens innholdet ruller |

**Stegene**

- Steget den ansatte står på, er markert. Et steg som er ferdig, har en hake.
- Et steg som ikke er besøkt, er grått.
- Stegene kan trykkes. Et trykk åpner steget.
- Et steg der noe mangler, har en gul prikk og én linje under navnet: «Mangler: mal» eller «Mangler: mottakere».
- Bruk utseendet fra stegraden i de to gamle arkene, og legg raden tvers over siden.

**Lagring**

- En endring lagres to sekunder etter siste tastetrykk eller klikk, og når den ansatte forlater et steg.
- Mens det lagres, sier linjen «Lagrer …». Etterpå sier den «Lagret som utkast kl. 10.12», med klokkeslettet for lagringen.
- Siden har ingen knapp som heter «Lagre».

**«Lukk» og «Slett utkastet»**

- «Lukk» går tilbake til stedet siden ble åpnet fra. Utkastet ligger under fanen «Utkast» i Forespørsler.
- «Slett utkastet» spør én gang: «Slette utkastet ‹Invitasjon til påmelding · Restaurant/utstiller · Bergen Sjømatfestival 2027›?» med «Slett» og «Avbryt».
- Etterpå sier en linje nederst på skjermen «Utkastet er slettet.» med «Angre».

**Knappene**

- «Neste» er hovedknappen i steg 1 og 2. I steg 1 vises ikke «Tilbake».
- En knapp som ikke kan brukes, er grå og har én linje under seg som sier hvorfor. «Neste» i steg 1 uten mal sier: «Velg en mal eller ‹Tomt skjema›.» «Neste» i steg 2 uten kryss sier: «Velg minst én mottaker.»
- Ingen knapp på siden står uten virkning.

**Steg 3, 4 og 5 i denne oppfølgingen**

- Stegene står i raden og kan åpnes.
- Hvert av dem er en tom side med navnet på steget og én stille linje. Steg 3 og 4 sier «Dette steget bygges i oppfølging 21.» Steg 5 sier «Dette steget bygges i oppfølging 23.»
- «Neste» i steg 2 åpner steg 3. På de tre tomme sidene har bunnlinjen bare «Tilbake».
- Siden har ingen sendeknapp.

**Fanen «Utkast» i Forespørsler**

Fanen står etter «Besvart», med tall: «Utkast 1». Hver rad er én utsending som ikke er sendt.

| Kolonne | Viser |
| --- | --- |
| «Utsending» | Navnet på utsendingen |
| «Steg» | «Steg 2 av 5 · Mottakere» |
| «Sist lagret» | «man. 18. jan. kl. 15.05» |
| «Laget av» | Fornavnet |

- Til høyre på raden står «Fortsett». Et trykk på raden gjør det samme.
- Fanen følger bryteren øverst. «Mitt» viser utkastene den ansatte har laget selv. «Hele grenen» viser alle.
- Fanen viser utsendinger. Skjermen «Utkast» i grenens meny viser utkast fra medhjelperne, og den er som før.

## 5. Steg 1 «Mal og spørsmål»

Steget har fire deler under hverandre: gruppen, malen, spørsmålene og navnet på utsendingen.

**«Hvem gjelder det?»**

- Under overskriften står én stor knapp for hver aktiv aktørgruppe, med tallet på aktører i gruppen i denne utgaven: «Utstillere 24», «Samarbeidspartnere 9», «Festivalrestauranter 20», «Kursholdere 8», «Bemanning 3», «Leverandører 5».
- Siste knapp er «Flere grupper».
- Gruppene og tallene er de samme som fanene i Aktører i grenen. Skriv ingen gruppenavn fast inn i siden.
- Én gruppe er valgt om gangen. Et trykk på en annen gruppe bytter.
- Er siden åpnet fra «Send invitasjon» på en utstiller i Aktører, er «Utstillere» valgt.

**Malene**

- Når en gruppe er valgt, vises malene for gruppen som kort, under overskriften «Maler for Utstillere».
- Under dem står overskriften «Maler for alle grupper», med malene som gjelder alle.
- Siste kort er «Tomt skjema», med linjen «Start uten mal. Du legger til spørsmålene selv.»
- «Flere grupper» viser alle malene, sortert under hver sin gruppe. En mal som gjelder to grupper, står under begge. «Invitasjon til påmelding · Restaurant/utstiller» står under Utstillere og under Festivalrestauranter.
- En gruppe uten egen mal viser linjen «Ingen egen mal for Leverandører ennå.» og malene for alle grupper. Knappen «Lag mal» kommer i oppfølging 27. Ikke lag den nå.

**Kortet**

| Del | Viser |
| --- | --- |
| Første linje | Navnet på malen, i halvfet: «Invitasjon til påmelding · Restaurant/utstiller» |
| Andre linje | Typen, antall spørsmål, hvem som har ansvaret for malen, og versjonen: «Invitasjon · 11 spørsmål · Alexandra · versjon 1» |
| Nederst | Lenken «Se skjemaet» (del 6) |

- De fire typene heter «Invitasjon», «Innhenting», «Bekreftelse» og «Undersøkelse».
- Malen «Påmelding · Utstillere (Checkin)» har ingen spørsmål. Kortet viser «Invitasjon · ingen spørsmål · Alexandra · versjon 1». Der «Se skjemaet» ellers står, står linjen «Knappen går til Checkin.»
- Hele kortet kan trykkes. Et trykk velger malen.

**Når en mal er valgt**

- De andre kortene legges bort. Det valgte kortet står igjen alene, med merket «Valgt» og lenken «Bytt mal».
- «Bytt mal» viser alle kortene igjen.
- Er spørsmålene endret, spør «Bytt mal» først: «Bytter du mal, mister du endringene i spørsmålene.» med «Bytt mal» og «Avbryt».
- Listen «Spørsmål i skjemaet» åpnes under kortet (del 6).
- Valget fyller steg 2: gruppen er slått på der, og alle i gruppen er krysset av. To unntak: Er malen valgt under «Flere grupper», eller er siden åpnet fra «Send invitasjon», er ingen type på.

**«Navn på utsendingen»**

- Feltet står nederst i steget.
- Det er fylt ut med malen og utgaven: «Invitasjon til påmelding · Restaurant/utstiller · Bergen Sjømatfestival 2027».
- For en mal for alle grupper kommer gruppen med: «Kontaktinformasjon · Utstillere · Bergen Sjømatfestival 2027». Er malen valgt under «Flere grupper», står det «Kontaktinformasjon · Bergen Sjømatfestival 2027».
- Før en mal er valgt, står det «Ny forespørsel · Bergen Sjømatfestival 2027».
- Feltet følger malen til den ansatte skriver noe selv.
- Under feltet står én stille linje: «De ansatte ser navnet i lister. Mottakeren ser det aldri.»
- Navnet vises i overskriftsraden og i fanen «Utkast».

## 6. Spørsmålene i skjemaet

Listen viser spørsmålene mottakeren får. Den ansatte kan endre dem for denne ene utsendingen. Malen endres aldri herfra.

**Over listen**

- Overskriften «Spørsmål i skjemaet», med antall: «Spørsmål i skjemaet · 11».
- Én linje: «Spørsmålene kommer fra malen ‹Invitasjon til påmelding · Restaurant/utstiller›, versjon 1. Det du endrer her, gjelder bare denne utsendingen.»
- Den som vil bruke malen som den er, trykker «Neste». Ingenting må endres.

**Raden**

Hvert spørsmål er én høy rad. Dette er ikke en tabell.

| Del av raden | Viser |
| --- | --- |
| Til venstre | Nummeret |
| Første linje | Spørsmålet, i halvfet. Etter det merket «Ny» eller «Endret», når det gjelder |
| Andre linje | Svartypen, og «Må besvares» når det gjelder: «Ett valg · Må besvares». For «Ett valg» og «Flere valg» står valgene etter: «Ja · Nei · Vet ikke ennå» |
| Tredje linje, bare på noen | «Fyller ‹Strøm› i Utstillere og behov.» |
| Til høyre | «Endre», «Fjern», og pilene «Flytt opp» og «Flytt ned» |

- Knappene på raden er stille knapper. Ingen av dem er hovedknapp.
- «Flytt opp» er grå på første rad, og «Flytt ned» er grå på siste.

**«Endre»**

«Endre» åpner raden der den står.

| Felt | Slik |
| --- | --- |
| «Spørsmål» | Én linje. Må fylles ut |
| «Hjelpetekst» | Én linje, valgfri. Den vises under spørsmålet i skjemaet |
| «Svartype» | Et valg mellom de elleve svartypene |
| «Må besvares» | En bryter |

Noen svartyper har egne felt:

| Svartype | Egne felt |
| --- | --- |
| «Ett valg» og «Flere valg» | «Valg», med ett felt for hvert valg, et kryss som tar bort valget, og «Legg til valg». Spørsmålet har minst to valg |
| «Tall» | «Enhet», valgfri: «personer» eller «minutter» |
| «Avkryssing» | «Tekst ved avkryssingen», og «Lenke», som er valgfri |
| «Fil» | «Hva slags filer», med «Bilder», «Dokumenter» og «Bilder og dokumenter». «Hvor mange», fra 1 til 5. 1 er valgt |

- Knappene er «Ferdig» og «Avbryt».
- «Ferdig» er grå til «Spørsmål» er fylt ut.

**De elleve svartypene**

| «Svartype» | Det mottakeren får |
| --- | --- |
| «Kort tekst» | Én linje |
| «Lang tekst» | Et stort felt |
| «Ja eller nei» | To knapper |
| «Ett valg» | En liste der ett valg kan velges |
| «Flere valg» | Avkryssinger |
| «Tall» | Et tall, med enheten etter når spørsmålet har en |
| «Dato» | En dato, valgt eller skrevet |
| «E-post» | En e-postadresse |
| «Telefon» | Et telefonnummer |
| «Avkryssing» | Én avkryssing med en tekst, og en lenke når den finnes: «Vi har lest vilkårene for deltakelse» |
| «Fil» | Knappen «Legg til fil» |

**Under listen**

Tre knapper står under listen. Ingen av dem er hovedknapp.

- «Legg til spørsmål» legger et tomt spørsmål sist, åpent for skriving.
- «Hent spørsmål fra en annen mal» åpner en skuff fra høyre. Den viser de andre malene, med spørsmålene under hver mal og en avkryssing foran hvert spørsmål. Knappen «Legg til valgte» legger spørsmålene sist i listen og lukker skuffen.
- «Se skjemaet» åpner forhåndsvisningen.

**Etter en endring**

- Linjen over listen sier hva som er annerledes: «Endret: 2 spørsmål lagt til, 1 fjernet.» Linjen teller det som er lagt til, fjernet og endret, og nevner bare det som ikke er null.
- Ved siden av står lenken «Tilbakestill til malen». Den spør først: «Tilbakestille spørsmålene til malen? Endringene dine forsvinner.» med «Tilbakestill» og «Avbryt».
- Et spørsmål som er lagt til, har merket «Ny». Et spørsmål som er endret, har merket «Endret».
- Etter «Fjern» sier en linje nederst på skjermen «Spørsmålet er fjernet.» med «Angre».

**Spørsmål som fyller et felt i panelet**

- To av spørsmålene i «Invitasjon til påmelding · Restaurant/utstiller» fyller et felt. De har linjen «Fyller ‹Strøm› i Utstillere og behov.» under seg, med navnet på sitt felt.
- Ordlyden og hjelpeteksten kan endres. Svartypen kan ikke endres. Feltet «Svartype» er grått, med linjen «Svartypen er låst, fordi svaret fyller et felt i panelet.»
- Spørsmålet kan fjernes. «Fjern» advarer først: «Fjerner du spørsmålet, blir ikke ‹Strøm› fylt ut fra denne forespørselen.» med «Fjern» og «Avbryt».

**Grenser**

- Et skjema kan ha 30 spørsmål. Ved 30 er «Legg til spørsmål» grå, med linjen «Et skjema kan ha 30 spørsmål.»
- Et skjema har minst ett spørsmål. Uten spørsmål er «Neste» grå, med linjen «Skjemaet må ha minst ett spørsmål.»
- «Tomt skjema» starter uten spørsmål. Linjen over listen sier da: «Du startet uten mal. Legg til spørsmålene selv.»
- Checkin-malen har ingen liste. I stedet står linjen «Denne malen har ingen spørsmål. Mottakeren melder seg på i Checkin.» «Neste» virker.

**Forhåndsvisningen av skjemaet, første utgave**

«Se skjemaet» åpner skjemaet på en egen side i hele skjermen. Siden bygges ferdig i oppfølging 22. Nå skal den vise spørsmålene slik mottakeren møter dem.

- Øverst står et gult bånd tvers over siden: «Forhåndsvisning. Ingenting lagres.» Til høyre i båndet står «Tilbake til utsendingen» og de to visningene «PC» og «Mobil».
- Under båndet står skjemaet. Øverst står grenen og utgaven, «Bergen Sjømatfestival 2027». Overskriften er navnet på malen fram til første « · »: «Invitasjon til påmelding». For «Tomt skjema» er overskriften navnet på utsendingen.
- Spørsmålene står i rekkefølgen fra listen, med nummer, hjelpetekst og feltet for svartypen. «Må besvares» står ved spørsmålene det gjelder.
- «PC» viser skjemaet i én kolonne på opptil 720 px. «Mobil» viser det i en ramme på 390 px, som mobilrammen i «Din side».
- Nederst står knappen «Send inn». Et trykk viser linjen «Dette er en forhåndsvisning. Ingenting er sendt.»
- «Tilbake til utsendingen» åpner steg 1 igjen, med alt som det var.
- «Se skjemaet» på et malkort viser spørsmålene i malen. «Se skjemaet» under listen viser spørsmålene i denne utsendingen.
- Ingen svar lagres, og ingenting sendes.

## 7. Steg 2 «Mottakere»

Steget har to deler: typene øverst, og krysslisten under. Alle i en type kommer inn krysset av.

**«Type aktør»**

- En rad med knapper, én for hver aktiv aktørgruppe, i samme rekkefølge som fanene i Aktører. Hver knapp har tallet på aktører med den rollen i utgaven: «Utstillere 24», «Samarbeidspartnere 9», «Festivalrestauranter 20», «Kursholdere 8», «Bemanning 3», «Leverandører 5».
- Flere typer kan være på samtidig. En knapp som er på, er fylt, som et valgt filter i v7.
- Gruppen fra steg 1 er på når steget åpnes.
- Når en type slås på, kommer alle aktørene av den typen inn i listen, krysset av.
- Når en type slås av, går aktørene ut av listen. En aktør som også har en type som fortsatt er på, blir stående. En aktør som er lagt til for hånd, blir stående.
- En type uten aktører i utgaven er grå og viser «0» (del 10).
- Er siden åpnet fra «Send invitasjon» i Aktører, står den aktøren i listen, krysset av, og ingen type er på.

**Krysslisten**

Alle i listen er krysset av når de kommer inn. Den ansatte tar bort krysset for dem som ikke skal ha utsendingen.

| Kolonne | Viser |
| --- | --- |
| Avkryssing | Kryss betyr at aktøren får utsendingen |
| «Aktør» | Navnet. Under navnet står typene aktøren har: «Utstiller · Festivalrestaurant · Kursholder». Merket «Lagt til for hånd» står der når det gjelder |
| «Kontaktperson» | Navnet og e-postadressen utsendingen går til. Lenken «Bytt» velger en annen kontaktperson hos aktøren. En aktør uten adresse viser «Mangler e-post» i gult, med lenken «Legg til» |
| «Status» | Statusen i utgaven, som i Aktører: «Påmeldt», «Invitert» eller «Ikke invitert». Under den, når aktøren har fått en forespørsel fra denne malen før: «Fikk denne 12. jan. · ikke svart» |

- Tabellen har disse fire kolonnene, og ikke flere.
- Radene er høye, som i de andre tabellene i v7.

**Over listen**

- Tellingen, i halvfet: «24 av 24 er valgt». Den endrer seg med hvert kryss.
- Under tellingen står én stille linje når noe avviker: «2 mangler e-post · sendes til 22». «Sendes til» er antall avkryssede aktører som har en e-postadresse.
- Knappene «Velg alle» og «Fjern alle».
- Feltet «Søk i listen» og filtrene (del 8).
- De gule linjene (del 8).

**Under listen**

- «Legg til aktør» er et søkefelt over alle aktørene i utgaven. En aktør som velges der, kommer inn i listen, krysset av, med merket «Lagt til for hånd». Slik velges én enkelt mottaker, også når ingen type er på.
- Treffene viser navnet og typene: «Lerøy · Samarbeidspartner».
- Én stille linje står nederst: «Hver mottaker får sin egen lenke uten innlogging.»

**Regler for listen**

- Én aktør, én rad, også når to av typene til aktøren er på. Aktøren får én e-post.
- En rad uten kryss blir stående på plassen sin, med grå tekst. Den kan krysses av igjen.
- Listen er sortert på navn. Et trykk på en overskrift sorterer på den kolonnen.
- «Velg alle» og «Fjern alle» gjelder radene som vises.
- Panelet tar aldri bort et kryss selv, og legger aldri en aktør i listen selv.

**«Bytt» og «Legg til»**

- «Bytt» åpner en liten liste med kontaktpersonene hos aktøren. Den som er valgt, har en hake. Valget gjelder bare denne utsendingen.
- En aktør med én kontaktperson har ikke «Bytt».
- «Legg til» på en rad med «Mangler e-post» åpner aktørkortet, slik det er i v7. Når kortet lukkes, står den ansatte i steg 2 igjen, med alt som det var.

**Et utkast som åpnes igjen**

- Kryssene er som de var.
- Har en type som er på, fått nye aktører siden utkastet sist var åpent, sier en gul linje: «3 nye utstillere er kommet til siden sist.» Knappene er «Legg dem til» og «Ikke nå».
- «Legg dem til» legger dem i listen, krysset av. «Ikke nå» skjuler linjen.
- Ingen kommer inn i listen av seg selv.

## 8. Søk, filtre, tidligere utgaver og de gule linjene

**Søk og filtre**

Kontrollene står på én rad over listen. Raden brekker til to linjer når den ikke får plass.

| Kontroll | Gjør |
| --- | --- |
| «Søk i listen» | Snevrer inn radene mens den ansatte skriver. Søket går i navnet på aktøren, navnet på kontaktpersonen og e-postadressen |
| «Vis» | «Alle», «Valgte» eller «Ikke valgte» |
| «Type» | Viser bare aktørene av én type. Filteret står der når mer enn én type er på |
| «Status» | Én eller flere statuser |
| «Sist med» | «Denne utgaven», og hver tidligere utgave som er hentet. Filteret står der når en tidligere utgave er hentet |
| «Mangler e-post» | En avkryssing. Viser radene uten adresse |
| «Har fått denne før» | En avkryssing. Viser aktørene som har fått en forespørsel fra denne malen før |
| «Nullstill filtre» | En lenke. Den vises når et filter er satt |

- Et filter snevrer inn det som vises. Det endrer aldri et kryss.
- Tellingen gjelder alltid hele listen: «24 av 24 er valgt». Med et filter satt står «Viser 18» ved siden av.
- Med et filter satt sier knappene det: «Velg de 18 som vises» og «Fjern de 18 som vises».

**«Hent også fra tidligere utgaver»**

En invitasjon går ofte til dem som var med før. Steg 2 kan hente dem, også når de ikke ligger i årets utgave ennå.

- Lenken «Hent også fra tidligere utgaver» står under raden «Type aktør». Den står der bare når malen er av typen «Invitasjon» og grenen har en tidligere utgave.
- Lenken åpner en liste med én avkryssing for hver av de tre siste tidligere utgavene. Hver linje har tallet på aktører den legger til, for typene som er på: «Sist med i 2026 · 25 utstillere», «Sist med i 2025 · 12 utstillere», «Sist med i 2024 · 7 utstillere».
- En aktør telles én gang, under den siste utgaven aktøren var med i. «Sist med i 2025» har derfor bare aktører som ikke var med i 2026. En aktør som ligger i årets utgave, står ikke i noen av linjene.
- Et kryss på en linje legger aktørene i listen, krysset av, som aktørene i en type. Tas krysset bort, går de ut av listen igjen. En aktør som er lagt til for hånd, blir stående.
- I kolonnen «Status» står «Ikke i Utgave 2027 · sist med 2026» for en slik aktør.
- Den stille linjen under tellingen nevner dem først: «25 er ikke i Utgave 2027 · 3 mangler e-post · sendes til 28».
- En gul linje sier hva som skjer ved sending (tabellen under).
- Kontaktpersonen er den som ligger på aktøren.
- Ingenting endres i Aktører nå. Aktørene kommer inn i utgaven først når utsendingen sendes, og det bygges i oppfølging 23.

**De gule linjene**

Gule linjer står over listen. Ingen av dem stopper den ansatte.

| Linje | Vises når | Knapper |
| --- | --- | --- |
| «18 er allerede påmeldt.» | Malen er en invitasjon, og avkryssede aktører har statusen «Påmeldt» | «Fjern dem», «Behold», «Vis dem» |
| «4 har en åpen forespørsel fra denne malen.» | Avkryssede aktører har fått en forespørsel fra samme mal, og har ikke svart | «Fjern dem», «Behold», «Vis dem» |
| «2 mangler e-post og får ikke e-posten.» | Avkryssede aktører har ingen adresse | «Vis dem» |
| «1 mottaker er samarbeidspartner. Malen er laget for utstillere og festivalrestauranter.» | En avkrysset aktør har ingen av gruppene malen gjelder for | «Fjern dem», «Behold» |
| «25 mottakere er ikke i Utgave 2027. De legges til som Utstillere når du sender.» | Avkryssede aktører er hentet fra en tidligere utgave | «Vis dem» |
| «3 nye utstillere er kommet til siden sist.» | Et utkast åpnes igjen, og en type som er på, har fått nye aktører | «Legg dem til», «Ikke nå» |

- «Vis dem» setter filtrene slik at bare de radene vises.
- «Fjern dem» tar bort krysset på de radene. Radene blir stående i listen.
- «Behold» skjuler linjen i dette steget.
- Tallet i linjen følger kryssene. Når ingen avkryssede aktører passer lenger, forsvinner linjen.
- Med flere typer på sier linjen om tidligere utgaver: «25 mottakere er ikke i Utgave 2027. De legges til med rollen de hadde sist.»
- Entall skrives slik: «1 er allerede påmeldt.», «1 mangler e-post og får ikke e-posten.», «1 mottaker er ikke i Utgave 2027.» Flertall for rollen skrives slik: «3 mottakere er kursholdere.»
- Linjene er gule, som det som mangler ellers i v7. Ingen av dem er røde.

## 9. Små tillegg

**«Send invitasjon» i Aktører**

- Knappen under «Neste steg» åpner siden «Ny forespørsel» på steg 1.
- Gruppen til raden er valgt i steg 1. For en utstiller er «Utstillere» valgt.
- Aktøren står i listen i steg 2, krysset av. Ingen type er på.
- Den ansatte velger malen selv. Ingenting sendes fra Aktører.

**Kortet «Innhenteren foreslår» i Forespørsler**

- Teksten på kortet blir: «Malen ‹Invitasjon til påmelding · Restaurant/utstiller› er klar for denne grenen. Du velger mottakere og ser over teksten før noe sendes.»
- «Lag forespørsel» åpner siden på steg 1, med «Utstillere» og den malen valgt.
- «Spør først» og resten av kortet er som før.

**Ordene «KI» og «agenter»**

De fire heter medhjelperne. Bytt disse tekstene:

| Sted | Står i dag | Skal stå |
| --- | --- | --- |
| Hjem, linjen om utkastet til mandagsmøtet | «Ligger i Utkast (KI).» | «Ligger i Utkast.» |
| Veiviseren for ny gren, trinn 7 | «KI-utkasttyper» | «Utkast fra medhjelperne» |
| «Slik henger det sammen», raden om Claude Team | «eksport til Drive så KI-verktøyet kan lese» | «eksport til Drive så verktøyet kan lese» |
| Nederst på skjermene | «Agenter på denne skjermen» | «Medhjelpere på denne skjermen» |
| Styrerapport | «Handlinger gjort av agenter» | «Handlinger gjort av medhjelperne» |
| Hjem, hilsenen i tre grener | «har agentene gjort 14 ting for deg», «Agentene har purret og registrert siden fredag», «Agentene følger rekruttering og rapportering» | Det samme, med «medhjelperne» og «Medhjelperne» |

- Søk etterpå gjennom all tekst som vises på skjermen etter «KI», «agent», «agenter» og «agentene», og bytt resten på samme måte.
- Navn inne i koden trenger ikke byttes.

**Toppraden på mobil**

- Ved 390 px bredde er raden med «Si fra», «Importer», «Spør medhjelperne», «Varsler» og brukermenyen 64 px for bred. Brukermenyen havner utenfor skjermen, og siden kan dras sideveis.
- Under 480 px viser «Si fra», «Importer» og «Spør medhjelperne» bare ikonet.
- Hele raden skal få plass, og ingen side skal kunne dras sideveis på mobil.

**Fanen i nettleseren**

- Tittelen på filen er «Matarena-panelet v5 – glass». Den skal være «Matarena-panelet v7».

**Menyvalget for demomanus**

- «Demomanus 103–183» blir «Demomanus 103–198».

## 10. Tomme tilstander, gjest og mobil

**Tomme tilstander**

| Sted | Tekst | Knapp |
| --- | --- | --- |
| Steg 1 før en gruppe er valgt | «Velg hvem det gjelder, så vises malene.» | Ingen |
| En gruppe uten egen mal | «Ingen egen mal for Leverandører ennå.» | Ingen |
| «Tomt skjema» uten spørsmål | «Du startet uten mal. Legg til spørsmålene selv.» | «Legg til spørsmål» |
| Checkin-malen | «Denne malen har ingen spørsmål. Mottakeren melder seg på i Checkin.» | Ingen |
| Skuffen «Hent spørsmål fra en annen mal» uten kryss | «Legg til valgte» er grå, med linjen «Velg minst ett spørsmål.» | Ingen |
| Steg 2 uten type og uten aktører | «Velg en type aktør, eller legg til aktører for hånd.» | Ingen |
| En type uten aktører, når grenen ikke har en tidligere utgave, eller malen ikke er en invitasjon | «Ingen festivalrestauranter i Utgave 2027 ennå. Legg dem til i Aktører.» «Aktører» er en lenke | Ingen |
| En type uten aktører, når malen er en invitasjon og en tidligere utgave har aktører av typen | «Ingen utstillere i Utgave 2027 ennå. 14 var med i 2026.» | «Hent dem» |
| Søk eller filter uten treff | «Ingen mottakere passer.» | «Nullstill filtre» |
| «Legg til aktør» uten treff | «Ingen aktører i utgaven heter ‹vik›.» | Ingen |
| Fanen «Utkast» uten utkast | «Ingen utkast.» | Ingen |

- En type uten aktører er grå og viser «0». Linjen står under raden «Type aktør» når typen er gruppen fra steg 1.
- «Hent dem» krysser av den siste tidligere utgaven og legger aktørene i listen, krysset av. Typen blir slått på.
- Utkastet er lagret også når listen er tom.

**Gjesten**

- En gjest har ikke knappen «Ny forespørsel», ikke fanen «Utkast» og ikke «Send invitasjon».
- En gjest kan ikke åpne siden «Ny forespørsel» eller forhåndsvisningen av skjemaet.
- En gjest ser ingen kontaktpersoner og ingen e-postadresser.

**Hvem kan hva**

| Handling | Kollega | Gjest |
| --- | --- | --- |
| Se knappen «Ny forespørsel» og fanen «Utkast» | Ja | Nei |
| Lage, endre og slette et utkast | Ja, i grener kollegaen er med i | Nei |
| Åpne forhåndsvisningen av skjemaet | Ja | Nei |
| Se kontaktpersoner og e-postadresser i listen | Ja | Nei |

**Mobil**

- Stegene blir én linje, «Steg 2 av 5 · Mottakere», som åpner listen over stegene.
- Innholdet er én kolonne. Bunnlinjen står fast nederst.
- Overskriftsraden viser «Ny forespørsel», linjen om lagring og «Lukk». «Slett utkastet» ligger nederst i steg 1.
- Knappene under «Hvem gjelder det?» og i «Type aktør» brekker over flere linjer.
- Malkortene står under hverandre.
- I spørsmålslisten står knappene under teksten på raden.
- Krysslisten blir kort, ett per aktør, med avkryssingen, navnet, kontaktpersonen og statusen.
- «Søk i listen» står over kortene. De andre filtrene ligger bak knappen «Filtre», som åpner et ark.
- Skuffen «Hent spørsmål fra en annen mal» fyller hele skjermen.
- Forhåndsvisningen viser skjemaet i hele bredden, uten ramme. «PC» og «Mobil» vises ikke.

## 11. Eksempeldata

Bruk disse dataene sammen med eksempeldataene fra oppfølging 19. Dagen er fortsatt mandag 1. februar 2027, i grenen Bergen Sjømatfestival. Aktørene, rollene, statusene og kontaktpersonene er de som ligger i Aktører i v7. Endre dem ikke.

**Gruppene i Bergen Sjømatfestival**

| Gruppe | Antall | Det som betyr noe her |
| --- | --- | --- |
| Utstillere | 24 | 18 er «Påmeldt». 4 er «Invitert»: Undredal Gardsysteri, Fitjar Bær, Kvinnherad Frukt og Tysnes Eplemost. 2 er «Ikke invitert»: Masfjorden Geit og Sveio Urter |
| Festivalrestauranter | 20 | 16 er «Påmeldt». 4 er «Invitert»: Smauet Spiseri, Tarekjøkkenet, Kråkebollen Sjømatbar og Skjellsand Bistro |
| Samarbeidspartnere | 9 | Som i Aktører. Lerøy er en av dem |
| Kursholdere | 8 | Som i Aktører |
| Bemanning | 3 | Som i Aktører |
| Leverandører | 5 | Som i Aktører. Gruppen har ingen egen mal |

- Fish Me er utstiller, festivalrestaurant og kursholder. Med «Utstillere» og «Festivalrestauranter» på samtidig har listen 43 rader, ikke 44.
- Tre aktører mangler e-postadresse, som i v7: Masfjorden Geit, Sveio Urter og Tarekjøkkenet.

**Kontaktpersonene**

- Bruk kontaktpersonen som ligger på aktøren i v7.
- E-postadressen lages av fornavnet og navnet på aktøren, med «.example» til slutt: «ella@fitjarbaer.example». Bruk små bokstaver og ingen mellomrom, og skriv æ, ø og å som ae, o og a.
- Fitjar Bær har to kontaktpersoner: den som ligger der fra før, og Marte Fitjar, «marte@fitjarbaer.example».

**Malene**

Malene er de samme i alle grenene.

| Mal | Gjelder for | Type | Spørsmål | Ansvarlig | Versjon |
| --- | --- | --- | --- | --- | --- |
| «Kontaktinformasjon» | Alle grupper | Innhenting | 4 | Ingerid | 2 |
| «Leverandørinfo» | Alle grupper | Innhenting | 4 | Marita | 1 |
| «Invitasjon til påmelding · Restaurant/utstiller» | Utstillere og Festivalrestauranter | Invitasjon | 11 | Alexandra | 1 |
| «Invitasjon til påmelding · Partner» | Samarbeidspartnere | Invitasjon | 9 | Alexandra | 1 |
| «Påmelding · Utstillere (Checkin)» | Utstillere | Invitasjon | Ingen | Alexandra | 1 |
| «Kurs og aktiviteter · Kursholdere» | Kursholdere | Invitasjon | 10 | Alexandra | 1 |
| «Vakter · Bemanning» | Bemanning | Innhenting | 6 | Alexandra | 1 |

Dette er eksempeldata, ikke en skjerm. De fire første malene ligger i panelet i dag, og de tre siste er nye. «Tomt skjema» er ikke en mal. Kortet står sist.

**Spørsmålene i «Invitasjon til påmelding · Restaurant/utstiller»**

| Nr. | Spørsmål | Svartype | Må besvares | Fyller |
| --- | --- | --- | --- | --- |
| 1 | «Blir dere med?» | Ett valg: «Ja», «Nei», «Vet ikke ennå» | Ja |  |
| 2 | «Navn på bedriften» | Kort tekst | Ja |  |
| 3 | «Kontaktperson» | Kort tekst | Ja |  |
| 4 | «E-post» | E-post | Ja |  |
| 5 | «Telefon» | Telefon | Nei |  |
| 6 | «Kommer dere som» | Ett valg: «Utstiller», «Festivalrestaurant» | Ja |  |
| 7 | «Hva vil dere servere eller vise fram?» | Lang tekst | Ja |  |
| 8 | «Hva slags plass trenger dere?» | Ett valg: «Bod 3 × 3 m», «Bod 3 × 6 m», «Egen vogn eller bil», «Bord inne i teltet» | Nei | «Standtype» |
| 9 | «Trenger dere strøm?» | Ett valg: «Nei», «Ja, en vanlig stikkontakt», «Ja, mer enn en vanlig stikkontakt» | Ja | «Strøm» |
| 10 | «Noe mer vi bør vite?» | Lang tekst | Nei |  |
| 11 | «Vi har lest vilkårene for deltakelse» | Avkryssing, med en lenke til vilkårene | Ja |  |

De to spørsmålene med noe i kolonnen «Fyller» har linjen «Fyller ‹Standtype› i Utstillere og behov.», med sitt felt.

**Spørsmålene i «Invitasjon til påmelding · Partner»**

| Nr. | Spørsmål | Svartype | Må besvares |
| --- | --- | --- | --- |
| 1 | «Blir dere med?» | Ett valg: «Ja», «Nei», «Vet ikke ennå» | Ja |
| 2 | «Navn på bedriften» | Kort tekst | Ja |
| 3 | «Kontaktperson» | Kort tekst | Ja |
| 4 | «E-post» | E-post | Ja |
| 5 | «Telefon» | Telefon | Nei |
| 6 | «Hva ønsker dere å bidra med?» | Lang tekst | Ja |
| 7 | «Hvordan vil dere være synlige?» | Lang tekst | Nei |
| 8 | «Logo (helst SVG eller PNG)» | Fil: «Bilder», 1 fil | Nei |
| 9 | «Noe mer vi bør vite?» | Lang tekst | Nei |

**Spørsmålene i «Kurs og aktiviteter · Kursholdere»**

| Nr. | Spørsmål | Svartype | Må besvares |
| --- | --- | --- | --- |
| 1 | «Kan du holde kurs eller aktivitet på festivalen i år?» | Ett valg: «Ja», «Nei», «Vet ikke ennå» | Ja |
| 2 | «Hva heter kurset eller aktiviteten?» | Kort tekst | Ja |
| 3 | «Beskriv det med to eller tre setninger, slik det kan stå i programmet» | Lang tekst | Ja |
| 4 | «Hvilke dager passer?» | Flere valg: «Onsdag 10. mars», «Torsdag 11. mars», «Fredag 12. mars», «Lørdag 13. mars» | Ja |
| 5 | «Hvor lenge varer det?» | Tall, med enheten «minutter» | Nei |
| 6 | «Hvor mange kan delta?» | Tall, med enheten «personer» | Nei |
| 7 | «Hvilke råvarer trenger du, og hvor mye?» Hjelpetekst: «Skriv én råvare på hver linje, med mengde.» | Lang tekst | Nei |
| 8 | «Tar du med råvarer selv?» | Ja eller nei | Nei |
| 9 | «Hvilket utstyr trenger du fra oss?» | Lang tekst | Nei |
| 10 | «Hvilke allergener er det i det du lager?» | Kort tekst | Nei |

**Spørsmålene i «Vakter · Bemanning»**

| Nr. | Spørsmål | Svartype | Må besvares |
| --- | --- | --- | --- |
| 1 | «Kan dere stille opp på festivalen i år?» | Ett valg: «Ja», «Nei», «Vet ikke ennå» | Ja |
| 2 | «Hvilke dager kan dere jobbe?» | Flere valg: «Rigg før festivalen», «Onsdag 10. mars», «Torsdag 11. mars», «Fredag 12. mars», «Lørdag 13. mars», «Rydding etter festivalen» | Ja |
| 3 | «Hvor mange personer stiller dere med?» | Tall, med enheten «personer» | Ja |
| 4 | «Hvilke oppgaver passer best?» | Flere valg: «Rigg og rydding», «Servering», «Billetter og inngang», «Kurs og kjøkken», «Vakthold», «Annet» | Nei |
| 5 | «Hvem er kontaktperson på dagen, og hvilket mobilnummer har hun eller han?» | Kort tekst | Ja |
| 6 | «Er det noe vi bør vite?» | Lang tekst | Nei |

Spørsmål 3 har linjen «Fyller ‹Antall mannskap› på aktøren.»

**Spørsmålene i de to malene for alle grupper**

| Mal | Nr. | Spørsmål | Svartype | Må besvares |
| --- | --- | --- | --- | --- |
| «Kontaktinformasjon» | 1 | «Kontaktperson» | Kort tekst | Ja |
| «Kontaktinformasjon» | 2 | «E-post» | E-post | Ja |
| «Kontaktinformasjon» | 3 | «Telefon» | Telefon | Nei |
| «Kontaktinformasjon» | 4 | «Noe mer vi bør vite?» | Lang tekst | Nei |
| «Leverandørinfo» | 1 | «Kontaktperson» | Kort tekst | Ja |
| «Leverandørinfo» | 2 | «Når kan dere levere?» | Dato | Nei |
| «Leverandørinfo» | 3 | «Hva leverer dere?» | Lang tekst | Ja |
| «Leverandørinfo» | 4 | «Fakturaadresse» | Kort tekst | Ja |

**Tidligere utgaver av Bergen Sjømatfestival**

| Utgave | Linjen i listen | Aktørene |
| --- | --- | --- |
| 2026 | «Sist med i 2026 · 25 utstillere» | De 25 under |
| 2025 | «Sist med i 2025 · 12 utstillere» | Lag tolv aktører i samme stil |
| 2024 | «Sist med i 2024 · 7 utstillere» | Lag sju aktører i samme stil |

- De 25 fra 2026 er: Bekkjarvik Røykeri, Fedje Fisk, Solund Sjømat, Os Østers, Glesvær Røykelaks, Telavåg Krabbe, Hernar Hummer, Blomvåg Klippfisk, Kalvåg Tørrfisk, Florø Sild, Bulandet Fiskekaker, Manger Makrell, Øygarden Tare, Gulen Kveite, Korsfjord Kamskjell, Lindås Lam, Modalen Ost, Eksingedalen Mjøl, Samnanger Honning, Kvam Sider, Ulvik Frukt, Jondal Saft, Etne Bakeri, Stord Sjokolade og Austrheim Urter.
- Hernar Hummer mangler e-postadresse. De andre har én kontaktperson hver, med navn og adresse laget på samme måte som over.
- Ingen av dem ligger i Aktører i Utgave 2027, og ingen av dem legges dit i denne oppfølgingen.
- De tidligere utgavene har bare utstillere å hente. Er en annen type på alene, er linjene grå og viser «Sist med i 2026 · ingen å hente».

**Utsendingen som er sendt før**

- «Påmelding · Utstillere (Checkin)» ble sendt tirsdag 12. januar til 21 utstillere.
- 17 av dem er påmeldt. Kolonnen «Status» viser «Fikk denne 12. jan. · svart» under «Påmeldt».
- 4 har ikke svart: Undredal Gardsysteri, Fitjar Bær, Kvinnherad Frukt og Tysnes Eplemost. Kolonnen viser «Fikk denne 12. jan. · ikke svart» under «Invitert».
- Kystkultur Vest meldte seg på selv i Checkin, og har ikke fått den. Masfjorden Geit og Sveio Urter er ikke invitert.
- Linjene «Fikk denne …» vises bare når malen i steg 1 er «Påmelding · Utstillere (Checkin)».
- Listen i Forespørsler endres ikke nå.

**Utkastet som ligger der fra før**

| Felt | Verdi |
| --- | --- |
| Navn | «Kontaktinformasjon · Utstillere · Bergen Sjømatfestival 2027» |
| Mal | «Kontaktinformasjon», uten endringer i spørsmålene |
| Laget av | Ingerid |
| Sist lagret | man. 18. jan. kl. 15.05 |
| Steg | «Steg 2 av 5 · Mottakere» |
| Mottakere | «Utstillere» er på. 21 av 21 er valgt |

- Tre utstillere er kommet til siden: Kystkultur Vest, Masfjorden Geit og Sveio Urter. De står ikke i listen før Ingerid trykker «Legg dem til».

**One Ocean Week**

- Gruppene er de som står i Aktører i grenen: «Utstillere 0», «Samarbeidspartnere 4», «Festivalrestauranter 0», «Kursholdere 0» og «Bemanning 0».
- Grenen har én tidligere utgave, 2026, med 14 utstillere. Lag fjorten aktører med navn som passer en havuke, hver med én kontaktperson og én adresse.
- Linjen i listen er «Sist med i 2026 · 14 utstillere».

**Oslo Sjømatfestival**

- Grenen har ingen tidligere utgave. Velges «Festivalrestauranter 0» der, sier linjen «Ingen festivalrestauranter i Utgave 2027 ennå. Legg dem til i Aktører.»

Personene er de samme som før. Matthijs er gjest.

## 12. Tekster

Bruk disse tekstene ordrett.

| Sted | Tekst |
| --- | --- |
| Hovedknappen i Forespørsler | «Ny forespørsel» |
| Fanene i Forespørsler | «Alle», «Uten svar», «Besvart», «Utkast» |
| Kolonnene i fanen «Utkast» | «Utsending», «Steg», «Sist lagret», «Laget av» |
| Knappen på et utkast | «Fortsett» |
| Overskriften på siden | «Ny forespørsel» |
| Linjen om lagring | «Lagrer …», og «Lagret som utkast kl. 10.12» |
| Til høyre i overskriftsraden | «Slett utkastet», «Lukk» |
| Stegene | «Mal og spørsmål», «Mottakere», «Tekst», «Frist og purring», «Se over og send» |
| Et steg der noe mangler | «Mangler: mal», «Mangler: mottakere» |
| Bunnlinjen | «Tilbake», «Neste» |
| Under «Neste» når den er grå i steg 1 | «Velg en mal eller ‹Tomt skjema›.», eller «Skjemaet må ha minst ett spørsmål.» |
| Under «Neste» når den er grå i steg 2 | «Velg minst én mottaker.» |
| Før et utkast slettes | «Slette utkastet ‹Invitasjon til påmelding · Restaurant/utstiller · Bergen Sjømatfestival 2027›?» med «Slett» og «Avbryt» |
| Etter at et utkast er slettet | «Utkastet er slettet.» med «Angre» |
| Steg 3 og 4 | «Dette steget bygges i oppfølging 21.» |
| Steg 5 | «Dette steget bygges i oppfølging 23.» |
| Overskriften i steg 1 | «Hvem gjelder det?» |
| Siste gruppeknapp | «Flere grupper» |
| Overskriftene over kortene | «Maler for Utstillere», «Maler for alle grupper» |
| Typene på kortet | «Invitasjon», «Innhenting», «Bekreftelse», «Undersøkelse» |
| Lenken på kortet | «Se skjemaet» |
| Kortet for Checkin-malen | «Knappen går til Checkin.» |
| Det siste kortet | «Tomt skjema», og «Start uten mal. Du legger til spørsmålene selv.» |
| Det valgte kortet | «Valgt», «Bytt mal» |
| Før malen byttes | «Bytter du mal, mister du endringene i spørsmålene.» med «Bytt mal» og «Avbryt» |
| Overskriften over listen | «Spørsmål i skjemaet» |
| Linjen over listen | «Spørsmålene kommer fra malen ‹Invitasjon til påmelding · Restaurant/utstiller›, versjon 1. Det du endrer her, gjelder bare denne utsendingen.» |
| Linjen etter en endring | «Endret: 2 spørsmål lagt til, 1 fjernet.», og lenken «Tilbakestill til malen» |
| Før tilbakestilling | «Tilbakestille spørsmålene til malen? Endringene dine forsvinner.» med «Tilbakestill» og «Avbryt» |
| Knappene på raden | «Endre», «Fjern», «Flytt opp», «Flytt ned» |
| Merkene på raden | «Ny», «Endret», «Må besvares» |
| Feltene i «Endre» | «Spørsmål», «Hjelpetekst», «Svartype», «Må besvares» |
| Feltene for noen svartyper | «Valg», «Legg til valg», «Enhet», «Tekst ved avkryssingen», «Lenke», «Hva slags filer», «Hvor mange» |
| Valgene for filer | «Bilder», «Dokumenter», «Bilder og dokumenter» |
| Knappene i «Endre» | «Ferdig», «Avbryt» |
| Svartypene | «Kort tekst», «Lang tekst», «Ja eller nei», «Ett valg», «Flere valg», «Tall», «Dato», «E-post», «Telefon», «Avkryssing», «Fil» |
| Spørsmål som fyller et felt | «Fyller ‹Strøm› i Utstillere og behov.», og «Svartypen er låst, fordi svaret fyller et felt i panelet.» |
| Før et slikt spørsmål fjernes | «Fjerner du spørsmålet, blir ikke ‹Strøm› fylt ut fra denne forespørselen.» med «Fjern» og «Avbryt» |
| Etter «Fjern» | «Spørsmålet er fjernet.» med «Angre» |
| Knappene under listen | «Legg til spørsmål», «Hent spørsmål fra en annen mal», «Se skjemaet» |
| Skuffen | «Hent spørsmål fra en annen mal», «Legg til valgte», «Velg minst ett spørsmål.» |
| Grensen for spørsmål | «Et skjema kan ha 30 spørsmål.» |
| Navnet | «Navn på utsendingen», og «De ansatte ser navnet i lister. Mottakeren ser det aldri.» |
| Forhåndsvisningen | «Forhåndsvisning. Ingenting lagres.», «Tilbake til utsendingen», «PC», «Mobil», «Legg til fil», «Send inn», «Dette er en forhåndsvisning. Ingenting er sendt.» |
| Raden med typer | «Type aktør» |
| Under raden med typer | «Hent også fra tidligere utgaver», «Sist med i 2026 · 25 utstillere», «Sist med i 2026 · ingen å hente» |
| Tellingen | «24 av 24 er valgt», og «Viser 18» når et filter er satt |
| Den stille linjen under tellingen | «25 er ikke i Utgave 2027 · 3 mangler e-post · sendes til 28». Bare delene som gjelder, vises |
| Knappene over listen | «Velg alle», «Fjern alle», «Velg de 18 som vises», «Fjern de 18 som vises» |
| Kolonnene | «Aktør», «Kontaktperson», «Status» |
| I kolonnen «Aktør» | «Lagt til for hånd» |
| I kolonnen «Kontaktperson» | «Bytt», «Mangler e-post», «Legg til» |
| I kolonnen «Status» | «Påmeldt», «Invitert», «Ikke invitert», «Fikk denne 12. jan. · ikke svart», «Fikk denne 12. jan. · svart», «Ikke i Utgave 2027 · sist med 2026» |
| Søk og filtre | «Søk i listen», «Vis», «Alle», «Valgte», «Ikke valgte», «Type», «Status», «Sist med», «Denne utgaven», «Mangler e-post», «Har fått denne før», «Nullstill filtre» |
| Knappen for filtrene på mobil | «Filtre» |
| Under listen | «Legg til aktør», og «Hver mottaker får sin egen lenke uten innlogging.» |
| Knappene på de gule linjene | «Fjern dem», «Behold», «Vis dem», «Legg dem til», «Ikke nå», «Hent dem» |
| Kortet «Innhenteren foreslår» | «Malen ‹Invitasjon til påmelding · Restaurant/utstiller› er klar for denne grenen. Du velger mottakere og ser over teksten før noe sendes.» |

De gule linjene står i del 8. De tomme tilstandene står i del 10.

**Ord på skjermen.** Bruk: forespørsel, utsending, utkast, mal, spørsmål, svartype, mottaker, aktør, type aktør, kontaktperson, utgave, valgt, medhjelperne. Bruk ikke: Assistenten, KI, agent, kampanje, segment, målgruppe, veiviser, skjemabygger, CSV, MCP, API, token, logg.

## 13. Demomanus

Legg manusene inn etter dem som finnes, med samme oppsett som før. Manus 184 til 192 er én fortelling, der hvert manus starter der det forrige sluttet. Hvert manus skal likevel kunne spilles alene fra start til slutt, med tilstanden fra de forrige satt på forhånd.

**184 – Én knapp, og en egen side.** Maria åpner Forespørsler i Bergen Sjømatfestival. Øverst står «Godkjenninger (2)» og hovedknappen «Ny forespørsel». Knappene «+ Forespørsel» og «+ Invitasjon» finnes ikke lenger. Fanene er «Alle», «Uten svar», «Besvart» og «Utkast». Hun trykker «Ny forespørsel». Siden åpnes i hele bredden, og raden med grenens faner er borte. Overskriftsraden viser «Ny forespørsel», navnet «Ny forespørsel · Bergen Sjømatfestival 2027» og linjen «Lagret som utkast kl. 10.12». De fem stegene står på én rad. «1 Mal og spørsmål» er markert, og de fire andre er grå. «Neste» er grå, med linjen «Velg en mal eller ‹Tomt skjema›.»

**185 – Gruppe og mal.** Under «Hvem gjelder det?» står sju knapper: seks grupper med tall, og «Flere grupper». Maria trykker «Leverandører 5». Linjen «Ingen egen mal for Leverandører ennå.» vises, og under den står «Kontaktinformasjon», «Leverandørinfo» og «Tomt skjema». Hun trykker «Utstillere 24». Under «Maler for Utstillere» står to kort. Kortet «Påmelding · Utstillere (Checkin)» viser «Invitasjon · ingen spørsmål · Alexandra · versjon 1» og «Knappen går til Checkin.» Hun trykker kortet «Invitasjon til påmelding · Restaurant/utstiller». De andre kortene legges bort, og kortet får merket «Valgt» og lenken «Bytt mal». Listen «Spørsmål i skjemaet · 11» åpnes under. Nederst står «Navn på utsendingen» med «Invitasjon til påmelding · Restaurant/utstiller · Bergen Sjømatfestival 2027», og det samme navnet står i overskriftsraden. «Neste» kan trykkes.

**186 – Spørsmålene endres for én utsending.** Over listen står «Spørsmålene kommer fra malen ‹Invitasjon til påmelding · Restaurant/utstiller›, versjon 1. Det du endrer her, gjelder bare denne utsendingen.» Spørsmål 9, «Trenger dere strøm?», har linjen «Fyller ‹Strøm› i Utstillere og behov.» Maria trykker «Endre» på det. «Svartype» er grå, med linjen «Svartypen er låst, fordi svaret fyller et felt i panelet.» Hun trykker «Avbryt». Hun trykker «Fjern» på spørsmål 8, «Hva slags plass trenger dere?», og panelet advarer: «Fjerner du spørsmålet, blir ikke ‹Standtype› fylt ut fra denne forespørselen.» Hun trykker «Avbryt». Alle mottakerne er utstillere, så hun trykker «Fjern» på spørsmål 6, «Kommer dere som». Det forsvinner uten advarsel, og linjen «Spørsmålet er fjernet.» med «Angre» står nederst. Hun trykker «Legg til spørsmål», skriver «Har dere en logo vi kan bruke i programmet?», velger svartypen «Fil» og «Bilder», lar «Hvor mange» stå på 1, og trykker «Ferdig». Raden har merket «Ny». Hun trykker «Flytt opp» to ganger. Hun trykker «Hent spørsmål fra en annen mal», krysser av «Fakturaadresse» under «Leverandørinfo», og trykker «Legg til valgte». Overskriften viser «Spørsmål i skjemaet · 12». Linjen over listen sier «Endret: 2 spørsmål lagt til, 1 fjernet.», med «Tilbakestill til malen» ved siden av.

**187 – Se skjemaet.** Maria trykker «Se skjemaet» under listen. Skjemaet åpnes på en egen side. Øverst står det gule båndet «Forhåndsvisning. Ingenting lagres.», med «Tilbake til utsendingen», «PC» og «Mobil». Skjemaet viser «Bergen Sjømatfestival 2027», overskriften «Invitasjon til påmelding» og tolv spørsmål, i samme rekkefølge som i listen. Spørsmålet om logo har knappen «Legg til fil». Hun trykker «Mobil», og skjemaet vises i en ramme på 390 px. Hun trykker «Send inn» og får linjen «Dette er en forhåndsvisning. Ingenting er sendt.» Hun trykker «Tilbake til utsendingen» og står i steg 1, med de tolv spørsmålene som før.

**188 – Lukk, og fortsett senere.** Maria trykker «Lukk» og kommer tilbake til Forespørsler. Bryteren står på «Mitt», og fanen viser «Utkast 1». Raden viser «Invitasjon til påmelding · Restaurant/utstiller · Bergen Sjømatfestival 2027», «Steg 1 av 5 · Mal og spørsmål», «i dag kl. 10.21» og «Maria». Hun trykker «Hele grenen». Fanen viser «Utkast 2», og utkastet til Ingerid står under. Hun trykker «Mitt» igjen, og så «Fortsett» på sitt eget utkast. Siden åpnes på steg 1, med de tolv spørsmålene. Hun trykker «Slett utkastet», får spørsmålet «Slette utkastet ‹Invitasjon til påmelding · Restaurant/utstiller · Bergen Sjømatfestival 2027›?», og trykker «Avbryt».

**189 – Alle er krysset av.** Maria trykker «Neste». I steg 2 er «Utstillere 24» slått på i raden «Type aktør». Listen har 24 rader, og alle er krysset av. Tellingen sier «24 av 24 er valgt», og under står «2 mangler e-post · sendes til 22». To gule linjer står over listen: «18 er allerede påmeldt.» og «2 mangler e-post og får ikke e-posten.» Hun tar bort krysset på Haugen Gardsmat. Raden blir grå og står på plassen sin. Tellingen sier «23 av 24 er valgt», og den gule linjen sier «17 er allerede påmeldt.» Hun krysser av raden igjen. Hun trykker «Fjern alle». Tellingen sier «0 av 24 er valgt», og «Neste» er grå, med linjen «Velg minst én mottaker.» Hun trykker «Velg alle», og tellingen sier «24 av 24 er valgt».

**190 – Ta ut dem som er påmeldt.** Maria trykker «Vis dem» på linjen «18 er allerede påmeldt.» Filteret «Status» står på «Påmeldt», og «Viser 18» står ved tellingen. Knappene heter nå «Velg de 18 som vises» og «Fjern de 18 som vises». Hun trykker «Fjern de 18 som vises», og så «Nullstill filtre». Tellingen sier «6 av 24 er valgt», og under står «2 mangler e-post · sendes til 4». Linjen om påmeldte er borte. De 18 står fortsatt i listen, i grått. Hun skriver «røyk» i «Søk i listen». To rader vises, Vestkyst Røykeri og Bømlo Røykeri, og «Viser 2» står ved tellingen. Ingen kryss er endret. Hun tømmer søket og setter «Vis» til «Valgte». Seks rader vises: Undredal Gardsysteri, Fitjar Bær, Kvinnherad Frukt, Tysnes Eplemost, Masfjorden Geit og Sveio Urter.

**191 – Hent dem som var med i fjor.** Maria trykker «Nullstill filtre», og så «Hent også fra tidligere utgaver». Tre linjer vises: «Sist med i 2026 · 25 utstillere», «Sist med i 2025 · 12 utstillere» og «Sist med i 2024 · 7 utstillere». Hun krysser av den første. 25 rader kommer inn i listen, krysset av, med «Ikke i Utgave 2027 · sist med 2026» i kolonnen «Status». Tellingen sier «31 av 49 er valgt», og under står «25 er ikke i Utgave 2027 · 3 mangler e-post · sendes til 28». En gul linje sier «25 mottakere er ikke i Utgave 2027. De legges til som Utstillere når du sender.» Hun setter filteret «Sist med» til «2026», og «Viser 25» står ved tellingen. Hun tar bort krysset på Fedje Fisk og Kalvåg Tørrfisk. Tellingen sier «29 av 49 er valgt», og den gule linjen sier «23 mottakere er ikke i Utgave 2027. De legges til som Utstillere når du sender.» Hun trykker «Nullstill filtre». Hun krysser av «Sist med i 2025 · 12 utstillere», og tellingen sier «41 av 61 er valgt». Hun tar krysset bort igjen. De tolv går ut av listen, og tellingen sier «29 av 49 er valgt». I Aktører står det fortsatt «Utstillere 24».

**192 – Én aktør til, og en annen kontaktperson.** Maria skriver «ler» i «Legg til aktør» og velger «Lerøy · Samarbeidspartner». Raden kommer inn, krysset av, med merket «Lagt til for hånd». Tellingen sier «30 av 50 er valgt». En gul linje sier «1 mottaker er samarbeidspartner. Malen er laget for utstillere og festivalrestauranter.» Hun trykker «Behold», og linjen forsvinner. På raden til Fitjar Bær trykker hun «Bytt» og velger Marte Fitjar. Raden viser «Marte Fitjar» og «marte@fitjarbaer.example». På raden til Sveio Urter står «Mangler e-post» i gult. Hun trykker «Legg til», og aktørkortet åpnes. Hun lukker det og står i steg 2, med alt som før. Hun trykker «Neste». Steg 3 viser «Tekst» og linjen «Dette steget bygges i oppfølging 21.» Bunnlinjen har bare «Tilbake». Ingenting er sendt.

**193 – To typer i samme utsending.** Maria lager en ny forespørsel og trykker «Flere grupper». Alle malene vises, sortert under hver sin gruppe. Hun velger «Kontaktinformasjon». Navnet blir «Kontaktinformasjon · Bergen Sjømatfestival 2027». Hun trykker «Neste». I steg 2 er ingen type på, og listen sier «Velg en type aktør, eller legg til aktører for hånd.» Hun slår på «Utstillere 24» og «Festivalrestauranter 20». Tellingen sier «43 av 43 er valgt», fordi Fish Me har én rad. Under navnet på den raden står «Utstiller · Festivalrestaurant · Kursholder». Under tellingen står «3 mangler e-post · sendes til 40». Filteret «Type» er kommet. Hun setter det til «Festivalrestauranter», og «Viser 20» står ved tellingen. Hun trykker «Nullstill filtre» og slår av «Utstillere». 20 rader står igjen, og Fish Me er en av dem. Tellingen sier «20 av 20 er valgt», og under står «1 mangler e-post · sendes til 19». Steget har ingen «Hent også fra tidligere utgaver» og ingen linje om påmeldte, fordi malen er en innhenting.

**194 – En mal som er sendt før.** Maria lager en ny forespørsel, velger «Utstillere 24» og kortet «Påmelding · Utstillere (Checkin)». Under kortet står «Denne malen har ingen spørsmål. Mottakeren melder seg på i Checkin.» Hun trykker «Neste». Tellingen sier «24 av 24 er valgt». Tre gule linjer står over listen: «18 er allerede påmeldt.», «4 har en åpen forespørsel fra denne malen.» og «2 mangler e-post og får ikke e-posten.» På raden til Fitjar Bær står «Fikk denne 12. jan. · ikke svart» under «Invitert». Hun krysser av filteret «Har fått denne før», og «Viser 21» står ved tellingen. Hun trykker «Nullstill filtre». Hun trykker «Fjern dem» på den første linjen, og tellingen sier «6 av 24 er valgt». Hun trykker «Fjern dem» på den andre, og tellingen sier «2 av 24 er valgt». Under står «2 mangler e-post · sendes til 0». De to som står igjen, er Masfjorden Geit og Sveio Urter.

**195 – Et utkast med nye aktører.** Bytt til Ingerid. Hun åpner fanen «Utkast» i Forespørsler. Raden viser «Kontaktinformasjon · Utstillere · Bergen Sjømatfestival 2027», «Steg 2 av 5 · Mottakere» og «man. 18. jan. kl. 15.05». Hun trykker «Fortsett». Siden åpnes på steg 2, og tellingen sier «21 av 21 er valgt». En gul linje sier «3 nye utstillere er kommet til siden sist.» Hun trykker «Legg dem til». Kystkultur Vest, Masfjorden Geit og Sveio Urter kommer inn i listen, krysset av. Tellingen sier «24 av 24 er valgt», og linjen «2 mangler e-post og får ikke e-posten.» står over listen.

**196 – En utgave uten utstillere.** Bytt til Alexandra, og bytt gren til One Ocean Week. Hun åpner Forespørsler og trykker «Ny forespørsel». Under «Hvem gjelder det?» står «Utstillere 0» og «Samarbeidspartnere 4» blant knappene. Hun velger «Utstillere 0» og kortet «Invitasjon til påmelding · Restaurant/utstiller», og trykker «Neste». I steg 2 er «Utstillere 0» grå. Under raden står «Ingen utstillere i Utgave 2027 ennå. 14 var med i 2026.», med knappen «Hent dem». Hun trykker den. 14 rader kommer inn, krysset av, med «Ikke i Utgave 2027 · sist med 2026». Tellingen sier «14 av 14 er valgt», og under står «14 er ikke i Utgave 2027». En gul linje sier «14 mottakere er ikke i Utgave 2027. De legges til som Utstillere når du sender.» Hun trykker «Lukk» og åpner Aktører. Der står det fortsatt «Utstillere 0».

**197 – «Send invitasjon» fra Aktører.** Bytt til Maria, i Bergen Sjømatfestival. Hun åpner Aktører og trykker «Send invitasjon» på raden til Masfjorden Geit. Siden «Ny forespørsel» åpnes på steg 1, og «Utstillere 24» er valgt. Hun velger kortet «Invitasjon til påmelding · Restaurant/utstiller» og trykker «Neste». Listen har én rad, Masfjorden Geit, krysset av. Ingen type er på. Tellingen sier «1 av 1 er valgt», og under står «1 mangler e-post · sendes til 0». Raden viser «Mangler e-post» i gult, med «Legg til». Hun trykker «Lukk» og er tilbake i Aktører.

**198 – Gjesten og mobilen.** Bytt til Matthijs, som er gjest. I Forespørsler har han ikke knappen «Ny forespørsel» og ikke fanen «Utkast». I Aktører har han ikke «Send invitasjon». Bytt tilbake til Maria, og vis panelet på mobil. Toppraden får plass, og siden kan ikke dras sideveis. Hun åpner fanen «Utkast» og trykker «Fortsett» på utkastet sitt, som står på steg 2. Stegene er én linje, «Steg 2 av 5 · Mottakere», og et trykk på linjen viser de fem stegene. Listen er kort, ett per aktør, med avkryssingen, navnet, kontaktpersonen og statusen. «Søk i listen» står over kortene, og knappen «Filtre» åpner et ark med resten. Bunnlinjen med «Tilbake» og «Neste» står fast nederst. Hun trykker «Tilbake». I steg 1 står malkortet øverst, og knappene på hvert spørsmål står under teksten.

## 14. Ikke gjør, og sjekk dette

**Ikke gjør dette**

- Ikke lag en ny prototype, en ny fil eller en ny utgave. Alt bygges inn i «Matarena-panelet v7».
- Ikke behold «+ Forespørsel», «+ Invitasjon» eller de to arkene, i noen gren.
- Ikke åpne «Ny forespørsel» som et ark, et vindu eller en skuff.
- Ikke bygg steg 3, 4 og 5 nå. De får bare linjen om hvilken oppfølging de bygges i.
- Ikke lag en sendeknapp. Ingenting sendes i denne oppfølgingen.
- Ikke la panelet ta bort et kryss eller legge en aktør i listen av seg selv.
- Ikke la et filter eller et søk endre et kryss.
- Ikke fjern en rad fra listen når krysset tas bort. Raden blir stående i grått.
- Ikke vis en aktør på to rader.
- Ikke legg en aktør fra en tidligere utgave inn i Aktører nå.
- Ikke vis «Hent også fra tidligere utgaver» for en mal som ikke er en invitasjon.
- Ikke ta med utvalgene «Alle utstillere fra 2026», «Nye i registeret siden sist», «Velg selv» eller «Kategori» fra det gamle arket.
- Ikke endre malen når spørsmålene endres i en utsending.
- Ikke la svartypen endres på et spørsmål som fyller et felt i panelet.
- Ikke lag knappen «Lag mal», og ikke lag skjermen «Maler». De kommer i oppfølging 27.
- Ikke bygg skjemaet ferdig. Forhåndsvisningen viser spørsmålene, og resten kommer i oppfølging 22.
- Ikke la en knapp stå uten virkning. En knapp som ikke kan brukes, er grå og sier hvorfor.
- Ikke gjør de gule linjene røde, og ikke la dem stoppe «Neste».
- Ikke endre sendesteget fra oppfølging 17, arket under «Godkjenninger» eller listen i Forespørsler.
- Ikke endre aktørene, rollene eller statusene i Aktører.
- Ikke bruk ordene «Assistenten», «KI» eller «agent» noe sted.
- Ikke gjør teksten mindre enn 17 px, og ikke lag en tabell med mer enn fem kolonner.
- Ikke endre navigasjonen, fargene eller skjermer som finnes fra før, utover det som står her.

**Sjekk dette før du er ferdig**

- [ ] Alt er bygget inn i «Matarena-panelet v7», og alt fra oppfølging 16, 17, 18 og 19 virker som før.
- [ ] Forespørsler har én hovedknapp, «Ny forespørsel». «+ Forespørsel», «+ Invitasjon» og de to arkene finnes ikke i noen gren.
- [ ] «Ny forespørsel» åpner en egen side, ikke et ark. Raden med grenens faner er skjult, og de fem stegene står på én rad.
- [ ] Linjen «Lagret som utkast kl. …» oppdateres etter en endring. Siden har ingen knapp som heter «Lagre», og ingen sendeknapp.
- [ ] «Lukk» legger utkastet under fanen «Utkast», og «Fortsett» åpner det på samme steg.
- [ ] Steg 1 viser én knapp for hver gruppe, med samme tall som fanene i Aktører, og «Flere grupper».
- [ ] Malkortene viser type, antall spørsmål, ansvarlig og versjon. «Tomt skjema» står sist. Leverandører viser «Ingen egen mal for Leverandører ennå.»
- [ ] Listen «Spørsmål i skjemaet» har «Endre», «Fjern», «Flytt opp» og «Flytt ned» på hver rad, og «Legg til spørsmål», «Hent spørsmål fra en annen mal» og «Se skjemaet» under.
- [ ] Alle de elleve svartypene kan velges. «Fil» har «Hva slags filer» og «Hvor mange».
- [ ] Et spørsmål som fyller et felt, har linjen «Fyller ‹…› i Utstillere og behov.», låst svartype og en advarsel før det fjernes.
- [ ] Linjen «Endret: 2 spørsmål lagt til, 1 fjernet.» og «Tilbakestill til malen» virker. Malen er uendret når en ny forespørsel lages etterpå.
- [ ] «Se skjemaet» åpner en egen side med det gule båndet, «PC» og «Mobil». «Tilbake til utsendingen» fører til steg 1, med alt som det var.
- [ ] Steg 2 åpner med gruppen fra steg 1 slått på og alle krysset av: «24 av 24 er valgt».
- [ ] En rad uten kryss blir stående i grått. Et filter endrer aldri et kryss.
- [ ] Med et filter satt heter knappene «Velg de 18 som vises» og «Fjern de 18 som vises», og «Viser 18» står ved tellingen.
- [ ] Med «Utstillere» og «Festivalrestauranter» på har listen 43 rader, og Fish Me har én.
- [ ] «Hent også fra tidligere utgaver» står der bare for en invitasjon. Radene fra 2026 har «Ikke i Utgave 2027 · sist med 2026», og Aktører er uendret.
- [ ] De gule linjene har riktige tall, følger kryssene og forsvinner når ingen passer. Ingen av dem er røde, og ingen stopper «Neste».
- [ ] «Legg til aktør» gir merket «Lagt til for hånd». «Bytt» bytter kontaktperson for denne utsendingen. «Legg til» åpner aktørkortet.
- [ ] «Neste» er grå med «Velg minst én mottaker.» når ingen er krysset av.
- [ ] Steg 3, 4 og 5 viser linjen om hvilken oppfølging de bygges i, og bunnlinjen har bare «Tilbake».
- [ ] «Send invitasjon» i Aktører og «Lag forespørsel» på kortet «Innhenteren foreslår» åpner siden.
- [ ] I One Ocean Week er «Utstillere 0» grå, og «Hent dem» legger 14 rader i listen.
- [ ] Ordene «KI», «agent», «agenter» og «Assistenten» står ikke på noen skjerm.
- [ ] Ved 390 px bredde får toppraden plass, og ingen side kan dras sideveis. Fanen i nettleseren heter «Matarena-panelet v7».
- [ ] En gjest har ikke «Ny forespørsel», ikke fanen «Utkast» og ikke «Send invitasjon».
- [ ] Ingen tabell har mer enn fem kolonner, og ingen tekst er mindre enn 17 px.
- [ ] Demomanus 184–198 kan spilles fra start til slutt, og menyvalget heter «Demomanus 103–198».
