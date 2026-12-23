// Run before each commit: node stamp.js
// Adds ?v=<content hash> to the pages' own style and script links, so a browser never mixes a new page with old files.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');

for (const file of fs.readdirSync('.', { recursive: true })) {
    if (!file.endsWith('.html') || /(^|[\\/])(\.|node_modules)/.test(file)) continue;
    const page = file, dir = path.dirname(file);
    const before = fs.readFileSync(page, 'utf8');
    const after = before.replace(/((?:src|href)=")([^":?]+\.(?:css|js))(?:\?v=\w+)?"/g, (_, attr, file) => {
        // Line endings differ between Windows and GitHub, so they don't count.
        const text = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r/g, '');
        return `${attr}${file}?v=${crypto.createHash('sha256').update(text).digest('hex').slice(0, 8)}"`;
    });
    if (after !== before) { fs.writeFileSync(page, after); console.log('stamped', page); }
}
