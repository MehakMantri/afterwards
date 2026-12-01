# Requirements: Deadline Clock and Late-Bank Letter

> Written after the first implementation, as a record of what the code must keep doing.

## Overview

The RBI Directions give a bank 15 calendar days to settle after receiving all documents (paragraph 319), and require interest at Bank Rate + 4% per year for delays the bank caused (paragraph 321). When the deadline passes, the app offers one button that produces a letter to the branch manager.

## User Stories

**As a claimant** I want to see how many days remain on the 15-day clock so that I know when to expect payment.

**As a claimant** I want to see when the deadline has passed so that I know I can ask for interest.

**As a claimant** I want to download a letter to the branch manager when the deadline has passed so that I do not have to write one myself.

**As a claimant** I want the clock to pause when the bank asks for more documents so that I am not misled about the timeline.

## Acceptance Criteria (EARS format)

WHEN a claim has `status === 'submitted'` and a non-empty `submittedOn`, THE SYSTEM SHALL show a countdown of remaining days.

WHEN `daysBetween(submittedOn, now) > TIMELINE.days`, THE SYSTEM SHALL show the claim as overdue.

WHEN a claim is overdue, THE SYSTEM SHALL show a "Download the letter to the branch manager" button.

WHEN `status === 'query'`, THE SYSTEM SHALL pause the clock and explain that the 15 days count from when the bank has every document.

WHEN `status === 'paid'` or `'todo'`, THE SYSTEM SHALL NOT show the overdue letter button.

WHEN the letter is generated, THE SYSTEM SHALL include a word-for-word quote of `TIMELINE.deadlineQuote` and `TIMELINE.interestQuote`.

THE SYSTEM SHALL NOT hard-code the number 15 or any paragraph number in a component; all figures must come from `TIMELINE`.

## Correctness Properties

- `overdue(claim, now)` is `true` **if and only if** `status === 'submitted'` AND `submittedOn !== ''` AND `daysBetween(submittedOn, now) > TIMELINE.days`.
- `deadline(start, days, now).elapsed` is never negative.
- `TIMELINE.deadlineQuote` contains `"${TIMELINE.days} calendar days"`.
- `TIMELINE.interestQuote` contains `"Bank Rate + 4 per cent"`.
