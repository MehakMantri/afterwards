# Skill: map-official-form

How to map a flat official PDF to the engine's `FormDef` format in this repo.
Learned from mapping the RBI claim forms (Annex V–IX) and the AMFI forms (MAM, Annexure 1).

---

## 1. What a FormDef is

```ts
type FormDef = {
  id: string          // short key used in rulebook `forms` arrays, e.g. 'V', 'MAM'
  title: string       // human-readable, printed on download buttons
  template: string    // path under app's public/, e.g. 'forms/amfi-form-mam.pdf'
  firstPage: number   // 1-based page number in the source PDF where this form starts
  lastPage: number    // 1-based page number where it ends (inclusive)
  marks: Mark[]       // what to draw, and where
}
```

A single PDF file can contain multiple forms (the RBI annex-1 file has all five annexes). Set `firstPage`/`lastPage` to slice out just the pages you need. The engine copies only those pages into the output.

---

## 2. Mark types

```ts
// Plain text with {dotted.path} placeholders. Skipped if every placeholder resolves to empty.
{ page, x, y, text: '{field.name}', w?: number, size?: number }

// Tick (draws 'X') when the path is truthy.
{ page, x, y, tick: 'flags.hasWill' }

// One character per printed box, spaced `pitch` points apart.
{ page, x, y, text: '{me.pan}', pitch: 12.6, size: 10 }

// Underlines the chosen option inside a printed list.
{ page, x, y, choose: { printed: 'Yes / No', width: 60, value: 'field' } }
```

`page` is 0-based within the form (not within the source PDF). `x`, `y` are PDF points from the bottom-left corner of the page.

---

## 3. Finding coordinates

**Method used here:** open the PDF in a viewer that shows cursor coordinates in points (Adobe Acrobat, PDF.js dev tools, or the `pdf-lib` inspector script). Click on the left edge of a blank field. That `x` is your `x`. The `y` is the baseline of the text you will draw.

**Practical steps:**
1. Run `npm run samples` once with a placeholder mark at rough coordinates.
2. Look at the sample PDF. Adjust `x`/`y` by the visible offset in points (1 point ≈ 0.35 mm).
3. Repeat until the text sits inside the printed line.

**Mistake we hit:** page coordinates in `pdf-lib` measure from the bottom-left, but many PDF viewers report from the top-left. If your text appears far off, subtract your viewer's `y` from the page height (usually 841.89 for A4).

---

## 4. Width (`w`) and shrink-to-fit

Set `w` to the width of the printed blank in points. The engine shrinks the font until the text fits. Without `w`, long text overflows the box. Err on the side of a slightly smaller `w` rather than larger.

For multi-line cells, also set `wrap: 2` (or more). The engine word-wraps and reduces the font to 6.5pt maximum.

---

## 5. Boxed character fields (PAN, PIN, IFSC)

Official forms print one box per character. Use `pitch`: the distance in points between the centre of one box and the next. Measure from the printed form. Typical values: 12–13pt for narrow boxes, 19–20pt for wider ones. The engine strips spaces before drawing, so the value can include hyphens or spaces without breaking the layout.

---

## 6. Tick boxes

Find the printed checkbox on the form. Place the `X` mark so it sits inside the box. Typical offset from the box's left edge: 1–2pt right, 1–2pt up from the printed bottom of the box.

---

## 7. What to leave blank

- Signatures, dates of signing, place of signing: these are the applicant's declarations, not facts the app knows.
- Nomination boxes: the app says to tick them yourself.
- Bank seal and attestation fields: filled by the bank officer, not the applicant.
- Income, tax residence, politically exposed person: regulatory declarations the applicant must make themselves.

Write these omissions as a comment in the `FormDef` near the top of `forms.ts`, so the next person knows they are intentional.

---

## 8. Generating and checking samples

```
npm run samples
```

This fills every form with the example family/person and writes PDFs to `samples/`. Open each PDF and check:

- Text sits inside the printed blank, not outside it or on top of printed text.
- Boxed fields: one character per box, correctly aligned.
- Tick marks: `X` is visibly inside the box.
- Nothing is clipped or overflowing.

The `samples` script also runs as a test (`vitest run --config scripts/vitest.samples.config.mts`) and fails if any form produces a PDF smaller than 1000 bytes, which catches a template-loading failure.

---

## 9. Mistakes made during the RBI forms mapping

- **Wrong page number:** `firstPage` and `lastPage` are 1-based but `mark.page` is 0-based within the form. Confusing them makes marks appear on the wrong page or not at all.
- **Coordinate from top vs. from bottom:** Adobe Acrobat shows coordinates from the top-left; `pdf-lib` measures from the bottom-left. Subtract from page height (841.89pt for A4) when converting.
- **Template path wrong:** the path in `template` is relative to the app's `public/` directory, not the workspace root. It must match exactly what `loadTemplate` constructs: `BASE_URL + template`.
- **Multi-form file:** the RBI annex-1 PDF contains all five annexes. Each `FormDef` slices its own pages via `firstPage`/`lastPage`. Adding a form without checking the page count in the source PDF can silently copy the wrong pages.
- **Rupee sign in amount fields:** `pdf-lib` with Helvetica cannot render `₹`. The engine replaces it with `Rs.` automatically, but verify the sample looks right.
