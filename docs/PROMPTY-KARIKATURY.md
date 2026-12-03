# Vládní zmozněnec – prompts for the role-card caricatures

Image-generation prompts for the 21 portraits on the secret-role cards. Attach a reference photo of the person to every prompt. Each prompt describes **only the situation, props and style**. Appearance (face, hair, beard, build) is left to the photo.

**Output:** save each result as `portrety-originaly/<file>.png`, then run `scripts/portrety.ps1` to make the card JPGs in `game/img/portrety/`. The card shows the image in a 46×38 mm slot (6:5 aspect ratio, `object-fit: cover`), so keep the face in the upper-middle part of the image.

**Team colors (match the card background):**

| Team | Background | Palette |
|---|---|---|
| Opozice (blue cards) | blue `#1F5FA8` | dark blue `#123C6E`, light blue `#DBE8F7`, off-white `#FBF8F1`, near-black `#1B1B1B` for outlines |
| Koalice + Turek (black cards) | near-black `#1B1B1B` | orange `#F07C1B`, dark orange `#B9520A`, off-white `#FBF8F1` |

**Ground rules for every prompt:**
- Exaggerate only the political persona: props, pose, facial expression.
- Never exaggerate ethnicity, skin color, body weight, age, health or gender features.
- Keep the joke good-natured. No gore, no weapons, no Nazi or other extremist symbols.

---

## Reference photos

Attach one of these to each prompt. **Wikimedia Commons** photos are free-licensed: you may use them, but credit the author and license if you publish the source photo. **psp.cz** photos are the official 2025 Chamber of Deputies portraits: newest and frontal, but copyrighted, so use them only as a private likeness reference for the generator and never print them. Where the Commons photo is several years old, prefer the psp.cz one for likeness.

**Koalice / Turek**

| File | Person | Wikimedia Commons (license, author, date) | Official psp.cz photo |
|---|---|---|---|
| `turek.png` | Filip Turek | [2024 · 3528×4536](https://commons.wikimedia.org/wiki/File:1719998912664_20240703_TUREK_Filip_CZ_006.jpg) – © European Union 2024, Source: EP (reuse with credit) | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i7059.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=7059) |
| `macinka.png` | Petr Macinka | [2026 · 993×1332](https://commons.wikimedia.org/wiki/File:Petr_Macinka_2026-02-14.jpg) – CC BY 4.0, Bundesministerium für europäische und internationale Angelegenheiten | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i7022.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=7022) |
| `okamura.png` | Tomio Okamura | [2025 · 570×852](https://commons.wikimedia.org/wiki/File:Tomio_Okamura_2025_portrait_crop_wide.jpg) – CC BY-SA 4.0, Radek Vebr, Seznam Zprávy | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6105.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6105) |
| `havlicek.png` | Karel Havlíček | [2026 · 1875×2295](https://commons.wikimedia.org/wiki/File:Karel_Havl%C3%AD%C4%8Dek_akademicky-snem-duben-2026_03_(cropped).jpg) – CC BY-SA 4.0, Josef Landergott / Akademie věd ČR | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6621.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6621) |
| `babis.png` | Andrej Babiš | [2025 · 1722×2297](https://commons.wikimedia.org/wiki/File:Andrej_Babi%C5%A1_2025_(cropped).jpg) – CC0, Vox España | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6150.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6150) |
| `schillerova.png` | Alena Schillerová | [2026 · 758×1043](https://commons.wikimedia.org/wiki/File:Alena_Schillerov%C3%A1_2026_portrait_crop_3.jpg) – CC BY 4.0, European Commission (Milan Kammermayer) | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6545.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6545) |
| `nacher.png` | Patrik Nacher | [2020 · 899×1096](https://commons.wikimedia.org/wiki/File:Patrik_Nacher_2020-06-09_03.jpg) – CC BY-SA 2.0, pirati.cz | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6487.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6487) |
| `mala.png` | Taťána Malá | [2016 · 1098×1745](https://commons.wikimedia.org/wiki/File:Mala_tatana.jpg) – CC BY-SA 4.0, OISV | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6468.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6468) |

**Opozice**

| File | Person | Wikimedia Commons (license, author, date) | Official psp.cz photo |
|---|---|---|---|
| `pavel.png` | Petr Pavel | [2023 · 2230×2992](https://commons.wikimedia.org/wiki/File:Petr_Pavel_(crop).jpg) – CC BY-SA 4.0, Jana Jabůrková, Jiří Turek (J3T) | – not an MP |
| `kupka.png` | Martin Kupka | [2020 · 2091×2808](https://commons.wikimedia.org/wiki/File:Martin_Kupka_ODS_(cropped).jpg) – CC BY-SA 4.0, Tomáš Lukašík | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6538.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6538) |
| `rakusan.png` | Vít Rakušan | [2023 · 1867×2326](https://commons.wikimedia.org/wiki/File:V%C3%ADt_Raku%C5%A1an_2023_Praha.jpg) – CC BY 4.0, David Sedlecký | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6524.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6524) |
| `bartos.png` | Ivan Bartoš | [2021 · 1110×1480](https://commons.wikimedia.org/wiki/File:Ivan_Barto%C5%A1_16_December_2021.jpg) – CC BY-SA 2.0, Piráti (Flickr) | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6433.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6433) |
| `fiala.png` | Petr Fiala | [2025 · 870×1210](https://commons.wikimedia.org/wiki/File:Czechia_PM_Petr_Fiala_2025_portrait.jpg) – OGL 3, Number 10 | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6074.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6074) |
| `pekarova.png` | Markéta Pekarová Adamová | [2024 · 1870×2333](https://commons.wikimedia.org/wiki/File:%C4%8Cehijas_parlamenta_priek%C5%A1s%C4%93d%C4%93t%C4%81jas_viz%C4%ABte_Latvij%C4%81_2024_27_(cropped).jpg) – CC BY-SA 2.0, Saeima | – not an MP |
| `benda.png` | Marek Benda | [2021 · 1540×1929](https://commons.wikimedia.org/wiki/File:Marek_Benda_2021.jpg) – CC BY-SA 4.0, David Sedlecký | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i4.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=4) |
| `skopecek.png` | Jan Skopeček | [2023 · 1659×2057](https://commons.wikimedia.org/wiki/File:Jan_Skope%C4%8Dek_2023_(cropped).jpg) – CC BY 4.0, David Sedlecký | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6418.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6418) |
| `hrib.png` | Zdeněk Hřib | [2025 · 2462×3293](https://commons.wikimedia.org/wiki/File:Zden%C4%9Bk_H%C5%99ib_(cropped).jpg) – CC BY 2.5, Piráti | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6552.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6552) |
| `richterova.png` | Olga Richterová | [2021 · 2250×3000](https://commons.wikimedia.org/wiki/File:Olga_Richterov%C3%A1_3_November_2021.jpg) – CC BY-SA 2.0, Piráti (Flickr) | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6473.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6473) |
| `havel.png` | Matěj Ondřej Havel | – none found | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6754.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6754) |
| `jurecka.png` | Marian Jurečka | [2025 · 965×1337](https://commons.wikimedia.org/wiki/File:Marian_Jure%C4%8Dka_2025_portrait_crop_2.jpg) – CC BY 4.0, EPP Group | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6205.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6205) |
| `vyborny.png` | Marek Výborný | [2023 · 1028×1349](https://commons.wikimedia.org/wiki/File:Marek_V%C3%BDborn%C3%BD_2023_(cropped).jpg) – CC BY 4.0, David Sedlecký | [portrait](https://www.psp.cz/eknih/cdrom/2025ps/eknih/2025ps/poslanci/i6513.jpg) · [profile](https://www.psp.cz/sqw/detail.sqw?id=6513) |

---

## Turek – `turek.png` (Koalice / Turek)

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features, hairstyle and beard clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. He wears a smug, self-confident smirk with one eyebrow raised. Outfit: dark tailored suit, open-collar shirt, black leather racing gloves. Both hands grip a classic sports steering wheel in front of his chest. Behind him is a vintage orange 1960s Mustang with chrome details, slightly blurred. A small puff of exhaust smoke curls around his shoulder.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of orange #F07C1B, dark orange #B9520A, near-black #1B1B1B and off-white #FBF8F1 for highlights. Plain near-black #1B1B1B background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

---

## Koalice

### Petr Macinka – `macinka.png`
*Basis: Motoristé party leader and foreign minister. Known for open arrogance ("I despise many people in Czech politics"), for saying a person's value is "set by the market and demand", and for a UN speech.*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. He looks down his nose at the viewer with a theatrical, condescending half-smile, chin raised high, eyelids half-closed in boredom. Outfit: sharp dark diplomatic suit with a pocket square, and black leather racing gloves. Under one arm he casually holds a small desk globe like a basketball. With the other hand he flicks an imaginary speck of dust off his shoulder. Behind him, slightly blurred, a grand diplomatic podium with a row of flagpoles (plain, unmarked flags).
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of orange #F07C1B, dark orange #B9520A, near-black #1B1B1B and off-white #FBF8F1 for highlights. Plain near-black #1B1B1B background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Tomio Okamura – `okamura.png`
*Basis: Speaker of the Chamber of Deputies (SPD). The opposition tried seven times to remove him from the chair over his New Year speech, and he is still sitting there.*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way. Do not exaggerate ethnic features.
>
> Pose and situation: head and shoulders, big head on a small body. He sits deep in an oversized, throne-like parliamentary speaker's chair with a tall carved backrest, gripping both armrests tightly as if someone were trying to pull him out. His expression is a defiant, unshakable grin. One hand holds a wooden gavel raised mid-strike. Outfit: dark suit, white shirt, tie. Behind him, slightly blurred, a semicircular parliament chamber.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of orange #F07C1B, dark orange #B9520A, near-black #1B1B1B and off-white #FBF8F1 for highlights. Plain near-black #1B1B1B background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Karel Havlíček – `havlicek.png`
*Basis: first deputy PM (ANO) and "super-minister" for industry and energy. Author of the "Země pro budoucnost 2.0" economic plan. Pushes new reactors at Dukovany and Temelín and the buyout of ČEZ.*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. He looks hyper-energetic and confident, mid-explanation, with an eager salesman's smile. Outfit: suit with rolled-up shirt sleeves and a white construction hard hat on his head. One hand holds up an enormous clipboard covered in spreadsheet grids, bar charts and arrows pointing up (no readable numbers or text). The other hand points to it with a pen. Behind him, slightly blurred, two nuclear power plant cooling towers puffing white clouds.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of orange #F07C1B, dark orange #B9520A, near-black #1B1B1B and off-white #FBF8F1 for highlights. Plain near-black #1B1B1B background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Andrej Babiš – `babis.png`
*Basis: prime minister and ANO leader. Arrived fifteen minutes late to a meeting with the president; publicly said Turek "should get a chance".*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. He looks at a large wristwatch with an innocent, slightly offended "what, I am on time" expression, one hand raised as if waving off criticism. Outfit: dark suit, white shirt, no tie. Behind him, slightly blurred, a grand castle gate with a red carpet and a lonely empty chair waiting at the end of it.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of orange #F07C1B, dark orange #B9520A, near-black #1B1B1B and off-white #FBF8F1 for highlights. Plain near-black #1B1B1B background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Alena Schillerová – `schillerova.png`
*Basis: finance minister (ANO). Presented a budget with a record deficit and said she is "not happy about the deficit". Called EET "the cherry on the cake".*

> Satirical political caricature of the woman in the attached reference photo, for a satirical party board game card. Keep her facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. A determined, slightly stern look with a tight polite smile. Outfit: elegant business jacket. In one hand she holds a huge old-fashioned calculator whose paper tape spills down to the floor; in the other she balances a small cake topped with a single bright cherry. Behind her, slightly blurred, a bank vault door left wide open.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of orange #F07C1B, dark orange #B9520A, near-black #1B1B1B and off-white #FBF8F1 for highlights. Plain near-black #1B1B1B background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Patrik Nacher – `nacher.png`
*Basis: first deputy Speaker of the Chamber (ANO), long-time self-styled consumer-protection advocate. Often complains about double standards in the media.*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. An indignant, wide-eyed "that is a double standard!" expression, eyebrows raised high, one finger lifted to make a point. Outfit: suit and tie. In the other hand he holds a big magnifying glass over a long shopping receipt, inspecting the small print. Behind him, slightly blurred, a supermarket shelf and a TV studio camera.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of orange #F07C1B, dark orange #B9520A, near-black #1B1B1B and off-white #FBF8F1 for highlights. Plain near-black #1B1B1B background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Taťána Malá – `mala.png`
*Basis: chair of the ANO parliamentary club. Leads the biggest club in the Chamber and loudly called for "finding someone who will beat President Pavel".*

> Satirical political caricature of the woman in the attached reference photo, for a satirical party board game card. Keep her facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. A confident, combative smile with a raised chin. Outfit: smart business jacket. She raises one hand high like a conductor signalling the club to vote, holding up a large voting card with a green check mark (no text). Behind her, slightly blurred, rows of identical deputies raising their hands in perfect unison.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of orange #F07C1B, dark orange #B9520A, near-black #1B1B1B and off-white #FBF8F1 for highlights. Plain near-black #1B1B1B background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

---

## Opozice

### Petr Pavel – `pavel.png`
*Basis: President of the Republic and a former general. Refused to appoint Turek as minister and explained why in a letter to Babiš ("a preventive tool of a democracy that can defend itself").*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features, hairstyle and beard clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. Upright, calm military posture. His expression is polite but completely immovable: a patient, slightly ironic half-smile, one eyebrow raised. Outfit: dark presidential suit and tie. In one hand he holds a fountain pen deliberately capped and held away from a document on a desk in front of him. The other hand rests on a big rubber stamp. Behind him, slightly blurred, the silhouette of Prague Castle and St. Vitus Cathedral.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Martin Kupka – `kupka.png`
*Basis: ODS chairman since January 2026 and former transport minister. As minister he promised "600 km of motorways by 2033" and record construction starts.*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. He has an eager, earnest, slightly nerdy smile of a man who loves infrastructure. Outfit: suit and tie with a high-visibility safety vest over it and a white hard hat. He holds a pair of giant ceremonial ribbon-cutting scissors. A traffic cone sits beside his shoulder. Behind him, slightly blurred, a brand-new motorway curving into the distance across a bridge.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Vít Rakušan – `rakusan.png`
*Basis: STAN chairman and former interior minister. Says he wants to "explain to people what this government lies about". STAN has overtaken ODS in the polls.*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. He is mid-lecture, one index finger raised in a "let me explain" gesture, with an earnest, slightly exasperated teacher-like expression. Outfit: suit, open-collar shirt, no tie. In the other hand he holds a long wooden presentation pointer aimed at a flip chart behind him. The chart shows a simple line graph with one line climbing past another (no text or numbers).
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Ivan Bartoš – `bartos.png`
*Basis: former Pirate Party chairman and former minister for digitalisation. His digital building-permit system was scrapped by the new government; in a debate he defended it with "the system is passable".*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. His expression is a sheepish, optimistic grin, as if insisting everything is fine. Outfit: casual dark jacket over a plain T-shirt, with a small black pirate tricorn hat perched on top of his head. He holds an open laptop toward the viewer. The screen shows only a big spinning loading circle. Tangled cables spill out of the laptop and wrap around his arms. Behind him, slightly blurred, a tall wobbly stack of paper building-permit folders.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Petr Fiala – `fiala.png`
*Basis: former prime minister who left the ODS leadership in January 2026 and is now a backbench MP. A former professor and university rector, known for measured, long-winded answers. Says he feels "freer now".*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. Relaxed and leaning back, with a calm, thoughtful, faintly amused professorial expression, as if weighing every word in a broader context. Outfit: suit jacket with a loosened tie. One hand holds a cup of tea. A thick open academic book rests on his lap and a second book is tucked under his arm. Behind him, slightly blurred, an ordinary parliament back-row bench and a tall bookshelf.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Markéta Pekarová Adamová – `pekarova.png`
*Basis: former Speaker of the Chamber and former TOP 09 leader. Left politics for the consultancy KPMG but stayed a TOP 09 member. Clashed with Okamura on TV.*

> Satirical political caricature of the woman in the attached reference photo, for a satirical party board game card. Keep her facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. A confident, sharp, slightly mischievous look, as if ready for one more round of debate. Outfit: elegant modern business suit. In one hand she holds a wooden speaker's gavel. In the other she holds a sleek corporate laptop bag and a takeaway coffee cup. Behind her, slightly blurred: on one side a glass office tower, on the other the semicircular parliament chamber.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Marek Benda – `benda.png`
*Basis: chair of the ODS parliamentary club and a deputy since 1990, the longest-serving member of the Chamber. Called the coalition "barbarians"; veteran of marathon obstruction speeches.*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. A weary but unbreakable, slightly sardonic look of a man who has seen everything. Outfit: classic suit and tie. He stands at a parliamentary lectern holding an absurdly thick stack of speech notes that unrolls down to the floor like a scroll. Next to him a wall clock shows deep night. Behind him, slightly blurred, an empty semicircular chamber with a few sleeping deputies.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Jan Skopeček – `skopecek.png`
*Basis: ODS deputy, deputy Speaker of the Chamber and shadow finance minister; known as a fast, sharp and tireless speaker. Criticizes loosened budget rules and is skeptical about the euro.*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. Mid-speech with an energetic, sharp expression, mouth open, one hand chopping the air for emphasis. Outfit: suit with a slightly loosened tie. Small speed lines and a stopwatch float around his head to show how fast he talks. In the other hand he holds a fat rulebook with a padlock on it. Behind him, slightly blurred, a parliament podium.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Zdeněk Hřib – `hrib.png`
*Basis: leader of the Pirate Party and former Prague mayor; champion of public transport. Said after re-election "we kicked the doors open".*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. A cheeky, confident grin. Outfit: casual blazer over a dark T-shirt, a small black pirate-flag pin. One foot is raised in a playful kick that bursts open a heavy wooden door behind him, splinters flying. He holds a tram ticket between two fingers like a business card. Behind him, slightly blurred, a Prague tram.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Olga Richterová – `richterova.png`
*Basis: chair of the Pirate parliamentary club and Pirate vice-chair; known for detailed amendments and long, well-argued explanations.*

> Satirical political caricature of the woman in the attached reference photo, for a satirical party board game card. Keep her facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. A friendly but very determined look over the top of her glasses (if she wears them in the photo), pen raised. Outfit: smart casual jacket. She holds a long legislative document covered with red correction marks and sticky notes, and is crossing out one line with a big red pen. Behind her, slightly blurred, a parliament chamber.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Matěj Ondřej Havel – `havel.png`
*Basis: leader of TOP 09, elected in 2025; said "the country needs us, we must be fresh and vital" while the party hovers around 3 % in polls.*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. An eager, sporty, slightly overenthusiastic smile. Outfit: suit jacket over a sporty zip-up top, a sweatband on his forehead. He does a vigorous fitness pose, flexing one arm, with a small dumbbell in hand. Behind him, slightly blurred, a tiny podium and a bar chart with one very short bar (no numbers).
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Marian Jurečka – `jurecka.png`
*Basis: former KDU-ČSL leader and former labour minister, trained agronomist. Once said "we must punch Putin in the face"; voters used to tell him to "go back to his tractor".*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. A good-natured but firm farmer's grin. Outfit: suit jacket with rolled-up sleeves and a checkered shirt. He sits at the wheel of a big old green tractor, one hand on the wheel, the other giving a determined thumbs-up. Behind him, slightly blurred, ploughed fields and a small church tower.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

### Marek Výborný – `vyborny.png`
*Basis: former KDU-ČSL leader who handed the party over at the April 2026 congress in Ostrava and now has "free time".*

> Satirical political caricature of the man in the attached reference photo, for a satirical party board game card. Keep his facial features and hairstyle clearly recognizable from the photo, but exaggerate them in a playful cartoon way.
>
> Pose and situation: head and shoulders, big head on a small body. A relaxed, slightly mischievous look, one eyebrow raised as he peeks sideways at the viewer. Outfit: suit with an open collar. He holds a pair of binoculars in one hand and a takeaway lunch box with a schnitzel in the other. Behind him, slightly blurred, a congress hall with balloons and a folded flag.
>
> Style: flat vector illustration, bold thick black outlines, retro propaganda-poster look with a mid-century political cartoon feel. Simple shapes, minimal shading with 2–3 flat tones, subtle halftone texture.
>
> Colors: limited palette of blue #1F5FA8, dark blue #123C6E, light blue #DBE8F7, off-white #FBF8F1 for highlights and near-black #1B1B1B for outlines. Plain blue #1F5FA8 background.
>
> Composition: landscape 6:5 aspect ratio (e.g. 1200×1000 px), face centered in the upper half, a little space around the head, readable when printed small (46×38 mm).
>
> No text, no letters, no logos, no watermark, no frame or border.

---

## Tips

- **Faces don't look alike:** add *"Prioritize likeness to the reference photo over style."*
- **The model writes text anyway** (on the graph, laptop or flags): repeat *"absolutely no text or numbers anywhere"*.
- **Consistent look across all cards:** generate the first portrait, then attach it to the next prompts as a style reference.
