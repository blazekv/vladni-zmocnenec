# Vládní zmocněnec – promo stránka

Propagační stránka pro **Vládního zmocněnce**, neoficiální nekomerční satirickou předělávku hry
[Secret Hitler](https://www.secrethitler.com) (Mike Boxleiter, Tommy Maranges, Mac Schubert).

Nativní HTML + Tailwind CSS v4, sestaveno přes Vite, balíčky přes pnpm.

```sh
pnpm install
pnpm dev       # http://localhost:5174
pnpm build     # výstup v dist/
pnpm preview
```

- `index.html` – celý obsah stránky (čisté HTML s Tailwind třídami)
- `src/style.css` – Tailwind a barevné tokeny hry (Opozice modrá, Koalice oranžová)
- `src/main.js` – mobilní menu a odhalení tajné role
- `public/img/turek.jpg` – kopie portrétu z `../game/img/portrety/` (generuje `scripts/portrety.ps1`)
- ostatní obrázky (portréty postav, ikony z tabulí, hlavní obrázek) se odkazují přímo z `../game/img/` přes `./hra/img/…`, nekopírují se do `public/`

Herní stránky (pravidla, Print & Play) jsou ve složce `../game/`. Vite je v dev režimu
servíruje pod `/hra/` a při buildu je kopíruje do `dist/hra/`, takže `dist/` je samostatně nasaditelný.

## Licence

Původní hra i tato předělávka jsou pod licencí
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Stránka musí vždy obsahovat
uvedení autorů originálu, odkaz na licenci a popis změn (sekce „Licence a původ hry“). Nesmí se
používat komerčně a úpravy se musí šířit pod stejnou licencí.

## Seznam poslanců (sekce „Komu si můžu stěžovat?“)

Data jsou v `src/data/poslanci.json`: aktuální poslanci z [otevřených dat PSP ČR](https://www.psp.cz/sqw/hp.sqw?k=1300)
(jméno, klub, kraj) a e-mail z „Kontaktní informace“ na profilu každého poslance na psp.cz.
Aktualizace:

```sh
mkdir -p .cache/psp && curl -Lo .cache/poslanci.zip https://www.psp.cz/eknih/cdrom/opendata/poslanci.zip && unzip -o .cache/poslanci.zip -d .cache/psp
pnpm data:poslanci   # ~2 minuty, 1 dotaz na psp.cz každých 0,4 s
```

Skript bere poslance volebního období PSP10 (orgán `174`); po dalších volbách je potřeba změnit `TERM`.
