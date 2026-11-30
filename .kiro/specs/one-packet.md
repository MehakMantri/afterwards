# Spec: One Packet

**Type:** Feature  
**Status:** Implemented

---

## Overview

For each institution, one "Download all" button merges the cover letter, all required filled forms, and the checklist into a single PDF in the order to hand them over. No separate download step per form is required.

---

## Requirements

1. **Download all button.** When a claim has more than one document, a "Everything in one file" row appears above the individual downloads, with a count and a "Download all" button.

2. **Order.** The merged PDF is: cover letter first, then each filled form in the order the rule lists them, then the checklist last. This is the order to hand over at the counter.

3. **Individual downloads still present.** The individual form download buttons remain. The packet is a convenience, not a replacement.

4. **Engine responsibility.** The `merge()` function in `engine/pdf.ts` joins PDFs page by page. The `<Downloads>` component in `engine/views.tsx` handles the UI and calls `merge` via the exported `packet()` helper. No app-level code assembles the bytes.

5. **Error handling.** If any individual PDF fails to generate (network error loading the template, pdf-lib error), the error is shown in the UI. The failed download does not crash the page.

6. **Busy state.** While any download is in progress, all download buttons are disabled. When the download finishes, they re-enable.

---

## Correctness properties (property-based, in `rulebook.test.ts`)

- For any fully answered claim, `formsFor(case, claim)` returns exactly the forms in `route(claim).forms` that are not filtered by the "heirs required" rule for Annex VIII.
- The packet's page count equals the sum of its parts: `merge([a, b, c]).pageCount === a.pageCount + b.pageCount + c.pageCount`.
- Forms appear in the order `route(claim).forms` gives them, not in insertion order.
- A form not required by the route never appears in the packet.

---

## Implementation notes

- `merge`: `engine/pdf.ts`.
- `packet`, `<Downloads>`, `fill`, `savePdf`, `slug`: `engine/views.tsx`.
- Wired in `apps/afterwards/src/Claims.tsx` and `apps/turning-18/src/Papers.tsx`.
