// Sunlit Patchouli — an original, beginner-friendly home perfume
// inspired by the public note pyramid of Coco Mademoiselle:
// sparkling citrus on top, a rosy floral heart, and a warm
// patchouli-vanilla-musk base. This is an inspired-by blend built
// from ordinary fragrance and essential oils, not a copy of the
// commercial formula.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Note {
  name: string;
  drops: number;
}

// Top notes: the first impression. Sweet orange stands in for the
// Sicilian orange, and bergaptene-free bergamot keeps the sparkle
// without the phototoxicity worry of regular bergamot oil.
const TOP: Note[] = [
  { name: "sweet orange", drops: 8 },
  { name: "bergamot (bergaptene-free)", drops: 6 },
];

// Heart notes: rose and jasmine carry the floral core, while a
// touch of lychee adds the fruity lift that makes the heart feel
// modern rather than powdery.
const HEART: Note[] = [
  { name: "rose", drops: 5 },
  { name: "jasmine", drops: 4 },
  { name: "lychee fragrance oil", drops: 2 },
];

// Base notes: patchouli is the signature anchor, vetiver adds
// dry earthiness, vanilla softens the edges, and white musk gives
// the clean, skin-like finish.
const BASE: Note[] = [
  { name: "patchouli", drops: 6 },
  { name: "vetiver", drops: 3 },
  { name: "vanilla oleoresin", drops: 4 },
  { name: "white musk fragrance oil", drops: 2 },
];

const BATCH_ML = 30;
const ALCOHOL_ML = 24;
const WATER_ML = 4;
const MACERATION_DAYS = 14;
const FINAL_REST_DAYS = 2;
const MAX_CHARS = 800;

function listNotes(notes: Note[]): string {
  return notes.map((n) => `${n.drops} drops ${n.name}`).join(", ");
}

function buildRecipe(): string {
  // Base first, then heart, then top: heavier oils dissolve into
  // the alcohol more evenly, and the volatile citrus goes in last
  // so less of it flashes off while you work.
  const lines = [
    `Sunlit Patchouli, a Coco-inspired home blend (${BATCH_ML} ml):`,
    `into a dark glass spray bottle pour ${ALCOHOL_ML} ml perfumer's alcohol.`,
    `Add base first: ${listNotes(BASE)}.`,
    `Heart: ${listNotes(HEART)}.`,
    `Top: ${listNotes(TOP)}.`,
    `Shake 1 minute, label with the date, rest ${MACERATION_DAYS} days in a dark cupboard, shaking daily;`,
    `top up with ${WATER_ML} ml distilled water, rest ${FINAL_REST_DAYS} more days.`,
    "Patch-test on your wrist first; keep off broken skin and out of sun after spraying.",
  ];
  return lines.join(" ");
}

function validate(text: string): void {
  if (!text.trim()) throw new Error("recipe text is empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`recipe is ${text.length} chars, over the ${MAX_CHARS} gate`);
  }
  // Every signature note from the brief must be named in the text.
  const required = ["orange", "bergamot", "rose", "jasmine", "patchouli", "vanilla"];
  for (const word of required) {
    if (!text.toLowerCase().includes(word)) {
      throw new Error(`recipe is missing the ${word} note`);
    }
  }
  // Safety and process guards: the patch-test warning and the
  // maceration rest must survive any future wording edits.
  if (!text.toLowerCase().includes("patch-test")) {
    throw new Error("recipe is missing the patch-test safety note");
  }
  if (!text.includes(`${MACERATION_DAYS} days`)) {
    throw new Error("recipe is missing the maceration rest time");
  }
  // Sanity: alcohol plus water must leave room for the oils in
  // the stated batch size, so quantities stay physically sensible.
  if (ALCOHOL_ML + WATER_ML >= BATCH_ML) {
    throw new Error("liquid volumes leave no room for the oils");
  }
}

const recipe = buildRecipe();
validate(recipe);

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, recipe, "utf8");

console.log(recipe);
console.log(`\n[${recipe.length} chars, written to ${outPath}]`);
