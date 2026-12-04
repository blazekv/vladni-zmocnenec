# Vládní zmocněnec

Satirická společenská hra skrytých rolí o české politice pro **5–10 hráčů**, zdarma ke stažení jako Print & Play.

Ve Sněmovně se rozhoduje, kdo usedne na ministerstvo životního prostředí. Opozice chce Turka zastavit,
koalice ho tam chce dostat – jenže nikdo neví, kdo hraje za koho. A jeden z hráčů je sám **Turek**. Stačí jedno špatné ANO a Mustang zaparkuje na nádvoří ministerstva.

Jde o neoficiální, nekomerční předělávku (fan remake) hry [Secret Hitler](https://www.secrethitler.com),
kterou vytvořili Mike Boxleiter, Tommy Maranges a Mac Schubert.

## Co je v repozitáři

```
game/                     herní stránky: čisté HTML, žádný build
  pravidla.html           pravidla (A4 na výšku, 2 sloupce)
  print-and-play.html     karty a hrací desky k tisku (A4 na šířku, volitelně s rubem)
  fonty.html              zkouška písem (Google Fonts, kontrola češtiny), na webu /hra/fonty.html
  texty.js                všechny texty hry v obou tónech
  styles.css              společné styly
  img/portrety/           portréty na karty tajných rolí (viz README.txt)
promo/                    propagační web (Vite + Tailwind CSS v4, pnpm)
docs/
  PROMPTY-KARIKATURY.md   prompty a referenční fotky pro generování karikatur
scripts/portrety.ps1      zmenší originály portrétů na JPG pro karty
portrety-originaly/       plné PNG originály portrétů (ignorováno gitem)
Dockerfile, deploy/       produkční image (nginx) pro Docker / Coolify
```

### Dva tóny

Všechny texty existují ve dvou variantách: **Satira** a **Hospodská**. Tón se přepíná v liště nahoře na stránce nebo
parametrem `?ton=satira` / `?ton=hospodska` a prohlížeč si ho zapamatuje. Nové texty patří do
`game/texty.js` jako objekt `{ satira: '…', hospodska: '…' }`.

## Hraní a tisk

1. Spusťte promo web (`pnpm dev` ve složce `promo/`, viz níže) a otevřete **Pravidla** nebo **Print & Play**
   v sekci ke stažení. Herní stránky jsou pod `/hra/`, samostatná úvodní stránka hry už není.
2. Zvolte tón v liště nahoře.
3. Klikněte na „Tisk / PDF“. V tiskovém dialogu nastavte:
   - měřítko 100 %,
   - okraje „žádné“,
   - zapnutou grafiku na pozadí.
4. Pro oboustranný tisk zvolte v Print & Play rub a hranu otáčení. Rubové strany se zrcadlí tak,
   aby každý rub padl za svou kartu.

Portréty na kartách rolí se načítají z `game/img/portrety/<id>.jpg` (720×576 px). Plné originály
patří do `portrety-originaly/` (není v gitu) a karty z nich vyrobí `scripts/portrety.ps1`
(vyžaduje ImageMagick). Když obrázek chybí, karta zobrazí prázdný rámeček se jménem.
Seznam souborů je v `game/img/portrety/README.txt` a prompty
pro jejich vygenerování v `docs/PROMPTY-KARIKATURY.md`.

## Promo web

```sh
cd promo
pnpm install
pnpm dev       # http://localhost:5174, herní stránky pod /hra/
pnpm build     # samostatně nasaditelný dist/, herní stránky se zkopírují do dist/hra/
pnpm preview
```

Podrobnosti, včetně aktualizace seznamu poslanců z otevřených dat PSP ČR, jsou v
[promo/README.md](promo/README.md).

## Nasazení (Docker / Coolify)

`Dockerfile` v kořeni repozitáře sestaví promo web včetně herních stránek a servíruje ho přes
nginx na portu 80. Konfigurace nginx je v [deploy/nginx.conf](deploy/nginx.conf).

```sh
docker build -t vladni-zmocnenec .
docker run --rm -p 8080:80 vladni-zmocnenec   # http://localhost:8080, hra na /hra/
```

V Coolify:

1. **New Resource → Public/Private Repository** a vyberte tento repozitář a větev.
2. **Build Pack:** `Dockerfile`, **Base Directory:** `/`, **Dockerfile Location:** `/Dockerfile`.
3. **Ports Exposes:** `80`.
4. Nastavte doménu (HTTPS zařídí Coolify) a dejte **Deploy**.

Žádné proměnné prostředí ani perzistentní úložiště nejsou potřeba. Kontejner má vlastní healthcheck.
Volitelně zapněte automatický deploy po pushi (webhook z GitHubu).

## Co se oproti originálu změnilo

- Nové téma: česká politika 2025–2026, nový příběh, texty a grafika.
- Týmy: Opozice a Koalice, tajným vůdcem Koalice je Turek.
- Funkce: President → Prezident, Chancellor → Ministr ŽP. Hlasování Ja/Nein → ANO/NE.
- Pravomoci:
  - Investigate → Bezpečnostní prověrka NBÚ
  - Special Election → Prezident jmenuje nástupce
  - Policy Peek → Únik z vládní porady
  - Execution → Mediální kauza
  - Veto → Prezidentské veto
- Election Tracker → Vládní krize / Demonstrace na Letné.
- Herní mechaniky zůstaly beze změny.

## Upozornění

Všechny postavy jsou satirické karikatury veřejně činných osob. Jejich hlášky jsou smyšlené a nejde
o skutečné citace. Projekt není spojen s autory originální hry, není jimi schválen ani podporován.

Pozor na autorská práva fotek: na karty používejte vlastní kresby, AI karikatury nebo fotky
s volnou licencí (s uvedením autora). Oficiální portréty z psp.cz netiskněte.

## Licence

Původní hra Secret Hitler je šířena pod licencí
[Creative Commons BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), a proto je pod
stejnou licencí šířen i Vládní zmocněnec, včetně promo webu. Plné znění je v souboru [LICENSE](LICENSE).

Hru můžete sdílet a upravovat, pokud:

- **uvedete autory** originálu i této předělávky a odkaz na licenci,
- ji **nebudete používat komerčně** (žádný prodej),
- své úpravy **budete šířit pod stejnou licencí**.
