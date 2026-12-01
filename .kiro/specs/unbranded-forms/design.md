# Design: Unbranded Official Forms

## File layout after implementation

```
apps/afterwards/public/forms/
  rbi-annex-5.pdf   (Annex V  — Claim form for nominee or survivor)
  rbi-annex-6.pdf   (Annex VI — Claim form for legal heirs)
  rbi-annex-7.pdf   (Annex VII — Bond of indemnity)
  rbi-annex-8.pdf   (Annex VIII — Letter of disclaimer / no objection)
  rbi-annex-9.pdf   (Annex IX — Declaration by independent person)
```

## FormDef changes

Each `FormDef` in `apps/afterwards/src/data/forms.ts` currently sets `template: 'forms/rbi-annex-1.pdf'` and uses `firstPage`/`lastPage` to slice the multi-annex file. After this spec, each names its own single file: `template: 'forms/rbi-annex-5.pdf'`, with `firstPage: 1` and `lastPage` matching the actual page count.

All `Mark` coordinates must be re-read from the new files using the procedure in `.kiro/skills/map-official-form/SKILL.md`. Do not carry over old coordinates; the RBI's own layout may differ from the bank's print.

## Bounds test

```ts
test('every mark in every form lands within its page', async () => {
  for (const form of Object.values(FORMS)) {
    const pdf = await PDFDocument.load(readFileSync(`apps/afterwards/public/${form.template}`))
    for (const mark of form.marks) {
      const page = pdf.getPages()[form.firstPage - 1 + mark.page]
      const { width, height } = page.getSize()
      expect(mark.x).toBeGreaterThanOrEqual(0)
      expect(mark.y).toBeGreaterThanOrEqual(0)
      expect(mark.x).toBeLessThanOrEqual(width)
      expect(mark.y).toBeLessThanOrEqual(height)
    }
  }
})
```
