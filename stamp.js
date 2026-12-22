// Run before each commit: node stamp.js
// Adds ?v=<content hash> to the pages' own style and script links, so a browser never mixes a new page with old files.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');

for (const dir of ['.', ...fs.readdirSync('.', { withFileTypes: true }).filter(d => d.isDirectory() && !d.name.startsWith('.')).map(d => d.name)]) {
    const page = path.join(dir, 'index.html');
    if (!fs.existsSync(page)) continue;
    const before = fs.readFileSync(page, 'utf8');
    const after = before.replace(/((?:src|href)=")([^":?]+\.(?:css|js))(?:\?v=\w+)?"/g, (_, attr, file) => {
        // Line endings differ between Windows and GitHub, so they don't count.
        const text = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r/g, '');
        return `${attr}${file}?v=${crypto.createHash('sha256').update(text).digest('hex').slice(0, 8)}"`;
    });
    if (after !== before) { fs.writeFileSync(page, after); console.log('stamped', page); }
}
