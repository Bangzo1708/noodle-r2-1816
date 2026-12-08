import { writeFileSync } from "node:fs";

// One vivid sentence: a single, kitchen-plausible upgrade, named with a
// measured amount and the off-heat technique that protects its aroma.
const entry =
  "Off the heat, whisk 1 teaspoon yuzu kosho into the instant-noodle broth: yuzu peel, green-chili fire and salt cut its grease, leaving strands bright, tingling, clean.";

writeFileSync("/output/entry.txt", entry, "utf8");
