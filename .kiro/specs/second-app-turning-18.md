# Spec: Second App — Turning 18

**Type:** Feature  
**Status:** Implemented

---

## Overview

Build `apps/turning-18` on the engine shell. It helps someone in India who has just turned 18 move investments and accounts opened for them as a child into their own name. It adds no screen code beyond what the engine's app interface requires. Where the engine was missing something this app needed, the engine was changed so both apps use it.

---

## Scope

**In scope:**

1. **Mutual funds (filled forms).** Source: SEBI circular SEBI/HO/IMD/DF3/CIR/P/2019/166 (24 Dec 2019), paragraph 1(b) and 1(c); AMFI Best Practices Circular 86/2020-21, paragraphs 3.1 to 3.5. On majority the folio freezes and all standing instructions stop. The user submits Form MAM with their KYC and new bank details; signature attested by parent/guardian or, if unavailable, by their bank manager (Annexure 1). One form per fund house; up to nine folios per form.

2. **Bank accounts (letter, not a form).** Source: RBI (Commercial Banks - Responsible Business Conduct) Directions, 2025, paragraph 188. On majority the bank obtains fresh operating instructions and a specimen signature; if the guardian operated the account, it also confirms the balance. Banks have no common form; a generated letter cites the paragraph and says the bank may have its own form.

3. **Demat accounts (checklist only).** Source: CDSL investor FAQ (2023), question 14. The procedure differs by depository participant; the app says so rather than guessing.

**Out of scope:** PPF, Sukanya Samriddhi, post office accounts, PAN/Aadhaar updates — no official text could be confirmed for these; the rulebook steering forbids rules without a source.

---

## Requirements

1. **Built on the engine shell.** `App.tsx` uses `<Shell>` from the engine. The step components (`Accounts`, `Details`, `Papers`) are the only app-defined screens.

2. **Rulebook structure.** `src/data/rulebook.ts` exports `RULEBOOK: Rule[]`, a `say` function, and `ORDER` (pre-steps for mutual funds). Every rule cites an official URL, paragraph, date and checked date.

3. **Form MAM filled.** `apps/turning-18/public/forms/amfi-form-mam.pdf` is the AMFI-published file. `FormDef` for MAM covers both pages. Signatures, nomination, tax and income declarations are left blank intentionally.

4. **Annexure 1 filled.** `apps/turning-18/public/forms/amfi-annexure-1.pdf` is the AMFI-published file. The bank-manager signature and stamp fields are left blank.

5. **One form per fund house.** A fund item has a name (the fund house) and up to nine folio numbers. `pdfData` fills the folio table.

6. **Age check.** If the user's date of birth is set and they are under 18, the app says so and does not show forms.

7. **Property tests.** Every combination of condition values reaches exactly one rule, never the sentinel. A fund folio always gets Form MAM. The Annexure 1 appears if and only if the guardian cannot sign. A running SIP adds exactly one document and no form change.

8. **Disclaimer.** The app says: Form MAM is AMFI's best-practice format; a fund house may have its own copy; this is not legal or financial advice.

9. **Cross-link.** The home page of each app links to the other.

10. **Co-deployment.** `apps/turning-18` builds into `apps/afterwards/dist/turning-18/`. One deployment serves both.

---

## Correctness properties

- `every fully answered account reaches exactly one real rule, never the fallback` — property test over all `kind × guardian × sip × operated` combinations.
- `a fund folio always gets Form MAM` — property test.
- `a running SIP adds exactly one document and changes no forms` — property test.
- `bank and demat accounts never get a fund form` — property test.
- `age(dob, on)` returns `undefined` for a malformed dob, and turns 18 on the birthday, not before — unit tests.

---

## Implementation notes

- Rulebook: `apps/turning-18/src/data/rulebook.ts`.
- Forms: `apps/turning-18/src/data/forms.ts` (MAM and A1).
- Model, letters: `apps/turning-18/src/data/model.ts`, `letters.ts`.
- Screens: `Accounts.tsx`, `Details.tsx`, `Papers.tsx`, `Landing.tsx`, `App.tsx`.
- Tests: `apps/turning-18/src/data/rulebook.test.ts`.
