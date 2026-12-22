# Lab tools design guide

Every page should feel like the same instrument: dark, compact, quick on a phone, tablet or PC. The look lives in `lab.css`; this file says how to use it.

## Page template

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tool name</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="../lab.css">
</head>
<body>
<header><a href="../">← Lab tools</a><h1>Tool name</h1></header>
<div class="strip"><div class="wrap">Main result or main controls</div></div>
<main class="wrap">Content</main>
<footer class="wrap">Version, links</footer>
</body>
</html>
```

A tool in its own repo uses `/lab.css` and `/` instead of `../lab.css` and `../`.

## Layout
- Always the same order: header, strip, content, footer. The home page has no back link.
- The **strip** stays on screen. It holds the one thing you must always see: the calculator's frequency, the viewer's buttons, the home page's filter.
- Content sits in `.wrap` (1000 px at most, 16 px side margins). A tool that is one big canvas, like the viewer, may fill the screen and skip the footer.
- Design for a 360 px phone first, with no sideways scrolling. Two columns start at 700 px.
- Separate sections with space and a heading. Use cards only for things you click to open.

## Color
Use the variables, not new color codes.

| Variable | Use |
|---|---|
| `--bg` | page |
| `--card` | header, cards, input fields |
| `--line` | dividers, button fill |
| `--edge` | borders of input fields, pressed buttons |
| `--ink` | text |
| `--dim` | secondary text, units |
| `--acc` | main action, active or highlighted item, focus, errors |

Coral (`--acc`) means "look here", so never use it as decoration. An error also needs words, not color alone.

## Type
- IBM Plex Sans for text; IBM Plex Sans Condensed bold for headings and big numbers.
- Four sizes: 14 px notes and units, 16 px text, 18 px headings and input values, and `.display` (42 px, 52 px from 700 px) for the one big thing on a page. Button symbols such as + and − may be 22 px.

## Controls
- Buttons and fields are 44 px high with 8 px corners (`--radius`).
- At most one `.primary` button per page. On/off buttons use `aria-pressed`.
- Every field has a label. Every number shows its unit: inside the field with `.field` and `.unit`, or next to a result. Quantities without a unit, such as an index, are the exception.
- Lengths are in mm, show at least one decimal, and step by 1 mm.
- Number fields use `type="text" inputmode="decimal"`, accept a decimal comma, and select their content when tapped.
- Results update while typing. Bad input marks the field with `aria-invalid` and shows a message in `.error`, never a wrong number.
- Editing something that appears in a drawing highlights it there.

## Drawings
Line drawings are SVG inside the page: `--dim` lines, `--line` fills, `--ink` labels, `--acc` for the highlighted part.

## Words
Short, plain sentences in sentence case. Name buttons by what they do ("Open file").

## Exception
`lumos/` is a demo of the company website, not a tool. It has its own look, built from the Lumos logo, and keeps only the link back to Lab tools.

## Changing these rules
They are meant to change as new tools need it. Change `lab.css` and this file together, then check every page at 360, 800 and 1366 px wide.
