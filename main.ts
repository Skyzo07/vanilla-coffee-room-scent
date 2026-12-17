import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `Vanilla-Coffee Simmer Pot — a quiet café at dusk

You need: 750 ml water, 3 tbsp (18 g) coarse ground coffee, 1 split vanilla pod (or 2 tsp extract), 1 strip orange peel (5 cm, no pith), 2 green cardamom pods crushed, 1 tsp brown sugar, 1/8 tsp salt.

1. Put everything in a saucepan; the salt rounds coffee's bitter edge so the vanilla leads.
2. Bring to the barest simmer (75-85°C), hold on lowest heat — lazy steam wisps, never a boil.
3. Top up 200 ml hot water every 45 min; scent peaks in the first 2 hours.
4. Cool, strain, refrigerate; reuse once within 24 hours, then compost.

Warm vanilla custard over espresso, brightened by a whisper of orange oil and cardamom — rich, calm, never cloying. Room scent only: do not drink or apply to skin; never leave the pan unattended.`;

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, recipe + "\n", "utf8");
console.log(`wrote ${recipe.length} chars to ${out}`);
