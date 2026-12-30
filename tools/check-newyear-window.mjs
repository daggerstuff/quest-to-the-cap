// The lock page decides New Year Mode in-page from America/New_York. This check extracts
// newYearActive() from index.html and pins the six boundary instants plus the retired window.
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const start = html.indexOf('function newYearActive(');
if (start < 0) throw new Error('newYearActive not found in index.html');
let depth = 0;
let end = -1;
for (let i = html.indexOf('{', start); i < html.length; i++) {
  if (html[i] === '{') depth++;
  else if (html[i] === '}') {
    depth--;
    if (depth === 0) {
      end = i + 1;
      break;
    }
  }
}
const source = html.slice(start, end);
const newYearActive = new Function(`return (${source})`)();

const cases = [
  ['2026-12-26T04:59:59.999Z', false],
  ['2026-12-26T05:00:00.000Z', true],
  ['2027-01-01T04:59:59.999Z', true],
  ['2027-01-01T05:00:00.000Z', true],
  ['2027-01-08T04:59:59.999Z', true],
  ['2027-01-08T05:00:00.000Z', false],
  ['2026-12-01T17:00:00.000Z', false]
];
let failed = 0;
for (const [instant, expected] of cases) {
  const actual = newYearActive(new Date(instant));
  if (actual !== expected) {
    failed++;
    console.error('FAIL', instant, 'expected', expected, 'got', actual);
  } else {
    console.log('ok', instant, actual);
  }
}
if (failed) {
  console.error(`${failed} New Year window case(s) failed`);
  process.exit(1);
}
console.log('New Year window boundaries OK');
