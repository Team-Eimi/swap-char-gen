# Character Generator

Run locally:

```sh
npm install
npm run dev
```

GitHub Pages is deployed automatically when changes are pushed to `main`.

## Love-interest generator

Click **Generate Love Interest** to mix Gabriela (red), Arina/Kat (pink),
Sam (blue), and named characters: Almos, Daemeon, Amara, Astra, Aibing,
Khufu, Jay, Aires Wintermore, and Ami. Each character has their supplied color.
Results use contributor colors without visible names beside each trait.
The color key lists only contributors used in the current roll and updates
on every generation. It sits beside the results on desktop and above them on
small screens. The love-interest button is below the header divider.
Contributor names remain available to screen readers.
Personality and motif each roll two distinct values.
The original generators still work through **Generate**.

Edit `love-interest.mjs` to add options or copy a contributor entry to add
another character. Each field picks a contributor with equal probability,
then picks from that contributor's options, rather than weighting contributors
by how many options they supplied. Character options replace the base result
when picked; they do not add an extra trait or force a whole-character preset.
Fields omitted from a new character entry do not participate in that roll.

Gender uses the normalized ratio 30 female : 55 male : 5 intersex/NB and is
not color coded. Height and body type use only pools compatible with the
rolled gender. Almos, Daemeon, Astra, Khufu, Jay, and Aires contribute body
types and heights only for male results; Amara, Aibing, and Ami only for female
results. Other traits still mix independently across all contributors.
Use `bodyTypes.female` / `bodyTypes.male` and `heights.female` / `heights.male`.
`bodyTypes.all` supplies intersex/NB options; `heights.all` optionally supplies
their heights (otherwise 5'4 through 6'1 for contributors with `bodyTypes.all`).
Keep those pools gender-compatible. Sam's repeated 5'4 is intentionally
preserved as supplied. Gabriela's female "any" is a prompt, not a numeric height.
Jay has no song pool, so the song roll chooses among the other contributors.

This generator includes non-explicit character and romance traits only.

Validate with `node --test love-interest.test.mjs` and `npm run build`.
