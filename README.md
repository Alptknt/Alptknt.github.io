# Lab tools

Live at https://alptknt.github.io/ (GitHub Pages, deployed from `main`, root folder).

## Add a tool
- **Small one-file tool:** make a folder (for example `my-tool/`), put the page in it as `index.html`, and add an entry to `tools.json` with `"url": "my-tool/"`.
- **Tool in its own repo:** turn on Pages in that repo; it appears at `https://alptknt.github.io/RepoName/`. Add an entry to `tools.json` with `"url": "/RepoName/"`.

Entry format: `{"name": "...", "desc": "one line", "url": "...", "tag": "Laser"}`. The hub page reads `tools.json`; nothing else needs to change.

Start from the page template in [DESIGN.md](DESIGN.md): it links the shared stylesheet `lab.css` and the header with the link back.

## Rules
- Every page follows [DESIGN.md](DESIGN.md).
- Run `node stamp.js` before each commit. It versions the style and script links; without it, returning visitors can get a new page with old files, which breaks it.
- Everything here is public, source included. No company designs, CAD files, internal data or secrets.
- Static files only (HTML, JS, CSS, images). Files under 100 MB, site under 1 GB.
- Preview locally with a web server, not by double-clicking: `python -m http.server` in this folder, then http://localhost:8000.
