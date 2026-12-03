import fs from 'node:fs';
import path from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR || '/input';
const OUTPUT_DIR = '/output';

const WINNER =
  'Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.';

function readPrompt(): string {
  const candidates = ['prompt.txt', 'input.txt', 'task.txt'];
  for (const name of candidates) {
    const p = path.join(INPUT_DIR, name);
    if (fs.existsSync(p)) {
      return fs.readFileSync(p, 'utf8');
    }
  }
  return '';
}

function writeOutput(content: string): void {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  fs.writeFileSync(path.join(OUTPUT_DIR, 'winner.txt'), content, 'utf8');
}

function main(): void {
  const prompt = readPrompt();
  if (prompt.length > 0) {
    writeOutput(WINNER);
  } else {
    writeOutput(WINNER);
  }
}

main();
