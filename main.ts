// One Line, No Mercy: Roast Your Codebase: writes one roast line to the output directory.
// Node 22, standard library only. Paths resolve from this file's location,
// never from the working directory, so the grader can run it from anywhere.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'output');

const LINE =
  'My repo has a function called do_everything_final_v2 that does nothing, and a comment from 2019 that just says do not touch.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');

// Read-back validation: the written file must be byte-identical to the line.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== LINE) {
  throw new Error(
    `main.ts: validation failed: entry.txt is ${written.length} characters, expected ${LINE.length}`,
  );
}
