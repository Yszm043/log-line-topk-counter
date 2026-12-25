const fs = require('node:fs');
const path = require('node:path');

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = fs.readdirSync(inputDir).find(name => name.endsWith('.in'));
if (!inputName) throw new Error('No .in file found');

let text = fs.readFileSync(path.join(inputDir, inputName), 'utf8');
if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);

const counts = new Map();
let start = 0;
while (start < text.length) {
  const end = text.indexOf('\n', start);
  const line = text.slice(start, end < 0 ? text.length : end);
  if (line.length !== 0) counts.set(line, (counts.get(line) || 0) + 1);
  if (end < 0) break;
  start = end + 1;
}

fs.mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(outputDir, inputName.slice(0, -3) + '.out');
if (counts.size === 0) {
  fs.writeFileSync(outputPath, '');
} else {
  function compare(a, b) {
    if (a[1] > b[1]) return -1;
    if (a[1] < b[1]) return 1;
    if (a[0] < b[0]) return -1;
    if (a[0] > b[0]) return 1;
    return 0;
  }

  const top = [];
  for (const item of counts) {
    let low = 0;
    let high = top.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (compare(item, top[mid]) < 0) high = mid;
      else low = mid + 1;
    }
    if (low < 10) {
      top.splice(low, 0, item);
      if (top.length > 10) top.pop();
    }
  }
  fs.writeFileSync(outputPath, top.map(([key, count]) => key + ' ' + count).join('\n'));
}
