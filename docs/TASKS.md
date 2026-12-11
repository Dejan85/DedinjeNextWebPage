# Tasks — Institut Dedinje

- 🟡 **EDUKACIJA-2026-11-05 — Medicinsko osoblje iz prosleđenog mejla** (kreirano 2026-11-05). Branch `codex/edukacija-medicinsko-osoblje`. Pet Word priloga iz mejla prosleđenog 05.11.2026. u 06.53. Potpuni tekstovi, posebna interna edukacija sestara/tehničara, naziv menija i ulazna kartica, fotografija iz dokumenta o stažu. Dodatni snimci i fotografije označeni u dokumentima nisu dostavljeni. Implementirano i provereno svih 85 sadržajnih stavki prema tekstu iz browsera, svih 7 oblasti interne edukacije i originalna fotografija. TypeScript i ciljani ESLint prolaze, dijagnostika u Header/types odgovara početnom stanju. Playwright potvrđuje pet celina, navigaciju, kontakt, fotografiju, mobilni prikaz i EN naziv menija. CMS dry-run uspešan za sedam stranica i navigaciju, bez upisa. Prijava vodi na postojeći /kontakt jer poseban URL nije dostavljen. Dopuna 11.12.2026: kompletan EN sadržaj za svih sedam stranica u data.en.ts, lokalizovani breadcrumbs/metadata i izbor fallback jezika. CMS skripta prenosi oba jezika i odbija nedostajući prevod. Provereno 328 SR/EN tekstualnih polja na 14 ruta, prebacivanje SR → EN → SR na svih sedam stranica, EN navigacija/kontakt i mobilne širine; tsc i ciljani ESLint prolaze, puni lint zadržava 28 ranijih problema. Ostaju objava aplikacije, primena CMS plana i ljudski pregled prevoda.

- 🟡 **NAUKA-2026-11-05 — Usklađivanje sa `miljenko-materijal`** (kreirano 2026-11-05). Postojeće NIO/SAIGE/3D stranice. Uklanjanje starog SAIGE bloka, tok inovacije, plavi uvod i podnaslovi/linkovi laboratorije, kompletan XLSX za preuzimanje. Provereno svih 39 imena/ORCID prema Excelu i identičnost tri PDF-a. Fotografije opreme i galerije nisu dostavljene. Sanity ažuriranje kroz ciljanu `update:nauka-miljenko` skriptu, podrazumevano samo plan. TypeScript i ciljani ESLint prolaze (osim šest potvrđenih ranijih grešaka u zajedničkom types fajlu), Playwright rezervnog sadržaja prolazi, puni lint 28 ranijih problema. Ispravljen Container CSS problem; Vercel preview build uspešno završen. Preview deployment dpl_B8VaMCVQkj2rSShXSyw2PsdarnDH uspešno objavljen i testiran bez prijave; prikazuje nove lokalne podatke Nauke, uključujući XLSX. Korisnik odobrio share link bez isteka. Produkciona objava aplikacije/XLSX-a i primena CMS plana ostaju otvorene.

Tracker za (1) postepenu Sanity migraciju stranica i (2) pojedinačne stavke iz
backloga. Kad task završiš → vidi "Definicija završenog taska" u
[`../CLAUDE.md`](../CLAUDE.md), i ažuriraj ovaj fajl + [`PROJECT_STATUS.md`](PROJECT_STATUS.md).

**Markeri:** ❌ nije · ✅ gotovo · 🟡 u toku

---

## Sanity migracija (obrazac u [`MIGRACIJA.md`](MIGRACIJA.md))

- ✅ Početna (`homepage`, page-builder sekcije)
- ✅ `footer` (singleton) — redizajniran 2026-08-05: zamenjene kolone "Brzi linkovi" / "Usluge" / "Kontakt" sa tri lokacije (ДЕДИЊЕ 1 / ДЕДИЊЕ 2 / ДЕДИЊЕ 3), svaka sa ugrađenom Google Maps mapom (iframe) i adresom ispod. Sanity schema `footer.ts` → `quickLinks`/`services`/`contact` polja uklonjeni, dodata `locations[]` array (max 3, tip `footerLocation`: title/localeString, mapEmbedUrl/url, address/string, city/string). **Dataset konačno migriran 2026-08-11** (`npm run migrate:footer-update`, dedikovana `-update` patch skripta — do tad je Footer.tsx tiho renderovao hardkodovan fallback jer `npm run migrate:footer` nikad nije bio pokrenut) — Дедиње 1/2 zadržavaju Хероја Милана Тепића бр. 1, Дедиње 3 ispravljena na Сокобањска 17; logo/naziv u istom tasku usklađen sa Header-om (novi `logo-icon.svg`, "НАЦИОНАЛНИ ИНСТИТУТ" umesto starog "ДЕДИЊЕ"/"Институт за КВБ"). Google Maps embed i dalje generički placeholder za sve tri (vidi `PROJECT_STATUS.md` Blokeri).
- ✅ `/rec-direktora` (`directorPage`)
- ✅ `/o-institutu` (`aboutPage`)
- ✅ `/biografija` (`biographyPage`)
- ✅ `/bibliografija` (`bibliographyPage`)

Detaljan task-breakdown za preostalih ~70 stranica (audit potvrdio 2026-07-21
da su sve hardkodovane, nema Sanity fetch). Schema strategija po tipu
sadržaja objašnjena u [`MIGRACIJA.md`](MIGRACIJA.md#schema-strategija-po-tipu-sadržaja).
Radi se sekcija po sekciju, redosled ispod.

**Status 2026-08-03: svih 6 sekcija ✅ gotovo** (Klinike, Za pacijente,
Edukacija, Nauka i istraživanje, Aktuelnosti, + Header/navigacija + O nama +
Kontakt u sekciji 6) — nema više rute na sajtu bez Sanity fetch-a, osim
stranica koje uopšte ne postoje (mrtvi linkovi, vidi Backlog) i tehničke
infrastrukture koja nije "sadržaj" (slanje email-a sa kontakt forme). Svaka
migrirana stranica i dalje zadržava hardkodovani fallback u kodu — to je
namerno (vidi `MIGRACIJA.md`), ne "nedovršena migracija".

### 1. Klinike (`clinicPage` document tip, multi-instance) — raditi prvo

- ✅ Schema `sanity/schemas/documents/clinicPage.ts` — polja iz `ClinicPageData`
  (title, slug, subtitle, areas, staffList, proceduresList,
  patientInstructions, itd.), registrovana u `schemas/index.ts`
- ✅ `CLINIC_PAGE_QUERY` (by slug) i `CLINICS_LIST_QUERY` (za hub kartice) u `sanity/lib/queries.ts`
- ✅ TS tip `ClinicPage` u `sanity/types.ts`
- ✅ `scripts/migrate-clinics.ts` (`npm run migrate:clinics`) — kreira 19 dokumenata iz `data.ts` fajlova (sve osim kardiohirurgije), potvrđeno upitom na javni Sanity API
- ✅ Konvertovano svih 19 `app/klinike/<slug>/page.tsx` (ClinicPageTemplate stranice) u server component: fetch by slug + fallback na `./data.ts` (izdvojen iz starog `const DATA`)
- ✅ `/klinike` hub — fetch liste za kartice (uključujući kardiohirurgiju, `order: 0`), fallback na statičku listu ako Sanity fetch ne uspe
- ✅ **Kardiohirurgija (20. klinika, 2026-08-03)** — `clinicPage` schema proširen opcionim poljima `organizationalStructure`, `stats[]`, `highlights[]`, `staffList.groups[].members[]` (ime+uloga, alternativa prostom `names[]`), i `units[]` (5 pod-jedinica: slug/title/heroImage/heroSubtitle/sections[] paragraph|list) — jedan `clinicPage` tip i dalje pokriva svih 20 klinika, ništa nije breaking za postojećih 19. `ClinicPageTemplate.tsx` proširen render-blokovima za `stats`/`highlights`/`organizationalStructure` + `staffList` sad renderuje `members` (ime+uloga kartice) ako postoji, inače stari `names`. `app/klinike/kardiohirurgija/[slug]/page.tsx` (5 unit ruta) konvertovan sa čitanja isključivo iz `units.ts` na fetch `clinicPage.units[]` po slug-u klinike + `find` po unit slug-u, fallback i dalje na `units.ts`. `scripts/migrate-kardiohirurgija.ts` (`npm run migrate:kardiohirurgija`) kreirao `clinicPage-kardiohirurgija` (11 procedura, 12 highlights, 29 kadar, 5 units) — potvrđeno upitom na javni Sanity API (20 klinika ukupno). Orphaned `page.module.css` obrisan.
- ✅ **Centar za strukturne bolesti srca (21. klinika) + opisi procedura Interventne kardiologije (2026-10-09)** — materijal iz foldera `docs za ubacivanje/` (2 Word dokumenta). (1) Nova klinika `/klinike/centar-strukturne-bolesti-srca` (`app/[locale]/klinike/centar-strukturne-bolesti-srca/` data/metadata/page, fallback `data.ts`; u `FALLBACK_CLINICS` hub liste i `app/sitemap.ts`): intro, 4 stats, rukovodstvo (`staffList.members`), 5 grupa procedura kao `areas`, 3 tekst-sekcije (Istorijat / Klinička istraživanja / Edukacija). (2) `/klinike/invazivna-dijagnostika` — svih 9 procedura dobilo puni opis (latinični docx pretvoren u ćirilicu). Schema `clinicPage` proširena opcionim poljima `proceduresList.detailedItems[]` (naslov+opis, prikaz kartica umesto checklist-e) i `sections[]` (ikonica+naslov+paragrafi); `ClinicPageTemplate` + CSS, `ClinicProcedureDetail`/`ClinicSection` tipovi, `CLINIC_PAGE_QUERY` ažurirani. `scripts/migrate-strukturne-interventna.ts` (`npm run migrate:strukturne-interventna`) pokrenut: kreiran `clinicPage-centar-strukturne-bolesti-srca` (order 21, `enReviewed: false`) + patch `detailedItems` na `clinicPage-invazivna-dijagnostika`. EN prevodi upisani istog dana kroz `i18n:apply-translations` (55 polja, `enReviewed: false` — čeka pregled vlasnika u Studio-u). `Dopuna istog dana: 4 fotografije iz docx-a (`public/images/strukturne/`) — uz Istorijat, aortnu, mitralnu i trikuspidnu proceduru; procedure prebačene iz `areas` u `proceduresList.detailedItems` (sa opcionim `image`), `sections[].image` dodato, `areas` više nije obavezno (`npm run migrate:strukturne-images-update`, patch čuva EN prevode). Kolaž sa TAVI akademije isečen na 2 fotografije (`tavi-akademija-2023-a/b.jpg`, sharp) i prikazan kao centrirana galerija (nov `sections[].images[]`, `.gallery`/`.galleryPhoto` u CSS-u, visina 360px, razmak 24px; na mobilnom jedna ispod druge). Procedure slike ostaju u karticama, ograničene `max-height: 460px`. Vizuelno provereno Playwright-om na 1000–1900px. `tsc` i eslint na dirnutim fajlovima čisti.
- ✅ **Centar za srčanu slabost — korigovan tekst + 4 slike, i uloga dr Petra Vukovića (2026-10-11)** — materijal iz `docs za ubacivanje/02/sajt csi.docx`. `/klinike/centar-srcana-slabost`: nov sadržaj (Рад на одељењу, организационе јединице, Списак процедура kao 4 kartice sa listama — Дијагностика / Интензивна нега / Интервентна кардиологија / Кардиохирургија, Упутство за болеснике sa ambulantom, dokumentacijom i kontaktom), `areas` ispražnjen. Slike u `public/images/srcana-slabost/`. `clinicPage.proceduresList.detailedItems[]` dobio opciono `photos[]` (src + localeString potpis; `ClinicPageTemplate` renderuje `<figure>`), a redovi opisa koji počinju sa "• " prikazuju se kao lista. Kardiohirurgija: Доц. др Петар Вуковић sada "Заменик управника Клинике за кардиохирургију и Начелник службе за срчану слабост". Skripta `npm run migrate:srcana-slabost` pokrenuta (patch, `enReviewed: false`; EN prevod svih 41 polja upisan istog dana kroz `i18n:apply-translations`, `enReviewed: false`). Ispravljene očigledne štamparske greške iz docx-a (Транспланрација, спасашава, заслистака, оптимализују). `tsc` čist, `npm run lint` 28 problema (isto kao baseline pre izmena, bez regresije).
- ✅ **Centar za strukturne bolesti srca — korigovan i proširen tekst + nove slike (2026-10-11)** — materijal iz `docs za ubacivanje/03/` (docx + 7 slika, od dr Matije Furtule). `/klinike/centar-strukturne-bolesti-srca`: prošireni intro (2 paragrafa), Istorijat (8 paragrafa), procedure sa punim opisima i napomenama o RFZO finansiranju, nova sekcija "Будући правци развоја", "Пут пацијента" (`patientInstructions`), tim (`staffList`: rukovodstvo + druga grupa sa 8 lekara kao `names`). Nove slike u `public/images/strukturne/`: MitraClip 2 (mitralna sada ima 2 slike kroz `proceduresList.detailedItems[].photos[]`, prikazane u redu — nov `.photoRow` u `ClinicPageTemplate`), plućna valvula (jedna slika, png 5MB → jpg 2000px, `pulmonalna-valvula-procedura.jpg`), "45 godina Instituta" (dodata u galeriju Istorijata — docx ne kaže gde ide, vlasnik može da premesti). Ostale slike iz foldera su duplikati već postojećih. `npm run migrate:strukturne-korekcija` (patch, čuva EN prevode za nepromenjene SR stringove) + EN prevod 40 novih polja kroz `i18n:apply-translations` (`enReviewed: false`). `tsc` čist, `npm run lint` 28 problema (baseline).
- ✅ **Neurokardiološka laboratorija — nov tekst + uputstvo za pacijente (2026-10-11)** — `docs za ubacivanje/04/` (`NKL SAJT.docx`, `NKL UKUPSVO SAJT.docx`): Историјат, Примена метода, Нове технологије, Будући правци, Тим, Процедуре, Упутство за пацијенте. `ClinicPageTemplate` sada `sections[]` i `patientInstructions` renderuje kroz `ProcedureDesc` (redovi "• " → lista). `npm run migrate:neurokardioloska` (patch, čuva EN gde SR nepromenjen) + EN prevod (`i18n:apply-translations`, `enReviewed: false`).
- ✅ **Kardiohirurgija — detaljni opisi 7 procedura (2026-10-11)** — `docs za ubacivanje/06/Tekst za sajt.docx` (latinica → ćirilica). `/klinike/kardiohirurgija`: `proceduresList.detailedItems[]` (revaskularizacija miokarda, zamena zalistaka, rekonstrukcija zalistaka, hirurgija aorte, akutna disekcija aorte, minimalno invazivne, robotska) sa podnaslovima; `ProcedureDesc` u `ClinicPageTemplate` podržava "## " podnaslov. `areas` (11 kratkih kartica) zadržane kao pregled. `npm run migrate:kardiohirurgija-procedure` (patch) + EN 22 polja (`enReviewed: false`). Ispravljene očigledne greške u tekstu (vidi PROJECT_STATUS dnevnik). `tsc` čist, lint 28 (baseline).
- ✅ **Elektrofiziologija — nov tekst odeljenja (2026-10-11)** — `docs za ubacivanje/07/` (predlog dr Branka Đurđevića). `/klinike/elektrofiziologija`: intro + istorijat, procedure u 3 grupe (`proceduresList.detailedItems[]` sa listama), sekcije Нове технологије / Будући правци развоја, novo uputstvo za pacijente (`ProcedureDesc`: "## " podnaslovi, "• " liste). Nema izmena šeme/template-a. `npm run migrate:elektrofiziologija` (patch, čuva EN) + EN prevod 39 polja (`enReviewed: false`). `tsc` čist, lint 28 (baseline).
- ✅ **Odeljenje preoperativne pripreme (22. klinika, 2026-10-11)** — `docs za ubacivanje/08/` (docx bez opisa). Nova klinika `/klinike/preoperativna-priprema` (`app/[locale]/klinike/preoperativna-priprema/` data/metadata/page, fallback `data.ts`; u `FALLBACK_CLINICS` hub liste i `app/sitemap.ts`): 7 koraka kliničkog puta kao `proceduresList.detailedItems`, sekcije (istorijat, tim, rad odeljenja, principi, psihološka priprema, prehabilitacija, nove tehnologije, budući pravci, stručna osnova), `patientInstructions` (radno vreme, dokumentacija, terapija, infekcija, kontakt). Nema izmena šeme/template-a. `npm run migrate:preoperativna-priprema` (createOrReplace, order 22) + EN 66 polja (`enReviewed: false`). Fotografije/infografika iz docx predloga ne postoje. Postojeća `/za-pacijente/preoperativna-priprema` NIJE menjana — njen tekst o terapiji (isključiti antiagregacione 5 dana, antikoagulantne 3 dana pre prijema) protivreči novom („terapiju ne prekidati samostalno”) → čeka odluku vlasnika. `tsc` čist, lint 28 (baseline).
- ✅ **Kardiohirurgija — dopuna: hirurgija srčanog ritma (2026-10-11)** — `docs za ubacivanje/09/Hirurško lečenje ritma.docx` (mail „Dopuna za kliniku za kardiohirurgiju”, latinica → ćirilica, ispravljene štamparske greške: „najčešči”, „zaliska”, „radiofrekvebtna”, „-šloga”). `/klinike/kardiohirurgija`: nova (8.) procedura „Хирургија срчаног ритма” (atrijalna fibrilacija, krioablacija/RF) u `proceduresList` — umetnuta ispred robotske, `items` + `detailedItems`. Nema izmena šeme/template-a. `npm run migrate:kardiohirurgija-procedure` (patch; prepisuje ceo `proceduresList` pa su EN prevodi ponovo upisani — 7 starih remapirano na nove ključeve + 3 nova polja, `i18n:apply-translations`, `enReviewed: false`). Provereno: `/klinike/kardiohirurgija` i `/en/klinike/kardiohirurgija` 200, SR/EN tekst prisutan, latinica kroz `transliterate`; `tsc` + eslint čisti. U istom folderu je prvobitno stajao i docx za preoperativnu pripremu, ali ga u trenutku rada više nije bilo (nije obrađen).
- ✅ **Kardiologija — invazivne/interventne procedure (folder 12, 2026-10-11)** — `docs za ubacivanje/12/Sajt_Dedinje.docx` (Vanja Bojić, latinica → ćirilica): 11 procedura (9 ranijih koronarnih + nove „Перикардиоцентеза” i „Ендомиокардна биопсија”, dopunjena „Катетеризација десног срца”) kao popup blok `technologies` („Инвазивне и интервентне процедуре”) na `/klinike/kardiologija`; 3 slike (`public/images/kardiologija/`: koronarografija→Коронарографија, pci-stent→ПЦИ, ffr→ФФР; raspored po proceni jer docx ne imenuje slike). Rešava watch-item iz foldera 11 (procedure uklonjene sa `invazivna-dijagnostika`). `migrate:klinike-folder11 kardiologija` + EN 34 polja (`enReviewed: false`). Nema posebne stranice Odeljenja invazivne kardiologije (tim/istorijat nisu dostavljeni).
- ✅ **Klinike/službe — nov sadržaj po strukturi prof. Otaševića + navigacija (2026-10-11)** — `docs za ubacivanje/11/` (14 docx + 1 jpg; folder 10 = sken „Организационе јединице” sa ručnim oznakama, preskočen). Struktura: Историјат / Тим / Процедуре / Нове технологије / Будући правци (+ упутство за пацијенте). Prepisani `data.ts` + Sanity za 10 stranica: `anesteziologija` (3 verzije docx → „Финално”; Јагодић в.д. управник, 3 slike u `public/images/anesteziologija/`), `vaskularna-hirurgija` (docx latinica → ćirilica; 9 tema „Информације за пацијенте”, 6 slika u `public/images/vaskularna/`), `laboratorija` (lista analiza kao popup grupe — „crveno = padajući meni”; uputstva), `kv-dijagnostika` (CT i MR), `invazivna-dijagnostika` (sada samo periferne endovaskularne procedure + 4 stat kartice), `neinvazivna-dijagnostika-srca`, `cusmo` (zbijena verzija + sekcija „Опширније” sa ranijim detaljnim tekstom), `transfuzija`, `kardiovaskularna-rehabilitacija`, `neurokardioloska-laboratorija` (tim + slika HUTT-a; saglasnost pacijenta .jpg NIJE objavljena). `ProcedureDesc` u `ClinicPageTemplate` podržava red `![potpis](/putanja.jpg)` kao sliku sa potpisom. Navigacija: uklonjena duplirana stavka „Актуелности” iz AKTUELNOSTI, „Информатор о раду” prebačen u О НАМА (ruta ostaje `/aktuelnosti/informator`) — `Header.tsx` fallback + `migrate-navigation.ts` + Sanity patch. Skripte: `npm run migrate:klinike-folder11 -- <slug>[:unset]` (generički patch, čuva EN), `npm run migrate:navigation-informator`; EN prevod 340 jedinstvenih stringova / 400 polja kroz `i18n:apply-translations` (`enReviewed: false`). `tsc` čist, `/klinike/<slug>` i `/en/…` 200 za svih 10. **Otvoreno:** link na uputstvo za pripremu u NKL docx nije dat (placeholder); „Опширније” link za neinvazivnu dijagnostiku (stari detaljni materijal nije u repou); radiološka slika PAD ima datum na ekranu; opis 9 koronarnih procedura uklonjen sa `invazivna-dijagnostika` (pripadaju Odeljenju invazivne kardiologije — treba mu stranica); Др Ненад Илијевски nije u novom spisku Тима vaskularne (uklonjen).
- 🟡 **Hub `/klinike` — hijerarhija klinika/odeljenja (2026-10-18)** — feedback vlasnika (dokument sa slikom problema). **Urađeno:** nova konfiguracija `app/[locale]/klinike/hierarchy.ts` (`HUB_ENTRIES`) + komponenta `components/shared/ClinicGroupCard/`: klinika sa odeljenjima je „kutija” (naslov vodi na stranicu klinike, ispod klikabilna odeljenja iste visine), ostalo su samostalne kartice. Grupe: Kardiologija (elektrofiziologija, centar strukturne bolesti srca, preoperativna priprema, neurokardiološka laboratorija), Služba za КТ и МР (kv-dijagnostika + invazivna-dijagnostika; naslov bez stranice), Клиника за рехабилитацију (fizikalna medicina + kardiovaskularna rehabilitacija; naslov bez stranice). Anesteziologija, CUSMO i neinvazivna dijagnostika ostaju samostalne kartice (nisu u dokumentu — odluka vlasnika). **Patologija obrisana** (`klinicka-patologija` ruta, sitemap, `migrate-clinics.ts`; redirect na `/klinike`). Slug koji nije u `HUB_ENTRIES` ili nema stranicu se ne prikazuje. Tekstovi hub stranice prebačeni u `messages/{sr,en}.json` (`KlinikePage`), pa je `/en/klinike` kompletno na engleskom (EN prevod moj, `enReviewed` ne važi — pregledati). `metadata.ts` hub-a i `FALLBACK_CLINICS` i dalje samo SR. `tsc`, eslint, build i lint (28, baseline) prošli.
  - ❌ **Ostavljeno za kraj (odluka 2026-10-18, još razmišljamo):** jedinstven izgled svake klinike/odeljenja. Dokument vlasnika kaže „svaka klinika/odeljenje treba da izgleda identično: 1. prvo deo O klinici/odeljenju” — spisak je prekinut posle prve tačke. Vizuelno su sve na istom `ClinicPageTemplate`, ali se sekcije razlikuju (neke imaju stats/organizacionu strukturu/highlights, neke samo opis i procedure). Predlog (nepotvrđen): fiksan redosled sekcija Историјат → Тим → Процедуре → Нове технологије → Будући правци → Упутство за пацијенте, prazne se ne prikazuju. Treba pitati vlasnika za ostatak spiska pre izmene šablona.
  - ✅ **Procedure kao popup — podrazumevani šablon (2026-10-18)** — feedback vlasnika (kardiohirurgija: opisi procedura zauzimaju previše mesta; primer je popup na Kardiologiji). `ClinicPageTemplate`: `detailedItems` se sada **uvek** otvaraju u popup-u (inline samo ako je eksplicitno `popup: false`); modal izdvojen u `ProcedureModal`. Kartice iz `areas` čiji se naslov poklapa sa naslovom u `detailedItems` postaju dugme „Детаљније” koje otvara popup; takve stavke se ne ponavljaju u zasebnom bloku (blok „Опис процедура” na kardiohirurgiji nestaje). Kardiohirurgija: 8 naslova u `detailedItems` usklađeno sa karticama (`data.ts` + `npm run migrate:kardiohirurgija-naslovi`, patchuje samo SR naslov); kartice bez opisa (Урођене мане, Хирургија срчане слабости, Хибридне процедуре) ostaju neklikabilne. Novi ključ `ClinicPage.moreInfo` (sr/en). EN naslovi opisa usklađeni sa EN naslovima kartica (ista skripta), pa su kartice klikabilne i na `/en`; provereno HTTP/HTML (SR + EN, 14 ruta, 200, bez `[object Object]`). Vizuelne ispravke: liste u opisu bez uvlačenja (`.procedureBullets` `padding-left: 0`), slike u popup-u (`photos`) i uzastopne `![…]` slike u opisu stoje jedna do druge (`.photoRow`). Klik/popup ponašanje proveriti ručno u browseru. Tekstovi opisa NISU skraćeni (vlasnik traži „nekoliko rečenica” — treba odluka/skraćena verzija). ❌ Dodatna stavka iz istog dokumenta: „Najznačajniji rezultati” — sekcija već postoji (`highlights`) samo na kardiohirurgiji; za ostale klinike vlasnik će tražiti popis. `tsc` čist, lint bez novih problema u izmenjenim fajlovima.
  - ✅ **Rukovodstvo umesto celog tima + toggle sekcije (2026-10-18)** — feedback vlasnika (Rukovodstvo i tim ljudi sklanjamo sa svih stranica; ostaje upravnik klinike/odeljenja i glavna sestra, odmah ispod „O klinici“ sa ikonicom; dodatne stavke tipa Budući pravci razvoja / Nove tehnologije kao toggle). Samo `ClinicPageTemplate` + CSS + `ClinicPage.leadership` (sr/en), **bez izmena Sanity podataka**: `staffList` se filtrira u `getLeadership()` po ključnim rečima (управник, начелник, руководилац, главна сестра/главни…, одговорни техничар; isključeno заменик, шеф, начелник операционог блока / Центра за минимално…). Nema posebnog bloka „Тим“; `sections[]` naslova „Тим“ se ne prikazuju. `sections[]` čiji naslov počinje sa „Нове технологије“ / „Будући правци“ idu u zajednički blok sa `<details>` toggle-ovima (zatvoreni). **Watch:** prepoznavanje je heuristika — proveriti ručno: kardiohirurgija prikazuje samo Мићовића (nema glavne sestre u podacima), neurokardiološka samo glavnu sestru (načelnik nije označen u tekstu), CUSMO ništa (rukovodilac je u naslovu grupe), neinvazivna samo načelnicu. Ako vlasnik želi preciznost, dodati eksplicitno polje (`leadership[]`) u `clinicPage` šemu. `tsc` + eslint čisti.
  - ✅ **Tri boxa ispod „О клиници” + patient info samo kao link (2026-10-18)** — feedback vlasnika (screenshot sa 24/7 trakom). `ClinicPageTemplate`: blok „Руководство” zamenjen redom boxova (`.infoBoxes`): upravnik/načelnik, glavna sestra/tehničar (razlikuje se po `isNurse()` regex-u nad imenom+ulogom, ikonica `fa-user-nurse`) i box-link „Информације за пацијенте” → `/za-pacijente/uputstva#<slug>` (prikazuje se kad klinika ima `patientInstructions`). Inline blok „Упутство за пацијенте” (naslov + paragrafi) sa dna stranice **uklonjen** — tekst ostaje u Sanity-ju i prikazuje se samo na `/za-pacijente/uputstva`. Novi ključevi `ClinicPage.headNurse` / `patientInfo` (sr/en). Bez izmena Sanity podataka. Watch: ako klinika nema prepoznatu glavnu sestru, box se ne prikazuje (isto ograničenje heuristike kao gore). `tsc` + eslint čisti.
  - ❌ **Čeka sadržaj:** stranice Odeljenja za kardiologiju, Odeljenja za invazivnu kardiologiju i Hišpertenzije (na hub-u se ne prikazuju dok ne stignu tekstovi). Meni „КЛИНИКЕ” u headeru i dalje bez padajućeg podmenija (nije traženo).

`npm run build` i `npx tsc --noEmit` prolaze bez grešaka; `npm run lint` na baseline-u (31 problem, nepromenjeno). Migrirane klinike: vaskularna-hirurgija, anesteziologija, invazivna-dijagnostika, elektrofiziologija, neurokardioloska-laboratorija, cusmo, neinvazivna-dijagnostika-srca, centar-srcana-slabost, poliklinika, kardiologija, kv-dijagnostika, telemedicina, edukacija-prevencija, fizikalna-medicina, kardiovaskularna-rehabilitacija, apteka, laboratorija, transfuzija.

### 2. Za pacijente (12 stranica, generički `page` builder + izuzeci)

- ✅ Schema: 8 novih reusable content-block objekata (`introSection`, `bannerBlock`, `cardGridBlock`, `checklistBlock`, `contactDirectoryBlock`, `accordionBlock`, `faqBlock`, `tabsBlock`) — registrovani u `sanity/schemas/index.ts`, `page.ts`'s `pageBuilder.of[]` array; `subtitle` polje dodano na `page` document (fallback). Korišćeni za sve oblike sadržaja (jednostavne info-stranice sa ikonama/tekstima, FAQ, tabove sa slikama/info-blokovima, direktoijume kontakata sa vremenom, liste procedura i proveravanja).
- ✅ TS tipovi: `IntroSectionBlock`, `BannerBlockData`, `CardGridBlockData`, `ChecklistBlockData`, `ContactDirectoryBlockData`, `AccordionBlockData` (+`AccordionBlockItem`/`AccordionSection`), `FaqBlockData` (+`FaqBlockItem`), `TabsBlockData` (+`TabsBlockTab`/`TabsBlockInfoItem`), `PatientPageBlock` unija, `PatientPage` convenience tip.
- ✅ Query: `PAGE_BY_SLUG_QUERY` ažuriran sa `subtitle` selekcijom (već uključuje `pageBuilder[]` generički, bezbedan reuse za buduće sekcije).
- ✅ React komponente: `IntroSection`, `BannerBlock`, `CardGrid`, `ChecklistBlock`, `ContactDirectory`, `ProcedureTabs` (wrapper oko `SidebarTabs` + `InfoBlock` ekstrakcija iz duplikata u kardiologija/vaskularna-hirurgija), `PageBuilder` renderer (components/shared/PageBuilder/), sve sa `.module.css`; `AmbulanteAccordion`/`FaqAccordion` reusovane bez izmena.
- ✅ Migraciona skripta `scripts/migrate-za-pacijente.ts` (`npm run migrate:za-pacijente`) — svih 12 `page` dokumenata kreirano i potvrđeno upitom na javni Sanity API.
- ✅ Konvertovano svih 12 `app/za-pacijente/<slug>/page.tsx` u server component: fetch by slug + fallback na `./data.ts` (sadržaj izdvojen iz starog page.tsx). Duplirane CSS klase iz 12 page.module.css fajlova konsolidovane u shared komponente (`.module.css` po komponenti).

Migrirane rute (sa Sanity `page` document slug-ima): ambulante ("ambulante", accordionBlock), cesta-pitanja ("cesta-pitanja", faqBlock 58 stavki), elektrofizioloske-procedure ("elektrofizioloske-procedure", accordionBlock), elektrostimulativne-procedure ("elektrostimulativne-procedure", accordionBlock), informacije-o-stanju ("informacije-o-stanju", introSection+bannerBlock+contactDirectoryBlock+cardGridBlock+2×bannerBlock), kardiohirurski-konzilijum ("kardiohirurski-konzilijum", introSection+bannerBlock+checklistBlock+2×bannerBlock+cardGridBlock), kardiologija ("kardiologija-za-pacijente", tabsBlock 12 tabova), plan-ishrane ("plan-ishrane", introSection+2×cardGridBlock+bannerBlock), preoperativna-priprema ("preoperativna-priprema", accordionBlock), prijem ("prijem", accordionBlock), vaskularna-hirurgija ("vaskularna-hirurgija-za-pacijente", tabsBlock 3 taba), vaskularni-konzilijum ("vaskularni-konzilijum", introSection+cardGridBlock+2×bannerBlock).

`npm run build` (exit 0) i `npm run lint` (29 problema, 2 manje nego bazeline od 31) prolaze bez regresija; sve 12 `/za-pacijente/*` rute vidljive kao dinamičke server-rendered u build-u.

**Napomena:** infrastruktura `page` builder + 8 reusable block tipova izgrađena ovde je direktno reusovana za Edukaciju (sekciju 3, ✅ gotovo — usput dodala 2 nova block tipa, `timelineBlock`/`lectureScheduleBlock`) i Nauku-istraživanje (sekciju 4, ✅ gotovo — usput dodala 2 polja na `cardGridBlock` + 1 nov block tip `documentListBlock`) — `PAGE_BY_SLUG_QUERY`, komponente i pattern fallback-a se direktno kopiraju bez izmena. Sledeće na redu: Aktuelnosti sekcija (sekcija 5).

### 3. Edukacija (16 stranica — audit otkrio 16, ne 12 kako je ranije procenjeno)

- ✅ Popis potvrđen tokom rada: 13 stranica generički `page` builder (hub + interna-edukacija + kme-2024 hub + kme-medicinske-sestre-tehnicari + kongresi + medjunarodni-kongresi + edukativni-programi hub + radionice + sestrinska-edukacija hub + 4 podstranice), + **3 škole** (`skola-ehokardiografije-*`, `skola-hipertenzije-*`, `skola-vaskularnog-ultrazvuka`) koje nisu stale u generički `page` builder — dobile bespoke `schoolPage` multi-instance document tip (kursevi/statistika/tim/zahtevi/ispit, sekcije po uzoru na `clinicPage`).
- ✅ 2 nova reusable `pageBuilder` block tipa (pored postojećih 8 iz za-pacijente): `timelineBlock` (wrapuje postojeći `timeline` object, za istorijat sekcije) i `lectureScheduleBlock` (tabovi po godinama sa predavanjima/predavačima, za KME raspored — reuse postojeće `TemePredavaciTabs` komponente). `cardGridBlock` dobio opciono `href` polje (kartica postaje klikabilna) da bi hub/nav stranice mogle da se migriraju bez gubitka navigacije.
- ✅ `sanity/schemas/documents/schoolPage.ts` — nov multi-instance document tip, registrovan u `schemas/index.ts`; `SCHOOL_PAGE_QUERY` u `queries.ts`; TS tip `SchoolPage` (+ prateći tipovi) u `sanity/types.ts`.
- ✅ Nove React komponente: `TimelineBlock`, `LectureScheduleBlock` (components/shared/), `SchoolPageTemplate` (`app/edukacija/programi/_components/`, po uzoru na `ClinicPageTemplate`) — sve registrovane u `PageBuilder.tsx`/`components/shared/index.ts`.
- ✅ `scripts/migrate-edukacija.ts` (`npm run migrate:edukacija`) — kreira 13 `page` + 3 `schoolPage` dokumenata; pokrenut uspešno, svih 16 potvrđeno upitom na javni Sanity API.
- ✅ Svih 16 `app/edukacija/**/page.tsx` konvertovano u server component (fetch by slug + fallback na `data.ts`); `kme-medicinske-sestre-tehnicari/page.tsx` prethodno bio `"use client"` (blokirao `generateMetadata`/Sanity fetch) — refaktorisan na server component, interaktivni tabovi ostaju u zasebnoj client komponenti (`TemePredavaciTabs`), isti obrazac kao `ProcedureTabs`. Prateći `layout.tsx` (wrapper za metadata na client stranici) obrisan kao suvišan.
- ✅ Orphaned `page.module.css` (16 fajlova) i `app/edukacija/constants.ts` obrisani nakon migracije sadržaja u shared komponente/`data.ts` (isti pattern kao za-pacijente).
- `npx tsc --noEmit`, `npm run build` (exit 0, svih 16 ruta vidljivo kao dinamičke) i `npm run lint` (29 problema, identično baseline-u) prolaze bez regresija.

**Watch-item (namerna pojednostavljenja radi reuse generičkih blokova):** `medjunarodni-kongresi` i `radionice` su na starom sajtu imali kuriran foto-galerije uz svaku stavku — `cardGridBlock` nema polje za sliku pa su fotografije izostavljene (tekstualni sadržaj u potpunosti očuvan, ikonica zamenjuje sliku). Ako se ubuduće želi vizuelni parity, trebalo bi dodati opciono `image` polje u `cardGridBlock` (slično kako je dodato `href`).

### 4. Nauka i istraživanje (generički `page` builder) — **struktura promenjena 2026-10-11, vidi poslednju stavku ove sekcije; ispod je istorijski opis (CIV/lista istraživača/cardioview3d-lab više ne postoje kao zasebne stranice)**

- ✅ 5 od 7 stranica migrirano na `page` document tip sa reuse `PAGE_BY_SLUG_QUERY` + fallback na `data.ts`: `centar-izuzetnih-vrednosti` (introSection + bannerBlock + cardGridBlock + bannerBlock), `saige-projekat` (introSection + bannerBlock + cardGridBlock[numbered] + bannerBlock), `aktuelnosti` (ugnježdeno pod nauka-istrazivanje, slug `nauka-istrazivanje-aktuelnosti` da izbegne koliziju sa root `/aktuelnosti` sekcijom 5), `lista-istrazivaca` (introSection[stats 62 istraživača / 4 kategorije] + accordionBlock, stara bespoke `ResearchersAccordion` komponenta obrisana — data shape je 1:1 sa postojećim `accordionBlock` + `AmbulanteAccordion` renderer), `nio` (introSection[stats 2020/2025/4] + bannerBlock + **nov** `documentListBlock` za PDF listu). `/nio/page.tsx` bio `"use client"` (blokirao Sanity fetch/generateMetadata) → refaktorisan na server component, PDF interaktivnost prebačena u novu client komponentu `DocumentListBlock`.
- ✅ Schema izmene: `cardGridBlock` dobio opciona `date` i `category` polja (za `aktuelnosti` kartice); **nov** `documentListBlock` object tip (`sanity/schemas/objects/documentListBlock.ts`, registrovan u index.ts i `page.ts` pageBuilder.of[]), reusable infrastruktura za PDF liste na `/aktuelnosti/informator`, `/aktuelnosti/casopis-dedinje`, `/akta-instituta` (u backlogu, čeka materijal od vlasnika).
- ✅ `scripts/migrate-nauka-istrazivanje.ts` (`npm run migrate:nauka-istrazivanje` dodat u package.json) — 5 `page` dokumenata kreirano, potvrđeno upitom na javni Sanity API. Orphaned `page.module.css` (5 fajlova) obrisani.
- ✅ **`cardioview3d-lab` (2026-08-03, politika izuzetka svesno probijena na eksplicitan zahtev vlasnika sajta — "apsolutno sve na Sanity")**: migrirana kao `page` dokument (slug `cardioview3d-lab`, section `nauka-istrazivanje`) koristeći `tabsBlock` proširen sa 3 nova opciona polja po tabu: `introList[]` (prosta lista odmah posle uvoda, za "3D Print Core" mašine), `focusCards[]` (naslov + tekst ili lista stavki, za "focus grid" kartice), `outroParagraphs[]` (zaključni tekst posle kartica). `ProcedureTabs.tsx` i `ProcedureTabs.module.css` prošireni odgovarajućim render-blokovima. Stara custom stranica (ručni `TabbedPanel` sa inline JSX) zamenjena sa `PageBuilder`/`ProcedureTabs` — ista infrastruktura kao ostatak sajta, umesto jedne poslednje bespoke stranice. `scripts/migrate-cardioview3d-lab.ts` (`npm run migrate:cardioview3d-lab`) kreirao dokument, potvrđeno upitom na API (3 taba). Orphaned `page.module.css` obrisan. `/workshop` redirect ostaje nepromenjen (nema sadržaja).

- ✅ **Reorganizacija Nauke (2026-10-11)** — email Miljenka i Dragiše + `docs za ubacivanje/04/`. (1) Nova sekcija „Наука” na početnoj (`app/[locale]/page.tsx`, `SCIENCE_CARDS`, hardkodovano sr/en kao partneri) između „Наше клинике” i „Наши партнери”: 3 kartice NIO / SAIGE / 3D лабораторија. (2) **CIV i lista istraživača prebačeni u NIO** (`/nauka-istrazivanje/nio` — jedna duža stranica: NIO uvod + dokumenta → CIV sa novim odlukama 2026 → lista istraživača, 39 istraživača po xlsx od 03.09.2026., `nio/researchers.ts`); stare rute `/centar-izuzetnih-vrednosti` i `/lista-istrazivaca` + `page` dokumenti obrisani, `next.config.ts` redirects → `/nio`. Tri PDF-a iz foldera u `public/pdf/` (`odluka-akreditacija.pdf` = NIO 08.07.2025., `odluka-akreditacija-civ.pdf`, `odluka-status-civ.pdf`). (3) **CardioView3D LAB → „3D лабораторија”** (`/nauka-istrazivanje/3d-laboratorija` + `[slug]` podstranice aditivne-tehnologije / inzenjering-i-razvoj / prototipiranje-i-proizvodnja; `page` dokumenti `3d-laboratorija[-slug]`), redirect sa `/cardioview3d-lab`. (4) **SAIGE** nova struktura (3 ključne oblasti + 4 tab-kartice sa strane). (5) Meni: uklonjeni CIV, Lista istraživača, Korisni linkovi (4), Monografija — `navigation` u Sanity patchovan samo na `nauka` stavci; `Header.tsx` fallback i `migrate-navigation.ts` usklađeni. `CardGrid` podržava eksterne `http` linkove (nov tab). Skripte: `npm run migrate:nauka-istrazivanje` (prepisana), EN prevod 213 polja kroz `i18n:apply-translations` (`enReviewed: false`). **Otvoreno:** nema fotografija (docx ih traži — galerija 3D lab, slike na karticama), linkovi proizvođača štampača treba proveriti, `izvestaj-nio-2020..2023.pdf` i dalje ne postoje u `public/pdf/`.

### 5. Aktuelnosti (9 stranica — ✅ gotovo, 2026-08-03)

Korisnik eksplicitno tražio migraciju **uključujući poznati PDF-link bug** —
sadržaj (i greška) preneti as-is u Sanity, admin ispravlja kroz Studio umesto
u kodu. Jedan generički `news` tip nije pokrivao sve podsekcije (bitno
različita polja), pa je urađeno više multi-instance document tipova:

- ✅ `news.ts` (postojeći, dopunjen poljem `fullText`) — **vesti** (302 dokumenta iz WordPress migracije 2026-08-05 + 6 originalni placeholder dokumenata obrisani, `mainImage` stvarno upload-ovan iz WordPress featured images u Sanity asset preko migracione skripte, ne samo putanja)
- ✅ **nov** `video.ts` — **gostovanja** (6 dokumenata: youtubeId/source/date/description/fullText/isNew/order)
- ✅ **nov** `announcement.ts` — **obaveštenja** (7 dokumenata: date/icon/type/text/important/order)
- ✅ **nov** `jobPosting.ts` — **oglasi i konkursi** (6 dokumenata: date/type/icon/text/active/deadline/order)
- ✅ **nov** `magazineIssue.ts` — **Časopis Dedinje izdanja** (6 dokumenata: volume/number/year/title/topics/pdfUrl/coverColor/order — `pdfUrl` prenet sa postojećom greškom, i dalje vodi na CV direktora umesto na pravi časopis)
- ✅ **nov** singleton `informatorPage.ts` — hero tekst/datumi/PDF link/6 sekcija sadržaja/kontakt (isti PDF-link bug prenet as-is)
- ✅ Queries u `sanity/lib/queries.ts`: `NEWS_QUERY`/`NEWS_BY_SLUG_QUERY` (dopunjeni), `VIDEOS_QUERY`/`VIDEO_BY_SLUG_QUERY`, `ANNOUNCEMENTS_QUERY`, `JOB_POSTINGS_QUERY`, `MAGAZINE_ISSUES_QUERY`, `INFORMATOR_QUERY`. TS tipovi: `News` (dopunjen), `VideoItem`, `Announcement`, `JobPosting`, `MagazineIssue`, `InformatorPage`/`InformatorSection`.
- ✅ `scripts/migrate-aktuelnosti.ts` (`npm run migrate:aktuelnosti`) — originalno seed-ovan 6+6+7+6+6+1=32 dokumenta (placeholder sadržaj); **vesti su nakon WordPress migracije 2026-08-05 zamenjeni sa 302 članka + 6 starih izbrisano** (trenutno ukupno gostovanja 6, obaveštenja 7, oglasi-konkursi 6, časopis 6, informator 1 singleton).
- ✅ Konvertovane sve rute: `vesti/page.tsx` i `[slug]/page.tsx` + `metadata.ts` (server component, `urlFor()` za sliku, `formatSrDate()` helper za ISO→srpski format), `gostovanja/page.tsx` (server wrapper + nov client `GostovanjaClient.tsx` sa filter/search/sort logikom nepromenjenom), `gostovanja/[slug]/page.tsx` (server + mali client `GostovanjeVideo.tsx` samo za play-state), `obavestenja/page.tsx` (server wrapper + `ObavestenjaClient.tsx`), `oglasi-konkursi/page.tsx` (server wrapper + `OglasiKonkursiClient.tsx`), `casopis-dedinje/page.tsx` (server wrapper + `CasopisDedinjeClient.tsx`, PDF-viewer toggle state ostaje client), `informator/page.tsx` (server wrapper + `InformatorClient.tsx`), `page.tsx` (hub — fetch top-N iz svih tipova umesto zasebnih hardkodovanih preview nizova).
- ✅ Homepage (`app/page.tsx`) prešao sa `import { VESTI }`/`import { GOSTOVANJA }` na Sanity fetch (`NEWS_QUERY`/`VIDEOS_QUERY`), fallback ostaje na `constants.ts` nizove.

**Napomena uz sve sekcije:** svaka stranica zadržava hardkodovani fallback
(isti obrazac kao ostale Sanity stranice) — ako Sanity fetch ne uspe,
stranica i dalje radi. Svi hardkodovani `constants.ts`/inline-nizovi namerno
ostavljeni u kodu kao taj fallback izvor (ne brisani).

### 6. Header/navigacija, početna (ostatak), O nama podstranice, Kontakt — ✅ gotovo, 2026-08-03

Korisnikov eksplicitan zahtev: "apsolutno sve mora biti na Sanity-ju" — poslednji
krug pokrivao je sve preostale hardkodovane delove sajta van klinika/za-pacijente/
edukacije/nauke/aktuelnosti.

- ✅ **Header/glavni meni** — `navigation` singleton proširen na 3 nivoa
  (`mainMenu[].submenu[].items[]`, ranije samo 2). `NAVIGATION_QUERY` postojao
  ali se nigde nije koristio (orphaned) — sada ga fetch-uje nov
  `components/shared/Header/HeaderData.tsx` (async server wrapper, isti obrazac
  kao `Footer.tsx`) i prosleđuje `menu` prop klijentskom `Header.tsx`
  (i dalje `"use client"` zbog scroll/mobile-menu state-a, ali sad prima
  podatke umesto hardkodovanog JSX-a; stari sadržaj ostaje kao `DEFAULT_MENU`
  fallback konstanta). `SiteChrome.tsx` prima `header` prop analogno postojećem
  `footer` propu. `scripts/migrate-navigation.ts` (`npm run migrate:navigation`)
  seed-ovao tačnu trenutnu strukturu menija, potvrđeno upitom na API.
- ✅ **Početna strana, preostali hardkod** — nova 3 pageBuilder section tipa:
  `heroSlidesSection` (zamenjuje hardkodovan `videoHeroSlides` niz, 4 video
  slajda), `clinicsFeaturedSection`, `patientLinksSection` (zamenjuju
  `CLINICS_FEATURED`/`PATIENT_LINKS` nizove). `scripts/migrate-homepage-extra.ts`
  (`npm run migrate:homepage-extra`) dopunio postojeći `homepage` `page`
  dokument (patch/append, ne diraju se postojeće sekcije). Tim/testimonials/stats
  sekcije već behu Sanity-backed (samo sadržajno demo/fabrikovane — ostaje
  poznat backlog item, van scope-a "da li je na Sanity-ju").
- ✅ **`/o-nama/*` (4 podstranice)** — sve migrirane kao `page` dokumenti
  (`section: "ostalo"`): `lokacija` (`cardGridBlock` transport + `bannerBlock`
  parking; adresa/radno-vreme/mapa/CTA ostaju u template kodu), `nemedicinski-poslovi`
  (`introSection` + `bannerBlock` koordinator + `cardGridBlock` 5 odeljenja),
  `odbori-i-organi-instituta` (`introSection` sa `stats` pilulama + **nov**
  reusable pageBuilder blok `boardListBlock` — 4 odbora sa
  chairman/viceChairman/members, nova komponenta `BoardListBlock.tsx`,
  potpuno zamenjuje staru bespoke `OdboriIOrganiClient.tsx`, obrisana),
  `zdravstvena-akreditacija` (`introSection` + `bannerBlock` + `cardGridBlock`
  2 koordinatora + `documentListBlock` 2 PDF-a). `cardGridBlock` dobio 3 nova
  opciona polja (`contactPerson`/`phone`/`email`) za kontakt-kartice
  (Nemedicinski poslovi odeljenja). `scripts/migrate-o-nama.ts`
  (`npm run migrate:o-nama`) kreirao sva 4, potvrđeno upitom na API. Nov
  Studio structure.ts granu "О нама → Остале странице" (filter
  `section == "ostalo"`) da budu vidljive u meniju.
- ✅ **`/kontakt`** — `siteSettings` singleton **nije uopšte postojao u
  datasetu** (potvrđeno `*[_type=="siteSettings"][0]` → `null` pre ovog taska,
  i pored toga što je Studio/kod odavno referencirao tip) — kreiran preko
  novog `scripts/migrate-site-settings.ts` (`npm run migrate:site-settings`)
  sa pravim kontakt podacima (telefon/email/adresa/radno vreme/hitni broj
  194). `app/kontakt/page.tsx` prešao sa punog `"use client"` na server
  component (dodat i prvi `export const metadata` za ovu rutu — ranije
  nije imala SEO metadata uopšte) koji fetch-uje `siteSettings` i puni
  kontakt-kartice iz njega (umesto duplog hardkodovanog izvora); forma
  izdvojena u client-only `KontaktForm.tsx` (server shell + client ostrvo,
  isti obrazac kao `ProcedureTabs`). Mapa/CTA tekst ostaju u template kodu.
  **Slanje emaila kroz formu i dalje nije povezano — to je infra odluka
  (email servis), ne CMS/sadržaj pitanje, ostaje u Backlogu.**

`npx tsc --noEmit`, `npm run build` (exit 0) i `npm run lint` (27 problema —
**2 manje** nego baseline od 29: `react/no-unescaped-entities` greške u
`OdboriIOrganiClient.tsx` i `zdravstvena-akreditacija/page.tsx` nestale kao
sporedni efekat prelaska teksta iz literalnog JSX-a u Sanity/`data.ts`
stringove) — bez regresija, posle svakog WP-a u ovom krugu posebno provereno.

## Internacionalizacija — SRP/ENG i18n (počelo 2026-08-04)

Vlasnik sajta traži punu funkcionalnu i18n infrastrukturu (ne samo UI
placeholder) + AI prevod postojećeg sadržaja. Ovo je veliki, višefazni
zahvat — plan i kontekst originalno u `~/.claude/plans/jel-kapiras-sta-treba-tidy-taco.md`
(lokalni fajl, van repo-a, ne oslanjati se na njega u budućim sesijama).
Ovaj odeljak je izvor istine za nastavak. Svaka faza mora proći
`npm run lint` + `npm run build` pre prelaska na sledeću.

**Usput urađeno (nezavisno od i18n, ali u istoj sesiji):**
- ✅ Header spojen u jedan segment (logo/kontakt/meni), Ćir/Lat transliteracioni
  toggle zamenjeno sa UI prekidačem za jezik (`components/shared/LanguageSwitch/LanguageSwitch.tsx`,
  zamenjuje stare `components/shared/LocaleSwitch/` i `components/shared/ScriptToggle/`) — vidi `PROJECT_STATUS.md` dnevnik
  2026-08-04.

### Faza 3a — i18n rutiranje — ✅ gotovo (2026-08-04)

`next-intl` (`^4.13.5`, potvrđeno kompatibilan sa Next 16.1.4/React 19.2.3)
sa `localePrefix: "as-needed"`: **SR (podrazumevani) ostaje bez prefiksa**
(`/aktuelnosti`, identično kao pre), **EN je novo, prefiksovano** (`/en/aktuelnosti`).
Odluka potvrđena sa vlasnikom sajta (SEO/postojeći linkovi > jednostavnost).

- ✅ `i18n/routing.ts`, `i18n/navigation.ts`, `i18n/request.ts` — next-intl konfiguracija.
- ✅ `proxy.ts` (root) — next-intl middleware. **Next.js 16 preimenovao
  "middleware" konvenciju u "proxy"** (bio `middleware.ts`, deprecation warning
  bez preimenovanja). Isključuje `/studio`, `/api`, `_next`, statičke fajlove
  (`matcher` u fajlu).
- ✅ `next.config.ts` — `createNextIntlPlugin("./i18n/request.ts")`.
- ✅ Sve postojeće rute (~77) premeštene `app/*` → `app/[locale]/*` (git mv,
  istorija očuvana). `app/[locale]/layout.tsx` je **ugnježdeni** layout (ne
  novi root) — `app/layout.tsx` ostaje jedini pravi root sa `<html>/<body>`,
  deljen i sa `/studio` (koji ostaje van `[locale]`, nema i18n). Nema potrebe
  za "multiple root layouts" komplikacijom — pojednostavljeno u odnosu na
  originalni plan.
- ✅ `app/sitemap.ts`, `app/robots.ts` — ostali van `[locale]`, sitemap sad
  nabraja i SR (bez prefiksa) i EN (`/en/*`) varijantu svake rute; oba fajla
  dobila `export const dynamic = "force-static"` (potrebno za build:static).
- ✅ `scripts/build-static.mjs` — wrapper koji privremeno uklanja `proxy.ts`
  pre static exporta (Next ne dozvoljava proxy/middleware sa
  `output:"export"`) i vraća ga posle; `package.json` `build:static` sad
  poziva ovaj skript umesto `next build` direktno.
- ✅ 4 migracione skripte (`migrate-clinics.ts`, `migrate-edukacija.ts`,
  `migrate-nauka-istrazivanje.ts`, `migrate-za-pacijente.ts`) imale
  hardkodovane `../app/<ruta>/data` importe — ažurirano na `../app/[locale]/<ruta>/data`.
- ✅ Usput popravljeno da `build:static` uopšte krene (van i18n scope-a, ali
  blokiralo verifikaciju): `generateStaticParams` dodat na
  `app/[locale]/aktuelnosti/[slug]/page.tsx` i
  `app/[locale]/aktuelnosti/gostovanja/[slug]/page.tsx` (fale, sad fetch-uju
  sve slugove sa Sanity-ja + fallback na lokalni const niz);
  `app/studio/[[...tool]]/page.tsx` dobio `generateStaticParams() { return [{tool: []}] }`.
- ⚠️ **Poznato ograničenje:** `build:static` i dalje NE prolazi do kraja —
  dublji, nevezan problem (skoro sve stranice koriste dinamički/`revalidate:0`
  Sanity fetch nekompatibilan sa `output:"export"`). Dokumentovano kao
  poseban Backlog item niže (☁️ `build:static` fundamentalno...). **`npm run
  build` (Vercel, primarna platforma) potvrđeno radi čisto sa `/sr` i `/en`
  rutama.**
- ✅ Verifikovano: `npm run lint` (27 problema, isti baseline kao pre, nema
  novih), `npm run build` (exit 0), Playwright screenshot provera `/`, `/en`,
  `/aktuelnosti`, `/en/aktuelnosti`, `/studio` (svi 200, bez console grešaka).

### Faza 3b — Sanity šema lokalizacija — ✅ gotovo (2026-08-04, svih 51 fajlova)

**Pristup:** reusable lokalizovani object tipovi (`{sr, en}` shape) koji se
swap-uju umesto `type:"string"/"text"`/portable text nizova u postojećim
poljima — NE Sanity `document-internationalization` plugin (forkuje cele
dokumente, teža migracija, kida 1:1 strukturnu paritetnost).

**Korak 1 — infrastruktura (uraditi prvo, izolovano, ništa ne dira postojeće šeme) — ✅ gotovo (2026-08-04):**
- ✅ `sanity/schemas/objects/localeString.ts` — object tip, polja `sr`/`en`
  (oba `type:"string"`).
- ✅ `sanity/schemas/objects/localeText.ts` — isto, `type:"text"` (za duže
  opise/paragraf polja).
- ✅ `sanity/schemas/objects/localePortableText.ts` — `sr`/`en` polja tipa
  `array of block` (za rich text sadržaj).
- ✅ Deljena Studio input komponenta `sanity/components/LocaleTabInput.tsx`
  (tabovi Srpski/English u jednom polju, umesto dva odvojena stacked polja)
  — Sanity `components: { input: LocaleTabInput }` na sva tri tipa gore.
  Deleguje stvarno renderovanje polja na Sanity-jev `renderField` (patch/
  validacija ostaju netaknuti), samo menja layout u tabove. **`@sanity/ui`
  dodat kao direktna zavisnost** (`^3.5.1`, ranije samo tranzitivna/ugnježdena
  zavisnost 3+ paketa na različitim putanjama u `node_modules` — dodavanje
  kao top-level dependency ih je deduplikovalo u jednu kopiju, bitno da
  izbegnemo dupli React Context/theming iz dve instance `@sanity/ui`).
- ✅ `sanity/lib/locale.ts` — `pick<T>(field, locale)` helper: EN pada nazad
  na SR ako prevod još nije unet.
- ✅ Registrovana nova 3 tipa u `sanity/schemas/index.ts`.
- ✅ **Proof-of-concept primenjen** na `sanity/schemas/documents/page.ts`
  (`title`, `subtitle` polja — `slug` izvor promenjen na `title.sr`) i
  `sanity/schemas/objects/hero.ts` (`heading`, `subheading`).
  `npx tsc --noEmit`, `npm run build` (exit 0) i `npm run lint` (27
  problema, identično baseline-u, ništa novo iz ovih fajlova) prolaze.

  ⚠️ **Napomena (nije bug, očekivano do 3c):** ovo je čisto schema-level
  izmena, postojeći dokumenti u `production` datasetu i dalje imaju
  `title`/`subtitle`/`heading`/`subheading` kao obične stringove (stari
  oblik), ne `{sr, en}` objekte. GROQ upiti i frontend i dalje čitaju te
  stringove nepromenjeno (ništa nije migrirano/izgubljeno) — ali kad se u
  Studio-u otvori postojeći `page`/`hero` dokument, ta polja će se prikazati
  **prazna** (stari string ne odgovara novom object schema-i) dok se ne
  pokrene migraciona skripta (Faza 3c). Ako urednik u međuvremenu ne dira ta
  konkretna polja i sačuva dokument, stari sadržaj ostaje netaknut u
  dataset-u (Studio patch-uje samo polja sa kojima se interaguje).
  **Vlasnik sajta potvrdio 2026-08-04** da mu se sviđa tabbed sr/en layout —
  Korak 2 (pun rollout) odobren.

**Korak 2 — pun rollout, polje po polje, po fajlu:**

Dokument tipovi (`sanity/schemas/documents/`) — ✅ **gotovo, 2026-08-04**:
- ✅ `page.ts` (title, subtitle — urađeno u proof-of-concept, Korak 1)
- ✅ `news.ts` (title/excerpt/content/fullText/author), `clinicPage.ts`
  (title/breadcrumbLabel/subtitle/introTitle/introText/introParagraphs/
  organizationalStructure/stats.label/highlights.text/areas.title+desc/
  areasTitle/areasSubtitle/extraBanner.label+desc/proceduresList/
  staffList.groups.heading+members.role/patientInstructions/units.title+
  heroSubtitle+sections/seo), `announcement.ts` (title/text), `jobPosting.ts`
  (title/text), `magazineIssue.ts` (title/topics), `schoolPage.ts` (title/
  subtitle/breadcrumbLabel/intro/programNav/stats.label/courseSections/
  requirementsSection/examSection/team/techTeam/seo), `service.ts` (name/
  description/content/features), `department.ts` (name/description/content/
  features), `doctor.ts` (title/position/specialization/biography/
  education.degree+description — `name` namerno OSTAO plain string, lično
  ime, isto na oba jezika), `testimonial.ts` (role/quote — `name` isto
  namerno neizmenjeno), `video.ts` (title/description/fullText).
- ✅ **`publication.ts` namerno NEIZMENJEN** (svesna odluka, ne propust) —
  title/journal/abstract su citatni/bibliografski podaci (kao naučna
  referenca), prevod bi menjao tačnost citata; tip uz to nigde nije ožičen
  na frontend (potvrđeno grep-om `app/`, nema `PUBLICATIONS_QUERY` poziva).
- **Watch-item (opšti princip primenjen kroz sve fajlove):** lična imena
  (doctor.name, testimonial.name, staffList members.name, team members.name)
  i enum/select vrednosti sa fiksnim listama (news.category, announcement.type,
  jobPosting.type, video.source) namerno OSTAJU plain `string` — imena su
  ista na oba jezika, a enum vrednosti se koriste kao literal match/filter
  vrednosti u kodu (menjanje u `{sr,en}` bi slomilo logiku), ne tekst za
  čitaoca.
- `npx tsc --noEmit`, `npm run build` (exit 0), `npm run lint` (27 problema,
  identično baseline-u) — provereno 2x (posle svakog od 2 batch-a od ~6
  fajlova), bez regresija.

Singleton-i (`sanity/schemas/singletons/`) — ✅ **gotovo, 2026-08-04**:
- ✅ `navigation.ts` (mainMenu/submenu/items title, footerMenu title —
  `link`/`href`/`icon` ostaju plain), `siteSettings.ts` (siteName/
  siteDescription/workingHours.days — `contact.*` namerno NEIZMENJEN, isti
  telefon/email/adresa na oba jezika, `workingHours.hours` ostaje plain jer
  je čist vremenski format), `footer.ts` (instituteName/instituteSubtitle/
  description/copyright/legalLinks/locations.title — `locations.address/city` NEIZMENJENI jer su to kontakt podaci, isti na oba jezika; redizajnirano 2026-08-05 — `quickLinks`/`services`/`contact` polja uklonjena, dodata `locations[]` array za tri lokacije sa mapama), `aboutPage.ts`
  (hero/about/statistics/management/values/cta/seo — `name` polja u
  `management.profiles` ostaju plain, lična imena), `bibliographyPage.ts`
  (pageHeader/introduction/categories.title+description/download/seo —
  **`categories[].publications[].text` namerno NEIZMENJEN**, isti razlog kao
  `publication.ts`: bibliografski citati, ne marketinški tekst),
  `biographyPage.ts` (pageHeader/intro/professionalPath/
  academicQualifications/fullBiography/cta/seo — `name`/`institution` ostaju
  plain), `directorPage.ts` (hero/infoCards/message/quote/stats/partners/seo
  — `signature`/`quote.author` ostaju plain, lično ime/potpis direktora),
  `informatorPage.ts` (heroHeading/heroText/sections/contactHeading/
  contactText — `contactPerson/Phone/Email/Address` NEIZMENJENI, kontakt
  podaci).
- `npx tsc --noEmit`, `npm run build` (exit 0), `npm run lint` (27 problema,
  identično baseline-u) — bez regresija.

Object/block tipovi (`sanity/schemas/objects/`, 31 fajl) — ✅ **gotovo,
2026-08-04**, rađeno u 2 batch-a (16 + 15 fajlova):
- ✅ `seoMetadata`, `timeline`, `statItem`, `infoBox`, `statsSection`,
  `welcomeSection`, `servicesSection`, `whyChooseUsSection`, `ctaSection`,
  `departmentsSection`, `newsSection`, `contactSection`, `partnersSection`,
  `teamSection`, `testimonialsSection` — standardna konverzija
  heading/title/description/text/label polja, `icon`/`link`/`href`/
  `variant`/boolean/broj polja ostaju plain.
- ✅ **`contentBlock` — samo `heading` lokalizovan, `content` (portable
  text) SVESNO NEIZMENJEN**: polje ima bespoke `of[]` konfiguraciju (custom
  block stilovi H2-H4/blockquote, marks/annotations, ugnježdene `image`
  stavke) koju generički `localePortableText` (samo `array of block`) ne
  pokriva bez gubitka mogućnosti — a polje se uz to nigde ne renderuje na
  frontend-u (potvrđeno grep-om, `contentBlock` je registrovan u
  `pageBuilder.of[]` ali nijedna migrirana stranica ga ne koristi).
- ✅ `accordionBlock`, `bannerBlock`, `boardListBlock`, `cardGridBlock`,
  `checklistBlock`, `clinicsFeaturedSection`, `contactDirectoryBlock`,
  `documentListBlock`, `faqBlock`, `heroSlidesSection`, `introSection`,
  `lectureScheduleBlock`, `patientLinksSection`, `tabsBlock`,
  `timelineBlock` — uklj. sve ugnježdene nizove (paragraphs/items/sections/
  focusCards/infoBlocks itd.) konvertovane sa `array of {type:"text"/
  "string"}` na `array of {type:"localeText"/"localeString"}`.
  `boardListBlock`: `members[].name` ostaje plain (lično ime), `role`
  lokalizovan.
- **Watch-item:** svi ugnježdeni `preview.select` objekti ažurirani na
  `.sr` sufiks gde god polje postaje `{sr,en}` objekat (Studio preview liste
  bi inače prikazale `[object Object]`) — provereno fajl po fajl, ne samo
  build/lint (lint ne hvata ovu vrstu greške jer je `select` string literal).
- `npx tsc --noEmit`, `npm run build` (exit 0), `npm run lint` (27 problema,
  identično baseline-u) — provereno posle svakog od 2 batch-a, bez regresija.

**Napomena:** ovo je bio mehanički ali dug posao (51 fajl ukupno — 12
dokument tipova + 8 singletona + 31 objekat/blok, uklj. Korak 1 POC) —
odrađen u jednoj produženoj sesiji umesto planiranih više sesija po 5-8
fajlova, uz proveru `tsc`/`build`/`lint` posle svakog od 5 batch-eva.
Sledeći korak: Faza 3c (migraciona skripta, pretvara postojeće plain-string
vrednosti u `production` datasetu u `{sr,en}` oblik).

### Faza 3c — migraciona skripta — ✅ gotovo (2026-08-04)

`scripts/migrate-i18n-schema.ts` (`npm run migrate:i18n-schema`, prati
postojeći `scripts/migrate-*.ts` obrazac, `SANITY_API_TOKEN`). **Promena u
odnosu na originalni plan:** umesto ručno pisane `LOCALIZED_FIELDS`
allowlist mape, skripta je **schema-driven** — čita stvarne schema
definicije direktno iz `sanity/schemas/index.ts` (isti fajl koji Studio
koristi) i rekurzivno hoda kroz svaki fetch-ovan dokument prateći tu
strukturu (`resolveOfDef`/`transformValue` u skripti). Prednost: nemoguće da
se allowlist i schema razminu (nema ručne transkripcije ~50 fajlova u
string[] mapu), automatski poštuje sve svesne izuzetke iz 3b (plain imena,
enumi, `publication`/`bibliographyPage.categories[].publications[].text`)
jer ta polja u schema-i nikad nisu postala `localeString`/`localeText`.
Transformiše `"Neki tekst"` → `{ _type: "localeString", sr: "Neki tekst", en: "" }`
(i analogno za `localeText`/`localePortableText`), idempotentna (preskače
polja već u `{_type,sr,en}` obliku), dodaje `_key` gde nedostaje (array
stavke koje su bile plain string pre migracije). Podržava `--dry-run`,
`--dataset=<name>`, `--type=<docType>` flagove.

Pokrenuto **direktno na `production`** (vlasnik sajta eksplicitno odobrio —
"sajt je još u izradi, nema rizika", 2026-08-04) posle `--dry-run` provere
(99 dokumenata / 423 polja identifikovano ispravno pre upisa). Rezultat:
**99/99 dokumenata migrirano, 423 polja ukupno**, potvrđena idempotentnost
(ponovni `--dry-run` posle upisa → 0/99). Klonirani test-dataset korak iz
originalnog plana namerno preskočen po instrukciji vlasnika.

### Faza 3d — AI prevod sadržaja — ✅ gotovo (2026-08-04)

**Promena u odnosu na originalni plan:** umesto headless `scripts/translate-content.ts`
koji programski poziva Claude API (`@anthropic-ai/sdk`, zahteva sopstveni
`ANTHROPIC_API_KEY`), prevod je odrađen **direktno u Claude Code sesiji** —
bez novog paketa, bez novog API ključa, bez dodatnog troška po pozivu (vlasnik
sajta eksplicitno odobrio ovaj pristup kad je postavljeno pitanje čemu služi
poseban Anthropic ključ). Tok rada:

- ✅ `scripts/i18n-export-untranslated.ts` (`npm run i18n:export-untranslated`) —
  schema-driven (isti pristup kao `migrate-i18n-schema.ts`): rekurzivno hoda
  kroz svaki dokument prateći stvarnu schema strukturu i ispisuje JSON niz
  zadataka za svako `{_type:"localeString"/"localeText"/"localePortableText"}`
  polje gde je `sr` popunjen a `en` prazan. Svaki zadatak nosi `path` (niz
  koraka — ime polja ili `{key}` za elemente niza adresirane po `_key`) da
  omogući tačan Sanity patch path.
- ✅ Export je vratio **2742 polja** (ne 423 — 423 je bio broj **top-level**
  dokument-polja izmenjenih u 3c, npr. ceo `pageBuilder` niz broji se kao 1;
  2742 su individualni leaf `{sr,en}` stringovi unutar tih nizova), raspoređeno
  na 99 dokumenata (isto kao 3c). 0 `localePortableText` zadataka — jedina 4
  mesta gde se taj tip koristi (`doctor.biography`, `news.content`,
  `service.content`, `department.content`) nemaju nijedan realan dokument u
  datasetu (`doctor`/`service`/`department` su orphaned tipovi, nigde
  fetch-ovani na frontend-u — potvrđeno grep-om).
- ✅ 2742 zadatka podeljeno u 11 batch-eva (~250-300 po batch-u, grupisano po
  `docId` da ceo dokument ide u isti batch radi terminološke doslednosti) i
  prevedeno **paralelno preko 11 Agent poziva** (formalni medicinski/
  institucionalni registar, brojevi/datumi/telefoni/email/akronimi (TAVI,
  PCI, ECG, itd.) sačuvani, lična imena netaknuta/transliterisana na
  latinicu). Rezultat spojen i validiran skriptom (`merge-and-validate.mjs`,
  scratchpad, nije u repo-u) — **2742/2742 pokriveno, 0 duplikata, 0
  propuštenih, 0 nepoznatih ključeva**; 49 slučajeva gde je `en === sr`
  ručno pregledano i potvrđeno legitimno (akronimi, lična imena, brojevi/
  vreme, engleski nazivi radionica — ne propust u prevodu).
- ✅ `scripts/i18n-apply-translations.ts` (`npm run i18n:apply-translations
  --file=<...>`) — grupiše prevode po dokumentu, gradi granularni Sanity
  patch path (npr. `pageBuilder[_key=="xxx"].heading.en`) i upisuje `en`
  vrednost + `enReviewed: false` (eksplicitno, jer schema `initialValue`
  važi samo za NOVE dokumente kreirane u Studio-u, ne za postojeće
  patch-ovane preko API-ja) u jednom `.set()` pozivu po dokumentu. Testirano
  `--dry-run` pa smoke-test na 1 dokumentu (`announcement-1`, potvrđeno
  upitom da su `en`/`sr`/`enReviewed` tačno na mestu) pre punog upisa.
  Pokrenuto **direktno na `production`** (isti presedan kao 3c — vlasnik
  sajta odobrio). Rezultat: **99/99 dokumenata, 2742/2742 polja upisano bez
  grešaka**; ponovni `i18n:export-untranslated` posle upisa → 0 preostalih
  zadataka (potvrđena idempotentnost/potpunost).
- ✅ `enReviewed: boolean` polje (human review gate) dodato na svih **20**
  document/singleton schema tipova koji imaju lokalizovan sadržaj (12
  dokument tipova + 8 singletona — isti spisak kao Faza 3b Korak 2),
  `initialValue: false`. **Granularnost: po dokumentu (99 flagova), ne po
  polju** (vlasnik sajta eksplicitno odabrao ovu opciju — praktičnije za
  urednika u Studio-u nego 423+ pojedinačnih checkbox-ova).
- ✅ `app/sitemap.ts` — dok pojedinačna klinika/za-pacijente stranica nema
  `enReviewed: true`, njena `/en/*` varijanta se izostavlja iz sitemap-a
  (SR varijanta ostaje nepromenjena). Fetch-uje `clinicPage`/`page`
  (`section=="za-pacijente"`) dokumente preko posebnog keširanog klijenta
  (`useCdn:true`, bez `cache:"no-store"` da ne pokvari `force-static`).
  Watch-item: 2 `za-pacijente` `page` dokumenta imaju Sanity slug različit
  od URL segmenta (`kardiologija-za-pacijente`, `vaskularna-hirurgija-za-
  pacijente` — izbegavaju koliziju sa istoimenim `clinicPage` slug-om,
  vidi sekciju 2 gore) — `ZA_PACIJENTE_SLUG_OVERRIDES` mapa u `sitemap.ts`
  to rešava (otkriveno i ispravljeno tokom verifikacije, sitemap je prvo
  netačno propustio ta 2 kroz gate). Ostale sekcije (o nama, edukacija,
  nauka, aktuelnosti) namerno NISU gate-ovane (nisu klinički osetljive na
  isti način kao klinike/za-pacijente).
- ⚠️ **`noindex` meta tag NIJE dodat** (samo sitemap isključivanje) — pravi
  `noindex` bi zahtevao da svih ~70 statičnih `metadata.ts` fajlova
  fetch-uje Sanity `enReviewed` polje, što je već postojeći, veći Backlog
  item (vidi niže) van scope-a ovog prolaza. Sitemap isključivanje je
  dovoljno kao primarni signal pretraživačima (stranica i dalje tehnički
  dostupna na URL-u, samo ne u sitemap-u).
- ✅ Verifikovano: `npx tsc --noEmit` čisto, `npm run lint` (27 problema,
  identično baseline-u), `npm run build` (exit 0, sitemap generisan
  statički bez greške). Ručna provera u browseru (dev server): 5 `/en/*`
  ruta (kardiohirurgija, za-pacijente/kardiologija sa slug override-om,
  o-nama/lokacija, aktuelnosti/oglasi-konkursi, edukacija) — svi 200, 0
  `[object Object]`, engleski tekst se stvarno renderuje (npr. "Clinic for
  Cardiac Surgery"). `sitemap.xml` provera: `/en/klinike/anesteziologija`
  i `/en/za-pacijente/kardiologija` odsutni (gated), `/en/klinike` (hub)
  prisutan (nije gate-ovan, samo listing).
- **Sledeći korak:** vlasnik sajta pregleda AI prevode u Studio-u (tabbed
  sr/en input, `LocaleTabInput.tsx`) i čekira `enReviewed` po dokumentu →
  tek onda Faza 3f (ukloni sitemap gate za potvrđene dokumente, zatvori
  i18n zadatak). Ovo je ljudski korak, ne nastavlja se automatski.

### Faza 3e — ožičenje stranica na locale — ✅ gotovo (2026-08-04)

Urađeno odmah posle 3c u istoj sesiji jer je 3c write na `production`
odmah slomio sve stranice (500 grešaka — postojeći frontend je i dalje
čitao `title`/`subtitle`/itd. kao plain string, a posle 3c su to `{sr,en}`
objekti; React baca na pokušaju da renderuje objekat kao child).

**Pristup — promena u odnosu na originalni plan:** umesto `pick(field, locale)`
poziva razbacanih po `PageBuilder.tsx` i ~30 leaf blok komponenti (kako je
plan predviđao), dodata jedna funkcija `localize<T>(data, locale)` u
`sanity/lib/locale.ts` (pored postojećeg `pick()`, koji ostaje netaknut).
`localize()` rekurzivno hoda kroz bilo koji fetch-ovan Sanity rezultat
(objekat/niz, prepoznaje `{_type: "localeString"|"localeText"|"localePortableText"}`
markere) i vraća **potpuno isti plain-string oblik kakav je postojao pre
3b/3c** (isti EN→SR fallback kao `pick()`). Poziva se **samo na fetch call
site-u** (odmah posle `client.fetch(...)`, pre nego što se podatak prosledi
dalje) — `PageBuilder.tsx`, `ClinicPageTemplate.tsx`, `SchoolPageTemplate.tsx`
i svih ~30 leaf komponenti ostali su **potpuno netaknuti**, jer im podatak
i dalje stiže kao plain string. Mnogo manji i sigurniji diff od originalnog
plana (desetine izmenjenih fajlova umesto ~150, nula rizika da se propusti
neki render-poziv duboko u nekoj leaf komponenti).

- ✅ Svih **83 fetch call-sites** koji pozivaju `client.fetch` (81 u `app/`,
  2 u `components/` — `HeaderData.tsx`, `Footer.tsx`) sad prosleđuju rezultat
  kroz `localize(raw, locale)` pre upotrebe. 57 od toga (klinike 19,
  za-pacijente 12, o-nama 4, edukacija 13, schoolPage 3, nauka-istrazivanje 6)
  je bilo bajt-identičnog oblika (razlikuju se samo SLUG i naziv funkcije) —
  odrađeno kroz 2 Node skripte sa string-replace transformacijom umesto
  ručnog Edit-a fajl po fajl. Ostatak (homepage, klinike hub, kardiohirurgija
  + `[slug]` units, kontakt, aktuelnosti hub + 6 podstranica + 2 metadata.ts,
  rec-direktora/o-institutu/biografija/bibliografija + njihova 4 već-dinamička
  metadata.ts) urađen pojedinačno jer imaju bespoke strukturu.
- ✅ `page.tsx` fajlovi dobili `params: Promise<{ locale: string }>` (Next 16
  async params konvencija, isti obrazac kao `app/[locale]/layout.tsx` iz 3a).
- ✅ `HeaderData.tsx`/`Footer.tsx` (renderuju se iz root layout-a, van route
  param konteksta) koriste `getLocale()` iz `next-intl/server` umesto
  prop-drilling-a.
- ✅ **Usput otkriven i popravljen orphan bug** (nevezan za i18n, ali u istom
  fajlu): `app/[locale]/bibliografija/metadata.ts` je postojao ali ga
  `page.tsx` nikad nije re-eksportovao (`export { generateMetadata }`
  nedostajao) — stranica nikad nije imala SEO metadata, tiho je pala na
  root layout default. Dodata 2 linije, isti obrazac kao svaka druga
  migrirana stranica.
- ⚠️ **`~70 metadata.ts` fajlova (client-page metadata obrazac) namerno NIJE
  dirano u ovom prolazu** — svi trenutno vraćaju **statičan** `export const
  metadata` (hardkodovan srpski tekst, nikad nisu ni čitali Sanity `seo`
  polje, ni pre i18n taska). Pošto ne dodiruju Sanity fetch, `{sr,en}` oblik
  ih ne dotiče — nisu se pokvarili, samo ostaju SEO-suboptimalni (English
  rute i dalje prikazuju srpski `<title>`/`<meta description>`). Ovo je
  odvojen, veći posao (svaki fajl treba svoj query+slug da fetch-uje SEO
  polje, kao u 4 fajla koja SU već bila dinamička) — vidi Backlog niže.
- ✅ Verifikovano: `npx tsc --noEmit` čisto, `npm run lint` (27 problema,
  identično baseline-u, nula novih), `npm run build` (exit 0, svih ~150 ruta
  vidljivo). **Ručna provera u browseru** (dev server, ne samo build):
  ~25 ruta na `/` i `/en/*` (klinike, za-pacijente, edukacija/škole,
  nauka-istraživanje, o-nama, kontakt, aktuelnosti + sve podstranice +
  gostovanja/vesti detail rute, kardiohirurgija unit ruta, homepage,
  rec-direktora/o-institutu/biografija/bibliografija, `/studio`) — svih 200,
  bez `[object Object]` u HTML-u, EN rute ispravno padaju nazad na SR tekst
  (očekivano dok 3d ne popuni prevode).
- `app/layout.tsx` `<html lang="sr">` — i dalje hardkodovano, nije dirano
  (nezavisno od ovog bug-fix prolaza, ostaje kao pre).

### Faza 3f — zatvaranje — ❌ čeka ljudski review (vlasnik sajta)

3d gotovo — čeka se da vlasnik sajta pregleda AI prevode u Studio-u i čekira
`enReviewed` po dokumentu (99 dokumenata).

- Ukloniti `sitemap.ts` gate za dokumente kod kojih je `enReviewed: true`
  (ili pojednostaviti gate ako se sve odjednom potvrdi).
- Ažurirati ovaj fajl + `PROJECT_STATUS.md` + `ARHITEKTURA.md` po standardnoj
  "Definicija završenog taska" konvenciji.

### Faza 3g — UI "chrome" i18n (dugmad, forme, aria-labels) — ✅ gotovo (2026-08-12)

Faza 3d/3e su pokrile SAMO Sanity editorijalni sadržaj (`localize()`); UI
tekst koji nikad nije bio u Sanity-ju (dugmad, placeholderi, aria-labels,
prazna stanja, kontakt forma) je i dalje bio hardkodovan ćirilicom bez ikakve
provere locale-a — otud vlasnik sajta prijavio "pola strane na srpskom, pola
na engleskom" na `/en` (uklj. navigaciju). Odvojen nalaz istim povodom:
homepage "Шта кажу наши пацијенти" prikazivao je pravi Hipokratija widget
samo na `sr` (`locale === "sr"` gate), na `en` je padao na Sanity demo-seed
testimonials sa izmišljenim imenima.

- ✅ `messages/sr.json`/`en.json` (next-intl, do sad prazni `{}`) popunjeni
  namespace-ovanim ključevima (`Header`, `LanguageSwitch`, `Footer`, `Faq`,
  `DocumentList`, `Ambulante`, `KontaktForm`, `KontaktPage`, `Hipokratija`) —
  ovo je nova, konzistentna konvencija za UI chrome tekst (`useTranslations()`
  u client komponentama, `getTranslations()` u server komponentama), odvojena
  od Sanity `localize()` puta za editorijalni sadržaj.
- ✅ Popravljeni fajlovi: `Header.tsx` (top-bar adresa, logo naziv/podnaslov,
  meni aria-label), `LanguageSwitch.tsx` (aria-label — sam prekidač jezika je
  ironično uvek bio na srpskom), `Footer.tsx` (mapa title fallback),
  `KontaktForm.tsx` + `kontakt/page.tsx` (cela stranica — forma, kartice,
  banner za hitne slučajeve, i dalje jedina komponenta bez pravog slanja
  emaila, vidi Blokeri), `FaqAccordion.tsx`, `DocumentListBlock.tsx`,
  `AmbulanteAccordion.tsx` (chrome tekst; `title`/`subtitle` default props
  namerno netaknuti — uvek dolaze iz Sanity-ja preko `PageBuilder.tsx`).
- ✅ `HipokratijaWidget.tsx` — dodat `useTranslations("Hipokratija")`,
  `ratingLabel()` premešten u telo komponente (Odlično/Dobro/Osrednje/Loše →
  Excellent/Good/Average/Poor), "Na osnovu N iskustava"/"Izvor:" prevedeni.
  Tekst samih recenzija ostaje kakav jeste (pisali su ga pacijenti na
  srpskom) — prevodi se samo UI chrome oko njih.
- ✅ `app/[locale]/page.tsx` — uklonjen `locale === "sr"` gate (oba mesta:
  glavni render + prateći `<Script>` tag), Hipokratija widget se sad
  renderuje na oba locale-a. Sanity `testimonialsSection` demo-seed grana
  ostaje u kodu netaknuta kao fallback kad je
  `HOMEPAGE_SECTION_TOGGLES.hipokratijaWidget` isključen (kill-switch za
  vendor zavisnost, vidi `PROJECT_STATUS.md` Blokeri).
- Namerno NEDIRANO (isti fallback-only obrazac kao pre): `Header.tsx`
  `DEFAULT_MENU`, `Footer.tsx` `DEFAULT_LOCATIONS`/naziv/opis/copyright
  fallback vrednosti (koriste se samo ako Sanity fetch padne, ne izvor ovog
  buga); `export const metadata` u `kontakt/page.tsx` i svi ostali statični
  `<title>` (već zaveden poseban zadatak, ~70 `metadata.ts` fajlova, vidi
  Backlog).
- Verifikacija: `npx tsc --noEmit` čisto, `npm run lint` 28 problema
  (identično baseline-u iz prethodnih i18n faza, nula novih).

**Follow-up i18n bug-fixa (2026-08-12, isti dan)**:
- ✅ Tri dodatne ciljane patch-a pronađene i ispravljene tog istog dana — sve tri zbog iste greške kao infoBox (polja nisu migrirano u localeString šemu ili su imala `en: ""`):
  - `scripts/migrate-homepage-clinics-en-update.ts` (`npm run migrate:homepage-clinics-en-update`) — 9 clinic-kartica `title`/`description` (Кардиохирургија/Васкуларна hirurgija/...) sa engleskim vrednostima
  - `app/[locale]/page.tsx` — CTA dugme ispod clinics grid-a (`{locale === "en" ? "View All Clinics" : "Погледајте све клинике"}`)
  - `scripts/migrate-events-en-update.ts` (`npm run migrate:events-en-update`) — 4 event naslova (`title.en` na specifičnim event ID-evima) sa engleskim vrednostima
  - Detaljno: vidi `PROJECT_STATUS.md` Dnevnik, red "2026-08-12 — Homepage Наше клинике grid..." — sve tri pokrenute uživo na produkciji, verifikovane curl-om, bez nove lint grešaka.
- ✅ Dva dodatna bug-fixa istog dana (poslednji u nizu), prijavljena screenshotom vlasnika sajta — homepage "Наш тим" sekcija i dalje ćirilica na `/en`, Hipokratija widget nestaje pri promeni locale-a bez ručnog refresh-a:
  - `app/[locale]/page.tsx` (Team render, oko linije 885) — `member.name` (plain string) nikad nije dobio isti `locale === "en" ? transliterate(member.name) : member.name` tretman kao `testimonial.authorName` (2026-08-11); dodat sad.
  - `scripts/migrate-homepage-team-en-update.ts` (`npm run migrate:homepage-team-en-update`) — `teamSection.team[].role`/`.description` imali `en: ""` prazno od `migrate-homepage-team-update.ts` (2026-08-05); dopisan engleski prevod za sva 4 člana tima, pokrenuto uživo na produkciji (8 polja).
  - `components/shared/HipokratijaWidget/HipokratijaWidget.tsx` — root cause potvrđen dekompajliranjem vendor bundle-a: modul se izvršava jednokratno pri učitavanju (`document.querySelectorAll(".hipokratija-widget")` + fetch, bez `MutationObserver`-a), a Next-ov `next/script` dedup-uje po `src` pa se stari statički `<Script>` tag izvršio samo JEDNOM po browser sesiji — promena locale-a remountuje komponentu, ali vendor skripta se više ne pokreće. Rešenje: komponenta sama injektuje `<script type="module">` sa cache-bust `?_=Date.now()` query stringom u sopstvenom `useEffect`-u (svaki mount, uklj. promenu locale-a), cleanup uklanja tag pri unmount-u; stari `<Script>`/`next/script` import uklonjen iz `app/[locale]/page.tsx`.
  - Detaljno: vidi `PROJECT_STATUS.md` Dnevnik, red "2026-08-12 — Dva dodatna homepage bag-fixa..." — verifikovano `npx tsc --noEmit` čisto, `npm run lint` 28 problema (baseline nepromenjen, nula novih).
- ✅ Treći bug-fix istog dana — **svih 302 WordPress vesti nisu migrirane u i18n šemu** — veliki nalaz, drugačiji od prethodna dva po obimu i root cause-u. Faza 3d/3e su pokrile 99 dokumenata koji su postojali PRE WordPress migracije 2026-08-05; WordPress import toga dana nikad nije prošao kroz Fazu 3c/3d konverziju. Rezultat: svih 302 `news` dokumenata ima `title`/`excerpt`/`fullText`/`author` kao obične stringove umesto `{_type:"localeString"/"localeText", sr, en}` objekata — `localize()` vraća identičan SR tekst na oba locale-a (`/en` prikazuje ćirilicu). **Rešenje:** (1) `npm run migrate:i18n-schema -- --type=news` — ponovo pokrenut postojeći alat iz Faze 3c, sada sa `--type=news` flagom, konvertovao sva 4 polja (title/excerpt/fullText/author) na svih 302 dokumenta u `{_type,sr,en:""}` oblik (1208 polja ukupno, `--dry-run` potvrđen 302/302 pre upisa). (2) Batch prevod title+excerpt (604 polja — fullText i author NAMERNO ostavljeni bez prevoda za sada, veliki dodatni obim, van trenutnog zahteva — i dalje `{sr,en:""}` za budući prevod) kroz paralelnih 6 Agent poziva, svi sa formalnim institucionalno/novinarskim engleskim (pun naziv sa „ ", lična imena transliterisana, akademske titule prevedene, ALL-CAPS WordPress naslovi normalizovani na Title Case, odsečeni excerpt-i prevedeni kao odsečeni). Rezultati spojeni i validirani skriptom — 604/604 pokriveno, 0 nedostajućih/praznih. (3) `npm run i18n:apply-translations` — upisane EN vrednosti za svih 302 dokumenata + `enReviewed: false` (isti review gate kao ostatak sajta). `npx tsc --noEmit` čisto, `npm run lint` nepromenjen (kodo fix je infrastrukturniji — samo postojeći alati korišćeni, bez novih fajlova). **Watch-item:** `fullText` (pun tekst članka) i `author` ostaju bez prevoda, poznato i namerno — i dalje `{sr,en:""}` forma pa je `localize()` ispravno pada nazad na SR dok se ne prevede. Razlika od Faze 3d: ta faza je pokrila 99 dokumenata/2742 polja (postojeći), ova patch pokriva 302 vesti/1208 polja (iz WP migracije), odsečena na title+excerpt (604 polja za batch prevod). **Razlika u tvrdnji:** vesti su "migrirane" (sadržaj sa WP-a) ali nisu bila "lokalizovana" (i18n šema/prevod) — dva različita procesa.
  - Detaljno: vidi `PROJECT_STATUS.md` Dnevnik, red "2026-08-12 — Treći nalaz: svih 302 WordPress vesti bez i18n..." — ceo proces verifikovan na produkciji kroz upite (sva 302 `title.en`/`excerpt.en` popunjena) i dev server sa Sanity fetch kešom.

## Header — uklonjene ikonice iz kontakt trake, header sad `position: absolute` (skroluje se sa stranicom) — ✅ gotovo (2026-08-05)

Vlasnik sajta poslao anotirani screenshot kontakt trake u header-u (telefon/@/pin
ikonice pored 011 3601 700 / dedinje@ikvbd.com / adrese) sa zahtevom "Skloniti
ove ikonice" — ovo je od početka nesporno i implementirano prvo.

Ponašanje menija pri skrolovanju je prošlo kroz **tri iteracije** u istom
tasku pre nego što je konačno razjašnjeno:

1. Prva formulacija ("ne moj da navigacija bude sticky nego neka se scroluje
   gore") protumačena kao "ugasi `position: fixed`, header treba da nestane
   sa skrolom" → promenjeno na `position: static` + kompenzovana `PageHeader`
   padding (200px → 80px na desktopu i sl.).
2. Vlasnik sajta reagovao da to nije dobro i tražio "treba da ostane isto
   onako kako je bilo samo da prati scroll" + "MENU ne treba da bude sticky,
   već da ostane na vrhu kad se krene scroll na dole" → protumačeno kao
   "vrati na `position: fixed` (uvek pribijen na vrh, kako je i bio)" — sve
   `static`/padding promene vraćene nazad na originalne vrednosti.
3. Vlasnik sajta (frustriran ponovljenim pogrešnim tumačenjem) eksplicitno
   potvrdio da gleda **lokalni** sajt (ne produkciju) i dao nedvosmislenu
   instrukciju: **"postavi navigaciju u apsolutnu poziciju i kada krene da
   scroluje user stranicu neka se normalno skroluje sa ostatkom sadržaja
   gore"** → ovo je KONAČNO rešenje: `position: absolute` (ne `fixed`, ne
   `sticky`, ne `static`). `absolute` bez pozicioniranog roditelja (nijedan
   ancestor Header-a u `SiteChrome`/`layout.tsx` nema `position: relative`)
   se pozicionira u odnosu na sam dokument (isti vizuelni efekat kao `fixed`
   na vrhu stranice — header i dalje "pluta" preko hero slike pri učitavanju,
   "zadržava normalan izgled kao što ga ima i sada") ali FIZIČKI skroluje
   zajedno sa ostatkom sadržaja (za razliku od `fixed` koji ostaje zalepljen
   za viewport) — potvrđeno screenshot-om da header nestaje sa vrha već posle
   ~300px skrola.

- ✅ `components/shared/Header/Header.tsx` — `contactStrip` renderuje samo
  tekst (broj telefona / email adrese / adresa), bez `infoIcon` wrapper
  div-ova (fa-phone-alt/fa-at/fa-map-marker-alt ikonice uklonjene). CSS klase
  `.infoIcon`/`.infoIcon i` ostavljene u `Header.module.css` neiskorišćene
  (lako vratiti ikonice nazad ako se vlasnik sajta predomisli).
- ✅ `components/shared/Header/Header.module.css` `.mainHeader` — **finalno:
  `position: absolute; top: 0; left: 0;`** i na desktopu i u mobile media
  query-ju (`max-width: 768px`, koji je pre ovog taska koristio
  `position: sticky` — takođe promenjen na `absolute` radi konzistentnosti).
  `PageHeader.module.css` top padding (200px desktop / 100px @768px / 80px
  @480px) OSTAJE nepromenjen u odnosu na original — i dalje neophodan jer je
  `absolute`, baš kao `fixed`, van normalnog document flow-a (ne gura sadržaj
  ispod sebe), pa unutrašnje stranice i dalje trebaju tu rezervisanu visinu
  da se banner ne bi renderovao ispod/iza header-a.
- ✅ Verifikacija: `npm run lint` (28 problema, identičan baseline). Dev
  server + Playwright (`playwright` paket iz globalnog `npm -g`, cache-ovan
  Chromium u `~/AppData/Local/ms-playwright/`, pošto `chromium-cli` alat nije
  dostupan u ovom okruženju) screenshot na 0px/300px/900px skrola potvrdio:
  header identično izgleda na vrhu stranice (plutajuća kartica preko hero
  slike), a već na 300px skrola je potpuno nestao sa ekrana zajedno sa
  ostatkom sadržaja — ikonice u kontakt traci odsutne.
- 🟡 **Napomena:** sve izmene u ovom tasku (i "Наш тим" i "Најновије вести"
  taskovi ranije istog dana) su i dalje samo lokalne/necommit-ovane
  (`git status` pokazuje sve fajlove kao modified/untracked) — ništa nije
  push-ovano niti deploy-ovano na Vercel. Vlasnik sajta ih je testirao preko
  sopstvenog lokalnog `npm run dev`.

## Homepage sitne ispravke — welcome tekst "65→50 godina", opis klinike, akademska zvanja u timu — ✅ gotovo (2026-08-13)

Vlasnik sajta poslao anotiranu tabelu sa dva screenshot-a i tri ispravke:

- ✅ "Добродошли" welcome sekcija — pasus je i dalje govorio "Са више од 65
  година искуства" iako `statsSection` broj ("ГODINA ИСКУСТВА") već ispravno
  prikazuje 50 — neusklađen zaostatak iz originalnog seed teksta
  (`scripts/migrate-all.ts`). Ispravljeno na "50 година" (i odgovarajući `en`
  prevod "50 years").
- ✅ "Наше клинике" grid — kartica "Васкуларна хирургија" (`clinic-2`) dobila
  precizniji podnaslov: "Лечење крвних судова" → "Васкуларна и
  ендоваскуларна хирургија" (sr + en "Vascular and Endovascular Surgery").
- ✅ "Наш тим" — akademsko zvanje ispred imena dva lekara ažurirano: "Клин.
  асс. др сци. мед. Драгана Унић Стојановић" → "Доц. др сци. мед. Драгана
  Унић Стојановић"; "Др Милан Добрић" → "Доц. др Милан Добрић".
- Sve tri izmene urađene direktno na `production` Sanity dataset-u (sadržaj,
  ne kod) preko nove ciljane patch skripte
  `scripts/migrate-homepage-content-fixes.ts`
  (`npm run migrate:homepage-content-fixes`), isti bezbedan `.patch("homepage").set(...)` obrazac kao ostale `-update` skripte. Pokrenuta uživo,
  5 polja ažurirano, verifikovano direktnim upitom na dataset posle patch-a.
  Hardkodovani fallback nizovi u `app/[locale]/page.tsx`
  (`CLINICS_FEATURED`)/`scripts/migrate-all.ts`/`HeroSlider.tsx` namerno
  NISU dirani — isti obrazac kao svi prethodni homepage content-fix taskovi
  (fallback se koristi samo ako Sanity nema podatke, što ovde nije slučaj).
  `npm run lint` — baseline nepromenjen (28 problema), nula novih iz nove
  skripte.

## Homepage "Наш тим" — demo lekari zamenjeni pravima, uklonjene ikonice društvenih mreža — ✅ gotovo (2026-08-05)

Vlasnik sajta poslao anotirani screenshot homepage tim-sekcije: crveni okvir
oko facebook/linkedin/email ikonica preko slike Dr Ane Petrović uz komentar
"Skloniti ove ikonice za društvene mreže", i komentar "Ubaciti lekare i
njihove slike iz priloga mejla" — 4 prave fotografije lekara Instituta
(sa "Дедиње" logom na mantilu) sačuvane u `public/images/nasi_strucnjaci/`
(vlasnik sajta ih ubacio direktno u repo folder, imena/specijalnosti u
nazivima fajlova).

- ✅ `components/shared/TeamCard/TeamCard.tsx` — hover overlay sa
  facebook/linkedin/email ikonicama sad uslovljen `socialLinks.length > 0`
  (ranije se uvek renderovao, samo prazan ako nema linkova). Utiče na SVE
  korisnike `TeamCard`-a (homepage + `/nas-tim`) — ali u praksi samo
  demo-seed (`scripts/migrate-all.ts`) je ikad postavljao `socialLinks`
  (sve `"#"` placeholder URL-ovi), tako da je ovo čisto "sakrij prazan
  overlay" ispravka bez promene ponašanja za bilo koji pravi sadržaj.
- ✅ Nova migraciona skripta `scripts/migrate-homepage-team-update.ts`
  (`npm run migrate:homepage-team-update`) upload-uje 4 slike iz
  `public/images/nasi_strucnjaci/` u Sanity i patch-uje
  `homepage.pageBuilder[_type=="teamSection"].team` sa 4 prava lekara —
  **bez `socialLinks` polja** (izostavljeno, ne prazan niz): Др Јелена
  Кљајевић (Радиолог), Клин. асс. др сци. мед. Драгана Унић Стојановић
  (Анестезиолог са реаниматологијом), Др Милан Добрић (Интервентни
  кардиолог), Проф. др сци. мед. Иван Стојановић (Специјалиста минимално
  инвазивне хирургије). Опис сваког лекара је намерно кратак и чисто
  чињеничан (специјалност + "Национални институт за срце и крвне судове „Дедиње”") — БЕЗ измишљених тврдњи (година искуства, "водећи
  специјалиста" и сл. — то је било у демо подацима, свесно НЕ пренето на
  праве лекаре без потврде од власника сајта). Стари демо лекари (Марко
  Јовановић/Ана Петровић/Милан Николић/Јелена Стојковић, stock fotografije)
  potpuno zamenjeni (`set` na ceo `team` niz, ne append).
- ✅ Verifikacija: `npm run lint` — 28 problema (identičan baseline, nula
  novih). Dev server pokrenut, server-rendered HTML potvrdio: sva 4 nova
  imena prisutna, stara 4 demo imena odsutna, `teamOverlay`/`teamSocial`
  CSS klase (ikonice) odsutne sa cele stranice (Footer-ove nepovezane
  facebook/linkedin ikonice i dalje prisutne, kako i treba), slike
  ispravno serving-uju kroz Sanity CDN (`_next/image` proxy potvrđen u
  HTML-u).
- 🟡 **Watch-item:** role/description tekst za sva 4 lekara je minimalan
  placeholder (samo specijalnost) — vlasnik sajta može poslati duži/precizniji
  opis kroz Studio kasnije, isto kao i za ostale delove sajta koji čekaju
  finalni sadržaj.

## Homepage "Најновије вести" sekcija — isključena, premeštena u events vidžet — ✅ gotovo (2026-08-05)

Vlasnik sajta poslao anotirane screenshotove: donja dvokolonska sekcija
"Најновије вести"/"Гостовања у медијима" (dno homepage-a) precrtana uz
komentar da se ugasi jer se vesti sad prikazuju gore; "Добродошли" sekcija
anotirana da se ispod "Предстојећи догађаји" vidžeta doda isti-format blok
za poslednje 3 vesti. Eksplicitno dinamički toggle, ne brisanje.

- ✅ `HOMEPAGE_SECTION_TOGGLES` (`app/[locale]/page.tsx`) proširen sa
  `newsGostovanja: false` — cela "News + Gostovanja combined" `<Section>`
  (dve kolone: vesti + gostovanja u medijima) uslovljena tim flagom, isti
  obrazac kao 4 ranija toggle-a iz istog dana. JSX/CSS nije obrisan.
- ✅ Desna kolona `welcomeSection` bloka: `eventsWidget` (kad ima
  predstojećih događaja) više nije usamljen — sad je umotan u nov
  `eventsColumn` wrapper (flex column, gap 24px) koji stack-uje DVA vidžeta
  istog vizuelnog stila: postojeći "Предстојећи догађаji" i nov "Најновије
  вести" (prve 3 iz `homepageVesti`, ikonica `fa-newspaper`, linkuje na
  `/aktuelnosti/{slug}`, reciklira iste `eventItem`/`eventThumb`/
  `eventInfo`/`eventDate` CSS klase — nema novih klasa za sam sadržaj vesti,
  samo za layout: `.eventsColumn`). Svaki od dva vidžeta se prikazuje
  nezavisno (uslovljen svojim izvorom podataka), stari statička-slika/bedž
  fallback ostaje za slučaj da NEMA ni događaja ni vesti.
- ✅ Verifikacija: `npm run lint` — 28 problema; `git stash`/`git stash pop`
  poređenje potvrdilo da je to identičan baseline kao pre izmene (nula novih
  grešaka/warning-a uvedeno ovim taskom).
- ✅ Naknadni zahtev istog dana: oba vidžeta (događaji i vesti) prošireni sa
  3 na 4 prikazane stavke (`upcomingEvents` fetch slice i `homepageVesti`
  slice u news vidžetu, oba `slice(0, 3)` → `slice(0, 4)`). `npm run lint`
  i dalje 28 problema, nula novih.
- ✅ Vesti strana automatski ima >4 stavke (Sanity `news`), ali `event`
  dataset je imao samo 3 seed-ovana dokumenta pa je vidžet i dalje prikazivao
  3 — dodat 4. placeholder u `scripts/migrate-events.ts` ("Школа
  ехокардиографије — нови циклус базичног курса", 2026-09-14, slika
  `/images/4-600x443.png` recikliran generic foto sa postojeće
  `/edukacija/programi/skola-ehokardiografije-prof-dr-aleksandra-nikolic`
  stranice, datum procenjen na "2 kursa godišnje" obrazac otud — 33. kurs
  završen kraj maja 2026). Korisnik eksplicitno potvrdio da doda placeholder
  (pitan kroz AskUserQuestion pre write-a na produkciju). `npm run
  migrate:events` pokrenut — sad 4 `event` dokumenta u produkciji (ostala 3
  ponovo upisana identično, `createOrReplace` idempotentno). Isti
  "nepotvrđen datum" watch-item kao ostala 3, vidi `PROJECT_STATUS.md`
  Blokeri.

## Догађаји — nov Sanity dokument tip + homepage vidžet — ✅ gotovo (2026-08-05)

Nov sadržajni tip za upravljanje predstojećim događajima/skupovima Instituta
(kongresi, radionice i sl.) sa strukturisanim datumom, na zahtev vlasnika
sajta (mokap homepage "Добродошли" sekcije — desna kolona sa slikom zamenjena
vidžetom predstojećih događaja). Detaljno:

- ✅ Nova Sanity šema: `sanity/schemas/documents/event.ts` (`title` localeString,
  `date` Sanity date tip, `image` obavezno, `location` plain string, `link`
  opciono, `enReviewed` boolean). Registrovana u `schemas/index.ts` i
  `structure.ts` (pod Актуелности, između Вести i Гостовања). Minimalna
  verzija — nema posebnu detalj-stranicu/rutu, koristi se samo za homepage
  vidžet.
- ✅ Nov upit `EVENTS_QUERY` u `sanity/lib/queries.ts`, `EventItem` tip u
  `sanity/types.ts`.
- ✅ Homepage: `app/[locale]/page.tsx` sada fetch-uje događaje (`EVENTS_QUERY`)
  paralelno sa vestima/gostovanjima, filtrira za `date >= danas` (ISO string
  poređenje) i uzima prva 3. Desna kolona `welcomeSection` bloka sada
  prikazuje nov "Предстојећи догађаји" vidžet (mala slika + naziv + datum +
  lokacija po događaju, klikljivo ako postoji `link`) kad ima bar 1 predstojeći
  događaj; inače pada nazad na stari layout (glavna slika + sekundarna slika +
  "65+ ГОДИНА ИСКУСТВА" bedž — `welcomeSection.image`/`secondaryImage`/
  `imageBadge` polja NISU uklonjena iz šeme, ostaju kao fallback izvor, isti
  princip kao "disable ne delete" primenjen ranije na video slajder).
- ✅ Nove CSS klase u `app/[locale]/page.module.css` (`.eventsWidget`,
  `.eventsWidgetHeader`, `.eventsWidgetList`, `.eventItem`, `.eventThumb`,
  `.eventInfo`, `.eventDate`). `.welcomeGrid` promenjen sa `align-items: center`
  na `align-items: start` (duži `bodyText` bi inače centrirao kraći vidžet
  neprirodno na sredini kolone — verifikovano Playwright screenshotom pre/posle).
  Nova `.welcomeBodyText { white-space: pre-line; }` klasa da `\n\n`-razdvojeni
  pasusi u Sanity `bodyText` polju stvarno prave vizuelne prelome pasusa.
- ✅ Sadržajna izmena (Sanity patch na produkciji, NE code change — jednokratni
  scratchpad skript kreiran i pokrenut pa obrisan, isti obrazac kao ranija
  hero-video izmena 2026-08-04): `homepage.welcomeSection.bodyText.sr`
  proširen sa postojeće jedne rečenice na tu rečenicu + 5 novih pasusa
  institucionalnog teksta koji je vlasnik sajta dostavio ("Више од 45
  година...", zaključno sa "Придружите нам се..."/"Ваш Институт..." pasusima).
  `bodyText.en` očišćen na `""` (pada nazad na SR prikaz na `/en` preko
  postojećeg `localize()` EN→SR fallback-a) — čekalo standardnu i18n
  export/translate/apply pipeline (Faza 3d obrazac) za pravi prevod.
  **✅ REŠENO 2026-08-11:** vlasnik sajta prijavio da je pola `/en` homepage-a
  i dalje na srpskom (screenshot); `bodyText.en` konačno preveden i
  patch-ovan (`scripts/migrate-homepage-welcome-en-update.ts`), plus otkriveno
  i ispravljeno više NEPOVEZANIH hardkodovanih ćiriličnih stringova u
  `app/[locale]/page.tsx` (event/news vidžet naslovi, "Наши партнери" +
  `PARTNER_INSTITUTIONS` lista, `formatSrDate()` — meseci na srpskom bez
  obzira na lokal) koji nikad nisu bili locale-svesni. Detalji u
  `PROJECT_STATUS.md` Dnevnik.
  `leadText` NIJE menjan (već se 1:1 poklapao sa mokapom).
- ✅ Migraciona skripta `scripts/migrate-events.ts` (`npm run migrate:events`)
  — seed-uje 3 primer događaja, imena preuzeta iz već poznatih ponavljajućih
  Institut-skih događaja pomenutih drugde na sajtu (Годишњи конгрес
  Института, Сретењска радионица, Конгрес кардиоваскуларне превенције/ХИСПА),
  slike reciklirane iz postojećih `public/images/*` fajlova. **Datumi
  (2027-02-13, 2027-04-15, 2027-06-10) su procena/placeholder, NISU potvrđeni
  od vlasnika sajta** — vidi Backlog stavku u `PROJECT_STATUS.md` Blokeri.
- ✅ Verifikacija: `npx tsc --noEmit` čisto, `npm run lint` (27 problema,
  baseline nepromenjen), `npm run build` (exit 0), dev server + Playwright
  screenshot potvrdili da vidžet prikazuje 3 događaja sa slikama/datumima/
  lokacijama, stari fallback layout ispravno odsutan, puni tekst se renderuje
  sa ispravnim prelomima pasusa.

## Наши партнери — homepage sekcija sa logo-ima partnerskih institucija — ✅ gotovo (2026-08-05)

Nova sekcija na homepage-u, odmah ispod "Наше клинике" grida, na zahtev
vlasnika sajta — demo prikaz partnerskih klinika/bolnica/institucija sa
kojima Institut sarađuje. Eksplicitno "za demo" (vlasnik sajta zna da su
logotipi automatski preuzeti sa zvaničnih sajtova, ne kroz zvaničan ugovor o
korišćenju žiga — pregledaće i reći ako nešto treba zameniti/ukloniti).

- ✅ Nov `PARTNER_INSTITUTIONS` niz (hardkodovan, NE Sanity-backed — postojeći
  `partnersSection` pageBuilder blok/schema, koji podržava samo FontAwesome
  ikonicu + ime, nije diran niti korišćen za ovo) u `app/[locale]/page.tsx`,
  9 institucija: Cleveland Clinic (SAD), Бакуљов центар (Русија), Fuwai
  Hospital (Кина), Светска банка, Медицински факултет у Београду/Крагујевцу,
  Алмазов национални медицински истраживачки центар (Русија), УКЦ Ниш,
  Ватерполо репрезентација Србије (link na Српски ватерполо савез,
  bivši "Ватерполо савез Србије"). Svaka kartica linkuje (`target="_blank"`)
  na zvaničan sajt institucije.
- ✅ Logo fajlovi preuzeti sa zvaničnih sajtova (`curl`) i sačuvani u novom
  `public/images/partners/` — `cleveland-clinic.svg`, `bakulev.png`,
  `world-bank.svg` (World Bank sajt je JS-rendered SPA, logo preuzet sa
  Wikimedia Commons kao pouzdan izvor istog zvaničnog fajla), `mf-beograd.png`,
  `mf-kragujevac.png`, `almazov.png`, `ukc-nis.png`,
  `vaterpolo-savez-srbije.png`. **Fuwai Hospital nema logo fajl** — zvaničan
  sajt (fuwai.com/fuwaihospital.org) nedostupan sa naše mreže (timeout na sve
  isprobane varijante protokola/domena), nema logo ni na Wikipediji/Wikimedia
  Commons-u za ovu instituciju — kartica prikazuje tekstualni fallback
  ("Fuwai Hospital"). **Watch-item:** ako vlasnik sajta obezbedi pravi logo
  fajl, samo dodati `logo: "/images/partners/fuwai-hospital.<ext>"` u niz.
  Nijedan logo fajl formalno nije licenciran za komercijalnu upotrebu — svi
  su preuzeti direktno sa javno dostupnih zvaničnih sajtova institucija po
  eksplicitnom zahtevu vlasnika sajta ("probaj sa njihovog sajta, ako bude
  loše videćemo").
- ✅ Nove CSS klase u `app/[locale]/page.module.css`
  (`.partnersLogosGrid` — 5 kolona desktop / 3 na `≤1024px` / 2 na `≤768px`,
  `.partnerLogoCard`, `.partnerLogoImgWrap` — grayscale filter koji nestaje
  na hover, `.partnerLogoFallback`, `.partnerLogoName`, `.partnerLogoCountry`).
- ✅ Verifikacija: `npm run lint` (27 problema, baseline nepromenjen, nijedna
  nova greška u `page.tsx`/`page.module.css`), dev server (postojeća instanca
  na portu 3000) + Playwright screenshot potvrdio sekciju odmah ispod "Наше
  клинике" — svih 9 kartica, hover/grayscale efekat, Fuwai fallback bez
  duplog teksta, 0 grešaka u konzoli.

Materijal koji su odeljenja/klinike poslale IT sektoru u okviru revizije sajta
(rok 31.05.2026), sirov sadržaj za unos po stranici. Folder je namerno
`.gitignore`-ovan (sadrži interne dopise i spiskove zaposlenih) — postoji samo
lokalno, ne u repo-u. Redosled ispod: brze korekcije prvo, veći novi sadržaj
posle, stavke koje traže odluku vlasnika sajta na kraju.

**Brze korekcije (spiskovi zaposlenih / kratke izmene teksta):**

- ✅ Vaskularna hirurgija (`/klinike/vaskularna-hirurgija`) — nov upravnik (doc. dr Slobodan Tanasković, dec. 2025), ažuriran spisak zaposlenih, vaskularna ambulanta, kabinet za neuroangiologiju. Izvor: `stranica i novi predlozi/email4.md` + `azuriranje_sajta/{Запослени,Васкуларна амбуланта,Амбуланта неуроангиологије}.docx`. Napomena: trenutni sajt nije nikad imao pasus o IZIS zakazivanju ni "Uputstvo za bolesnike"/"potrebna dokumentacija" (to je bilo na starom ikvbd.org), pa nema šta da se uklanja — samo dodat novi sadržaj.
- ✅ Invazivna dijagnostika i lečenje — korigovan spisak zaposlenih (samo upravnik + lekari, uklonjen Kabinet). Izvor: `azuriranje_sajta/Ažuriranje sadržaja sajt IKVB Dedinje.docx`
- ✅ Služba za CT i MR dijagnostiku (`/klinike/kv-dijagnostika`) — korigovan spisak lekara (CT/MR odvojeno) + novi tekstovi o rastu broja pregleda. Izvor: isti docx kao gore.
- ✅ Telemedicinski centar + Škola ehokardiografije — uneti dopunjeni tekst TMC-a, ažuriran spisak edukatora/ehotehničara, 27→33 kursa, dodati TEE/stres-eho info-blokovi sa kontakt osobom. Izvor: `stranica i novi predlozi/email_3.md` + `Корекције Сајт Дедиње - Стефан Вељковић.docx`. **CUSMO i Odeljenje za neinvazivnu dijagnostiku srca** iz istog docx-a nisu imali postojeću rutu — urađeni kao nove stranice, vidi ispod.

**Nov sadržaj (kompletni tekstovi, spremni za unos):**

- ✅ Klinike: popup za procedure/tehnologije + zbirna uputstva za pacijente (smernice prof. Otaševića) — `ClinicPageData.proceduresList` i novo `technologies` imaju `popup: true` (stavke postaju dugmad koja otvaraju prozor sa opisom; default je i dalje inline prikaz); Sanity `clinicPage` dobio `technologies` + `popup`. Nova ruta `/za-pacijente/uputstva` (Sanity upit + fallback na `data.ts` 12 klinika) sa sidrima po slug-u; `patientInstructions` blok na klinikama ima link ka njoj; kartica dodata u fallback `/za-pacijente` huba i u sitemap. ❌ Još nije urađeno: sadržaj (istorijat/budući pravci/detaljni opisi/nove tehnologije za većinu klinika — čeka materijal), uključivanje `popup: true` po klinikama, kartica u Sanity `patientLinksSection` (hub u produkciji čita Sanity), EN prevod `technologies`.

- ✅ Odeljenje za elektrofiziologiju i elektrostimulaciju — nova stranica `/klinike/elektrofiziologija` (aritmije, ablacije/PFA, elektrostimulacija/ICD, uputstvo za pacijente, tim). Izvor: `stranica i novi predlozi/email.md` + `Odeljenje za elektrofiziologiju i elektrostimulaciju - SAJT (1).docx`
- ✅ Invazivna kardiologija — dopunjena postojeća `/klinike/invazivna-dijagnostika` listom procedura (koronarografija, FFR, IVUS/OCT, PCI, rotablacija, MCS, alkoholna septalna ablacija, renalna denervacija, kateterizacija desnog srca). Izvor: `stranica i novi predlozi/emai3.md` (Vanja Bojić)
- ✅ Centar za kardiovaskularnu rehabilitaciju — nova stranica `/klinike/kardiovaskularna-rehabilitacija` (uvodna reč, istorijat od 1978, oblast delovanja, kompletan spisak zaposlenih). Izvor: `stranica i novi predlozi/email_2.md` (Ivana Burazor) + `stranica i novi predlozi/Sajt IKVBD.docx` (⚠️ ispravljena atribucija — ovaj docx, ne `УВОДНА РЕЧ.docx`, sadrži tekst o rehabilitaciji; `УВОДНА РЕЧ.docx` je zapravo sadržaj za Kliniku za kardiohirurgiju, vidi niže).
- ✅ Preoperativna priprema — nova stranica `/za-pacijente/preoperativna-priprema` (organizacija, cilj, EuroSCORE, radno vreme, dokumentacija za prijem). Izvor: `stranica i novi predlozi/email6.md` (Bojan Milovanović) + `azuriranje_sajta/преоператива 240526.docx`
- ✅ Neurokardiološka laboratorija — nova stranica `/klinike/neurokardioloska-laboratorija` (osnovana 2022, dijagnostičke procedure, oblast delovanja po specijalnostima, SAIGE/Horizon Europe projekti, zaposleni). Izvor: `stranica i novi predlozi/email7.md` (Nikola Marković) + `azuriranje_sajta/NEUROKARDIOLOGIJA SAJT.docx`
- ✅ Odeljenje kardiologije — ažuriran `/klinike/kardiologija` (tekst o radu odeljenja + spisak procedura + uputstvo za bolesnike). Izvor: `stranica i novi predlozi/email7.md` + `azuriranje_sajta/ODELJENJE KARDIOLOGJE.docx`
- ✅ Centar za minimalno invazivnu kardiohirurgiju — ažuriran unit u `app/klinike/kardiohirurgija/units.ts` (istorija minimalno invazivne hirurgije + robotska kardiohirurgija od 2025, nova lista procedura). Izvor: `Provera stranica i novi predlozi/Обзиром да се отварањем...docx` (drugi deo — "Centar za minimalno invazivnu kardiohirurgiju"; prvi deo dokumenta je ☁️ stavka, vidi niže).
- ✅ Klinika za kardiohirurgiju (opšta stranica) — ažuriran `/klinike/kardiohirurgija` (uvodna reč, istorija od 1973, organizaciona struktura, 11 procedura, najznačajniji rezultati do 2025, pun spisak od 29 zaposlenih hirurga). Izvor: `Provera stranica i novi predlozi/УВОДНА РЕЧ.docx` (⚠️ ispravljena atribucija — ovaj docx sadrži kardiohirurgiju, ne rehabilitaciju; vidi napomenu gore).
- ✅ CUSMO — nova stranica `/klinike/cusmo` (dopunjen tekst, obuka mladih lekara, transkateterska zamena plućne valvule 2018+2025, konzilijum, međunarodna saradnja, spisak zaposlenih). Izveštaji sa radnih poseta prof. Giambertia (5 izveštaja) i sa konzilijuma uneti **samo kao agregatni rezime** (datumi + broj operisanih/analiziranih pacijenata) — izvorni dokumenti sadrže detaljne podatke na nivou pojedinačnog pacijenta (godina rođenja, pol, dijagnoza, hirurški opis) što je rizik po privatnost za javni sajt; odluka potvrđena sa vlasnikom sajta. Izvor: `stranica i novi predlozi/email_3.md`, `Dopuna za USMO stranicu/Izveštaj {23-27}. radne posete.docx`, `stranica i novi predlozi/06.12.2023. XXIII конзилијум.docx`.
- ✅ Odeljenje za neinvazivnu dijagnostiku srca — nova, kraća stranica `/klinike/neinvazivna-dijagnostika-srca` (nehirurško zatvaranje FOA/ASD/VSD/DAP, LAA okluder, TAVI, MitraClip). Izvor: `stranica i novi predlozi/email_3.md` + `Корекције Сајт Дедиње - Стефан Вељковић.docx`.
- ✅ CardioView3D Lab — spojeno u `/nauka-istrazivanje/cardioview3d-lab` sa 3 taba (3D Print Core / Engineering Core / Mechanical-Rapid Prototyping Core); stara `/workshop` ruta sada radi redirect na spojenu stranicu. Izvor: `stranica i novi predlozi/email5.md` (Dragiša Radovanović i Miljenko Subašić) + `azuriranje_sajta/3D Core IKVBD Sajt.docx`
- ✅ Bolnička banka krvi — ruta `/klinike/transfuzija` je već postojala (nije trebalo novu rutu), zamenjen generički placeholder pravim sadržajem (rad banke, restriktivna transfuziona strategija, POC metode, 10 procedura, zaposleni, uputstvo za bolesnike). Izvor: `Provera stranica i novi predlozi-BOLNIČKA BANKA KRVI/BOLNIcKA_BANKA_KRVI.md`
- ✅ Edukacija medicinskih sestara i tehničara — hub `/edukacija/sestrinska-edukacija` + 4 nove podstranice (istorijat i međ. saradnja, kurs KPR, pripravnički staž, program kratkih studija); "interna KME edukacija" deo dodat u postojeću `/edukacija/interna-edukacija` (već je postojala opštija verzija te stranice, izbegnuto dupliranje rute). Izvor: `сајт-едукација медицинске сестре и техничари/*.docx`

**Zahteva odluku vlasnika pre unosa (☁️) — raditi poslednje:**

- ❌ ☁️ Kardiohirurgija-1 + Kardiohirurgija-2 → spajanje u "Odeljenje poluintenzivne nege" zbog otvaranja zgrade Dedinje 2 — menja URL/IA strukturu, treba potvrda pre implementacije. Izvor: `Provera stranica i novi predlozi/email.md` (Igor Živković) + `Обзиром да се отварањем...docx` (prvi deo)
- ❌ ☁️ Kompletna reorganizacija `/edukacija` sekcije (6 celina: programi obuke, kongresi, međ. usavršavanja, mladi lekari, arhiva, kontakt) — veliki predlog sa svesno ostavljenim prazninama (kontakt osoba, sestrinski deo, izveštaj o 33. kursu); zahteva IA odluku pre unosa. Izvor: `Edukacije/Edukacija IKVBD.docx` (Jelisaveta Vuletić)

## Popuna sadržaja sa starog sajta (ikvbd.org) — stranica po stranica

Poređenje live `ikvbd.org` sa `dedinje-next` (plan: WebFetch stranica +
Read lokalnog koda, dopuna praznina koje ne diraju nedavne docx izmene).
Radi se u batch-evima, jedan po jedan, uz javljanje posle svakog.

- ✅ **Batch 1 — О нама (8):** rec-direktora, o-institutu, biografija,
  bibliografija (Sanity, ✅ migrirano) — provereno, `scripts/migrate-about.ts`
  već sadrži pune statistike i management profile (podaci se poklapaju sa
  live sajtom, nema praznina). nemedicinski-poslovi i
  odbori-i-organi-instituta (hardkodovano) — već se poklapaju sa live sajtom
  1:1 (isti ljudi, kontakti, odbori). zdravstvena-akreditacija — već se
  poklapa (isti koordinatori); dugmad za dokumenta i dalje vode na `#`
  (live sajt takođe ne izlaže direktne linkove ka tim fajlovima).
  lokacija — dodat Факс broj u INFO_ITEMS (jedino što je nedostajalo).
  **Nova stavka otkrivena, dodata u Backlog:** `/akta-instituta` — postoji
  na live sajtu, nema ekvivalent kod nas.
- ✅ **Batch 2 — Клинике bez docx izmena (8):** anesteziologija (dopunjen
  istorijat od 1978, kadar, procedure), centar-srcana-slabost (organizaciona
  struktura, procedure, uputstvo za pacijente), laboratorija (analize, kadar,
  uputstvo), poliklinika (spisak ambulanti, zakazivanje) — dopunjeni. apteka,
  edukacija-prevencija, klinicka-patologija — nema ih na live sajtu,
  preskočeno. fizikalna-medicina — potvrđen duplikat sa
  kardiovaskularna-rehabilitacija (već detaljnija), nije dirano dok se ne
  reši preklapanje iz backloga.
- ✅ **Batch 3 — Клинике sa docx izmenama, samo dopuna (7):**
  vaskularna-hirurgija (istorijat od 1973), invazivna-dijagnostika (istorijat
  od 1977, statistika), kv-dijagnostika (osnivanje 2021, smene, MDCT
  statistika), telemedicina (TMC osnovan 2022, 120 uređaja, grupe pacijenata),
  kardiologija (istorijat 1978/1993, kapaciteti), kardiohirurgija (2 nova
  highlight-a — treninzi 2021/2023) — dopunjeni. transfuzija — već skoro
  identična live sajtu, bez izmena.
- ✅ **Batch 4 — За пацијенте (12):** kardiologija — **9/10 tabova (bio
  poznat "coming soon" stub iz Backlog-a) popunjeno pravim sadržajem** za
  PFO/ASD zatvaranje, koronarografiju, PCI, spirometriju, TAVI, test
  fizičkim opterećenjem, TEE, TTE i farmakološki stres eho, sa live sajta.
  elektrofizioloske-procedure i elektrostimulativne-procedure — po 4-5
  praznih "Садржај биће допуњен" pitanja popunjeno. Preostalih 9 stranica
  (ambulante, cesta-pitanja, informacije-o-stanju, kardiohirurski-konzilijum,
  plan-ishrane, prijem, vaskularna-hirurgija, vaskularni-konzilijum) već su
  bile kompletne i skoro identične live sajtu — bez izmena.
- ✅ **Batch 5 — Наука и истраживање (7):** centar-izuzetnih-vrednosti —
  dopunjen datum akreditacije (20.07.2021, 26. sednica UO). Ostalih 6
  (aktuelnosti, lista-istrazivaca, nio, saige-projekat, cardioview3d-lab,
  workshop-redirect) već kompletne ili identične live sajtu — bez izmena.
- ✅ **Batch 6 — Едукација (9):** edukacija (index) — dopunjen istorijat
  (Hjuston saradnja, transplantacioni program, edukacija 60+ stručnjaka
  90-ih). Ostalih 8 (kme-2024, kongresi, medjunarodni-kongresi, programi + 3
  škole, radionice, interna-edukacija) su već bile kompletne ili šire od
  live sajta — bez izmena. medjunarodni-kongresi ima noviji live sadržaj
  (2025/2026 kongresi) bez slika/opisa — dodato u Backlog umesto lošeg unosa.
- ✅ **Batch 7 — Актуелности (7):** aktuelnosti (index) — struktura već
  poklapa live sajt, bez izmena. casopis-dedinje i informator — **otkriven
  bug** (izmišljena izdanja + pogrešni PDF linkovi na CV direktora), dodato
  u Backlog, nije popravljeno bez pravih PDF-ova od vlasnika. obavestenja,
  oglasi-konkursi — vremenski osetljiv sadržaj, namerno preskočeno za ručni unos
  (nisu pokriveni WordPress izvorom). **vesti** — sada migirano sa pravim sadržajem
  iz WordPress export-a 2026-08-05 (302 članka); gostovanja — i dalje demo sadržaj
  (6 primera), nije pokriveno WordPress migraciju.

- ✅ **Preimenovanje ustanove (2026-08-11)** — "Институт за кардиоваскуларне болести Дедиње" → "Национални институт за срце и крвне судове „Дедиње”" sprovedeno svuda: repo (fallback `data.ts`, `migrate-*.ts` seed skripte, docs) + produkcioni Sanity dataset (411 dokumenata skenirano, 177 izmenjeno, uključujući WordPress vesti-arhivu). Detalji, uključujući namerno nedirnut istorijski navod o staroj "Klinici", u [`PROJECT_STATUS.md`](PROJECT_STATUS.md) Dnevniku.

## Backlog (van Sanity migracije)

- ❌ **~70 `metadata.ts` fajlova i dalje statični/SR-only** (otkriveno 2026-08-04
  tokom i18n Faze 3e) — svi trenutno vraćaju hardkodovan `export const
  metadata` (nikad nisu ni čitali Sanity `seo` polje, ni pre i18n taska), pa
  `/en/*` rute prikazuju srpski `<title>`/`<meta description>`. Nije crash-bug
  (samo statičan tekst, ne `{sr,en}` objekat), ali je SEO-suboptimalno.
  Svaki fajl bi trebalo prebaciti na `generateMetadata({ params })` koji
  fetch-uje odgovarajući Sanity dokument (isti query/slug kao susedni
  `page.tsx`) + `localize(seo, locale)` — obrazac već postoji u 4 fajla koja
  SU dinamička (`rec-direktora`/`o-institutu`/`biografija`/`bibliografija`
  metadata.ts). Veći, ali čisto mehanički posao — kandidat za codemod.
- ❌ `HeaderData.tsx`/`Header.tsx` uopšte ne fetch-uje iz `siteSettings`
  (telefon/kontakt u headeru je hardkodovan inline, ne iz CMS-a) —
  nezavisno od i18n, otkriveno tokom Faze 3e wiring-a, nije popravljeno u
  tom prolazu (van scope-a — cilj je bio ukloniti 500 greške, ne dodavati
  novi fetch).
- ✅ Sanity Studio meni bio potpuno flat/negrupisan (default `structureTool()`
  auto-lista svih 16 document tipova) — editorima nemoguće da se snađu (npr.
  "Stranice" mešala 30 dokumenata iz 3 različite sekcije sajta bez ikakve
  naznake). Dodat custom `sanity/structure.ts` koji grupiše meni po redosledu
  stvarne navigacije sajta (Почетна → О нама → Клинике → За пацијенте →
  Наука и истраживање → Едукација → Тим и услуге → Новости и садржај →
  Навигација/Footer/Подешавања сајта); `page` document tip dobio novo
  `section` polje (`za-pacijente`/`edukacija`/`nauka-istrazivanje`/`ostalo`)
  da bi filtriranje po sekciji uopšte bilo moguće (slug sam po sebi ne nosi
  tu informaciju). Postojećih 30 `page` dokumenata + homepage popunjeni
  jednokratnim `npm run migrate:backfill-page-section` (0 propuštenih).
  Vidi `docs/ARHITEKTURA.md` §3.4.
- ❌ ☁️ Kontakt forma — odlučiti email servis (Resend/Nodemailer/itd.), povezati `app/kontakt/page.tsx` na pravu `/api` rutu. Sadržaj stranice (kontakt kartice, iz `siteSettings`) je od 2026-08-03 na Sanity-ju, ovo je čisto infra pitanje slanja emaila. Detalji: [`PROJECT_STATUS.md`](PROJECT_STATUS.md).
- ❌ 5 mrtvih linkova u meniju (`/nauka-istrazivanje/korisni-linkovi/*`, `/nauka-istrazivanje/monografija`) — kreirati stranice ili ukloniti linkove iz `Header.tsx`.
- ❌ ☁️ Testovi/CI odluka — da li ima smisla za marketinški sajt, ili samo build+lint gate.
- ❌ ☁️ `useCdn: false` razmatranje (CDN + revalidacija ako saobraćaj poraste).
- ❌ ☁️ **`npm run build:static` fundamentalno ne radi sa trenutnom fetch strategijom** — otkriveno 2026-08-04 tokom i18n rutiranja (`[locale]` segment). Skoro svaka Sanity-backed stranica koristi dinamički fetch (`revalidate: 0`/no-store, namerno zbog `useCdn: false` uređivačke svežine, vidi bullet iznad), a `output: "export"` zahteva da SVI podaci budu poznati u build-time-u (nema servera koji bi mogao da fetch-uje na zahtev). Popravljeno usput: `generateStaticParams` nedostajao na `aktuelnosti/[slug]` i `aktuelnosti/gostovanja/[slug]` (dodato), `robots.ts`/`sitemap.ts` trebali `export const dynamic = "force-static"`, `studio/[[...tool]]` trebao `generateStaticParams` (sve to sad radi). Ono što OSTAJE nerešeno: desetine stranica i dalje padaju na `NEXT_STATIC_GEN_BAILOUT`/dynamic-fetch greškama jer njihov Sanity fetch nije statički. Rešenje zahteva odluku vlasnika: (a) prebaciti fetch strategiju na `revalidate: N` (ISR) ili build-time fetch svuda i prihvatiti da Studio izmene ne budu instant vidljive u static-export modu, ili (b) prihvatiti da `build:static` ostane samo teorijska/fallback opcija bez garancije da radi, i osloniti se isključivo na Vercel (koji radi ispravno, potvrđeno `npm run build`). Vidi i `middleware`→`proxy.ts` napomenu u `ARHITEKTURA.md` (i18n) — static export dodatno gubi "SR bez prefiksa" trik bez obzira na ovo pitanje.
- ❌ ☁️ Hardkodovani Sanity `projectId`/`dataset` na više mesta — rizik samo ako se pravi drugi Sanity projekat/dataset.
- ❌ `public/doctor-milan-nikolic.png` — orphan asset, povezati sa doktorom ili obrisati.
- ❌ ☁️ **Pogrešni/izmišljeni PDF linkovi na 2 stranice — placeholder-bug, nađeno tokom Batch 7.**
  - `/aktuelnosti/casopis-dedinje` — `magazineIssue` dokumenti (6, Sanity od 2026-08-03) imaju izmišljene naslove/teme po izdanju (npr. "Vol 12, Br 1 (2025) — Kardiovaskularna hirurgija...") i svih 6 `pdfUrl` pogrešno vodi na `АКАДЕМИК-CV-...pdf`/`РАДОВИ-ДИРЕКТОРА-...pdf` (CV/bibliografija direktora, ne časopis). Live sajt (`ikvbd.org/o-nama/casopis-dedinje/`) ima pravi arhiv od 27 sekvencijalnih brojeva sa pravim PDF-ovima.
  - `/aktuelnosti/informator` — `informatorPage` singleton (Sanity od 2026-08-03), dugme "Преузми"/PDF viewer takođe vode na `/pdf/АКАДЕМИК-CV-АВГУСТ-2025.pdf` umesto na pravi Informator o radu dokument.
  - Oba i dalje prikazuju netačne informacije javno — sadržaj je sada editable kroz Sanity Studio (nije više potrebna izmena koda), ali i dalje treba pravi PDF materijal od vlasnika sajta da se ispravi.
- ❌ ☁️ `/klinike/fizikalna-medicina` vs `/klinike/kardiovaskularna-rehabilitacija` — moguće preklapanje. Live sajt (ikvbd.org) ima JEDNU stranicu "Centar za kardiovaskularnu rehabilitaciju" na `/klinike/fizikalna-medicina-i-rehabilitacija/`; ovde postoje DVE odvojene rute. Proveriti sa vlasnikom sajta da li je podela namerna ili treba spajanje/redirect.
- ❌ "Kućni red" (pravilnik, PDF) nije linkovan nigde u `/za-pacijente/` rutama — na live sajtu postoji kao PDF link sa te stranice. Dodati link/dokument.
- ❌ `/edukacija/medjunarodni-kongresi` — live sajt ima novije kongrese iz 2025/2026 (Dedinje Vascular Symposium 2026, COVID kongres 2026, Neurocard 2026, Aorta Masterclass, TAVI Academy, Workshop 3D Mapping) koji kod nas ne postoje; nisu dodati jer nemamo prave slike/opise za te događaje (rizik od "praznih" kartica) — treba materijal od vlasnika sajta.
- ❌ "О вашем здрављу" — na live sajtu postoji kao zbirna kategorija/listing stranica koja grupiše članke (npr. Plan ishrane); ovde postoji samo pojedinačna `/za-pacijente/plan-ishrane` ruta bez listing stranice. Relevantno ako se planira više članaka te vrste. **Napomena (2026-08-05):** nova `/za-pacijente` landing stranica NIJE isto što je ovaj backlog item — landing je hub sa linkovima na sve 12 `/za-pacijente/*` podstranice (opšti uvod), a "О вашем здрављу" bi bio filter/kategorija za određene članke.
- ❌ `/akta-instituta` — postoji na live ikvbd.org (linkovano sa „О нама"), nema ekvivalentnu rutu kod nas. Otkriveno tokom Batch 1 popune sadržaja.
- ❌ ☁️ `/klinike/kardiohirurgija` — stat "95,5% Стопа преживљавања" nema potvrđen izvor (nije u docx `УВОДНА РЕЧ.docx` ni u stari-sajt sweep beleškama); "3.000+ годишње операција" zaokruženo naviše od docx raspona "2500-3000". Otkriveno tokom docx-audit sweep-a 2026-07-21, vidi `popunjene-stranice-2026-07-21.md`. Treba potvrda vlasnika sajta.
- ❌ ☁️ `/za-pacijente/preoperativna-priprema` — docx izvor ima stavku "Хсердоксо" u listi antikoagulanasa koja nije uneta u kod (nejasno da li je OCR artefakt ili stvaran nedostajući lek). Otkriveno tokom docx-audit sweep-a 2026-07-21, vidi `popunjene-stranice-2026-07-21.md`. Treba potvrda Odeljenja za preoperativnu pripremu.
- 🟡 **Homepage (`app/page.tsx`) je delom demo-seed** iz `scripts/migrate-all.ts` — potvrđeno direktnim upitom na javni Sanity API (ne pretpostavka). Detalji u `popunjene-stranice-2026-07-21.md` → "Audit početne strane". Ukratko:
  - ✅ `Header.tsx` telefon ispravljen (668→700).
  - ✅ Footer (Sanity singleton) telefon/email ispravljen (668/669→700, info@ikvbd.rs→info@ikvbd.com) — `SANITY_API_TOKEN` u `.env.local` nadograđen na Editor token, i `scripts/migrate-footer.ts` ažuriran da ne vrati grešku.
  - ✅ Hero slajdovi, "Наше клинике" i "За пацијенте" brzi linkovi (2026-08-03) — prešli sa hardkodovanih nizova (`videoHeroSlides`/`CLINICS_FEATURED`/`PATIENT_LINKS`) na Sanity `heroSlidesSection`/`clinicsFeaturedSection`/`patientLinksSection`, sadržaj je i dalje tačan (prenet 1:1), samo je sad editable kroz Studio.
  - ✅ **Hero pretvoren iz 4-slajd slajdera u jedan statičan video (2026-08-04)** — vlasnik sajta odlučio da se ukine slajder ideja, samo jedan video (`public/videos/video-za-slajder.mp4`) sa H1/H2 tekstom preko njega. `HeroSection.tsx` slajder logika (strelice/tačkice) **namerno nije uklonjena iz koda** — `isSlider = slides.length > 1`, pa jedan slajd automatski renderuje statičan hero bez slajder UI-ja (kod ostaje spreman ako se ubuduće doda još slajdova). Promenjeno: `heroSlidesSection.slides` na Sanity `homepage` dokumentu patch-ovano na tačno 1 slajd (naslov "Национални институт за срце и крвне судове" / "National Institute for Heart and Blood Vessels", podnaslov "Традиција и поверење које траје 50 година." / "A tradition of trust spanning 50 years.", bez badge-a), i `videoHeroSlides` fallback niz u `app/[locale]/page.tsx` usklađen (isti sadržaj, za slučaj da Sanity fetch ne uspe). Verifikovano `npm run lint` (27, baseline), `npm run build` (exit 0), Playwright screenshot `/sr` i `/en` (video se vidi i menja frejmove = autoplay radi, nema strelica/tačkica).
  - ✅ **Info kartice ispod heroa redizajnirane + nove `/za-pacijente` i `/nas-tim` landing stranice (2026-08-05)** — 4 info kartice (istaknute plave) sa linkovima ispod hero sekcije su redizajnirane sa novim sadržajem: Информације за пацијенте → `/za-pacijente`, Наше клинике → `/klinike`, Наш тим → `/nas-tim` (ranije `#team` anchor), Контакт → novi `contact` variant sa `contactPhone`/`contactFax` poljima (pokazuje 011 3601 700 i 011 2666 445 umesto starog emergency broja). Nova `contact` varijanta dodana na `sanity/schemas/objects/infoBox.ts` sa odgovarajućim render logikom u `components/shared/InfoBox/InfoBox.tsx`. Sekcija "За пацијенте" (6 brzih linkova) PREMEŠTENA sa homepage JSX-a na novu stranicu `app/[locale]/za-pacijente/page.tsx` koja linkuje na sve 12 `/za-pacijente/<slug>` podstranice; koristi `patientLinksSection` pageBuilder blok preko novog `PATIENT_LINKS_SECTION_QUERY`. Nova ruta `/nas-tim` (`app/[locale]/nas-tim/page.tsx`) prikazuje `teamSection` sa homepage-a; originalna inline tim sekcija na početnoj zadržana. Sitemap ažuriran sa `/za-pacijente` i `/nas-tim`. `scripts/migrate-homepage-cards-update.ts` (nova skripta) pokrenuta na produkciji; sve 4 kartice potvrđene upitom. `npm run lint` (27, baseline), `npm run build` (exit 0), dev server test (oba ruta 200, sadržaj očekivan).
    - **✅ i18n ispravka: infoBox polja lokalizovana (2026-08-12)** — tokom Faze 3b/3c/3d i18n migracije `infoBox.ts` schema je dobio `localeString` tip za `title`/`description`/`linkText` polja, ali `scripts/migrate-all.ts` (puni re-seed skript) je nikad nije ažurirao — ostao je sa plain-string pisanjem. Usled toga, 4 info kartice na `/en` su prikazivale ćirilicu umesto engleskog teksta ("Информације за пацијенте"/"Наше клинике"/"Наш тим"/"Контакт" umesto "Patient Information"/"Our Clinics"/"Meet the Team"/"Contact"). Nova ciljana patch skripta `scripts/migrate-homepage-infoboxes-en-update.ts` (`npm run migrate:homepage-infoboxes-en-update`) — `.set()` na `pageBuilder[_key=="infobox-X"].title.en`, `.description.en`, `.linkText.en` putanjama za sve 4 kartice (infobox-1 do infobox-4), bez diranja ostalih `pageBuilder` stavki. Pokrenuta uživo, "Ažurirano 10 polja na 4 info kutije" (title/description/linkText ×4 = 12 polja; +2 dodatna interna polja iz logike `set()`). Verifikovano curl-om na `/en` — svi naslovi i opisi sad na engleskom, nula Cyrillic matcheva. `npx tsc --noEmit` čisto, `npm run lint` (28, nepromenjen baseline). **Watch-item:** `migrate-all.ts` sam ostaje ispravljan (piše plain stringove) — ako se ikad ponovo pokrene kao puni reseed, tiho će obrisati ovu i18n konverziju, isti kao kod `migrate-navigation.ts`/ostalih legacy "pun reseed" skripti, vidi `PROJECT_STATUS.md` Blokeri.
  - ✅ **"Наше клинике" sekcija proširena sa 6 na svih 13 klinika/službi (2026-08-05), zatim smanjena na 9 stavki po novom mokapu vlasnika sajta (2026-08-11)** — Inicijalna ekspanzija 2026-08-05 po specifikaciji vlasnika sajta za 13 stavki (mokap sa punom listom). Sve 13 stavki mapirane na postojeće `clinicPage` rute (7 dodanih: `/klinike/kv-dijagnostika`, `/telemedicina`, `/poliklinika`, `/kardiovaskularna-rehabilitacija`, `/apteka`, `/laboratorija`, `/transfuzija`, uz postojećih 6), ništa novo nije kreirano. `CLINICS_FEATURED` fallback u `app/[locale]/page.tsx` proširen na 13; skripta `scripts/migrate-homepage-clinics-update.ts` (`npm run migrate:homepage-clinics-update`) patch-ovala `clinicsFeaturedSection.items` na produkciji (potvrđeno 13/13 naslova). Međutim, 2026-08-11 vlasnik sajta poslao novi mokap sa ispravljenom specifikacijom (9 stavki umesto 13). Promene: uklonjene 4 kartice (Инвазивна дијагностика, Центар за срчану слабост, Телемедицина, Кардиоваскуларна рехабилитација), promenjena 1 kartica ("КВ КТ и КВ МР дијагностика" → "Радиологија", href `/klinike/kv-dijagnostika` ostaje nepromenjen). Finalnih 9 stavki: Кардиохирургија, Васкуларна хирургија, Кардиологија, Анестезиологија, Радиологија, Поликлиника, Апотека, Лабораторијска дијагностика, Банка крви. `CLINICS_FEATURED` fallback ažuriran na 9; skripta ponovo pokrenuta sa novom listom (console log poruka ažurirana sa "(6 → 13 stavki)" na "(13 → 9 stavki)"), potvrđeno upitom (9/9 naslova, sve rute HTTP 200). Napomena: sve 4 uklonjene klinike i dalje postoje kao `/klinike/<slug>` stranice — nisu obrisane, samo više nisu prikazane u homepage featured grid-u.
  - ✅ **"Тим" sekcija — demo lekari zamenjeni pravima (2026-08-05)** — 4 prava lekara Instituta sa pravim fotografijama, vidi `PROJECT_STATUS.md` Dnevnik.
  - ✅ **"Шта кажу наши пацијенти" — Hipokratija widget zamenjuje demo pacijente, ali SAMO na `sr` lokalu (2026-08-05), redizajniran raspored (2026-08-11)** — vidžet treće strane (prave ocene/iskustva pacijenata) ugrađen preko `HOMEPAGE_SECTION_TOGGLES.hipokratijaWidget`, vidi `PROJECT_STATUS.md` Dnevnik + Blokeri. 2026-08-11: naslov levo poravnat (ranije centriran) + nova leva bedž-kartica sa prosečnom ocenom/brojem iskustava pored kartica recenzija, po referentnom Trustindex-style screenshotu vlasnika sajta — pozadina sekcije namerno NIJE promenjena (ostaje `primary` gradient, ne bela kao u referenci). Na `/en` i dalje prikazuje stari demo-seed (fabrikovani pacijenti, prevedeni) jer widget nema EN sadržaj — ❌ treba odluka vlasnika sajta za trajno EN rešenje.
  - ✅ **Stats sekcija ažurirana realnim brojkama (2026-08-05)** — 19.000 procedura/god. (ranije 15.000 operacija), 200 lekara specijalista (nepromenjeno), 50 god. iskustva (ranije 65), 146.000 poseta/god. (ranije 50.000 "zadovoljnih pacijenata", label promenjen). Brojke dobijene od vlasnika sajta. Nova skripta `scripts/migrate-homepage-stats-update.ts` (`npm run migrate:homepage-stats-update`) patch-ovala `statsSection.stats` na produkciji, seed u `migrate-all.ts` usklađen.
    - **✅ i18n ispravka: stats sekcija label polja lokalizovana (2026-08-12)** — `stats[].label` polja su već bila ispravno tipizovana kao `localeString` (šema je bila u redu), ali `scripts/migrate-homepage-stats-update.ts` (patch skripta sa 2026-08-05) je pisala `en: ""` — prazan prevod, bez pratećeg `-en-update` pandana kao kod ostalih sekcija. Usled toga, 4 stat pilule na `/en` su prikazivale ćirilicu (SR fallback) umesto engleskog teksta. Nova ciljana patch skripta `scripts/migrate-homepage-stats-en-update.ts` (`npm run migrate:homepage-stats-en-update`) — `.set()` na `statsSection.stats[_key=="stat-X"].label.en` putanjama za sve 4 stata (stat-1 do stat-4), engleske vrednosti: "PROCEDURES PER YEAR", "SPECIALIST PHYSICIANS", "YEARS OF EXPERIENCE", "VISITS PER YEAR". Pokrenuta uživo, 4 polja ažurirana. Verifikovano direktnim upitom na produkcioni dataset — svi 4 labela sad na engleskom. `scripts/migrate-homepage-stats-update.ts` (originalna seed skripta) takođe ažurirana da upisuje prave `label.en` vrednosti za budući re-seed bez regresije. `npm run lint` (28, baseline nepromenjen).
  - ✅ **"Сертификати и партнерства" sekcija (dno homepage-a) — generički fake bedževi (ISO 9001/JCI/Европски стандарди/...) zamenjeni pravim akreditacijama (2026-08-11).** Vlasnik sajta poslao sliku sa 2 stvarna dokumenta i zahtevom da se ubace umesto generičkih ikonica. Ista generička sadržina postojala je na DVA mesta (identičan tekst) — ova homepage `partnersSection` (globalna `.partners-section`/`.partners-slider` CSS, muted trust-badge stil sa opacity/grayscale hover, `PartnerLogo` komponenta) i nezavisno na `/rec-direktora` (`directorPage.partners`, kartice sa gradient ikonicama) — oba ažurirana. Detalji u `PROJECT_STATUS.md` Dnevnik.
  - ❌ ☁️ Emergency telefon "011 3601 600" (`scripts/migrate-all.ts:502`, treći različit broj od 668/700 para) — neproveren, zahteva potvrdu vlasnika sajta.
  - ❌ Orphaned Sanity sadržaj koji se nigde ne renderuje (`departmentsSection`, `newsSection`, `contactSection`, pojedinačni `hero` object tip — ne meša se sa novim `heroSlidesSection`) — cleanup, nije hitno.

**☁️** = zahteva infra/odluku vlasnika sajta pre nego što se dirne kod.
