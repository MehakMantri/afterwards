# Design: Deadline Clock and Late-Bank Letter

## Component split

| Concern | Location |
|---|---|
| Calendar arithmetic (`deadline`, `addDays`, `daysBetween`) | `engine/clock.ts` |
| `<Countdown>` display component | `engine/views.tsx` |
| `<Tracker>` status and date input | `engine/views.tsx` |
| `lateLetter()` PDF builder | `apps/afterwards/src/data/letters.ts` |
| `overdue()`, `clockRuns()` predicates | `apps/afterwards/src/data/model.ts` |
| `TIMELINE` data (days, quotes, paragraph refs) | `apps/afterwards/src/data/rulebook.ts` |
| Wiring in the UI | `apps/afterwards/src/Claims.tsx` |

## Deadline arithmetic

`deadline(start, days, now)` returns `{ elapsed, left, late, overdueBy, due }`.  
`elapsed = daysBetween(start, now)`, floored to 0 if `now < start`.  
`late = elapsed > days`.

## Letter structure

1. Title (bold): "Delay in settling a deceased customer claim: request for settlement with interest"
2. Addressee block + date
3. Submission date, days elapsed, claim amount
4. Word-for-word quote of `TIMELINE.deadlineQuote` with its paragraph reference
5. Word-for-word quote of `TIMELINE.interestQuote` with its paragraph reference
6. Three numbered requests: settle, provide written reasons, pay interest
7. Escalation path: grievance officer → RBI Ombudsman
8. Signature block

## Correctness Properties

Linked to test `"the delay letter is offered only for a submitted, unpaid claim more than 15 days old"` in `apps/afterwards/src/data/rulebook.test.ts`.
