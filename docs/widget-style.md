# Widget style guide

All interactive components on mlwiki.org (calculators, explorers,
steppers, simulators) share one design system, defined in
`assets/css/style.css` in the section "Interactive widgets — one
shared design system". Do not ship a widget with its own `<style>`
block or a JS-injected stylesheet: the two legacy JS-injected
stylesheets that never matched their roots (`.mlsx`, `.mllp`) are
why the simplex stepper and the LP visualizer rendered unstyled for
a long time.

## The look

A widget is a panel in the page's own visual language:

- Panel: `--mw-panel-bg` (#f6f8fa) background, 1px
  `--mw-panel-border` (#e1e4e8), `--mw-radius` (6px), padding
  1.25rem 1.5rem (1rem under 480px), margin 1.25rem 0, and
  `overflow-x: auto` so a wide grid scrolls inside the panel instead
  of stretching the page at 360px.
- Controls: white background, 1px `--mw-field-border` (#d1d5da),
  4px radius, 0.4rem 0.5rem padding, site font at 0.95rem; focus is
  a 2px `--mw-accent` outline. Sliders and checkboxes take
  `accent-color: var(--mw-accent)`.
- Buttons: white with a blue outline for actions; the form's
  `type="submit"` button (Calculate) is the one filled primary
  button (`--mw-accent`, hover `--mw-accent-hover`).
- Fields: label on its own row, control under the text — or a
  flex column of label + control, as the distribution calculator
  does. Slider rows keep slider and value inline.
- Output: result text under the controls (0.75rem gap); numeric
  result lists are a definition list with a 600-weight term and the
  value in `--mw-mono`. Data output (traces, logs) is mono too.
- Errors: `--mw-error` (#b31d28) at 0.92rem, no reserved space
  while empty (`:empty { display: none }`).
- Tables: compact white grids — `display: table`, natural width,
  1px `--mw-panel-border` cells at 0.35rem 0.6rem, header row on
  `--mw-panel-bg`. Never the full-width content-table look.
- Plots: white canvas/SVG with a 1px `--mw-panel-border` frame,
  `max-width: 100%`.
- States: current step/cell `--mw-highlight-strong` (#ffdf5d),
  row/line highlight `--mw-highlight` (#fff8c5), computed cell
  `--mw-selected` (#eaf5ff), positive state (Nash equilibrium)
  `--mw-success-bg` (#dafbe1) with an inset 2px `--mw-success`
  (#1a7f37) ring and a `--mw-success` tag.

## Builder's checklist

1. Put the widget root class on the panel element and add the class
   to the shared selector groups in the widget section of
   `assets/css/style.css` (panel, headings, controls, buttons,
   outputs, tables, canvases, mobile padding). The distribution
   calculator and the matrix multiplication stepper predate the
   shared section; their per-widget blocks in the same file use the
   same `--mw-*` tokens and are the reference implementations.
2. Use the `--mw-*` tokens for every colour, radius and the mono
   stack. No new hex values in widget CSS.
3. If the widget is JS-built and must inject CSS before the
   stylesheet loads, reference the tokens with hex fallbacks
   (`var(--mw-panel-bg, #f6f8fa)`), as
   `assets/js/payoff-matrix-explorer.js` does, and mirror the rules
   in `style.css`.
4. Keep a `<noscript>` fallback with the worked example, as the
   existing widgets do.
5. Check the page at desktop width and at 360px: the document must
   not scroll sideways, and the widget must still work.
