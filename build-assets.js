// Binary assets (PNG/ICO) are stored base64-encoded because the GitHub
// connector push path is UTF-8-only; decode them into public/ at build time.
const fs = require('fs');
const path = require('path');
for (const name of fs.readdirSync('assets')) {
  if (!name.endsWith('.b64')) continue;
  const out = path.join('public', name.slice(0, -4));
  fs.writeFileSync(out, Buffer.from(fs.readFileSync(path.join('assets', name), 'utf8'), 'base64'));
  console.log('decoded', out);
}
