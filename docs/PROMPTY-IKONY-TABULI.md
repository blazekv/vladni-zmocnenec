# Vládní zmocněnec – prompts for the board icons

Image-generation prompts for the 10 images on the game boards (the last pages of Print & Play), for Midjourney or Higgsfield.

**Output:** save each result as `ikony-originaly/tabule/<file>.png`, then run `scripts/ikony.ps1`. It removes the white background around the sticker, trims the margin, adds the same white sticker border to every icon (so icons generated without one still read on the black board) and writes a transparent PNG to `game/img/tabule/` (600×600, or 1200×600 for the two wide images). Until a file exists, the board shows a dashed placeholder with the file name.

**Why stickers:** the boards are dark (Opozice blue `#1F5FA8`, Koalice near-black `#1B1B1B`). A black outline would disappear on the black board, so every icon is a **die-cut sticker with a thick white border**. The white border keeps the icon readable on any background, and the script cuts away only the white *outside* the sticker.

**Where each image sits:**

| File | Board | Spot | Printed size | Background behind it |
|---|---|---|---|---|
| `opozice-vyhra.png` | Opozice | 5th law slot, "Opozice vyhrává" | 17×17 mm | white slot |
| `letna.png` | Opozice | Government-crisis track, last step "Demonstrace na Letné" | 11×11 mm circle | white circle |
| `kolo.png` | Opozice | Board footer | 38×19 mm (2:1) | blue |
| `proverka.png` | Koalice | Power "Bezpečnostní prověrka NBÚ" | 17×17 mm | black |
| `nastupce.png` | Koalice | Power "Prezident jmenuje nástupce" | 17×17 mm | black |
| `unik.png` | Koalice | Power "Únik z vládní porady" | 17×17 mm | black |
| `kauza.png` | Koalice | Power "Mediální kauza" | 17×17 mm | black |
| `kauza-veto.png` | Koalice | Power "Mediální kauza + Prezidentské veto" (5th slot) | 17×17 mm | black |
| `koalice-vyhra.png` | Koalice | 6th law slot, "Koalice vyhrává" | 17×17 mm | white slot |
| `mustang.png` | Koalice | Board footer | 38×19 mm (2:1) | black |

**Rules for every icon:** same as the law icons. One clear object, readable at 11–17 mm, no text, letters, numbers or logos (no real brands, no party logos, no state emblems), flat vector, no gradients or shadows. Use one of the law icons as the style reference (`--sref` in Midjourney, reference image in Higgsfield) so the boards match the cards.

## Base prompt

Each prompt below is: **subject** + this shared style. Replace `[COLORS]` with the team colors.

```
die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone [COLORS], satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

- Opozice `[COLORS]`: `blue #1F5FA8 and dark navy`
- Koalice `[COLORS]`: `orange #F07C1B and dark orange #B9520A`
- For `kolo.png` and `mustang.png` use `--ar 2:1` instead of `--ar 1:1`.

---

## Opozice board

**opozice-vyhra.png** – Opposition wins, Turek stays a commissioner forever.
```
a trophy cup shaped like a big leaf, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone blue #1F5FA8 and dark navy, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**letna.png** – Demonstration at Letná. Prints very small (11 mm circle), so keep it extra simple.
```
the tall Prague metronome monument with three blank protest placards raised in front of it, very simple, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone blue #1F5FA8 and dark navy, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**kolo.png** – Wide footer image.
```
side view of a city bicycle with a front basket holding a small leaf, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone blue #1F5FA8 and dark navy, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 2:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

---

## Koalice board

**proverka.png** – Security clearance: the President checks one player's party membership.
```
a big magnifying glass over a party membership card with a fingerprint, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**nastupce.png** – The President picks the next presidential candidate.
```
a hand pointing a finger at a single empty office chair with a small crown hovering above it, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**unik.png** – Leak from the cabinet meeting: the President secretly looks at the top 3 laws.
```
three documents sliding out from under a closed office door, an eye peeking through the keyhole, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**kauza.png** – Media scandal: one player has to resign.
```
a folded newspaper with a camera flash burst and a microphone pushed toward it, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**kauza-veto.png** – Media scandal that also unlocks the presidential veto. Same newspaper as `kauza.png`, plus a stamp.
```
a folded newspaper with a camera flash burst and a big rubber stamp slamming down on it, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**koalice-vyhra.png** – Coalition wins: Turek cuts the ribbon at a new petrol station in a protected landscape area.
```
big ceremonial scissors cutting a ribbon in front of a small petrol pump, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 1:1 --style raw --no text, letters, numbers, words, logo, shadow, gradient, background scenery
```

**mustang.png** – Wide footer image. A generic classic muscle car, no real brand or badge.
```
side view of a generic classic American muscle car with racing stripes and a small exhaust puff, no badges, die-cut sticker with a thick white border, flat vector icon, bold thick even black outlines, two-tone orange #F07C1B and dark orange #B9520A, satirical political sticker style, simple shapes, centered, on a pure white background, generous empty margin, no text --ar 2:1 --style raw --no text, letters, numbers, words, logo, brand, badge, shadow, gradient, background scenery
```
