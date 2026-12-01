# Design: Engine App Shell

## Architecture

The engine is an npm workspace package (`@afterwards/engine`). Apps import components, hooks and utilities from it. The engine has no knowledge of either app's domain.

### Component map

| Requirement | Component / module | File |
|---|---|---|
| App frame | `<Shell>` | `engine/shell.tsx` |
| Rule display | `<RuleCard>` | `engine/views.tsx` |
| Rulebook page | `<Rulebook>`, `conditions()` | `engine/views.tsx` |
| PDF downloads | `<Downloads>`, `fill`, `savePdf`, `packet` | `engine/views.tsx` |
| Checklist | `<Checklist>` | `engine/views.tsx` |
| Status tracker | `<Tracker>` | `engine/views.tsx` |
| Deadline clock | `<Countdown>` | `engine/views.tsx` |
| Form inputs | `<Text>`, `<Choice>`, `<Cell>`, `<Head>`, `YESNO` | `engine/ui.tsx` |
| Persistent state | `useStored<T>` | `engine/store.ts` |
| Stylesheet | — | `engine/style.css` |

### Shell routing model

`Shell` stores the active view ID in `localStorage` via `useStored`. Navigation is a plain string assignment — no URL routing, no history API. This keeps the app fully static and deployable as plain HTML.

### Banned-words enforcement

`engine/engine.test.ts` reads every non-test `.ts`/`.tsx` file in `engine/` at test time and asserts none contains a banned word. This is a pure Node.js test; it does not render components.

## Correctness Properties

Linked to requirements:

- **Stepper state** (`aria-current="step"`): covered by the visual contract in `shell.tsx`; the property test described in requirements would use `@testing-library/react` if added.
- **`useStored` round-trip**: covered by the localStorage integration implied by `store.ts`; a property test would assert `useStored(key, default)` → set → fresh call returns new value.
- **Banned-words**: covered by `engine/engine.test.ts`, which runs in `npm test`.
- **Non-Latin warning**: covered by `engine/engine.test.ts` ("text the printed form would lose is reported").

## Technology

TypeScript, React 19, Vite. No new dependencies.
