# Vládní zmozněnec – prompts for the law-card icons

Image-generation prompts for the 17 icons on the law tiles (Midjourney or Higgsfield).

**Output:** save each result as `ikony-originaly/zakony/<file>.png`, square, ideally 1024×1024 px, then run `scripts/ikony.ps1` to make the trimmed 600×600 card PNGs in `game/img/zakony/`. The tile prints it in a 19×19 mm square. The image is blended with `multiply`, so its **pure white background disappears** and the icon sits directly on the light orange or light blue tile. Until a file exists, the tile shows a dashed placeholder with the file name.

**Colors (two-tone, match the tile):**

| Team | Icon color | Tile background |
|---|---|---|
| Opozice (6 laws) | blue `#1F5FA8` + near-black `#1B1B1B` outlines | light blue `#DBE8F7` |
| Koalice (11 laws) | orange `#F07C1B` + dark orange `#B9520A` + near-black `#1B1B1B` outlines | light orange `#FDE6D1` |

**Rules for every icon:**
- One clear object or tiny scene, readable at 19 mm. No text, letters, numbers or logos (no EU flag, no ČT/ČRo logos, no brand cars).
- Flat vector, thick even outlines, no gradients, no shadows, no background scenery. Pure white background.
- Keep the whole set consistent: same line weight, same level of detail, same framing.

---

## How to keep the set consistent

1. Generate one icon first (for example `spalovak`) and pick the best variant.
2. **Midjourney:** use that image as a style reference for all the others: add `--sref <image URL>` to each prompt. Keep `--ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient`.
3. **Higgsfield:** set the aspect ratio to 1:1 in the UI, paste the prompt without the `--` parameters and attach the first icon as the style / reference image.
4. If the color drifts, recolor in any editor. Only the white background has to stay pure white.

## Base prompt

Each prompt below is: **subject** + this shared style. Replace `[COLORS]` with the team colors.

```
flat vector icon, bold thick even black outlines, two-tone [COLORS] on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

- Opozice `[COLORS]`: `blue #1F5FA8 and dark navy`
- Koalice `[COLORS]`: `orange #F07C1B and dark orange #B9520A`

---

## Opozice (blue)

| File | Law | Idea |
|---|---|---|
| `euro.png` | Přijetí eura | A beer mug with a big euro coin as the beer foam. |
| `nzu-obnova.png` | Obnova Nové zelené úsporám | A small house wrapped in a thick knitted scarf. |
| `ct-cro-nezavisla.png` | Nezávislá ČT a ČRo | An old TV and a radio mic under a glass dome. |
| `akceleracni-zony.png` | Akcelerační zóny v plném rozsahu | A wind turbine and a solar panel with speed lines. |
| `sumava.png` | Bezzásahová Šumava | A bark beetle in a hammock between two spruces. |
| `ets2-strop.png` | ETS 2 s cenovým stropem | A CO₂ cloud pressing against a low lid. |

**euro.png**
```
a beer mug whose foam is a big shiny euro coin, flat vector icon, bold thick even black outlines, two-tone blue #1F5FA8 and dark navy on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**nzu-obnova.png**
```
a small family house wrapped in a thick cozy knitted scarf, a tiny leaf on the roof, flat vector icon, bold thick even black outlines, two-tone blue #1F5FA8 and dark navy on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**ct-cro-nezavisla.png**
```
an old-fashioned TV set and a vintage radio microphone protected under a glass bell dome, flat vector icon, bold thick even black outlines, two-tone blue #1F5FA8 and dark navy on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**akceleracni-zony.png**
```
a wind turbine and a solar panel rushing forward with cartoon speed lines behind them, flat vector icon, bold thick even black outlines, two-tone blue #1F5FA8 and dark navy on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**sumava.png**
```
a cute bark beetle relaxing in a hammock strung between two spruce trees, flat vector icon, bold thick even black outlines, two-tone blue #1F5FA8 and dark navy on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**ets2-strop.png**
```
a puffy smoke cloud squashed under a low flat lid like a ceiling, flat vector icon, bold thick even black outlines, two-tone blue #1F5FA8 and dark navy on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

---

## Koalice (orange)

| File | Law | Idea |
|---|---|---|
| `ets2-ne.png` | Česko nezavede ETS 2 | An official certificate torn in half. |
| `dalnice-150.png` | 150 km/h na dálnicích | A speedometer with the needle past the red zone. |
| `spalovak.png` | Spalovák i po roce 2035 | A V8 engine puffing a big heart-shaped exhaust cloud. |
| `poplatky-zruseni.png` | Zrušení poplatků ČT a ČRo | A TV set hanging on puppet strings. |
| `dalnicni-znamka.png` | Dálniční známka bez zdražování | A highway vignette sticker frozen in an ice cube. |
| `palivo-strop.png` | Strop na ceny paliv | A fuel pump nozzle pinned under a low ceiling bar. |
| `vetrniky-1500.png` | Větrníky 1 500 m od domů | A tiny wind turbine at the end of a long tape measure. |
| `nzu-pujcky.png` | Nová zelená půjčkám | A house-shaped piggy bank with a ball and chain. |
| `vlk.png` | Vlk jen trochu ohrožený | A wolf shrugging next to a half-empty warning sign. |
| `neziskovky.png` | Granty jen pro hodné neziskovky | A money bag handed only to a nodding bobblehead. |
| `green-deal-ven.png` | Vystoupení z Green Dealu | A muscle car exhaust blowing a little green leaf away. |

**ets2-ne.png**
```
an official certificate with a wax seal being torn in half, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**dalnice-150.png**
```
a car speedometer with the needle pushed far past the red zone, small motion lines, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text, no numbers --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**spalovak.png**
```
a chunky V8 car engine puffing a big heart-shaped exhaust cloud, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**poplatky-zruseni.png**
```
an old-fashioned TV set hanging on marionette puppet strings from a hand above, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**dalnicni-znamka.png**
```
a small rectangular windshield toll sticker frozen inside an ice cube, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**palivo-strop.png**
```
a fuel pump nozzle squashed under a low horizontal ceiling bar, a single fuel drop, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**vetrniky-1500.png**
```
a long tape measure stretching out with a tiny wind turbine at its far end, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text, no numbers --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**nzu-pujcky.png**
```
a piggy bank shaped like a small house, chained to a heavy ball and chain, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**vlk.png**
```
a cartoon wolf shrugging with a mildly worried face next to a small triangular warning sign, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**neziskovky.png**
```
a hand offering a money bag to a nodding bobblehead figure, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**green-deal-ven.png**
```
the rear of a muscle car with a big exhaust puff blowing a small leaf away, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A on a pure white background, satirical political sticker style, simple shapes, centered, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```
