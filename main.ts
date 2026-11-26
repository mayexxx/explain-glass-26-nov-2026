import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const text = 'That glass was creeping toward the edge to ambush you, so I neutralized the threat before anyone got hurt.';
const characterCount = [...text].length;
if (characterCount < 1 || characterCount > 200 || /[\r\n\u2028\u2029]/.test(text)) {
  throw new Error('Entry must be a single line of 1 to 200 characters');
}

const scriptDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR || '/output');
const outputPath = resolve(outputDir, 'entry.txt');
const expected = Buffer.from(`${text}\n`, 'utf8');
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, expected);
if (!readFileSync(outputPath).equals(expected)) {
  throw new Error('Entry did not match expected bytes');
}
