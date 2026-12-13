# Character Generator

Run locally:

```sh
npm install
npm run dev
```

GitHub Pages is deployed automatically when changes are pushed to `main`.

## Love-interest generator

Select **Love Interest** at the bottom of the dropdown, then click
**Generate** to reroll. It mixes Gabriela (sage green), Arina/Kat (pink),
Sam (blue), and named characters: Almos, Daemeon, Amara, Astra, Aibing,
Khufu, Jay, Aires Wintermore, Ami, Ish, Yi Aoxin, Lanfei, and Zora.
Each character has their supplied color.
Results use contributor colors without visible names beside each trait.
The color key lists only contributors used in the current roll and updates
on every generation. It sits beside the results on desktop and above them on
small screens. Gabriela's original character-generator theme stays red;
only her love-interest color is light sage green (`#8FAE86`). Astra uses `#101140`.
Contributor names remain available to screen readers.
Personality and motif each roll two distinct values.
The original generators still work through **Generate**.

Edit `love-interest.mjs` to add options or copy a contributor entry to add
another character. Each field picks a contributor with equal probability,
then picks from that contributor's options, rather than weighting contributors
by how many options they supplied. Character options replace the base result
when picked; they do not add an extra trait or force a whole-character preset.
Fields omitted from a new character entry do not participate in that roll.

Gender rolls from one combined list: Arina has four male entries; Sam has
two female and two male; Gabriela has one female and three male. Each named
character adds one entry for their specified gender. Repetitions preserve
weighting: the current pool is 18 male, 6 female, and 1 agender
(72% / 24% / 4%).
Edit each source's `genders` array to change this pool. Gender uses the color
of the contributor whose entry was picked, and that contributor appears in
the key even if they supplied no other trait. The old intersex/NB percentage
no longer applies.
Height and body type use only pools compatible with the
rolled gender. Almos, Daemeon, Astra, Khufu, Jay, Aires, Ish, Yi Aoxin, and
Lanfei contribute body types and heights only for male results;
Amara, Aibing, Ami, and Zora only for female
body/height pools. Agender results (Amara's gender entry) use those same
female pools while keeping the displayed gender agender and its source color.
Other traits still mix independently across all contributors.
Use `bodyTypes.female` / `bodyTypes.male` and `heights.female` / `heights.male`.
`bodyTypes.all` supplies intersex/NB options; `heights.all` optionally supplies
their heights (otherwise 5'4 through 6'1 for contributors with `bodyTypes.all`).
Keep those pools gender-compatible. Sam's repeated 5'4 is intentionally
preserved as supplied. Gabriela's female "any" is a prompt, not a numeric height.
Jay and Zora have no song pools, so the song roll chooses among the other contributors.

This generator includes non-explicit character and romance traits only.

Validate with `node --test love-interest.test.mjs` and `npm run build`.
