# Matarena-panelet v7 – arbeidsnotater (for meg selv)

Fil: `Matarena-panelet v7.dc.html` (~1,3 MB, svært lange linjer – les med run_script og slice, ikke read_file på hele).
Mal = linjene før `<script type="text/x-dc" data-dc-script data-props=…>`; logikk = `class Component extends DCLogic { … }`.
Sikkerhetskopier ligger i `backup/`. Eksport: `super_inline_html` → `export/Matarena-panelet v7.html`.

## Lag i renderVals (siste linje)
`RV` bygges, så `uplVals` → `paVals` → `dlVals` → `tpVals` (hver får `(S, screen, B, U, RV, D)` og overstyrer nøkler).
Gjest: `U.guest` (Matthijs, bruker 4). `S` tvinges til gren `bsf` for gjest. Eksempeldato: `2027-02-01`.

## Byggesett (this._kit, settes i paVals)
`blk, T, H, note, YN, BN, btn, btns, choice, fld, fields, chips, row, rows, bdg, sec, plain, table, cell, cp, G, YEL, RED, GREY`.
- `T(t,{size,fg,w})`, `H(t)`, `note(t,{bg,border,fg,hasLink,link,onLink})`, `btn(label,fn,'main'|'dark')`, `btns([…])`
- `choice(label, opts, isOn, pick, {min,h})`, `fld(label,val,onChange(v),{type,ph})` (+ `{isInput:false,isArea:true}` / `{isInput:false,isSel:true,opts}`), `fields([…])`
- `chips([[k,label,count]], cur, pick)`, `row({title,sub,badges,btns,hasTick…,hasSel,val,opts,onSel,hasDate,date,onDate,hasOpen,noOpen,onOpen,op})`, `rows(list,noneText)`, `bdg(t,color,tip)`
- `sec(title, blocks, {ts,pad})` (kort), `plain(title, blocks)` (uten ramme), `table(head, rows[{name,onName,sub,hasSub,cells,onOpen,cur}], noneText)`
- Blokktyper i malen: isText, isNote, isSum, isChoice, isFields, isBar, isCards, isQuick (+hasSug), isChips, isBtns, isRows, isTable.
- Blokkmalen finnes i 4 like kopier: `paPageSecs`, `tpSecs` (skuffen, øverst), `dlSecs` (skuffen), `paSheetSecs` (ark). Endringer må gjøres i alle (split/join på lik streng, forvent 4).

## Oppgaveskuffen (detail)
`S.detail = {type:'row', screen:'Arbeidsplan', idx}`. Mal: `<sc-if value="{{ detailOpen }}">` … `data-fx="drawer"` (bredde min(560px,…)), topp med `dKind/dTitle/dSub`, rulleområde `[data-tp-body]`, så `tpChat`-sone, så bunnlinje (`tpFootOn`, `dSecondary`, `dPrimary`).
I rulleområdet: dHasSum, `tpSecs` (kort), dStatus, dFields, dHasNote, dHasActors, dHasTools, …, `dlSecs` (deloppgaver, sjekkliste, + beskrivelse/notat/vedlegg/kommentarer/endringslogg fra tpVals), …
`detailVals` (gammel), `dlVals` (deloppgaver; `dlPlan(S)` gir `rows[{idx,uid,title,title0,sub,area,owner,due,iso,status,color,done,over,subs,imp}]`, `by(uid)`), `tpVals` (kort, chat, ark).

## Ark (pa-sheet)
`this.paOpen({k,…}, keep)` (lukker skuffen), `paClose()`, `paSh(p)`, `paSet(p)`; `tpOpen(sh, keep)` husker skuffen i `sh.ret`, `tpClose()` åpner den igjen.
Ark-nøkler i tpVals: `tpakt, tpreg, tpgj, tpprofil, tpinn, tpgodk (page), tpsend, tpappr`; i dlVals: `dlsub, dldel, dlpaste, dlmal, dlsave, dlfor, dlmove, dlunder, dlown`; i paVals: `kort, bruk, avtale, ny, ko, fg, kobl, gren, roller, opg, del, side, nyopg, purr, merge`.
Arkverdier: `paSheetTitle, paSheetSub, paSheetSecs, paSheetClose, paCloseLabel, paT/R/B/L/W/Rad/Veil/Sh/Max/PadX, paFootOn, paMain, paMainLabel, paMainOff, paFootNote`. Chat i ark: `tpChat2`.
Bekreft-dialog: `this.paSet({ ask: { t, btns:[{label,on,main}] } })`.

## tp-tilstand (S.tp) og metoder
`tpS, tpSet, tpMap(k,key,v), tpSnap, tpRestore, tpDo(text,snap)` (toast med Angre), `tpLog(uid,line)` (dlLogs), `tpKol()`, `tpM(S)` (aktørmodell bsf), `tpGet(key)` → `{t,x}` (key = `uid` eller `uid:sid`).
`tp.ed[key] = {title, area, prio, when, desc, note, wait, files, helpers}`, `tp.people`, `tp.perf`, `tp.acts`, `tp.cm`, `tp.chat`, `tp.sends`, `tp.appr`, `tp.flag`, `tp.mail`, `tp.guests`, `tp.pick`, `tp.title`, `tp.by`.
`tpEdit(key, {k:'due'|'owner'|'status'|'title'|'area'|'prio'|'when'|'note', …}, via)`, `tpPeople/tpAddP/tpRemoveP/tpPerf`, `tpActs/tpActSum/tpActsSet`, `tpRegister(pid,{src,date})`, `tpAsk/tpAnswer/tpChatBtn`, `tpSends/tpSendSet/tpSendAsk/tpApprove/tpSendBack/tpSendNow/tpSendPlan`, `tpPick(key,card)`, `tpScroll(end, sel)`.
Kort bygges av `cardsFor(t, x, lock, only)` inne i tpVals (kort-id: omr, ansv, folk, frist, prio, akt, medh, tid).

## Demomanus
`allDemos()` = upl (103–115) + pa (116–128) + dl (129–141) + tp (142–157). Format `{ n: { title, sub, steps:[S(tekst, fn)] } }`. Spilles med `uplDemoRun(n,i)`; panelet «Demomanus 103–157» (tittel i uplVals + knapp i brukermenyen).
Frø i tp-manus: `seed(user, extra)` (uplReset + dlSeedPatch, `tp:null`, `pa:null`), `later(f)`, `open(title0)`, `openSub`, `T/U/sub`.

## Tweaks (data-props)
density, showFeed, showPill, helperDown, guestAccess, dayLater, coEdit. Legg til ved å utvide `&quot;`-kodet JSON på script-taggen.

## Eksempeldata
Invitasjonsoppgaven = «Invitere restauranter til samarbeidsmøte» (`tpINV()`), Maria, fre. 5. feb., Pågår, 20 festivalrestauranter, 4 har ikke svart (Smauet Spiseri, Tarekjøkkenet, Kråkebollen Sjømatbar, Skjellsand Bistro).
Teller: «63 oppgaver · 23 deloppgaver · 8 områder · 1 forfalt».

## Oppfølging 18: oppgavesiden (os-laget)
`osVals` kjører etter `tpVals` (og `osVals2`). Aktiv oppgave: `osTask(S)` (bsf: rad fra `dlPlan`; andre grener: `osRow(S,'g|gren|idx')` med `gen:true`).
- Forhåndsvisningen = skuffen når `S.os` ikke er aktiv: «Slik står det» (`osStand*`, `osCnt`), knappen «Åpne hele oppgaven» (`osOpenOn/osOpenGo`), fire kort (`omr, ansv, frist, merk`), linje + «Siste fra medhjelperne» + aktøroppsummering i `tpSecs`; `dlSecOn:false`, `tpChat:[]`.
- Siden: `S.os = {open,k:'gren|idx',fold,hf,af,sel,akt,person,give,ho,older,cm,more,statMore,why}`; aktiv bare når `osAct(S)`. Mal: `<sc-if value="{{ osOn }}">` med `[data-os-page]`, deler `[data-os-part=gj|dl|ak|fo|mh|do|de]` fra `osParts`, hode `osHead`, hopplenker `osJumps`, høyre: `osChat`, `osHist` (grupper), skuff `osDraw`.
- Metoder: `osOpen/osClose/osJump/osSet/osKey`, `osModel(S,t)` (stand, todo/miss/wait, prog), `osJobs/osJobStart/osJobTick/osJobEnd/osJobAnswer/osJobStop/osJobGo/osJobUndo`, `osAns` (svar per aktør), `osHist`, `osPurr(uid,aids)`, `osFill(kind,aid,v)` (ark `tpfill`), `osNudge`, `osComment`, `osAsk` (legger setning i skrivelinjen), `osGenApply` (endringer i andre grener).
- `this._cardsFor` / `this._chatFor` settes i tpVals og brukes av osVals. Kort-id i tillegg: `stat`, `merk` (bare når `only` ber om dem).
- tp-tilstand i tillegg: `tp.jobs[uid]`, `tp.stat[uid]`, `tp.find[uid]`, `tp.nudge`, `ed.needOk/okSent/merk/files`.
- `paOpen` beholder `detail` når siden er aktiv. Internt finnes nøkkelen `'Assistenten'` (skjermnavn) fortsatt; på skjermen heter den «Spør medhjelperne».
- Demomanus 158–170 i `osDemos()`.

## Tillegg etter oppfølging 18
- Planlagt purring: en purring med `st:'plan'` gir «Purres automatisk <dato>» på mottakerne (`m.auto`, `m.purrIds`). Standarddato i «Planlegg tidspunkt» er 2027-02-04.
- «Angre» på steg: `osStepUndo(uid,id)` (steg med `undo:true`). Øverste linje i «Det som har skjedd» har «Angre» så lenge toasten har angre.
- «Venter på»: `osWait(S,t)` (frø: «Bestille strøm og vann» venter på «Bestille telt»), rad `k:'task'`, `osGoto(idx)`.
- Adresse: `#oppgave/<gren>/<idx>` (`osUrl`, `osFromUrl`, popstate/hashchange), «Kopier lenke til oppgaven» under «Mer».
- Manglende felt: tweak `fieldGap` (Fjordkroa mangler «Antall plasser»), `osGap`, ark `tpfill` med `kind:'fld'`, lagres i `tp.fld[aid]`.
- Tweaks nå: density, showFeed, showPill, helperDown, guestAccess, dayLater, coEdit, fieldGap.

## Deloppgaver i alle grener (oppfølging 19)
- `dlBy(uid)` = `dlPlan.by(uid) || osRow(S, uid)`; alle dl-metoder bruker den. `osRow` henter `subs` fra `S.dl['g|gren|idx']` (`over:false`, andre grener har egen dato).
- `dlRowEditT(t,p)` skriver til riktig gren (`dlRowEdit(idx,p,br)`). `dlTi(t)` = oppgavens frist som ISO (gen: `dlIso(t.due)`).
- `dlVals` bygger deloppgaveblokkene også for gen-oppgaver når siden er aktiv → `V.dlGenBl` (brukes av `osVals`). Skjuler «Legg under», «Slett», «Gjør om til egen oppgave», «Flytt» for gen.
- Nytt ark `dlnew` (`dlNewOpen(uid)`): tittel, ansvarlig, frist, beskrivelse, «Lim inn en liste»/«Bruk en mal». Knappen «Legg til deloppgave» står først i knapperaden (alle grener) og alene i tom tilstand (gen).
- `dlAddSubs` logger til «Det som har skjedd» og toaster med navn; `dlSnap` tar med `dlLogs`, `uplNotes`. `dlNote` setter gren fra uid.
- Demomanus 171 (Frivilligvakter helg, bmf).

## Høyre kolonne på oppgavesiden (oppfølging 20)
- `osRight(S, t, U, X)` gir alle verdier til høyre kolonne (kalles i `osVals2`: `Object.assign(V, this.osRight(...), {...})`). Mal: `[data-os-chat]` (samtalen «Medhjelperne») og `[data-os-hist]` (filter, oversikt `[data-os-ov]`, tidslinje).
- Samtalen: `osChat[0]` = `{dot,status,pill,greet,msgs[{isH,hName,hMark,hColor,text,lines,btns}],sugs,hasClear…}`. Forslagene sender `tpAsk(key, tekst)`. Svar på spørsmål om oppgaven ligger i `osQA(key, t, lo)` (kalles først i `tpAnswer` når det ikke er en deloppgave); svar kan ha `lines` (punkter).
- Oversikten: `osOv(S, t, m)` → `{kol, medh, akt{open,miss,ok,noask}, ext, flags, dig}`. Flagg = funn (`tp.find`), e-postflagg, jobber som venter på svar, og utregnet: frist gått ut, deloppgaver forfalt, ingen ansvarlig. Åpne/lukke-tilstand i `os.oo` (`k<navn>`, `e<pid>`, `aok`, `ano`).
- Filtre: Alle, Kolleger, Medhjelpere, Aktører, Eksterne (`os.hf`; `k` = kol/medh/akt/ekst/pan). Eksterne = gjester (bruker med `guest`) og kontakter med deloppgave (`x.by.aid`).
- Tidslinjen: `osHist(S, t)` → `{id,d,g,at,who,text,k,mark,color,kids,tag,quote,go{label,jump|akt},top}`. Øktlogg (`dlLogs`) får id `l<n>`; frødata har faste id-er (`inn3`, `early`, `purr6`, `fl<id>`) eller `s<n>`. Frø: invitasjonsoppgaven (egen liste), andre bsf-oppgaver (utledet av deloppgaver, Fiskeauksjon har Matthijs), andre grener (datoer regnet fra tidligste frist i grenen minus 7 dager).
- `osHM()` = ikon og farge per medhjelper. Deling av deloppgave logges nå (`delte ‹…› med …`).
- Demomanus 172 (samtalen) og 173 (oversikten og «Eksterne»). 168 bruker id-ene `inn3` og `early`.

## Notater og Claude-kortet (masterprompt «Oppfølging 19: Notater og Claude-kobling»)
- Eget lag `ntVals` kjører sist i renderVals (etter `osVals`). UI-tilstand i `S.nt` (`open, mode, f, f0, sq, ctx, flt, q, asc, all, hi, copied`), data i `S.tp.notes` (null = `ntSeed`, 8 notater) og `S.tp.ntCopy`. Angre går derfor via `tpSnap/tpDo`.
- Notat: `{id,title,kind,sk:'task'|'area'|'ed'|'party',st,br,gk,by,src:'claude'|'panel',d,at,body,edBy,edAt,seed}`. Oppgavenotater kobles på `title0` (bsf) eller `gk` = uid (andre grener). Tekst er enkel markdown: `## `, `- `, `**fet**` (`ntMd`, `ntPlain`).
- Metoder: `ntAll/ntFor/ntOpen/ntNew/ntEditGo/ntF/ntSave/ntDelAsk/ntDel/ntClose/ntShut/ntCancel/ntArrive/ntGoto/ntRefJob/ntProps/ntPropsAdd/ntJobFinish/ntClaudeAnswer/ntClaudeText/ntCopy/ntTool`.
- Oppgavesiden: del `no` («Notater») mellom `mh` og `do` (ikke for gjest), blokktype `isNotes` (bare i osParts-kopien), knapp i deloverskriften (`s.hasBtn/btnLabel/onBtn`). Skuffen: malen `[data-nt-draw]` finnes to steder med samme hull (`nt*`): i høyre kolonne (`ntColOn`, skjuler `osHistOn`) og som overlegg z-index 64 (`ntOverOn`: siden «Notater» og mobil).
- Siden «Notater»: skjermen `'Notater'` (lagt inn i `navList` før «Assistenten», og sluppet gjennom i `screen0`; `isTable` er av). Mal `[data-nt-page]` rett før `paPageOn`.
- Kortet «Claude»: seksjon i arket `gren` (legges inn i `ntVals`), og eget ark `ntclaude` fra brukermenyen («Claude», etter «Godkjenning før utsending»). Blokktype `isPre` (lagt etter `isText` i alle blokk-kopier).
- Jobbkort: `j.via:'claude'`, `j.ctx`, `j.ans{by,via,label}`, forslag fra referat i `j.plan.props` + `j.off`. `osJobStart(uid,type,now,opt)` og `osJobPlan(…,opt)` tar `opt.note`. Frøjobb `jt` på «Bestille telt» (bedt om fra Claude) + frøstatus.
- «via Claude»: logglinjer som slutter på ` · via Claude` (strippes i `osHist`, gir `via:true` → `hasVia`). Frønotater gir egne linjer (tag `Notat`, id `nt<id>`). Gjest ser ikke `Notat`-linjer.
- Sendesteget: `s.claude{by,at}` på utsendingen gir linjen øverst.
- Demomanus 174–183 (= manus 171–180 i masterprompten; 171–173 var opptatt). Ligger sist i `osDemos()`. `seed` nullstiller også `nt`.
- Testkrok: `window.__mx` = komponenten (settes i componentDidMount), f.eks. `__mx.allDemos()[181].steps[0].f()`.

## Ny forespørsel, del 1 (masterprompt «Oppfølging 20: Ny forespørsel, del 1»)
- Eget lag `nfVals` kjører aller sist i renderVals (etter `ntVals`). Tilstand i `S.nf`: `drafts` (null = `nfSeeds()`, Ingerids utkast `seed-bsf-1`), `open, id, tab` (fanen «Utkast» i Forespørsler), `pv` (forhåndsvisning), `hent` (skuffen), `ed/eb` (spørsmål som endres + buffer), `f` (filtre), `sort, so, fo, po, aq, cpo, saving, clock, seq`.
- Utkast: `{id,br,by,day,at,ord,step,seen,grp,more,tid,via,qs,seq,name,nameSet,types,prev,mem,off,man,cp,keep,g2,fromAkt,news,skip}`. `mem` = hvem som står i listen, `off` = uten kryss, `man` = lagt til for hånd, `g2` = gruppen steg 2 ble fylt fra (`'*'` = ingen type), `news` = nye aktører siden sist.
- Maler i `nfTpls()` (id: kontakt, lev, invru, invpartner, checkin, kurs, vakter; `tom` = Tomt skjema). Spørsmål-id `<mal>-<nr>`, nye/hentede `n<seq>`. Tidligere utgaver i `nfPrev(bid)` (id `p:<paId>`), bare bsf og oow.
- Metoder: `nfNew({grp,tid,fromAkt})`, `nfContinue(id)`, `nfClose`, `nfDelAsk/nfDel`, `nfStep/nfNext`, `nfGrp(k,force)`, `nfMore(force)`, `nfPick(tid,via)`, `nfSwapAsk`, `nfQEdit/nfQAdd/nfQBuf/nfQDone/nfQCancel/nfQDelAsk/nfQDel/nfQMove`, `nfHentAdd`, `nfResetAsk`, `nfPv(src,tid)`, `nfType`, `nfPrevTog(y)`, `nfHentDem`, `nfChk`, `nfAll(on)`, `nfAddMan`, `nfCp`, `nfRemove(k)`, `nfShow(k)`, `nfNewAdd/nfNewSkip`, `nfF(p)`. `nfD(p, quiet)` endrer gjeldende utkast (funksjonell setState, kan kjedes i manus); uten `quiet` starter den lagringen (`nfTouch` → 2 s → `nfSave`, klokka går ett minutt per lagring fra 10.12).
- `nfRows(S,d,f)` → `{all,vis,any,so}`; `nfWarn(d,all)` → `{paam,open,mail,rolle,prev}` (de gule linjene). `force` på `nfGrp/nfMore` brukes når de kalles i samme tikk som `seed` (ellers leses gammel tilstand).
- Mal: siden `[data-nf-page]` rett etter `</main>` (`mainDisp`/`navDisp` skjuler main og fanerad), bunnlinje `[data-nf-foot]`, forhåndsvisning `[data-nf-pv]` (z 63) og skuff `[data-nf-hent]` (z 64) rett før `paAskOn`. Fanen «Utkast»: `[data-nf-drafts]` i tabellkortet, `tblStdOn` skjuler vanlig hode og fot. `toastBottom`/`uplDemoBottom` løftes når siden er åpen.
- Fjernet: `invVals`, skjemaoppsettet `'Forespørsel'` i `addCfg`, og `'Forespørsler'` i `addTypes`. «Send invitasjon» i Aktører kaller `nfNew({fromAkt, grp})`. `_go`, grenbytte og brukerbytte lukker siden. `uplReset` nullstiller `nf`.
- Mobil topprad: `[data-hc-lbl]`/`[data-hc-ico]` + media query under 480 px i helmet. Roten har `overflow-x:clip`.
- Demomanus 184–198 i `nfDemos()` (`story(k)` bygger tilstanden etter manus k; `calm(at)` setter klokkeslettet).
- «Start forespørsel» i massevalget i Aktører kaller `nfNew({fromAkts:[aktør-id…], grp: tab})`. `d.fa` = aktørene siden ble åpnet med (beholdes når en type slås av); `d.fromAkt` = den første.

## Ny forespørsel, del 2 (masterprompt «Oppfølging 21»: tekst, vedlegg, SMS, frist og purring)
- Verdiene bygges i `nfVals2(S, d, n, C)` (kalles fra `nfVals` rett før `if (n.pv)`). UI-tilstand i `S.nf.u` (nullstilles ved stegbytte, lukk, ny, fortsett): `tab` ('first'|'purr'), `fm` ('b'|'sms'|'smsp'), `hl` (merk funn), `drag`, `ren{id,v}`, `dok{q,tried}`, `mp{kind,rid,rc,mode,test}` (Forhåndsvisning), `smsw{rc}`, `hvem`, `fv` (filvisning), `ced{id,v}` (kommentar), `raw{}`/`bad{}` (det som er skrevet i dato/klokkeslett; nøkler `fd`, `ft`, `<rad>:d`, `<rad>:t`).
- Utkastet har `d.tx` (les med `nfTx(d)`; null eller annen `tid` = standard fra `nfTexts(tid)`): `{tid,s1,b1,s2,b2,e1,e2,look,head,btn,facts[{l,v}],files[{id,name,ext,mb,by,at,copy,holes,doc,link,url}],fseq,purrFiles,sig,ok{nøkkel:{by,at}},fErr,sms{on,t,pOn,pt,avm}}` og `d.pl` (les med `nfPl(d)`): `{fd,ft,rows[{id,d,t,c}],seq,w{on,who,n},msg}`. Skriv med `nfTxSet(p|fn(tx,s), quiet)` / `nfPlSet(p|fn(pl), quiet)`.
- Tid: «i dag» = 2027-02-01, klokka = `S.nf.clock`. `nfSt(s)` = stempel `{by, at}` (klokka + 1 min, lik neste lagring). Dato: `nfDn/nfIso/nfDate(iso,long)/nfParseD/nfParseT/nfMin`.
- Tekst: `nfTxt(k,v)` (k = s1/b1/s2/b2), `nfEdit/nfIns/nfLinePre/nfBold` (markør i `this._nfSel{k,s,e}`), `nfTxResetAsk`, funn i `nfFind(d)` (nøkler hull, pdf:<id>, felt:{x}, lenke, vedl, hils, ring), `nfOk/nfOkUndo`, `nfGoText`, `nfHilsDel`, `nfInsLenke`.
- Vedlegg: `nfFileAdd([{name,ext,mb,link,doc,url}])` (grenser + `fErr`), `nfFilesIn`, `nfDokAdd(id)` (`nfDocs()` d1–d4), `nfFileDel/nfFileMove/nfFileSee/nfRenDone`. Bare «Invitasjon utstillere 2027» får `holes:['[PRIS]']`.
- SMS: `nfSmsTo(d, rows)` → `{to,no}` (`nfNoMob`: 8 faste i bsf), `nfSmsCnt(d, tekst, to)` (lengste utfylte tekst; 160/153, uten GSM-tegn 70/67), `nfSmsCh`, `nfSmsAvm`. Kort lenke = `matarena.no/s/xxxx` (18 tegn). Solund Sjømat har kontakten «Christoffer Sol» (11 tegn) slik at maltelleren blir 129.
- Plan: `nfPlan(S,d)` → `{pl,rows[+a,rel,far,past,night],dup,close,fdMiss,fdPast,stop}`; `nfRaw/nfRawClr/nfBad`, `nfFdCommit(key, direct)`, `nfRowCommit(id,k,direct)`, `nfRowSet/nfRowAdd/nfRowDel`, `nfPlMove(diff)`, `nfCedDone`.
- E-posten: `nfMailOf(S, d, {kind, rid, rc, mode, frame, narrow})` → `{title, meta, files, m}`; malen er én blokk `[data-nf-mail]` i `<sc-for list="{{ nfMails }}" as="m">` (gjenbrukes i steg 5 i oppfølging 23). `nfCtx(d, r, short)` + `nfFill(t, c)` fyller feltene. `nfMp(o)` åpner vinduet, `nfEsc()` lukker øverste.
- Mal: steg 3 og 4 står rett før stubben `nfS3` (nå bare steg 5). Overlegg rett før `paAskOn`: `[data-nf-dok]` (z 64), `[data-nf-mp]` (z 66), `[data-nf-sw]` (z 66), `[data-nf-fv]` (z 68). Tekstfeltene har et bakteppe (`nfBdSegs`, `f.segs`) som merker funn.
- Demomanus 199–210 i `nfDemos2()` (bruker `this._nfH` fra `nfDemos`; `story(k)` = tilstanden ved starten av manus k). Hodeløs test: last klassen med en stubbet `DCLogic` (synkron setState) og `React.createRef` i run_script, kjør `allDemos()[n].steps[i].f()` og les `renderVals()`.

## Skjemaet hos mottakeren, svarene og filene (masterprompt «Oppfølging 22»)
- `nfVals3(S, screen, B, U, RV, D, guest, mob)` kjører først i `nfVals` (før gjest-/utkast-returene): statuslinjen i samtalen (`drStatus`), radene i Forespørsler (bsf), varselet om stoppet fil, svaret (`sv*`), filvinduet (`svFv*`), «Lagre i Dokumenter» (`svSv*`) og skjemaet hos mottakeren når `n.lfOpen`.
- Skjemaet: én mal `[data-nf-pv]` (z 63) for både forhåndsvisning (`n.pv`) og mottakerens skjema (`n.live[key]` + `n.lfOpen`). Tilstand (`nfFxNew`): `{src:'draft'|'tpl'|'live', tid, key, mode, rc, ans{qid}, files{qid:[{id,name,ext,mb,pct,url}]}, fseq, miss{qid}, fErr{qid}, sent, sending, edit, pick, wait, load, noSms, w320, at}`. Les med `nfFx(n)`, skriv med `nfFxSet(p|fn)`. Verdier i `nfFormVals(S, n, d, mob, all)` (hull `fx*`), definisjon i `nfFormDef` (`{ed,title,to,fd,qs,sms,pre,rows,rc}`).
- Metoder: `nfPv(src,tid)` (+ history.pushState, `nfPvClose`), `nfLive(key, o, fresh)`/`nfLiveClose`, `nfFxAns`, `nfFxRc`, `nfFxOpen(qid, 'cam'|'lib'|'any')` (skjult `[data-nf-fin]`), `nfFxFiles`, `nfFxAdd(qid, [{name,ext,mb}])` (grenser), `nfFxTick` (20 % per 260 ms), `nfFxSend` (sjekk → «Sender …» → takk-siden).
- Forespørsler i bsf har tre rader i data (`reqs`, `r[9] = {nf:'fj'|'le'|'sm', own:'Maria'}`). `nfReqs()` har skjema, svar og filer; `nfSv(S,k)` gir svaret (sm bare når `n.live.sm.sent`); `nfReqEd(S,r)` gjør Smauet-raden «Besvart». Raden har `r.files` («4 filer») under statusen.
- Svaret: `n.sv = {k, fv{id,p}, save{id,name,task}}`; `nfSvOpen/nfSvClose/nfSvSet/nfSvSave`. Mal `[data-nf-sv]` (skuff fra høyre; z 61, flytter seg til venstre for samtalen når den er åpen på bred skjerm), `[data-nf-svfv]` (z 68), `[data-nf-svsave]` (z 66). Lagrede kopier i `n.saved{fid}` og `n.docs` (leses av `nfDocs()`), og som filnavn i `tp.ed[uid].files` når en oppgave er valgt.
- Samtalen: `reply(q)` kaller `nfReply(q)` først (bare når et svar er åpent). Meldinger kan ha `ops:[{hva,med,res}]`; `nfChatX(S,m,B)` gir `hasOps/chipOnly/ops/opsOpen/opsTog` (åpne-tilstand i `n.ops{id}`). `n.work` = det medhjelperen gjør akkurat nå.
- `state.nf` starter som `{stopNote:true}` (varselet til Maria i bsf). Eldre manus nullstiller `nf`, så de er uendret.
- Demomanus 211–218 i `nfDemos3()` (`base(x, nf)` = Forespørsler med Smauet besvart). Manus 187 er oppdatert: «Send inn» sjekker nå svarene.

## Ny forespørsel, del 3 (masterprompt «Oppfølging 23»: se over, send og følg opp)
- Steg 5 bygges i `nfVals5(S, d, n, C)` (kalles rett etter `nfVals2`; `C.es` = steget som faktisk vises). Hull `n5*`. Fanetilstand i `n.u`: `t5` ('first'|'p:<rad>'|'sms'|'skjema'), `m5`, `rc5`, `rcq`, `mq`, `outOpen`, `test5`, `smsTest`, `mal{name,for}`, `plan{d,t,bad}`, `more`, `cm`, `cmBad`.
- Arkene er de samme stegblokkene: hver stegblokk ligger i en `[data-nf-wrap]` med `display:{{ nfWr }}` ('contents' vanlig, 'flex' = fast ark fra høyre, z 58). `n.sh = {k:'q'|'mot'|'tekst'|'frist'}` → `es` 1/2/3/4 mens `d.step` er 5. `nfSh(k)`/`nfShClose()`. `nfNavnDisp`, `nfT3X` skjuler deler (godkjennerens «Rett teksten»).
- E-posten og skjemaet i steg 5 og i «Purr» er kopier av malblokkene (laget i byggeskriptet): lister `n5Mails`, `puMails`; skjemaet bruker `fx*` med `n.pv.inline = true` (`nf5Tab('skjema')`, `nf5Form()` = full skjerm, `nfPvClose` går tilbake til inline i steg 5).
- Utkastet har nå `ap{st:'none'|'wait'|'ok'|'back'|'sent', by, when, msg, sig, resub, okBy, okAt, lost, skip, why, backBy, backMsg}`, `x5{aktør:{by,at}}` (tatt ut i steg 5), `sent{day, at, by, got[], miss[], out[], sms, noAp, plan}` (frø: `ok`/`svart` i stedet for `got`), `needAp`, `claude{by,at}`, `tp`/`tpType`/`task` (fra sendesteget), `tid:'ingen'` = «Uten skjema». Purrerader kan ha `sent`, `hop`, `x`/`xn`/`xi` (ekstra), `wait`.
- `nfD` kjører `nfApChk`: en endring mot `ap.sig` (`nfSig`/`nfSigDiff`) gjør at godkjenningen faller bort (unntak: godkjenneren retter mens den venter). `nfDx(id, fn)` endrer et utkast uten den sjekken.
- Sending: `nfSendAppr`, `nfApprove`, `nfSendBack`, `nfSendNow(plan)` (legger aktører fra tidligere utgaver inn i `pa.na`/`pa.np`), `nfMalSave` (egne maler i `n.tpls`, leses av `nfTpls`/`nfTexts`/`nfPl`). `nfChecks(S,d,all)` = radene i «Sjekk før sending», `nfReach(d, sel)` = hvem som nås.
- Utsendinger: fanen (`n.tab === 'ut'`, `nfUtList`), siden `[data-nf-ut]` (`n.ut`, `nfUtVals`, hull `ut*`), `n.utL`, `n.utSel`, `n.utE` (rediger purring), `n.utMp` (Forhåndsvisning), `n.pu` (vinduet «Purr», `nfPuOpen/nfPuGo`), `n.fix` («Rett skrivefeil»). Frø i `nfSeeds2()`: `ut-ck`, `ut-pa`, `cl-kurs` (bare når `n.cl`). Varsler i `n.notes`.
- Sendesteget fra oppfølging 17: `tpOpen({k:'tpsend'|'tpappr'})` går til `nfOpenSend(id, modus)`, som lager et utkast `tp:<id>` (`nfFromSend`) og åpner siden. `tpSends` tar med utkast som venter/er godkjent (`nfAsSends`, id `nf:<utkast>`), så «Godkjenninger» teller dem.
- Demomanus 219–230 i `nfDemos4()` (`stage(k, bruker, ekstra)` bygger tilstanden; utkastet lages alltid som Maria, så byttes bruker).

## Aktørkortet (masterprompt «Oppfølging 24»: kontaktpersoner, detaljer og filer)
- `akVals(S, screen, B, U, RV, D, guest, mob)` kjører i `nfVals` rett etter `nfUtVals`. Når arket `kort` er åpent, bygger den om `RV.paSheetSecs`: merkene øverst, «Kontaktpersoner», «I år» …, «Om aktøren» (før Økonomi), «Filer fra aktøren» (etter Forespørsler). For arket `avtale` legger den til «Fakturainfo fra aktøren».
- Ny blokktype `isKp` (bare i paSheetSecs-kopien av blokkmalen): `items[{view/edit, thumbOn, name, tags[{t,c}], sub, lines[{pre,t,href|go,fg,w}], btns, flds[{label,v,on,err,isIn|isSel|isArea}], hasChk, notes, ebtns}]`.
- Tilstand i `S.pa`: `kp{aktør:[{id,n,title,e,t,noSms,smsBy}]}` (les med `akKp(S,a,rolle)`, frø fra `a.contact`), `om{aktør:{name,type,org,be,bt,adr,web,fe,fa,fr,note}}` (`akOm`), `ked{aid,blk:'kp'|'om',id,v,err,dirty,stale}` (åpen blokk), `ksv{aid,blk,at}` («Lagret kl. …»), `kcl` (klokka, standard 11.14), `kst{aid,by,at}` (en kollega har lagret, brukes i manus 235), `kimp{aktør:true}` (fylt fra importen).
- Metoder: `akOpen(aid, kp)`, `akEdit(aid, blk, id)`, `akSave()` (sjekker, skriver `kp/om` og `ae[aid]` via `akSync`), `akKpMut(aid, fn, tekst)`, `akAsk(then)` (ulagrede endringer), `akFiles(S, aid)` (fra `nfReqs`/`nfSv`), `akImpOpen/akImpVals/akImpApply` (arket `akimp` = «Se over» for «Festivalrestauranter 2027.xlsx»).
- «Åpne» på en fil fra kortet setter `nf.sv = {k, fv, only:true}` (bare filvinduet vises). «Legg til» i steg 2 kaller `akOpen(aid, true)`. Oppgaven «Stand og strøm» (`by: 'Mina Ask'`) legges i `base.tasks['fitjar-bær']` i `paModel`.
- Demomanus 231–238 i `akDemos()`.

## Folk på oppgaven og «Bytt ansvarlig» (masterprompt «Oppfølging 25»)
- `fkVals(S, screen, B, U, RV, D, guest, mob)` kjører i `nfVals` etter `akVals` og endrer data, ikke mal: `osParts` (delen `fo`: merke under navnet, «Mer» som `also`-lenker, knappen «Legg til folk», tom tekst; delen `mh`: ny linje), `osHead` (flisen `ansv` åpner «Bytt ansvarlig», linjen «Med på oppgaven: …», knappen), `tpSecs` (oppgavearket i bsf) og `dlRows` («med Marita», og rader med merket «Jeg er med på» i «Mitt»).
- Velgeren er ett overlegg `[data-fk]` (z 69) med `S.fk = {m:'add'|'by'|'del', key, q, added, notes, snap, pid, n, move, name}`; `S.fkMore` = raden som har «Mer» åpen.
- Metoder: `fkOpen(key)`, `fkBy(key)`, `fkAdd(p)` (ett klikk, ingen toast), `fkDone()` (én toast med «Angre»), `fkDelAsk/fkDel`, `fkOwner(key, navn)`, `fkRole(gren, navn)` (Ingerid har ingen rolle i oow).
- `tpEdit` med `k:'owner'`: den forrige ansvarlige legges i `people`, loggen sier «byttet ansvarlig fra … til …», og toasten «… er ny ansvarlig. … er fortsatt med på oppgaven.»
- Demomanus 239–241 og 243 i `fkDemos()`; 242, 244, 245 og 246 i `fkDemos2()` (overstyrer; hjelperne ligger i `this._fkH`).
- Flere oppgaver: `S.fkSel{uid:true}`, radene i `dlRows` får `hasFk/fkOn/fkTog…`, første rad `isFkAll` («Velg alle som vises»), linjen nederst `[data-fk-bar]` (`fkBar*`), `fkOpenMulti()`/`fkAddMulti(p)` (`S.fk.multi = [uid…]`).
- «Jeg er med på» er en gruppe (`isGroup`) nederst i «Mitt», også med oppgaver fra andre grener (`g|gren|idx` i `tp.people`).
- Oppgavearket i alle grener: linjen + «Legg til folk» (+ «Bytt ansvarlig» utenfor bsf); rader med etiketten «Bytt ansvarlig» fjernes fra RV-listene.
- `fkAskCmd(key, tekst)` i `tpAsk`: «Legg til Marita på oppgaven» / «… som medhjelper». «Legg til oppgave» har gruppen «Med på oppgaven» (flervalg), som lagres i `tp.people['m<idx>']` ved innsending. Grenmenyen skjuler oow for Ingerid.

## Arbeidsplanen – søk og filtre (masterprompt «Oppfølging 26», bare bsf)
- Modellen er `dlFm(S, mine)` (ren funksjon av tilstanden, pluss `this._dlSeen` for rader som «ikke passer lenger»): returnerer `{view, views, list, cn{fane:antall}, N, visU, any, anyF, words, who, med, area, st, pri, akt, vent, only, ok(t), medN(t), …}`. `list` er oppføringer `{group,n}` | `{t, task, nest, hit{t,x}, stale}` | `{t, x}` (deloppgave).
- `dl26(S, B, U, RV, mob, SC, fmt, prog, nOv)` lager radene og alle `dl*`-verdiene for linjen; kalles fra `dlVals` (`X26`). Fanene er `['Etter frist','Denne uken','Forfalt','Per område','Alle']`, valgt i `S.dlView` (uavhengig av `chip`). «Mitt» = `RV.scopeMineOn === '1'` (lagres i `this._dlMine`).
- Tilstand: `S.dlF = {q, qa, who{navn}, med, medMe, area{}, st{}, pri{}, akt{aktørId}, vent}`, `S.dlOnly` («Bare deloppgaver»), `S.dlAll` («Vis deloppgaver»), `S.dlPop{k,side}` (åpen liste), `S.dlSheet` (arket på mobil), `S.dlAktQ`, `S.dlMark` (markert ny oppgave). Settere: `dlSetF(p|fn)` (rydder også `fkSel` til radene som vises), `dlSetQ(v, now)` (220 ms forsinkelse), `dlClear(keepQ)`, `dlNewChk(navn)` (linjen «Oppgaven er laget, men vises ikke …» med «Vis den»).
- Uten noe satt teller fanene oppgaver + åpne deloppgaver (62), som før. Med søk eller filter er raden alltid hovedoppgaven, og fanen teller rader. «Viser X av N»: N = tallet på «Alle» uten søk og filtre.
- Radmalen har nye felt: `data-dl-row`, `hasSegs/tSegs` (merket tittel; `title` er da tom, `ttl` har teksten), `hitOn/hitText/hitGo`, `medOn/medSegs`, `staleOn`. `toast(text, undo, label)` kan ha egen knappetekst (`toastBtn`, `toastZ`).
- `fkVals`: avkryssing bare på hovedoppgaver som vises (`RV.dlVisU`/`this._dlVisU`); gruppen «Jeg er med på» vises under «Mitt» når «Ta også med oppgaver jeg er med på» er krysset av (`RV.dlMineOn && RV.dlMedMe`).
- Taster: «/» setter markøren i `[data-dl-q]`, Esc lukker listen/arket; klikk utenfor lukker listen (`this._dlDown` i componentDidMount).
- Demomanus 247–253 i `dlDemos26()`. Frøene i eldre manus nullstiller `dlF`, `fkSel`, `dlView` m.m.

## Etterarbeid på oppfølging 23–25 (9. des.)
- 23: siden til en utsending har «Endre» ved «Frist» (`n.utF{d,t,bad}`, `nfUtFristSave()`, spør om planlagte purringer skal flyttes). Purreradene har «Endre» (`utE.m = 'dt'`) og «Endre kommentar» (`utE.m = 'c'`, sender kommentaren til godkjenning).
- 24: rollen «Leser» = prop `leser` (Tweaks, seksjon «Roller») eller `pa.kLeser` (manus 238); skjuler «Endre» og «Legg til kontaktperson». «Angre» i 24 timer: `pa.kun{aktør:{blk,at,kp,om,ae}}` + `akUndo(aid)` (linjen «Lagret kl. … Endringen kan angres i 24 timer.» med knapp). Importen: `sh.step` 2–5 («Ark», «Kolonner», «Valg», «Se over»), `pa.kimpU{n,at,by,prev}` + `akImpUndo()` («Importen kan angres i 7 dager.»).
- 25: `fkOwner` lar den forrige ansvarlige bli stående også for `g|gren|idx`-oppgaver. En kollega uten rolle i grenen (`fkRole` = '') ser bare oppgaven hun er med på; ellers vises `[data-fk-no]` («Du har ikke en rolle i …», «Tilbake til Mitt»). Rettighetene er gjennomgått: en kollega som er med, har de samme valgene som den ansvarlige; gjesten har ikke «Mer», «Legg til folk» eller hurtigfeltet for deloppgaver.

## Maler og innstillinger (masterprompt «Oppfølging 27»)
- Siste krok i renderVals: `mlVals(S, screen, B, U, RV, D)` (etter `nfVals`). Den legger til menyvalgene, fanen «Maler», siden til en mal, «Profil for e-post», arkene «Avsender» (`sh.k = 'avs'`) og «Nye funksjoner» (`'nyf'`), og delen «Min signatur» i `tpprofil`.
- Maler: `nfTpls()` går gjennom `nfTplMix` (innebygde + `nf.tpls` + `S.ml.add`, med `S.ml.ov[id]` lagt over). `S.ml = {ov, add, arch{id}, ver{id:[{v,who,at,snap}]}}`. En mal kan ha `tx{s1,b1,s2,b2}`, `sms{t,pt}`, `pr[[dager, kl]]`, `fd` (dager), `w`, `ck`, `at`, `who`. `mlMeta/mlUsed/mlVers`.
- Siden til en mal er egen blokk `[data-ml]` med KOPIER av spørsmålslisten (steg 1), fanene og tekstdelen (steg 3). Malen redigeres som et liksom-utkast `nf.mal = {d, tid, isNew, sig0, note, more, vers, view}` (`d.mal = true`, `d.ml = {name, kind, for{}, by, ck, noQ, fd, pr[{n,dir,t}], w}`). `nfCur()` og `nfD()` peker på `nf.mal.d` når den er satt; `nfVals` regner da ut steg 1 og steg 3 samtidig (`nfOn: false`). `mlOpen(tid, T)`, `mlBack`, `mlSave(snap)` (ny versjon når malen er brukt), `mlCopy`, `mlArchSet`, `mlUse` («Bruk versjon 3» i et utkast; utkast har `tv`), `mlGoTab`. Fanen: `nf.tab === 'mal'`, `nf.mlG` (gruppe), `nf.mlA` (arkiverte).
- Profil: `S.pr = {mat, bsf, <gren>, ver{}}`, `prDef/prKey/prOf(S, gren, exact)`; redigering i `S.prE = {key, scr, v, tab, mode, note, err}` (siden `[data-pr]`). `nfOrg(br, pr, nm)` leser profilen (toppfarge, knapp, faktaboks, seriffer, logo, bunntekst, linje), `nfMailOf` tar `o.pr`/`o.prName`, og `m` har `bandFg, btnBg, btnFg, tint, tintFg, headFont, hasLogo/logo`. `prSave` tar bort godkjenningen på utsendinger som venter (`prHit`; sendesteg får `st:'draft', lost`). `prLook(d)` gir standard utseende.
- Avsender: `S.avs = {mat, br{gren}}`, `avOf/avChk/avSave`. Nye funksjoner: `S.nyf` (`nyOf/nyTog/nySet`); med `sms: false` gir `nfTx` alltid `sms.on = false`. Signatur: `S.sg[navn] = {title, tel, mail}` (leses av `nfSig(nm)`), buffer `S.sgE`, `sgSave/sgGo`.
- NB: funksjonen som lager avtrykket for godkjenning heter nå `nfApSig(d)`. Den het `nfSig(d)` og skygget for `nfSig(nm)` (personens signatur) fra oppfølging 23 til 27, så signaturene manglet navn og tittel i den perioden.
- `nfTx0(d)` er den gamle `nfTx`; `nfTx` legger på malens SMS-tekster og SMS-bryteren. Demomanus 254–261 i `mlDemos()`.
