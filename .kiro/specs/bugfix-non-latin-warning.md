# Spec: Bugfix — Non-Latin Script Warning

**Type:** Bug  
**Status:** Implemented

---

## Bug description

Text typed in a non-Latin script (for example a name in Devanagari) was silently dropped from the filled PDF, because the standard PDF fonts cover only Latin-1 (see `latin()` in `engine/pdf.ts`). The user received a form with a blank name field and no warning.

---

## Expected behaviour

1. **Field-level warning.** When a `<Text>` input's value contains characters outside Latin-1, an inline error message appears immediately below the field: "Please type this in English letters. The printed forms cannot carry other scripts, so this would come out blank."

2. **Download-level warning.** When the user is about to download a form or the full packet, and any field in the data contains non-Latin characters, a banner above the download buttons says: "Some details are not in English letters and would come out blank on the forms. Go back to step 1 or 2 and retype the fields marked in red."

3. **No silent data loss.** The PDF is still produced, because the user may want to check the layout and fill the affected fields by hand. The warning makes the gap visible; it does not block the download.

4. **Nothing that works today changes.** Latin-1 input, existing tests, form coordinates, letter generation — all unchanged.

5. **No new font embedded.** The fix is a UI warning, not a font change.

---

## Correctness properties

- `nonLatin(s)` returns `false` for any string containing only ASCII printable characters, Latin-1 supplement, and the specific symbols the engine maps away (`₹`, `–`, `—`, `'`, `'`, `"`, `"`, `…`).
- `nonLatin(s)` returns `true` for any string containing a Devanagari, Bengali, Tamil or other non-Latin-1 character.
- `unprintable(data)` returns the dotted paths of every string in a nested object that would trigger `nonLatin`.
- The `<Text>` component shows the warning if and only if `nonLatin(value)` is true.

---

## Implementation notes

- `nonLatin`, `unprintable`: `engine/pdf.ts`.
- Warning in `<Text>`: `engine/ui.tsx`.
- Download banner via `warning` prop of `<Downloads>`: `engine/views.tsx`.
- `unprintable` called in `apps/afterwards/src/Claims.tsx` to detect affected fields before download.
- Tests: `engine/engine.test.ts` ("text the printed form would lose is reported, and ordinary punctuation is not").
