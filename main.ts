// A dog's one-line Yelp-style review of living with its owner.
// Deterministic: writes the exact same bytes on every run.
// Stdlib only, no network, no reads outside this repo.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "★★★★☆ — He vacuums around my sunspot like it’s a crime scene, apologises to the Roomba, then eats my crisps off the sofa. One star docked for the bath. Still his. Would nap again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
