# Requirements: One Packet

> Written after the first implementation, as a record of what the code must keep doing.

## Overview

For each institution, one "Download all" button merges the cover letter, all required filled forms, and the checklist into a single PDF in the order to hand them over.

## User Stories

**As a claimant** I want to download all my papers for one bank as one file so that I only print once and can't miss a page.

**As a claimant** I want the merged file to be in the order I hand documents over so that I don't have to sort them at the branch.

## Acceptance Criteria (EARS format)

WHEN a claim has more than one document, THE SYSTEM SHALL show a "Download all" row above the individual downloads.

WHEN the user downloads the packet, THE SYSTEM SHALL produce: cover letter first, then each form in the order the rule lists them, then the checklist last.

WHEN the user downloads the packet, THE SYSTEM SHALL NOT include any form the route does not require.

WHEN a PDF fails to generate, THE SYSTEM SHALL show an error message and SHALL NOT crash the page.

WHEN a download is in progress, THE SYSTEM SHALL disable all download buttons until it completes.

THE SYSTEM SHALL continue to show individual download buttons alongside the packet button.

## Correctness Properties

- The packet's page count equals the sum of its parts.
- Forms appear in the order `route(claim).forms` gives them.
- A form not in `route(claim).forms` never appears in the packet.
