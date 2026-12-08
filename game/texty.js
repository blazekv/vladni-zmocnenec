/*
 * Vládní zmocněnec – veškeré texty hry.
 * Každý text, který se liší podle tónu, je objekt { satira: '…', hospodska: '…' }.
 * Funkce t(x) vrátí správnou variantu podle zvoleného tónu.
 */
(function () {
  'use strict';

  // ---------- tón ----------
  var TONY = { satira: 'Satira', hospodska: 'Hospodská' };
  function zjistiTon() {
    var p = new URLSearchParams(location.search).get('ton');
    if (p && TONY[p]) return p;
    try { var s = localStorage.getItem('vladni-zmocnenec-ton'); if (s && TONY[s]) return s; } catch (e) {}
    return 'satira';
  }
  var ton = zjistiTon();
  function nastavTon(novy) {
    if (!TONY[novy]) return;
    ton = novy;
    try { localStorage.setItem('vladni-zmocnenec-ton', novy); } catch (e) {}
    var u = new URL(location.href); u.searchParams.set('ton', novy);
    history.replaceState(null, '', u);
  }
  function t(x) {
    if (x && typeof x === 'object' && ('satira' in x || 'hospodska' in x)) return x[ton] != null ? x[ton] : x.satira;
    return x;
  }

  // ---------- ikony (inline SVG, currentColor) ----------
  var IKONY = {
    volant: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="5"><circle cx="32" cy="32" r="26"/><circle cx="32" cy="32" r="6" fill="currentColor"/><path d="M8 28h18M38 28h18M32 38v20"/></svg>',
    list: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M54 8C26 8 10 22 10 42c0 5 1 9 3 12 2-10 9-20 22-27-11 9-16 18-18 30 4 2 8 3 13 3 20 0 26-22 24-52z"/></svg>',
    lupa: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="6"><circle cx="26" cy="26" r="17"/><circle cx="26" cy="26" r="6" fill="currentColor" stroke="none"/><path d="M39 39l18 18" stroke-linecap="round"/></svg>',
    ukazovacek: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M6 30l26-12v28L6 34z"/><path d="M34 16l20-8v48l-20-8z"/><rect x="12" y="36" width="8" height="18" rx="2"/></svg>',
    unik: '<svg viewBox="0 0 64 64" fill="currentColor"><rect x="10" y="10" width="34" height="8" rx="2"/><rect x="14" y="22" width="34" height="8" rx="2"/><rect x="18" y="34" width="34" height="8" rx="2"/><path d="M30 46c0 6 4 10 4 10s4-4 4-10a4 4 0 0 0-8 0z"/></svg>',
    noviny: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4"><rect x="6" y="10" width="44" height="44" rx="3"/><path d="M50 20h8v28a6 6 0 0 1-6 6H44"/><rect x="13" y="17" width="30" height="10" fill="currentColor"/><path d="M13 34h30M13 41h30M13 48h18"/></svg>',
    razitko: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M26 6h12v20c0 4 10 6 10 14H16c0-8 10-10 10-14z"/><rect x="10" y="42" width="44" height="8" rx="2"/><rect x="8" y="54" width="48" height="4"/></svg>',
    hrnek: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M10 14h36v6h4a10 10 0 0 1 0 20h-5c-2 10-9 16-17 16S13 50 11 40zm36 12v8h4a4 4 0 0 0 0-8z"/></svg>',
    ano: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 34l14 14 26-30"/></svg>',
    ne: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"><path d="M16 16l32 32M48 16L16 48"/></svg>',
    mustang: '<svg viewBox="0 0 120 50" fill="currentColor"><path d="M6 34c0-6 4-9 10-10l18-3 14-11h34l18 12c8 1 14 4 14 10v6H6z"/><circle cx="28" cy="40" r="8" fill="#fff" stroke="currentColor" stroke-width="4"/><circle cx="92" cy="40" r="8" fill="#fff" stroke="currentColor" stroke-width="4"/><path d="M52 13h12v9H42zM68 13h12l9 9H68z" fill="#fff"/></svg>',
    kolo: '<svg viewBox="0 0 120 60" fill="none" stroke="currentColor" stroke-width="5"><circle cx="26" cy="38" r="17"/><circle cx="94" cy="38" r="17"/><path d="M26 38l20-24h30l18 24M46 14l16 24h-36M60 8h14"/></svg>',
    letna: '<svg viewBox="0 0 64 64" fill="currentColor"><circle cx="14" cy="22" r="6"/><circle cx="32" cy="18" r="6"/><circle cx="50" cy="22" r="6"/><path d="M6 46c0-8 4-14 8-14s8 6 8 14zM24 44c0-10 4-16 8-16s8 6 8 16zM42 46c0-8 4-14 8-14s8 6 8 14z"/><rect x="28" y="2" width="16" height="10" rx="1"/><rect x="30" y="10" width="2" height="8"/></svg>',
    vetrnik: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M30 30h4l2 30h-8z"/><circle cx="32" cy="26" r="4"/><path d="M30 23L28 2c4 0 6 3 6 7l-1 14zM35 27l18 10c-2 4-5 4-9 3l-11-9zM29 28L12 40c-2-3-1-6 2-9l13-6z"/></svg>',
    balicek: '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4"><rect x="16" y="6" width="34" height="46" rx="3"/><rect x="10" y="12" width="34" height="46" rx="3" fill="#fff"/></svg>'
  };
  function ikona(nazev) { return '<span class="ico">' + (IKONY[nazev] || '') + '</span>'; }

  // ---------- jména prvků (stejná v obou tónech) ----------
  var POJMY = {
    hra: 'Vládní zmocněnec',
    opozice: 'Opozice', koalice: 'Koalice', turek: 'Turek',
    prezident: 'Prezident', ministr: 'Ministr ŽP', ministrDlouze: 'Ministr životního prostředí',
    ano: 'ANO', ne: 'NE',
    proverka: 'Bezpečnostní prověrka NBÚ',
    nastupce: 'Prezident jmenuje nástupce',
    unik: 'Únik z vládní porady',
    kauza: 'Mediální kauza',
    veto: 'Prezidentské veto',
    krize: 'Vládní krize',
    letna: 'Demonstrace na Letné'
  };

  // ---------- postavy ----------
  var ROLE = [
    // OPOZICE (13)
    { id: 'kupka', tym: 'opozice', jmeno: 'Martin Kupka', strana: 'předseda ODS',
      hlaska: { satira: '„600 kilometrů dálnic do roku 2033. Ministerstvo pro Turka v tom plánu nebylo.“',
                hospodska: '„Postavil jsem vám dálnice a teď po nich Turek pálí stopadesátkou. Tak to teda ne.“' } },
    { id: 'rakusan', tym: 'opozice', jmeno: 'Vít Rakušan', strana: 'předseda STAN',
      hlaska: { satira: '„Dovolte mi lidem vysvětlit, v čem všem tahle vláda lže. Času mám dost – celou hru.“',
                hospodska: '„ODS jsme v průzkumech předběhli levou zadní. Teď ještě toho Turka.“' } },
    { id: 'bartos', tym: 'opozice', jmeno: 'Ivan Bartoš', strana: 'Piráti · expředseda',
      hlaska: { satira: '„Turka zastavíme digitálně. Systém je průchozí, jen ho ještě spustit.“',
                hospodska: '„Můj stavební systém vyhodili do koše. Turka tam klidně hodím taky.“' } },
    { id: 'fiala', tym: 'opozice', jmeno: 'Petr Fiala', strana: 'ODS · expremiér',
      hlaska: { satira: '„Jsem teď svobodnější. Některé věci bych si jako premiér nedovolil. Třeba vás všechny podezírat.“',
                hospodska: '„Učil jsem politologii dvacet let. Turka bych nepustil ani ke zkoušce, natož na ministerstvo.“' } },
    { id: 'pekarova', tym: 'opozice', jmeno: 'Markéta Pekarová Adamová', strana: 'TOP 09 · exšéfka Sněmovny',
      hlaska: { satira: '„Z KPMG jsem si odskočila jen na jedno hlasování. Vyúčtuju ho po hodinách.“',
                hospodska: '„S Okamurou jsem se hádala ve Sněmovně i v televizi. Klidně si dám třetí kolo.“' } },
    { id: 'pavel', tym: 'opozice', jmeno: 'Petr Pavel', strana: 'nestraník · prezident',
      hlaska: { satira: '„Nejde o trest, ale o preventivní nástroj obranyschopné demokracie. Zkráceně: ne.“',
                hospodska: '„Ty příspěvky Turka prej psal kamarád z jeho mobilu. Tak ať ministra dělá ten kamarád.“' } },
    { id: 'benda', tym: 'opozice', jmeno: 'Marek Benda', strana: 'ODS · předseda klubu',
      hlaska: { satira: '„Koalice se chová jako barbaři. Sedím tu od roku 1990, barbarů jsem přežil několik.“',
                hospodska: '„Obstrukce? Mám v šuplíku projev na čtrnáct hodin. Turka jmenujou leda po půlnoci.“' } },
    { id: 'skopecek', tym: 'opozice', jmeno: 'Jan Skopeček', strana: 'ODS · místopředseda Sněmovny',
      hlaska: { satira: '„Vláda rozvolnila rozpočtová pravidla. Pravidla téhle hry rozvolnit nedovolím. Ani o kartu.“',
                hospodska: '„Mluvím rychle, mluvím dlouho a mluvím pořád. Než skončím, Turkovi propadne STKčko.“' } },
    { id: 'hrib', tym: 'opozice', jmeno: 'Zdeněk Hřib', strana: 'předseda Pirátů',
      hlaska: { satira: '„Rozkopli jsme dveře do Sněmovny. Ty na ministerstvo životního prostředí Turkovi zamkneme.“',
                hospodska: '„Turek má Mustanga, já tramvajenku. Hádejte, kdo dřív dojede přes Prahu na ministerstvo.“' } },
    { id: 'richterova', tym: 'opozice', jmeno: 'Olga Richterová', strana: 'Piráti · předsedkyně klubu',
      hlaska: { satira: '„Podávám pozměňovací návrh: u slova ‚ministr‘ škrtnout ‚Turek‘. Odůvodnění má dvanáct stran.“',
                hospodska: '„Premiér nám v bufetu řekl, že nás vedou korytáři. Tak ať si u koryta drží místo, dlouho tam nebude.“' } },
    { id: 'havel', tym: 'opozice', jmeno: 'Matěj Ondřej Havel', strana: 'předseda TOP 09',
      hlaska: { satira: '„Země nás potřebuje, musíme být svěží a vitální. Tři procenta v průzkumech jsou jen rozcvička.“',
                hospodska: '„Jmenuju se Havel, a na Hrad mě stejně nezvou. Turka tam ale nepustím ani na jmenování.“' } },
    { id: 'jurecka', tym: 'opozice', jmeno: 'Marian Jurečka', strana: 'KDU-ČSL · exministr práce',
      hlaska: { satira: '„Putinovi musíme dát přes držku. Turkovi zatím stačí důrazně nesouhlasné stanovisko lidovců.“',
                hospodska: '„Pořád mi říkaj, ať si sednu na traktor. Tak jo – a zaparkuju s ním Turkovi Mustanga v garáži.“' } },
    { id: 'vyborny', tym: 'opozice', jmeno: 'Marek Výborný', strana: 'KDU-ČSL · expředseda',
      hlaska: { satira: '„V dubnu jsem předal stranu a mám konečně čas. Celý ho věnuju podezírání lidí vedle sebe.“',
                hospodska: '„V Ostravě jsem předal žezlo, snědl řízek a jel domů. Teď mám volno, tak hlídám Turka.“' } },
    // KOALICE (7)
    { id: 'macinka', tym: 'koalice', jmeno: 'Petr Macinka', strana: 'Motoristé · ministr zahraničí',
      hlaska: { satira: '„Hodnotu člověka určuje trh a poptávka. Po opozici je momentálně poptávka nulová.“',
                hospodska: '„Pohrdám řadou lidí v české politice. U tohohle stolu jich sedí nejmíň šest.“' } },
    { id: 'okamura', tym: 'koalice', jmeno: 'Tomio Okamura', strana: 'SPD · předseda Sněmovny',
      hlaska: { satira: '„Jako předseda chci přispět k lepší atmosféře ve Sněmovně. Proto o mém odvolání hlasovat nebudeme.“',
                hospodska: '„Sedmkrát mě chtěli sundat z křesla a pořád tu sedím. Tohle hlasování přežiju taky.“' } },
    { id: 'havlicek', tym: 'koalice', jmeno: 'Karel Havlíček', strana: 'ANO · vicepremiér',
      hlaska: { satira: '„Země pro budoucnost 2.0, kapitola sedm: Turek ministrem. Je to v koncepci.“',
                hospodska: '„Dukovany, Temelín, výkup ČEZu a Turek na ministerstvu. Všechno postavím a všechno stihnu.“' } },
    { id: 'babis', tym: 'koalice', jmeno: 'Andrej Babiš', strana: 'předseda ANO · premiér',
      hlaska: { satira: '„Turek by měl dostat šanci. Opozice ji měla čtyři roky a vidíte, jak to dopadlo.“',
                hospodska: '„Na Hrad jsem přišel o čtvrt hodiny pozdě a byl z toho skandál. Turek čeká rok a nikdo nic.“' } },
    { id: 'schillerova', tym: 'koalice', jmeno: 'Alena Schillerová', strana: 'ANO · ministryně financí',
      hlaska: { satira: '„Z deficitu radost nemám. Plat ministra Turka je ale v rozpočtu nakrytý, to garantuju.“',
                hospodska: '„EET je jen třešinka na dortu. Hlavní chod je Turek na ministerstvu a ten dort zaplatíte vy.“' } },
    { id: 'nacher', tym: 'koalice', jmeno: 'Patrik Nacher', strana: 'ANO · místopředseda Sněmovny',
      hlaska: { satira: '„Jako ochránce spotřebitelů upozorňuji: tahle hra nemá skryté poplatky. Jen skryté koaličníky.“',
                hospodska: '„Na mě se články psát můžou, ale na Turka ne? To je dvojí metr, dámy a pánové.“' } },
    { id: 'klempir', tym: 'koalice', jmeno: 'Oto Klempíř', strana: 'Motoristé · ministr kultury',
      hlaska: { satira: '„StarDance do veřejnoprávní televize nepatří. Turek na ministerstvo ano – je to licencovaný formát Motoristů.“',
                hospodska: '„Dvacet let jsem dělal bigbít s J.A.R. Na Hradě zahraju tak nahlas, že Turka jmenujou, jen abych přestal.“' } },
    // TUREK (1)
    { id: 'turek', tym: 'turek', jmeno: 'Filip Turek', strana: 'Motoristé · zmocněnec pro Green Deal',
      hlaska: { satira: '„Klimatické cíle jsou horší než komunistické pětiletky. Mě ale klidně jmenujte na pět let.“',
                hospodska: '„Green Deal je hrob Evropy. Já ho kopu zadarmo – jen mi na lopatu napište ‚ministr‘.“' } }
  ];

  // ---------- zákony (6 opozičních, 11 koaličních) ----------
  var ZAKONY = {
    opozice: [
      { nazev: 'Přijetí eura', obrazek: 'euro',
        popis: { satira: 'Konečně stejné ceny jako v Rakousku. Bohužel i ty ceny.',
                 hospodska: 'Pivo za dvě eura. Tak na zdraví, vy Bruselští.' } },
      { nazev: 'Obnova Nové zelené úsporám', obrazek: 'nzu-obnova',
        popis: { satira: 'Dotace na zateplení se vrací. Slíbil to i premiér, jen neřekl odkud.',
                 hospodska: 'Zateplíme baráky, ne kanceláře na ministerstvu.' } },
      { nazev: 'Nezávislá ČT a ČRo', obrazek: 'ct-cro-nezavisla',
        popis: { satira: 'Poplatek zůstává. Stejně jako redaktoři, kteří se ptají dvakrát.',
                 hospodska: 'Stovka a půl měsíčně a vláda ať mi do zpráv nesahá.' } },
      { nazev: 'Akcelerační zóny v plném rozsahu', obrazek: 'akceleracni-zony',
        popis: { satira: 'Všech 110 zón pro větrníky a soláry. Starostové už vypisují referenda.',
                 hospodska: 'Větrník za každou vesnicí. Ať se Turkovi pořádně zatočí hlava.' } },
      { nazev: 'Bezzásahová Šumava', obrazek: 'sumava',
        popis: { satira: 'Kůrovec dostane vlastní zónu klidu. Zmocněnec taky – padesát kilometrů od parku.',
                 hospodska: 'Les si poradí sám. Jen ho nechte bejt, vy s motorovkama.' } },
      { nazev: 'ETS 2 s cenovým stropem', obrazek: 'ets2-strop',
        popis: { satira: 'Povolenky ano, ale se stropem a výjimkou pro domácnosti. Kompromis, který nikoho nebaví.',
                 hospodska: 'Povolenky s ruční brzdou. Brusel bude mít klid a babička to platit nebude.' } }
    ],
    koalice: [
      { nazev: 'Česko nezavede ETS 2', obrazek: 'ets2-ne',
        popis: { satira: 'Brusel povolenky neodložil? Nevadí. My je prostě nezavedeme.',
                 hospodska: 'Povolenky si Brusel může nalepit na čelo. My je nezavedem a hotovo.' } },
      { nazev: '150 km/h na dálnicích', obrazek: 'dalnice-150',
        popis: { satira: 'Až po odborném posouzení bezpečnosti. Odborník: Filip Turek.',
                 hospodska: 'Zkouška na D3 dopadla výborně. Nikdo nestihl zabrzdit a stěžovat si.' } },
      { nazev: 'Spalovák i po roce 2035', obrazek: 'spalovak',
        popis: { satira: 'EU couvla ze 100 na 90 %. Zbylých deset procent vyfouká Turkův Mustang.',
                 hospodska: 'Brusel to vzdal. V8 žije, elektrokoloběžky brečí.' } },
      { nazev: 'Zrušení poplatků ČT a ČRo', obrazek: 'poplatky-zruseni',
        popis: { satira: 'Televize dostane peníze ze státního rozpočtu. A k nim vlídné rady, co vysílat.',
                 hospodska: 'Poplatky jdou pryč, prachy dá vláda. A kdo platí, ten objednává zprávy.' } },
      { nazev: 'Dálniční známka bez zdražování', obrazek: 'dalnicni-znamka',
        popis: { satira: 'Valorizace zrušena. Inflace ať laskavě jezdí po okreskách.',
                 hospodska: 'Zdraží všechno, jen známka ne. Priority, pánové.' } },
      { nazev: 'Strop na ceny paliv', obrazek: 'palivo-strop',
        popis: { satira: 'Maximální cena nafty každý den. Zmocněnec navrhuje platnost do roku 2060.',
                 hospodska: 'Pumpař smí vzít dvě pětky na litru. Zbytek ať si vydělá v hospodě.' } },
      { nazev: 'Větrníky 1 500 m od domů', obrazek: 'vetrniky-1500',
        popis: { satira: 'Větrník smí stát jen tam, kde ho nikdo neuvidí. Tedy nikde.',
                 hospodska: 'Větrník klidně, ale až za humny. Za humny souseda. V Polsku.' } },
      { nazev: 'Nová zelená půjčkám', obrazek: 'nzu-pujcky',
        popis: { satira: 'Místo dotací bezúročný úvěr a renovační pas. Hlavně ten pas.',
                 hospodska: 'Chceš zateplovat? Tak si půjč, ekologu.' } },
      { nazev: 'Vlk jen trochu ohrožený', obrazek: 'vlk',
        popis: { satira: 'Vlk přeřazen z kriticky ohrožených na ohrožené. Ministr ŽP obráceně.',
                 hospodska: 'Vlk na Šumavě, Turek na ministerstvu. Jeden z nich tam nevydrží.' } },
      { nazev: 'Granty jen pro hodné neziskovky', obrazek: 'neziskovky',
        popis: { satira: 'Peníze dostanou jen ekologové, kteří souhlasí se zmocněncem. Zatím žádní.',
                 hospodska: 'Zelený džihádisti dostanou prd. Ať si přilepí ruku k silnici.' } },
      { nazev: 'Vystoupení z Green Dealu', obrazek: 'green-deal-ven',
        popis: { satira: 'Zmocněnec pro Green Deal navrhuje zrušit Green Deal. Konečně efektivní úřad.',
                 hospodska: 'Horší než pětiletka, říká zmocněnec. Tak to zaříznem a jedem.' } }
    ]
  };

  // ---------- obrázek na titulních stranách ----------
  // img/titul/hlavni.webp (scripts/ikony.ps1); dokud chybí, ukáže se původní Mustang
  function titulniObrazek() {
    return '<img src="img/titul/hlavni.webp" alt="Hlavní obrázek hry" onerror="this.outerHTML = window.ST.IKONY.mustang">';
  }

  // ---------- příběh (lore) ----------
  var LORE = {
    satira: [
      '<b>Prosinec 2025.</b> Andrej Babiš skládá svou třetí vládu s SPD a Motoristy sobě. Motoristé si řeknou o ministerstvo životního prostředí a jejich kandidát je jasný: <b>Filip Turek</b> – závodník, sběratel veteránů a muž, který Green Deal bere jako osobní urážku.',
      'Prezident Petr Pavel si kandidáta pozve, pročte si jeho staré příspěvky na sociálních sítích a pronese jedno krátké slovo: <i>ne</i>. Ministerstvo dočasně vede Petr Macinka a v únoru 2026 se ministrem stává Igor Červený.',
      'Turek dostane útěchou funkci s nejdelším názvem v republice: <b>vládní zmocněnec pro klimatickou politiku a Green Deal</b>. Sedí na ministerstvu, jezdí místo ministra do Bruselu, jen ta cedulka na dveřích pořád chybí.',
      '<b>Konec roku 2026.</b> Kuloáry Sněmovny šumí: premiér chystá výměnu na ŽP. Opozice chce Turka zastavit, koalice ho tam chce dostat – jenže nikdo neví, kdo hraje za koho. Ne každý, kdo tleská cyklostezkám, to myslí upřímně, a jeden z poslanců je sám <b>Turek</b>.',
      'Stačí, aby ho ve správnou chvíli někdo navrhl a Prezident jmenoval. Mustang už čeká na nádvoří ministerstva.'
    ],
    hospodska: [
      '<b>Prosinec 2025.</b> Babiš slepí vládu s Okamurou a Motoristama. Motoristé si řeknou o ministerstvo životního prostředí – logicky, kdo jinej by měl chránit přírodu než chlap s V8. Kandidát: <b>Filip Turek</b>.',
      'Pavel si ho zavolá na Hrad, projede jeho staré příspěvky, chvíli kouká do stropu a řekne: <i>ani omylem</i>. Ministerstvo zatím hlídá Macinka a v únoru tam nakonec sedne Igor Červený.',
      'Turek dostane cenu útěchy: <b>vládní zmocněnec pro klimatickou politiku a Green Deal</b>. Jinými slovy – udělali kozla zahradníkem. Do Bruselu jezdí místo ministra, kancelář má, jenom podpis od Pavla pořád nic.',
      '<b>Konec roku 2026.</b> Ve sněmovním bufetu se šušká, že se na ŽP bude měnit. Opozice chce Turka zastavit, koalice ho tam chce dostrkat – jenže nikdo neví, kdo kope za koho. Půlka těch, co se fotí s kolem, by nejradši jezdila dieselem, a jeden z vás je sám <b>Turek</b>.',
      'Stačí jeden blbě zvolenej Prezident, jeden podpis a Turek si v kanceláři ministra pověsí na zeď volant. Tak bacha, komu dáváte ANO.'
    ]
  };

  // ---------- pravidla – jednotlivé bloky ----------
  var PRAVIDLA = {
    podtitul: 'Najděte ho dřív, než bude ministrem…',
    uvodHry: {
      satira: 'Ve hře Vládní zmocněnec jste čeští poslanci a ve Sněmovně se rozhoduje, kdo usedne na ministerstvo životního prostředí. Opozice chce Turka zastavit, koalice ho tam chce dostat – jenže nikdo neví, kdo hraje za koho. A jeden z vás je sám Turek.',
      hospodska: 'Ve hře Vládní zmocněnec jste poslanci a jde se rozhodnout, kdo dostane ministerstvo životního prostředí. Opozice chce Turka zastavit, koalice ho tam chce dostrkat – jenže nikdo neví, kdo kope za koho. A jeden z vás je sám Turek. Nikomu nevěřte, hlavně ne tomu, kdo vám nabízí odvoz.'
    },
    tipy: {
      satira: [
        '<b>Všichni tvrdí, že jsou Opozice.</b> Opozice je u stolu v přesile a v hlasování snadno odstaví každého, kdo se přizná ke Koalici. Koaličníkovi se přiznání nevyplácí. Opoziční hráči by naopak měli většinou mluvit pravdu – skládají hádanku a lhaní jim jen škodí.',
        '<b>Hraješ poprvé za Turka?</b> Buď co nejvíc opoziční. Prosazuj opoziční zákony, hlasuj pro opoziční vlády, chval cyklostezky, objímej stromy. Spolehni se, že tvoji spojenci prosadí koaliční zákony za tebe. Koalice nevyhrává otevřeným padoušstvím, ale trpělivou manipulací.',
        '<b>Opozici pomáhá zpomalit hru</b> a probrat všechny dostupné informace. Koalici pomáhá spěch, zmatek a „rychle hlasujme, ať stihneme oběd“.',
        '<b>Koalice nejčastěji vyhrává jmenováním Turka, ne šesti zákony!</b> Turkovo jmenování není vedlejší cesta k vítězství – je to jádro koaliční strategie. Turek by měl hrát jako ukázkový ekolog, vyhýbat se lžím a hádkám. Až přijde čas, potřebuje důvěru Opozice.',
        '<b>Ptejte se ostatních, proč něco udělali.</b> Zvlášť u prezidentských pravomocí – ptejte se dopředu, koho kandidát plánuje prověřit, jmenovat nástupcem nebo zatáhnout do kauzy.',
        '<b>Když projde koaliční zákon, jsou jen tři podezřelí:</b> Prezident, Ministr ŽP, nebo balíček. Zjistěte, kdo (nebo co!) vás do toho dostal.'
      ],
      hospodska: [
        '<b>Každej tvrdí, že je Opozice.</b> Kdo se přizná ke Koalici, toho ostatní ugrilujou. Opoziční hráči by měli spíš mluvit pravdu – lhát jim nic nedá, jen si naserou vlastní tým.',
        '<b>Poprvé za Turka?</b> Dělej ze sebe ekologa jak z Greenpeace. Hlasuj pro zelený zákony, vyprávěj, jak jezdíš na kole, a hlavně nikoho neštvi. Koaliční kámoši tu špinavou práci udělají za tebe.',
        '<b>Opozice má hru brzdit</b> a všechno pořádně probrat. Koalice potřebuje bordel, spěch a „no tak, hlasujem, ne?“.',
        '<b>Koalice vyhrává hlavně tím, že prosadí Turka, ne šesti zákonama!</b> Turek musí vypadat jako ten nejhodnější kluk u stolu. Až přijde čas, Opozice mu musí věřit natolik, aby mu dala ANO.',
        '<b>Pořád se ptejte „proč?“.</b> Proč jsi prověřil zrovna jeho? Koho chceš zatáhnout do kauzy? Kdo neodpovídá, ten něco skrývá.',
        '<b>Projde koaliční zákon? Podezřelí jsou tři:</b> Prezident, Ministr ŽP, nebo smůla v balíčku. A smůla to bývá málokdy.'
      ]
    },
    kauzaTurek: {
      satira: 'Byl-li do kauzy zatažen Turek, novináři právě vykopali jeho staré příspěvky a jeho politická kariéra končí – hra končí vítězstvím Opozice.',
      hospodska: 'Pokud kauza trefí Turka, novináři právě vyhrabali jeho staré příspěvky a je po něm – Opozice vyhrává a může jít slavit na Letnou.'
    },
    letnaFlavor: {
      satira: 'Tři hlasování o nedůvěře vládě za sebou a lidé vyrážejí na Letnou.',
      hospodska: 'Třikrát v řadě se nedohodnete a národ to nevydrží – Letná je plná a transparenty jsou nachystané.'
    },
    dekujeme: {
      satira: 'Děkujeme autorům originálu za skvělou hru a všem politikům za nekonečnou inspiraci.',
      hospodska: 'Díky autorům originálu za hru a českým politikům za to, že si z nich člověk nemusí nic vymýšlet.'
    }
  };

  // ---------- placky Prezident / Ministr ŽP ----------
  var PLACKY = {
    prezident: [
      { nadpis: 'Volby', body: [
        'Nominuj Ministra ŽP. Naposledy zvolený Prezident a Ministr ŽP nejsou volitelní.',
        'Potřebuješ víc než polovinu hlasů ANO.',
        'Turek vyhrává jen tehdy, jsou-li v okamžiku jeho zvolení venku alespoň 3 koaliční zákony.'
      ] },
      { nadpis: 'Legislativa', body: [
        'Lízni 3, odhoď 1, předej 2.',
        'Během zasedání nemluv.',
        'Po přijetí zákona můžeš říkat (nebo lhát), co jsi lízl, odhodil a předal.'
      ] },
      { nadpis: 'Výkonná moc', body: [
        'Pravomoci se nepřenášejí do dalších kol.',
        'Prezident má poslední slovo a pravomoc MUSÍ použít.',
        'O výsledku prověrky můžeš mluvit (nebo lhát).'
      ] }
    ],
    ministr: [
      { nadpis: 'Volby', body: [
        'Turek se může stát ministrem a vyhrát jen tehdy, jsou-li v okamžiku jeho zvolení venku alespoň 3 koaliční zákony.'
      ] },
      { nadpis: 'Legislativa', body: [
        'Dostaneš 2 zákony, 1 odhodíš lícem dolů a 1 přijmeš lícem nahoru.',
        'Během zasedání nemluv. Teprve po přijetí zákona můžeš říkat (nebo lhát), co jsi dostal.',
        'Po 5. koaličním zákonu můžeš navrhnout Prezidentské veto.'
      ] }
    ]
  };

  // ---------- koaliční tabule ----------
  var POLE = {
    prazdne: null,
    proverka: { obrazek: 'proverka', text: 'Prezident prověří stranickou příslušnost jednoho hráče.' },
    nastupce: { obrazek: 'nastupce', text: 'Prezident určí příštího kandidáta na Prezidenta.' },
    unik: { obrazek: 'unik', text: 'Prezident si tajně prohlédne 3 horní zákony.' },
    kauza: { obrazek: 'kauza', text: 'Prezident vyvolá mediální kauzu – jeden hráč odstupuje.' },
    kauzaVeto: { obrazek: 'kauza-veto', text: 'Prezident vyvolá mediální kauzu. Odemyká se Prezidentské veto.' }
  };
  var TABULE = [
    { hraci: '5–6 hráčů', slozeni: '1 koaličník + Turek. Turek ví, kdo je jeho spojenec.',
      pole: ['prazdne', 'prazdne', 'unik', 'kauza', 'kauzaVeto'] },
    { hraci: '7–8 hráčů', slozeni: '2 koaličníci + Turek. Turek neví, kdo jsou jeho spojenci.',
      pole: ['prazdne', 'proverka', 'nastupce', 'kauza', 'kauzaVeto'] },
    { hraci: '9–10 hráčů', slozeni: '3 koaličníci + Turek. Turek neví, kdo jsou jeho spojenci.',
      pole: ['proverka', 'proverka', 'nastupce', 'kauza', 'kauzaVeto'] }
  ];

  var VYHRA = {
    koalice: { satira: 'Koalice vyhrává. Turek stříhá pásku na nové benzínce v CHKO.', hospodska: 'Koalice vyhrává. Turek si na ministerstvu otvírá autosalon.' },
    opozice: { satira: 'Opozice vyhrává. Turek zůstává zmocněncem. Navždy.', hospodska: 'Opozice vyhrává. Turek může jít zpátky leštit Mustanga.' },
    turekPodminka: 'Od 3. koaličního zákona: Koalice vyhrává, je-li Turek zvolen Ministrem ŽP.'
  };

  var ROZDELENI = [
    { hraci: 5, opozice: 3, koalice: 1 },
    { hraci: 6, opozice: 4, koalice: 1 },
    { hraci: 7, opozice: 4, koalice: 2 },
    { hraci: 8, opozice: 5, koalice: 2 },
    { hraci: 9, opozice: 5, koalice: 3 },
    { hraci: 10, opozice: 6, koalice: 3 }
  ];

  window.ST = {
    TONY: TONY, get ton() { return ton; }, nastavTon: nastavTon, t: t,
    IKONY: IKONY, ikona: ikona, titulniObrazek: titulniObrazek, POJMY: POJMY, ROLE: ROLE, ZAKONY: ZAKONY, LORE: LORE,
    PRAVIDLA: PRAVIDLA, PLACKY: PLACKY, POLE: POLE, TABULE: TABULE, VYHRA: VYHRA, ROZDELENI: ROZDELENI
  };

  // ---------- společný toolbar ----------
  window.ST.toolbar = function (nazev, onChange) {
    var bar = document.createElement('div');
    bar.className = 'toolbar';
    var html = '<a href="../">← Vládní zmocněnec</a><span>· ' + nazev + '</span><span class="spacer"></span><span>Tón:</span>';
    Object.keys(TONY).forEach(function (k) {
      html += '<button data-ton="' + k + '" class="' + (k === ton ? 'active' : '') + '">' + TONY[k] + '</button>';
    });
    html += '<button class="print" onclick="window.print()">Tisk / PDF</button>';
    bar.innerHTML = html;
    bar.addEventListener('click', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-ton');
      if (!k) return;
      nastavTon(k);
      bar.querySelectorAll('[data-ton]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-ton') === k); });
      onChange && onChange();
    });
    document.body.insertBefore(bar, document.body.firstChild);
  };
})();
