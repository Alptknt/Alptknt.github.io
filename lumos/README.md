# Lumos Laser website demo

A design demo for a new lumoslaser.com, in Turkish and English. Live at https://alptknt.github.io/lumos/ (`?lang=en` opens it in English). Search engines are asked not to list it.

## Versions
`lumos/` is always the latest version. Older ones are complete, frozen copies in `v1/`, `v2/` and so on; `versions.html` lists them. To start a new version, copy the current files into the next folder, fix its `../` links as in `v1/index.html`, and add a picture and a card to `versions.html`.

## Source material
`Ref/` holds internal documents and CAD files. It is listed in `.gitignore` and must stay out of this public repository: use it to write original text and drawings, and publish only rendered images of the CAD.

## Edit it
- `data.js`: products, options, technology names (placeholders), applications, events and paper references. `L('Turkish', 'English')` holds both languages.
- `index.html`, `lasers.html`, `technology.html`, `versions.html`: all other text. The Turkish is in the page and the English is in `data-en`. The header, footer and burst tool are repeated, so change them in every page.
- `img/`: pictures, as WebP. `<img>-turn.mp4` are the turning lasers: rendered from the CAD in Blender, 12 seconds, one side resting every 3 seconds in step with the product's `beats` in `data.js`. A product with `beats` needs its video, `<img>-poster.webp` and `<img>.webp`. The CAD files have no colours, so these follow photos of the real lasers: red top and front, everything else black, logo only on the front. Laser safety labels are left out on purpose.
- `cut3d.js`: the 3D block in the uniform/burst animation. Without WebGL, or on a computer too slow for it, the page shows the flat drawing instead.
- `node lumos/app.test.js` checks the calculations behind the interactive tools.

## To fix on the current site
- [ ] "Engineering Services" is public and still has lorem ipsum filler text.
- [ ] The nanosecond fiber laser page shows "???" as its description.
- [ ] The solar cell page (Selective Ablation for Photovoltaics) has the title "Coating Removal over Glass".
- [ ] The Turkish page is in English.
- [ ] SOLEM's maximum average power says "Up to 100" with no unit. The demo leaves it out.
- [ ] DURO GHz LP lists both 1030 nm and 1035 nm. The demo uses 1035 nm.
- [ ] Several lasers share the same photos.

## Before the demo replaces the real site
- [ ] Proofread all specs and options.
- [ ] Settle and remove the two "Hamit Hoca" remarks in SOLEM's specs (`data.js`).
- [ ] Replace the placeholder technology names.
- [ ] Confirm usage rights for the application images.
- [ ] Get larger application photos; the current ones are about 340 px wide.
- [ ] Have a colleague check the Turkish technical terms.
- [ ] Decide on a contact form, a cookie notice and separate product pages. Quote buttons open an email for now.
- [ ] Remove the demo bar and the `noindex` tag.
- [ ] Test on a real phone and tablet, and in Safari.

## Later: newsletters
Wanted: an easy way to publish newsletters, such as a portal. Not built yet. To decide first: who writes them, whether they are also emailed, and whether there is a subscriber list. GitHub Pages only serves files, so sign-in, email sending and subscriber data need a separate service. Never keep subscriber addresses in this public repository.
