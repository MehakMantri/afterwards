# Tasks: Unbranded Official Forms

- [ ] 1. Download the five RBI annex PDFs by hand into `apps/afterwards/public/forms/` (see `SUBMISSION-CHECKLIST.md` section 2 for the URLs)
- [ ] 2. Confirm each file opens and shows the correct form
- [ ] 3. Determine page counts for each PDF
- [ ] 4. Update each `FormDef` in `apps/afterwards/src/data/forms.ts` to name its own template file
- [ ] 5. Remap all `Mark` coordinates for Annex V using `npm run samples` and eye-checking against the skill procedure
- [ ] 6. Remap Annex VI coordinates
- [ ] 7. Remap Annex VII coordinates
- [ ] 8. Remap Annex VIII coordinates
- [ ] 9. Remap Annex IX coordinates
- [ ] 10. Update form titles to show both labels ("Annex V (earlier Annex I-A)")
- [ ] 11. Add a bounds test to `apps/afterwards/src/data/rulebook.test.ts`
- [ ] 12. Run `npm test` and `npm run samples`; check every sample page by eye
- [ ] 13. Remove `rbi-annex-1.pdf`
