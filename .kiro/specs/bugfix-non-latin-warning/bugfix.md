# Bugfix: Non-Latin Script Warning

> Written after the first implementation, as a record of what the code must keep doing.

## Bug

Text typed in a non-Latin script (for example a name in Devanagari) was silently dropped from the filled PDF, because the standard PDF fonts cover only Latin-1 (`latin()` in `engine/pdf.ts`). The user received a form with a blank name field and no warning.

## Root Cause

`pdf-lib` with the embedded Helvetica font can only place Latin-1 characters. Any other character is silently omitted. No warning was shown at the input field or before download.

## Fix

1. **Field-level warning.** `<Text>` checks `nonLatin(value)` after each keystroke. If true, an inline error appears: "Please type this in English letters. The printed forms cannot carry other scripts, so this would come out blank."

2. **Download-level warning.** `<Claims>` calls `unprintable(pdfData(...))` before showing downloads. If any path is affected, a banner appears above the download buttons.

3. **No silent loss.** The PDF is still generated; the warning makes the gap visible without blocking the user.

## Correctness Properties

- `nonLatin(s)` returns `false` for ASCII printable characters, Latin-1 supplement, and the symbols the engine substitutes (`₹ – — ' ' " " …`).
- `nonLatin(s)` returns `true` for any Devanagari, Bengali, Tamil or other non-Latin-1 character.
- `unprintable(data)` returns the dotted paths of every string in a nested object where `nonLatin` is true.
- The `<Text>` component shows the warning if and only if `nonLatin(value)` is true.

Linked to test `"text the printed form would lose is reported, and ordinary punctuation is not"` in `engine/engine.test.ts`.

## Files changed

- `engine/pdf.ts`: `nonLatin()`, `unprintable()`
- `engine/ui.tsx`: `<Text>` warning
- `engine/views.tsx`: `warning` prop on `<Downloads>`
- `apps/afterwards/src/Claims.tsx`: call `unprintable` and pass warning
