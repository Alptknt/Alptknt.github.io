# Lumos Laser website demo

A design demo for a new lumoslaser.com, in Turkish and English. Live at https://alptknt.github.io/lumos/ (`?lang=en` opens it in English). Search engines are asked not to list it.

## Edit it
- `data.js`: products, applications, events and paper references. `L('Turkish', 'English')` holds both languages.
- `index.html`: all other text. The Turkish is in the page and the English is in `data-en`.
- `img/`: pictures, as WebP.
- `node lumos/app.test.js` checks the burst calculator.

## To fix on the current site
- [ ] "Engineering Services" is public and still has lorem ipsum filler text.
- [ ] The nanosecond fiber laser page shows "???" as its description.
- [ ] The solar cell page (Selective Ablation for Photovoltaics) has the title "Coating Removal over Glass".
- [ ] The Turkish page is in English.
- [ ] SOLEM's maximum average power says "Up to 100" with no unit. The demo leaves it out.
- [ ] DURO GHz LP lists both 1030 nm and 1035 nm. The demo uses 1035 nm.
- [ ] Several lasers share the same photos.

## Before the demo replaces the real site
- [ ] Confirm usage rights for the application images.
- [ ] Get larger application photos; the current ones are about 340 px wide.
- [ ] Have a colleague check the Turkish technical terms.
- [ ] Decide on a contact form, a cookie notice and separate product pages. Quote buttons open an email for now.
- [ ] Remove the demo bar and the `noindex` tag.
- [ ] Test on a real phone and tablet, and in Safari.

## Later: newsletters
Wanted: an easy way to publish newsletters, such as a portal. Not built yet. To decide first: who writes them, whether they are also emailed, and whether there is a subscriber list. GitHub Pages only serves files, so sign-in, email sending and subscriber data need a separate service. Never keep subscriber addresses in this public repository.
