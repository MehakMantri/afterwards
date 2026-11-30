# Spec: Engine App Shell

**Type:** Feature  
**Status:** Implemented

---

## Overview

Move everything not specific to any life event from the apps into `engine/`, so a new app can be built from data and copy alone — no screen code, no layout, no state management. `apps/afterwards` was the reference implementation this spec is derived from.

---

## Requirements

1. The engine exports an `<Shell>` component that an app mounts as its root. It owns the header, the "Stays on this device" pill, the "Erase my data" button, the step navigator, forward/back navigation, and any extra pages (such as a rulebook page). An app supplies: its name, logo, home page, ordered steps, and optional extra pages.

2. The engine exports `<RuleCard>` — a component that shows a single rule's title, explanation, lawyer warning (if any), form chips and source citation. The source link opens in a new tab.

3. The engine exports `<Rulebook>` — a page that lists every rule with its conditions in plain words, documents, forms and source. Conditions are worded by a `say` function supplied by the app. A condition key the app cannot word is shown raw (`key: value`) rather than hidden.

4. The engine exports `<Downloads>` — a list of PDFs to download individually or as one merged packet. Each entry shows a title, a note, and a download button. The packet merges all parts in the order supplied.

5. The engine exports `<Checklist>` — a togglable list of items to carry.

6. The engine exports `<Tracker>` — a status selector and date input, parameterised on the status enum. The idle status suppresses the date input.

7. The engine exports `<Countdown>` — a calendar-day countdown to a deadline. The app supplies the running and late render functions so the wording stays in the app.

8. The engine exports form input primitives: `<Text>`, `<Choice>`, `<Cell>`, `<Head>`, `YESNO`.

9. `<Text>` warns in-line when its value contains characters outside Latin-1, because the PDF fonts cannot carry them.

10. The engine exports `useStored<T>` — a `useState` backed by `localStorage`, serialised as JSON.

11. The engine source must contain no institution names, form names, or life-event words (bank, RBI, SEBI, AMFI, annex, nominee, heir, deceased, death, claim, claimant, mutual, folio, guardian, minor). A test fails if any such word appears in a non-test engine file.

12. `apps/afterwards` and `apps/turning-18` must look and behave exactly as before. All existing tests must pass.

---

## Correctness properties (property-based tests)

**Stepper:** for any list of N steps, the stepper shows step `i` as current when `view === steps[i].id`. The Back button on step 0 goes home; Back on step `i > 0` goes to step `i-1`. Continue on step `N-1` is not shown.

**Stored state:** `useStored` initialises to the default when localStorage is empty. After a set, a fresh call with the same key returns the new value. After erase, the value returns to the default.

---

## Implementation notes

- `Shell`, `RuleCard`, `Rulebook`, `Downloads`, `Checklist`, `Tracker`, `Countdown` are in `engine/views.tsx` and `engine/shell.tsx`.
- `Text`, `Choice`, `Cell`, `Head`, `YESNO` are in `engine/ui.tsx`.
- `useStored` is in `engine/store.ts`.
- All are re-exported from `engine/index.ts`.
- The banned-words test is in `engine/engine.test.ts`.
