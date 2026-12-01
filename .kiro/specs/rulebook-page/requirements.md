# Requirements: Open Rulebook Page

> Written after the first implementation, as a record of what the code must keep doing.

## Overview

Every app exposes a page that shows its entire rulebook in plain view. All wording is derived from the rulebook data — no copy is written separately for the page.

## User Stories

**As a user** I want to read all the rules the app knows so that I can verify it is not making things up.

**As a judge or auditor** I want to see each rule's source paragraph and a link to the official document so that I can check the rule myself.

**As a developer** I want the rulebook page to update automatically when a rule changes so that the page cannot drift from the app's behaviour.

## Acceptance Criteria (EARS format)

WHEN the rulebook page renders, THE SYSTEM SHALL show one card for every rule in `RULEBOOK` that has at least one condition.

WHEN the rulebook page renders, THE SYSTEM SHALL NOT show a card for the sentinel rule (the one with `when: {}`).

WHEN a rule card renders, THE SYSTEM SHALL include the rule's source URL as a link and the `checked` date.

WHEN the `say` function cannot word a condition key, THE SYSTEM SHALL show the raw `key: value` JSON rather than omitting the condition.

WHEN the rulebook page renders on a phone-width screen, THE SYSTEM SHALL display all cards in a single column with no horizontal overflow.

WHEN a rule card is rendered, THE SYSTEM SHALL give it the HTML id `rule-<id>` for direct linking.

## Non-functional Requirements

- No copy on the rulebook page is written outside the rulebook data files.
