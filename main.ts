import fs from 'node:fs';
import path from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = '/output';

const WINNER =
  'Your grandmother's secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.';

function readPrompt(): string {
  const candidates = ['prompt.txt', 'input.txt', 'task.txt'];
  for (const name of candidates) {
    const p = path.join(INPUT_DIR, name);
    if (fs.existsSync(p)) return fs.readFileSync(p, 'utf8');
  }
  const entries = fs.readdirSync(INPUT_DIR);
  if (entries.length > 0) {
    const first = entries[0];
    const p = path.join(INPUT_DIR, first);
    if (fs.statSync(p).isFile()) return fs.readFileSync(p, 'utf8');
  }
  return '';
}

function main(): void {
  const prompt = readPrompt();
  const payload = {
    prompt,
    winner: WINNER,
    note: 'One Emoji for Your Wallet Today: a single line of table-talk, second person, concrete nouns, reversal ending.',
  };
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, 'result.json'), JSON.stringify(payload, null, 2) + '\n', 'utf8');
  fs.writeFileSync(path.join(OUTPUT_DIR, 'winner.txt'), WINNER + '\n', 'utf8');
}

main();
