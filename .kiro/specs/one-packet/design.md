# Design: One Packet

## Implementation

`merge(files: Uint8Array[], title: string): Promise<Uint8Array>` in `engine/pdf.ts` copies pages from each source document into a new PDFDocument in order.

`packet(docs: Doc[], title: string)` in `engine/views.tsx` calls `Promise.all(docs.map(d => d.make()))` then passes the results to `merge`.

`<Downloads>` renders the "Everything in one file" row when `docs.length > 1`, using the `packet` helper.

Busy state: a single `busy` string holds the ID of the in-progress download, or `''`. All buttons are `disabled={busy !== ''}`.

Error state: a single `error` string; set on catch, cleared on each new attempt. Rendered below the list with `role="alert"`.

## Correctness Properties

Linked to test `"a merged file has every page of its parts, in order"` in `engine/engine.test.ts`.

Also linked to test `"the packet lists exactly the forms the route requires, in the order the rule gives them"` in `apps/afterwards/src/data/rulebook.test.ts`.
