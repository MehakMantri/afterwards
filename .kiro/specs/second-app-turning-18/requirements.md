# Requirements: Second App — Turning 18

> Written after the first implementation, as a record of what the code must keep doing.

## Overview

A second app on the same engine helps someone in India who has just turned 18 move investments and accounts opened for them as a child into their own name. It adds no screen code beyond what the engine's app interface requires.

## User Stories

**As a young adult with a minor mutual fund folio** I want to know exactly what to send to the fund house so that my folio is unfrozen and I can invest again.

**As a young adult with a childhood bank account** I want a letter to the branch that quotes the rule requiring fresh operating instructions so that the bank cannot refuse.

**As a young adult with a demat account** I want to know to ask my depository participant so that I am not misled by rules I cannot verify.

## Acceptance Criteria (EARS format)

WHEN a fund folio is fully answered, THE SYSTEM SHALL show Form MAM as the required form.

WHEN the guardian on the folio cannot sign, THE SYSTEM SHALL also show Annexure 1.

WHEN a SIP is running on a folio, THE SYSTEM SHALL add exactly one document (a fresh instruction) and SHALL NOT change the forms.

WHEN the user's date of birth shows they are under 18, THE SYSTEM SHALL show a message and SHALL NOT show forms.

WHEN a bank account item is fully answered, THE SYSTEM SHALL generate a letter citing RBI Directions paragraph 188.

WHEN a demat account item is fully answered, THE SYSTEM SHALL show a checklist entry asking the user to contact their depository participant.

WHEN any fully answered account is evaluated, THE SYSTEM SHALL match exactly one rule in the rulebook, never the sentinel.

THE SYSTEM SHALL say that Form MAM is AMFI's best-practice format and that a fund house may use its own copy.

## Non-functional Requirements

- No app-level screen code beyond what `<Shell>` requires.
- All property tests must pass.
- Co-deployed: builds into `apps/afterwards/dist/turning-18/`.

## Correctness Properties

- Every combination of `kind × guardian × sip × operated` reaches exactly one non-sentinel rule.
- A fund folio always produces Form MAM as `forms[0]`.
- A running SIP adds exactly one document to the non-SIP list; forms are unchanged.
- `age(dob, on)` returns `undefined` for a malformed dob.
- `age('2008-10-27', '2026-10-26')` returns 17; `age('2008-10-27', '2026-10-27')` returns 18.
