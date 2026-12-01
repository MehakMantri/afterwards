# Tasks: Bugfix — Non-Latin Script Warning

All tasks are complete.

- [x] 1. Add `nonLatin(s)` to `engine/pdf.ts` — returns true for any character outside Latin-1 after symbol substitution
- [x] 2. Add `unprintable(data)` to `engine/pdf.ts` — returns dotted paths of affected strings in a nested object
- [x] 3. Add inline warning to `<Text>` in `engine/ui.tsx` when `nonLatin(value)` is true
- [x] 4. Add `warning` prop to `<Downloads>` in `engine/views.tsx` — renders a banner above the download buttons
- [x] 5. Call `unprintable(pdfData(...))` in `apps/afterwards/src/Claims.tsx` and pass the warning
- [x] 6. Add test to `engine/engine.test.ts`: "text the printed form would lose is reported, and ordinary punctuation is not"
