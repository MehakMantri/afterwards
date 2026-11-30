# Spec: Deadline Clock and Late-Bank Letter

**Type:** Feature  
**Status:** Implemented

---

## Overview

The RBI Directions give a bank 15 calendar days from receiving all documents to settle a claim (paragraph 319), and require it to pay interest at Bank Rate plus 4% per year when the delay is its fault (paragraph 321). The tracker records the submission date. When the deadline has passed, the app offers one button that produces a letter to the branch manager as a PDF.

---

## Requirements

1. **Countdown.** When a claim is marked `submitted` and has a submission date, show how many of the 15 days remain. When the 15 days have passed, show how many days overdue it is.

2. **Clock source.** The 15-day figure and both paragraph numbers come from the rulebook's `TIMELINE` export, not from text typed into the component. The component never hard-codes "15" or a paragraph number.

3. **Letter trigger.** The "Download the letter to the branch manager" button appears if and only if: `status === 'submitted'` AND `submittedOn` is set AND more than `TIMELINE.days` calendar days have passed since `submittedOn`.

4. **Letter content.** The letter states: the submission date; the number of days elapsed; a word-for-word quote of `TIMELINE.deadlineQuote`; a word-for-word quote of `TIMELINE.interestQuote`; a request for settlement, written reasons for the delay, and interest; the bank's grievance route and the RBI Ombudsman as next steps. All quoted text comes from the rulebook, not the component.

5. **Clock paused on query.** When status is `query`, the clock is paused with an explanation: the 15 days count from the day the bank has every document, so the user should hand in what was asked for, set a new submission date, and mark the claim as submitted again.

6. **Engine vs. app split.** The countdown arithmetic and the `<Countdown>` component live in the engine. The letter wording lives in `apps/afterwards/src/data/letters.ts`. The `<Claims>` screen wires them together using `TIMELINE` from the app's rulebook.

7. **Turning 18 does not use this feature.** Fund houses and banks in that context do not have a 15-day RBI deadline, so no countdown or late letter is shown there.

---

## Correctness properties (property-based, in `rulebook.test.ts`)

- `overdue(claim, now)` is `true` if and only if `status === 'submitted'` AND `submittedOn !== ''` AND `daysBetween(submittedOn, now) > TIMELINE.days`.
- `overdue` is never `true` for `status === 'paid'`, `'todo'`, or `'query'`.
- `days elapsed` is never negative: `deadline(start, days, now).elapsed >= 0` for any `now`.
- The letter PDF is a valid PDF with at least one page whenever `overdue` is true.
- `TIMELINE.deadlineQuote` contains `"${TIMELINE.days} calendar days"`.
- `TIMELINE.interestQuote` contains `"Bank Rate + 4 per cent"`.

---

## Implementation notes

- Countdown arithmetic: `engine/clock.ts` (`deadline`, `addDays`, `daysBetween`).
- `<Countdown>`, `<Tracker>`: `engine/views.tsx`.
- `lateLetter`: `apps/afterwards/src/data/letters.ts`.
- `overdue`, `clockRuns`: `apps/afterwards/src/data/model.ts`.
- `TIMELINE`: `apps/afterwards/src/data/rulebook.ts`.
