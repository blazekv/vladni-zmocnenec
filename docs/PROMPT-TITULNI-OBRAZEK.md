# Vládní zmozněnec – prompt for the title illustration

One wide illustration under the game title, replacing the orange Mustang. The current one shows Turek's crash with the hospital car in Prague (13 July 2026). More ideas are under **Other variants** at the end.

**Where it appears:** game home page (`game/index.html`), rules cover (`game/pravidla.html`) and Print & Play title page (`game/print-and-play.html`, printed about 150 mm wide on a near-black page).

**Output:** save the result as `ikony-originaly/titul/hlavni.png` (whichever variant you pick), wide 2:1, on a pure white background, then run `scripts/ikony.ps1`. It cuts away the white background, adds a white sticker border and writes `game/img/titul/hlavni.png` (1600×800, transparent). Until that file exists, all three pages keep showing the old Mustang.

---

## What happened (for the picture)

- **When and where:** Monday 13 July 2026, around noon, crossroads at I. P. Pavlova in central Prague, next to tram tracks.
- **Turek's car:** a **black Mercedes-Benz G-Class**, the boxy off-roader. The papers called it a "small tank". It reportedly belongs to his friend, not to him.
- **The other car:** a small **Škoda Fabia** hospital transport car of the Na Homolce hospital, carrying blood platelets between hospitals, with a blue light on. After the hit it **ended up on its roof** on the tram tracks. A bumper flew past people on the pedestrian island.
- **Turek's version:** "I was going on green." Camera footage suggested he drove straight from a lane meant for turning and overtook the waiting queue.
- **Aftermath:** the hospital-car driver was injured (bruises and a hand injury; reports differ on how serious). Turek was unhurt and the breath test was negative. Police opened criminal proceedings and Turek temporarily stepped down as the government commissioner for the Green Deal.

**Joke for the picture:** the huge black off-roader stands untouched and proud, the small hospital car lies upside down beside it, and the traffic light above them shines a big, innocent **green**.

**Keep it fair:** the hospital driver was really hurt, so the joke is on the big car and on "I was going on green", never on the injured person. No people in the picture, no blood, no injuries.

---

## Reference material

Open these to see the real scene and the cars. **News photos and video stills are copyrighted:** use them only as a private reference for the generator (for composition and car shapes) and never print them or publish them in the repo.

- Seznam Zprávy – first report with the car on its roof: [seznamzpravy.cz/clanek/310883](https://www.seznamzpravy.cz/clanek/domaci-zivot-v-cesku-filip-turek-mel-v-centru-prahy-autonehodu-sanitka-skoncila-na-strese-310883)
- ČT24 – report with photos: [ct24.ceskatelevize.cz](https://ct24.ceskatelevize.cz/clanek/domaci/poslanec-turek-mel-v-praze-nehodu-srazil-se-se-sanitkou-pisi-media-375522)
- CNN Prima News – camera footage of the collision: [cnn.iprima.cz – záběry srážky](https://cnn.iprima.cz/zabery-turkovy-srazky-se-sanitnim-vozem-auto-tesne-minulo-chodce-vzduchem-proletel-naraznik-517008)
- CNN Prima News – new footage, the turning lane: [cnn.iprima.cz – nové záběry](https://cnn.iprima.cz/nove-zabery-turkovy-nehody-politik-zrejme-porusil-predpisy-ignoroval-prikazany-smer-517037)
- Blesk – "small tank", the G-Class: [blesk.cz/clanek/843821](https://www.blesk.cz/clanek/843821)
- Echo24 – video: [echo24.cz](https://echo24.cz/a/HgpQ4/zpravy-domov-video-turkova-nehoda)
- Brno Daily (English): [brnodaily.com](https://brnodaily.com/2026/07/14/news/mp-tureks-car-collides-with-hospital-vehicle-in-central-prague/)
- bne IntelliNews (English): [intellinews.com](https://www.intellinews.com/anti-green-czech-motorists-mp-crashes-car-into-ambulance-454452/)

For **free-licensed** car references, search Wikimedia Commons for "Mercedes-Benz G-Class W463" and "Škoda Fabia" (or a Czech hospital transport car). Those photos may be used as image prompts without restriction, with credit if you publish them.

---

## Prompt

Same sticker style as the law and board icons. Use one of the law icons as the style reference (`--sref <image URL>` in Midjourney, a style/reference image in Higgsfield). For the car shapes you can also attach a G-Class photo and a Fabia photo as image prompts.

**Main version – hospital car on its roof (as it really happened):**
```
satirical editorial illustration, a huge boxy black luxury off-road SUV with square headlights and a spare wheel on the back door standing proud and completely undamaged, beside it a small white hatchback hospital transport car with a yellow-green chequered stripe and a blue roof light lying upside down on its roof on tram rails, one loose bumper flying through the air with cartoon motion lines, above them a traffic light glowing a big bright green, no people, die-cut sticker with a thick white border, flat vector, bold thick even black outlines, limited palette of near-black, orange #F07C1B, off-white, yellow-green and a touch of blue, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 2:1 --style raw --no text, letters, numbers, words, logo, brand, badge, license plate, people, blood, fire, shadow, gradient, background scenery
```

**Variant – hospital car on its side:**
```
satirical editorial illustration, a huge boxy black luxury off-road SUV with square headlights and a spare wheel on the back door standing proud and completely undamaged, beside it a small white hatchback hospital transport car with a yellow-green chequered stripe and a blue roof light tipped over on its side, its wheels in the air, one loose bumper flying through the air with cartoon motion lines, above them a traffic light glowing a big bright green, no people, die-cut sticker with a thick white border, flat vector, bold thick even black outlines, limited palette of near-black, orange #F07C1B, off-white, yellow-green and a touch of blue, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 2:1 --style raw --no text, letters, numbers, words, logo, brand, badge, license plate, people, blood, fire, shadow, gradient, background scenery
```

**Tips:**
- The title page is near-black. The black SUV needs its white outline and a few off-white highlights (window frames, headlights), otherwise it disappears. The script's white sticker border helps.
- No Mercedes star, no Škoda logo, no "ZZS" or hospital lettering, no licence plates. The shapes alone make the cars recognisable.
- If Midjourney keeps adding a background street, add `isolated object` to the start of the prompt.
- **Higgsfield:** paste the prompt without the `--` parameters, set the aspect ratio to 2:1 in the UI and attach the style reference.

---

## Other variants

Alternative ideas for the same spot, each a stand-alone wide sticker. Generate a few, pick one and save it as `ikony-originaly/titul/hlavni.png`. All of them use the same style tail:

```
die-cut sticker with a thick white border, flat vector, bold thick even black outlines, limited palette of near-black, orange #F07C1B, dark orange #B9520A, off-white and a touch of blue #1F5FA8, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 2:1 --style raw --no text, letters, numbers, words, logo, brand, badge, license plate, shadow, gradient, background scenery
```

Paste the subject first, then the style tail. Keep the law icons as the style reference so the title matches the cards.

### 1. Malý tank (the "small tank")
The papers called the G-Class a "small tank". Here it literally is one, rolling over a tiny wind turbine, with a green leaf flag stuck on as an excuse.
```
a huge boxy black luxury off-road SUV drawn as a cartoon army tank with caterpillar tracks and a short turret, a tiny green leaf flag on the antenna, rolling over a small toppled wind turbine,
```

### 2. Erb zmocněnce (the commissioner's coat of arms)
A mock heraldic crest that works as a proper logo: easy to read small, symmetric, very "official".
```
a mock heraldic coat of arms, a shield with a steering wheel in the middle, held on the left by a wind turbine and on the right by a fuel pump nozzle, a crown made of chrome exhaust pipes on top, a ribbon banner below left blank,
```

### 3. Křeslo čeká (the chair is waiting)
The minister's chair he was refused: a racing bucket seat with harness belts at a ministry desk, an unsigned appointment document and a pen waiting next to it.
```
an empty racing bucket seat with harness belts standing behind a stately ministry desk, on the desk a blank appointment document with a wax seal and a fountain pen waiting next to it, a small potted plant wilting,
```

### 4. Mustang na nádvoří (the Mustang in the ministry courtyard)
From the game's tagline: "one wrong ANO and the Mustang parks in the ministry courtyard". A classic muscle car parked right in the flowerbed in front of a columned ministry building.
```
a classic orange muscle car with racing stripes parked crookedly right in a flowerbed in front of a small neoclassical government building with columns, flattened flowers under the wheels, a little exhaust puff,
```

### 5. Podpis tankovací pistolí (signing with a fuel nozzle)
The appointment never signed by the President. A fuel pump nozzle used as a pen, dripping fuel instead of ink onto a decree.
```
a fuel pump nozzle used as a giant pen, signing an official decree with a wax seal, a drop of fuel instead of ink, the fuel hose curling around the document,
```

### 6. Všechny zelené (all green)
The most compact idea, close to a classic logo: a traffic light where all three lights are green. "I was going on green."
```
a single traffic light where all three lights glow bright green, a small black off-road SUV speeding past it with motion lines, a tiny bumper flying off behind,
```

### 7. Závodní helma s vavříny (racing helmet with laurels)
The racer turned climate commissioner: a vintage racing helmet with goggles, crowned with a laurel wreath made of green leaves like a winner, a small checkered flag behind.
```
a vintage racing helmet with goggles crowned with a laurel wreath made of green leaves, two crossed checkered racing flags behind it,
```

**Which ones work best as a logo:** 2 (coat of arms) and 6 (all green) read well at small sizes and in print. 1, 3, 4 and 5 are scenes, closer to the current crash picture. For variants 1 and 6, the same "keep it fair" rule applies: no people, no injuries.
