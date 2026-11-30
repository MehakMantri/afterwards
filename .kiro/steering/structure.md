# Structure

- `engine/` knows nothing about any life event. It takes rulebooks, form maps and wording as data and
  runs them. No institution names, form names or life-event words in engine source: a test enforces it.
- `engine/` holds: rule evaluator, PDF filler, deadline arithmetic, the app frame, the shared screens
  (rule card, rulebook page, downloads, checklist, tracker, countdown), form inputs and the stylesheet.
- `apps/<name>/` holds one life event: `src/data/rulebook.ts` (a TypeScript module that exports
  a `Rule[]` array plus a `say()` helper; constructor functions that build similar rules are fine,
  but nothing outside the module may choose a form or threshold), `src/data/forms.ts` (field maps,
  typed as `FormDef`), `src/data/model.ts`, `src/data/letters.ts`, the official PDFs under
  `public/forms/`, and screen components that compose engine primitives with the life-event's own
  questions, wording and flow.
- A feature belongs in the engine if both apps need it; otherwise in the app.
- Tests sit next to the file they test: `thing.ts`, `thing.test.ts`.
- `apps/turning-18` builds into `apps/afterwards/dist/turning-18`, so one deployment serves both.
