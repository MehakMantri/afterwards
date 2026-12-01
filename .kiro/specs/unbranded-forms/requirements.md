# Requirements: Unbranded Official Forms

**Status: Not yet implemented.** The five RBI PDF files need to be downloaded by hand first (see `SUBMISSION-CHECKLIST.md` section 2).

## Overview

Replace `apps/afterwards/public/forms/rbi-annex-1.pdf` (one bank's branded print) with the RBI's own five files, one per annex (Annex V to IX). Remap all field coordinates to the new files and add a bounds test.

## User Stories

**As a claimant** I want to download forms that carry no bank's logo so that the form looks official and neutral at the branch counter.

**As a developer** I want each form to have its own template file so that a change to one annex does not risk breaking the others.

## Acceptance Criteria (EARS format)

WHEN the app fills a claim form, THE SYSTEM SHALL use a template file from the RBI's own published PDFs, not a branded bank print.

WHEN the forms are filled with example data, THE SYSTEM SHALL show both labels: "Annex V (earlier Annex I-A)" so users can match it to an older branch print.

WHEN `npm run samples` runs, THE SYSTEM SHALL produce one PDF per annex with no errors and each file larger than 1000 bytes.

WHEN a mark is drawn on a form page, THE SYSTEM SHALL place it within the page bounds (x ≥ 0, y ≥ 0, x ≤ pageWidth, y ≤ pageHeight).

WHEN the new forms are confirmed working, THE SYSTEM SHALL remove `rbi-annex-1.pdf`.

WHEN all tests pass with the new files, THE SYSTEM SHALL keep all 31 existing tests passing.

## Notes

Use the `.kiro/skills/map-official-form/SKILL.md` procedure throughout. The `samples-on-forms-change` hook fires automatically when `forms.ts` is saved.
