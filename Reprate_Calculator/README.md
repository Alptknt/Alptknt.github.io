# Oscillator rep-rate calculator v3.3

Works out the repetition rate of a fiber laser ring oscillator from its fiber and free-space lengths, on a phone, tablet or PC.

Use it online: https://alptknt.github.io/Reprate_Calculator/ (also listed on https://alptknt.github.io/). To run it locally, open `index.html` in a browser (keep the whole repository: the shared look comes from `../lab.css`).

![Screenshot](Screenshot.png)

## Use
- Type each length in mm; a decimal point or comma both work. Enter moves to the next field.
- The − and + buttons, and the up and down arrow keys, change a length by 1 mm.
- The frequency stays at the top of the screen. The part you are editing lights up in the drawing.
- **Target:** enter a rate in MHz to see how much fiber to add or remove. Leave it empty if you don't need it.
- **Rep-rate doubling:** the extra fiber in the delay arm of each stage, which is half the period of that stage's input.
- **Group index:** pulse timing uses the group index (about 1.462 for silica fiber near 1 µm), not the refractive index (about 1.45). Versions before 3.0 used 1.4567, so they read about 0.3% higher.

## Files
- `script.test.js` checks the math: `node script.test.js`.
- `osc_diag01.svg` is the original hand-drawn cavity diagram, editable in draw.io. The page now uses a drawing inside `index.html`, where the gain fiber runs from SP4 to SP5.
