import assert from "node:assert/strict";
import { repertoire, filterRepertoire } from "../src/data/music.js";
import { originalRepertoire } from "../src/data/catalog.js";
import { seasons } from "../src/data/seasons.js";

// Original works survive the redesign, including multi-work composer entries.
for (const group of originalRepertoire) {
  for (const [composer, titles] of group.items) {
    for (const title of titles.split("; ")) {
      assert(
        repertoire.some(
          (work) => work.composer === composer && work.title === title,
        ),
        `Missing original work: ${title}`,
      );
    }
  }
}
// Each sourced program is represented; search, category and season compose correctly.
for (const season of seasons) {
  const expected = new Set(
    season.concerts.flatMap((c) => c.works.map((w) => w.join("|"))),
  );
  const actual = filterRepertoire("Orchestral", season.label, "");
  assert.equal(actual.length, expected.size);
  for (const concert of season.concerts) {
    for (const [composer, title] of concert.works) {
      assert(
        actual.some(
          (work) =>
            work.composer === composer &&
            work.title === title &&
            work.programs.some((p) => p.date === concert.date),
        ),
        `Missing YSO work: ${title}`,
      );
    }
  }
}
assert.equal(filterRepertoire("Orchestral", "2025–2026", "La Mer").length, 1);
assert.equal(filterRepertoire("Orchestral", "2026–2027", "La Mer").length, 0);
assert.equal(filterRepertoire("Orchestral", "2026–2027", "dvorak").length, 1);
assert.equal(
  filterRepertoire("Orchestral", "All seasons", "no-such-work").length,
  0,
);
assert.equal(
  filterRepertoire("Solo flute", "All seasons", "Debussy")[0].title,
  "Syrinx",
);
assert.equal(
  repertoire.filter((w) => w.programs.some((p) => p.upcoming)).length,
  8,
);
assert.equal(
  new Set(repertoire.map((w) => `${w.category}|${w.composer}|${w.title}`)).size,
  repertoire.length,
);
console.log(
  `Verified ${repertoire.length} repertoire entries, both YSO seasons, 8 upcoming works, accent-insensitive search, and original repertoire preservation.`,
);
