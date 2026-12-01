# Design: Open Rulebook Page

## Implementation

`<Rulebook>` in `engine/views.tsx` takes: `title`, `intro`, `rules: Rule[]`, `say`, `formName`, optional `children`.

`conditions(rule, say)` maps each `when` entry to a plain sentence via `say`, falling back to raw JSON for unknown keys.

The sentinel rule (`when: {}`) is filtered before rendering: `rules.filter(r => Object.keys(r.when).length > 0)`.

Each card is a `<section className="card" id={"rule-" + rule.id}>`.

## Correctness Properties

Linked to test `"the rulebook page can word every condition of every rule"` in both apps' `rulebook.test.ts`. That test asserts no line in `conditions(r, say)` matches `/[{}"]/ ` — i.e. no raw JSON leaks through for a known condition key.

Also linked to `"rule ids are unique, so each rule appears on the rulebook page exactly once"`.
