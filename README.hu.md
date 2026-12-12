# Kína-álló anyagok

Útmutató magyarul, angolul és egyszerűsített kínaiul olyan oktatási, kutatási és szoftveranyagok előkészítéséhez, amelyeket a szárazföldi Kínában olvashatnak vagy terjeszthetnek, kínai partnerrel vagy hallgatókkal használhatnak, vagy kínai nyelvű kiadásként adhatnak ki. Az offline ellenőrző ugyanazokat a különbségeket keresi, amelyeket az útmutató meghúz.

Ez nem jogi tanács. Nem egy bizonyos terméket ír le.

**Szerző:** Dr. habil. Nagy Gábor Dániel, szociológus-közgazdász, Szegedi Tudományegyetem.  
Az útmutató forrásait 2026. december 12-én ellenőriztük.

A piszkozat elkészítésében mesterséges intelligencia segített, a szerző átnézte és véglegesítette.

- [English](README.md)
- [中文](README.zh.md)

## Az útmutató

| | Olvasás | PDF | DOCX |
| --- | --- | --- | --- |
| Magyar | [docs/hu/GUIDE.md](docs/hu/GUIDE.md) | [exports/hu/GUIDE.pdf](exports/hu/GUIDE.pdf) | [exports/hu/GUIDE.docx](exports/hu/GUIDE.docx) |
| English | [docs/en/GUIDE.md](docs/en/GUIDE.md) | [exports/en/GUIDE.pdf](exports/en/GUIDE.pdf) | [exports/en/GUIDE.docx](exports/en/GUIDE.docx) |
| 简体中文 | [docs/zh/GUIDE.md](docs/zh/GUIDE.md) | [exports/zh/GUIDE.pdf](exports/zh/GUIDE.pdf) | [exports/zh/GUIDE.docx](exports/zh/GUIDE.docx) |

A HTML a `docs/html/` alatt van. A szabályt, a mérést és az értelmezési kockázatot az útmutató szétválasztja, és a megállapításokat dátumozza és linkeli. Három függelék rögzíti a beszámolt 2013-as közleményt (9. számú dokumentum, nem hivatalos fordítás, nem törvény), azt, amit a GreatFire 2026. december 12-én mutatott, és azt, amit a hivatalos kínai szövegek a nemzetközi hálózatba kapcsolásról mondanak. Ezek a hivatalos szövegek nem használják a „Great Firewall” kifejezést.

A HTML, a PDF és a DOCX újraépítése a Markdownból, olyan gépen, amelyen megvan a `python-docx`, a WeasyPrint, valamint a `scripts/export_guides.py` által használt Noto- és Droid-betűtípus:

```bash
python3 scripts/export_guides.py
```

## Az ellenőrző

Az ellenőrző azon a gépen fut, amely előtt ül. Az oldal nem tölt fel fájlt, a parancssori eszköz nem nyit hálózati kapcsolatot.

**Böngészőben.** Nyissa meg a `checker/web/index.html` fájlt (a Chrome és az Edge betölti a helyi modulokat; a GitHub Pages ugyanazt az oldalt HTTPS-en adja). Válasszon fájlokat vagy mappát, vagy illesszen be szöveget. A felület magyar, angol és kínai között váltható. A jelentés Markdown, JSON vagy HTML formában menthető.

**Parancssorban.** Node.js 20 vagy újabb:

```bash
node checker/cli/scan.mjs checker/samples --format md --lang hu
node checker/cli/scan.mjs path/to/course --format json --out report.json
node checker/cli/scan.mjs path/to/course --fail-on high
```

A `--lang` értéke `en`, `hu` vagy `zh`. Szöveget, Markdownt, HTML-t, JSON-t, forráskódot, valamint DOCX, PPTX és egyszerű PDF szövegét olvassa. A képeket átugorja. A 2 MB-nál nagyobb fájlokat átugorja.

**Mit jelent egy találat.** A `rule` azt jelenti, hogy egy közzétett jogforrást ismertet. A `measurement` elérhetőségi megfigyelés. Az `interpretive` azt jelenti, hogy egy embernek el kell olvasnia a mondatot. Egyik sem annak megállapítása, hogy a fájl jogellenes.

**Zaj.** A minták szóhatárt használnak, ezért a `cryptographic` nem virtuális valuta, az `exit code` pedig nem kivonulás-elbeszélés. Az elolvasott sor végére írható: `china-proof-allow: topic.taiwan` vagy `china-proof-allow: *`. Az alapértelmezett kivétellista kiveszi a `docs/`, az `exports/`, a `checker/rules/` útvonalat és a README-ket, mert ezek a fájlok megnevezik a témákat, amelyeket tanítanak. A `--no-allowlist` kapcsoló megmutatja őket.

**Szabályok.** A `checker/rules/build.mjs` szerkesztése után: `node checker/rules/build.mjs`. Ez frissíti a `checker/rules/rules.json`, a `checker/rules/allowlist.json` és a `checker/web/rules-data.js` fájlt. Minden szabálynak súlya, státusza, indoklása, javasolt javítása és dátumozott forrásai vannak mindhárom nyelven.

**Minták és tesztek.**

```bash
npm test
```

A `checker/samples/clean-methods.md` csendes marad. A `lecture-mixed.md`, az `app.js`, a `handout.docx`, a `slides.pptx` és a `notes.pdf` találatot ad.

## Pages

A `.github/workflows/pages.yml` a `main` ágra érkező push után a `node scripts/build-site.mjs` által a meglévő útmutatókból épített katalógust teszi közzé: szakaszok, a három függelék, letöltések és az ellenőrző. A nyitó nyelv a magyar. A cím:

https://ngdgabi.github.io/china-proof-materials/

A munkafolyamat a `github-pages` környezettel kér telepítést. A cím azután válaszol, hogy ez a feladat a `main` ágon lefutott.

A nyitóoldalon készítő-kártya van, és minden katalógusoldal, valamint az ellenőrző ugyanazt a láblécet kapja. Mindkettő a `creator.json` fájlt olvassa. Új önkéntes támogatási mód: egy új objektum a `support` tömbben (`label`, `url`, opcionális `icon`). A `null` url helykitöltő csempe; ha később url kerül bele, a build elkészíti a QR-kódot. Az `icon` a `checker/web/brand-icons.mjs` egy kulcsa (lásd `THIRD_PARTY_LOGOS.md`). Új profilhivatkozás: egy objektum a `links` tömbben. Szöveges azonosító a `textIds` tömbbe tehető (`label`, `value`, opcionális `lead`). A portré: `checker/web/creator/gabor-daniel-nagy-instagram-512.webp`. Az ÁSZF és az adatvédelmi nyilatkozat: `docs/legal/{hu,en,zh}/`. A fájl szerkesztése után: `node scripts/build-site.mjs`, hogy az ellenőrző másolata kövesse.

Az útmutató ábrájának sora: Source: own editing with AI assistance.
