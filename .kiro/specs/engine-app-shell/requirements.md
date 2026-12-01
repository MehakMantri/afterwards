# Requirements: Engine App Shell

> Written after the first implementation, as a record of what the code must keep doing.

## Overview

Move everything not specific to any life event from the apps into `engine/`, so a new app can be built from data and copy alone — no screen code, no layout, no state management.

## User Stories

**As an app author** I want to mount a single `<Shell>` component so that I get a complete app frame (header, navigation, erase-my-data) without writing any layout code.

**As an app author** I want to pass ordered steps and optional extra pages to `<Shell>` so that the step navigator and routing are handled for me.

**As a user** I want to see my current step highlighted in the stepper so that I always know where I am.

**As a user** I want an inline warning when I type non-Latin characters so that I know the PDF form will not carry them.

## Acceptance Criteria (EARS format)

WHEN an app mounts `<Shell>` with N steps, THE SYSTEM SHALL render a step navigator showing all N steps.

WHEN the current view matches `steps[i].id`, THE SYSTEM SHALL mark button `i` as `aria-current="step"`.

WHEN the user is on step 0 and presses Back, THE SYSTEM SHALL navigate to the home page.

WHEN the user is on step `i > 0` and presses Back, THE SYSTEM SHALL navigate to step `i-1`.

WHEN the user is on the last step, THE SYSTEM SHALL NOT render a Continue button.

WHEN `useStored` is called with a key and no prior value exists in localStorage, THE SYSTEM SHALL return the supplied default.

WHEN a `<Text>` input value contains characters outside Latin-1, THE SYSTEM SHALL display an inline warning below that field.

WHEN the engine source (non-test files) contains any of the banned words (bank, RBI, SEBI, AMFI, annex, nominee, heir, deceased, death, claim, claimant, mutual, folio, guardian, minor), THE SYSTEM SHALL fail the test suite.

## Non-functional Requirements

- No new dependencies beyond what `engine/` already uses.
- Both apps must look and behave exactly as before.
- All 31 existing tests must pass.
