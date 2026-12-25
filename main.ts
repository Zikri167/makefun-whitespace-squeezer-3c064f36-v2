const fs = require('fs');
const names = fs.readdirSync('/input');
let id = '';
for (let k = 0; k < names.length; k++) {
  if (names[k].endsWith('.in')) id = names[k].slice(0, -3);
}
const buf = fs.readFileSync('/input/' + id + '.in');
const n = buf.length;

// Byte classes: 0 = content (everything except space/tab/LF, so CR, NUL,
// BOM and multi-byte sequences pass through untouched), 1 = blank, 2 = LF.
// One table lookup replaces the chain of byte comparisons; in cold-process
// benchmarks this pending-blank form beat the speculative-space and
// Uint8Array-view variants, which only won in warm in-process loops.
const cls = new Uint8Array(256);
cls[32] = 1;
cls[9] = 1;
cls[10] = 2;

let w = 0;
let state = 0; // 0 = line start, 1 = in content, 2 = blank run owes a space
for (let i = 0; i < n; i++) {
  const b = buf[i];
  const c = cls[b];
  if (c === 0) {
    if (state === 2) buf[w++] = 32;
    buf[w++] = b;
    state = 1;
  } else if (c === 1) {
    if (state === 1) state = 2;
  } else {
    buf[w++] = 10;
    state = 0;
  }
}
fs.writeFileSync('/output/' + id + '.out', buf.subarray(0, w));
