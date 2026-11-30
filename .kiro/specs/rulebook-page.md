# Spec: Open Rulebook Page

**Type:** Feature  
**Status:** Implemented

---

## Overview

Every app exposes a page that shows its entire rulebook in plain view: one card per rule, all wording derived directly from the rulebook data. If a rule changes, the page changes automatically.

---

## Requirements

1. The engine exports a `<Rulebook>` component. It takes: a title, an intro node, the `Rule[]` array, a `say` function that turns a condition key+value into a plain sentence, a `formName` function, and optional children rendered after the last rule card.

2. Each rule card shows: a "Rule N of M" label, the rule's title, its conditions in plain words (one bullet per condition), the explanation, the lawyer warning if present, the forms (as chips using `formName`), the documents, and the source (title, paragraph, link, checked date).

3. The sentinel rule (the one with `when: {}`) is excluded from the count and from the page. It is a fallback, not a rule about the world.

4. If the `say` function cannot word a condition key, the raw `key: value` JSON is shown instead of hiding the condition. No condition is silently dropped.

5. The page is reachable from the app's home page and from every route card ("See every rule" button).

6. The page is readable on a phone: all cards are in a single column, no horizontal overflow.

7. Each rule card has an `id` anchor (`rule-<id>`) so it can be linked directly.

---

## Correctness properties

- Every rule in `RULEBOOK` with at least one condition appears exactly once on the page.
- No card renders without a source link (`href` matching the rule's `source.url`) and a checked date.
- The plain-words condition list covers every key in the rule's `when` — no key is omitted.
- A key the `say` function returns `undefined` for appears as raw JSON, not as an empty string or missing bullet.

---

## Implementation notes

- Implemented in `engine/views.tsx` as `<Rulebook>` and the `conditions()` helper.
- Both apps mount it via their `Rules` component in `App.tsx`.
- The `say` function and `formName` function are defined in each app's `src/data/rulebook.ts` and `src/data/forms.ts`.
