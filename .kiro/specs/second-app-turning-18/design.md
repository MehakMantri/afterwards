# Design: Second App — Turning 18

## Architecture

Identical to Afterwards: an app supplies `rulebook.ts`, `forms.ts`, `model.ts`, `letters.ts`, and screen components. The engine supplies everything else.

## Rulebook structure

Three kinds: `fund`, `bank`, `demat`. Condition keys: `kind`, `guardian` (yes/no), `sip` (yes/no), `operated` (guardian/self).

Rule coverage (8 non-sentinel rules):
- `fund-guardian` (no SIP), `fund-guardian-sip` (with SIP)
- `fund-banker` (no SIP), `fund-banker-sip` (with SIP)
- `bank-guardian`, `bank-self`
- `demat`
- `unknown` (sentinel, `when: {}`)

## Form MAM layout

Two pages. Page 1: fund name, personal details (DOB in boxes), PAN in boxes, guardian name and relation ticks, up to 9 folios, mobile, email, address, PIN in boxes, bank details including IFSC in boxes and account type ticks. Page 2: occupation ticks, birth details, attestation method ticks, place and date of signing.

Coordinates derived from the AMFI-published PDF using the procedure in `.kiro/skills/map-official-form/SKILL.md`.

## Age check

`age(dob, on)` computes whole years. If `on.slice(5) < dob.slice(5)`, subtract 1 (birthday not yet reached). Returns `undefined` for a malformed dob.

## Correctness Properties

Linked to all tests in `apps/turning-18/src/data/rulebook.test.ts`.
