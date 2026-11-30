# Spec: Unbranded Official Forms

**Type:** Feature  
**Status:** Partial — `apps/afterwards/public/forms/rbi-annex-1.pdf` is one bank's branded print. The RBI's own five files are not yet in place.

---

## Overview

Replace the single branded PDF (`rbi-annex-1.pdf`, which carries one bank's logo and the old labels Annex I-A to I-E) with the RBI's own five files, one per annex (Annex V to IX). Update the field maps in `apps/afterwards/src/data/forms.ts` to match the new page coordinates. Add a test that every mark lands inside the page bounds.

---

## Requirements

1. **One template file per annex.** The five files are saved to `apps/afterwards/public/forms/` and named `rbi-annex-5.pdf` through `rbi-annex-9.pdf` (or whatever the actual RBI filenames are). Each `FormDef` in `forms.ts` names its own template.

2. **Field maps remapped.** Every `Mark` coordinate in `forms.ts` is re-read against the new PDFs. No coordinate is guessed; each is derived from the text positions in the official file.

3. **Both labels shown.** Form titles say "Annex V (earlier Annex I-A)" so the user can match it to an older branch print.

4. **Sample check.** `npm run samples` fills all five forms with the example family and writes PDFs to `samples/`. Each sample is checked by eye before the old file is deleted.

5. **Bounds test.** A new test fills every form with the example family and asserts that every drawn mark falls within the page dimensions. No mark is at negative coordinates or beyond the page width/height.

6. **Old file removed.** `apps/afterwards/public/forms/rbi-annex-1.pdf` is deleted once the five new files work and all tests pass.

7. **All existing tests pass.** The 11 rulebook and form tests in `apps/afterwards/src/data/rulebook.test.ts` must continue to pass.

---

## Correctness properties

- For every `FormDef` in `FORMS`, every `Mark` with `page` index `p` satisfies `p <= (lastPage - firstPage)`.
- For every text mark, `x >= 0`, `y >= 0`, `x <= pageWidth`, `y <= pageHeight`.
- `npm run samples` completes without error and each output PDF is larger than 1000 bytes.

---

## Notes

- Use the `map-official-form` skill at `.kiro/skills/map-official-form/SKILL.md` throughout.
- When the RBI page coordinates differ from the branded print, the branded print's coordinates are wrong. Remap fully; do not patch individual marks.
- The `samples` hook fires automatically when `forms.ts` is saved.
