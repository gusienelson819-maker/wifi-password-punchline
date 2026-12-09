// Wi-Fi Password Punchline Sprint entry (Node 22, standard library only).
// Writes the one-line joke to entry.txt in the output directory and exits 0.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const JOKE =
  'At the funeral, the priest asked if anyone wanted to say a few words, so the son stood up and asked, "What\'s the Wi-Fi password?"';

// The scorer accepts UTF-8 text of 1 to 140 characters; fail loudly rather
// than hand in an invalid entry if the line is ever edited past the limit.
if (JOKE.length < 1 || JOKE.length > 140) {
  console.error(`entry.txt must be 1-140 characters, got ${JOKE.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const entryPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(entryPath, JOKE + '\n', 'utf8');
chmodSync(entryPath, 0o644);
