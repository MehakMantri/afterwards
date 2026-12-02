# Afterwards

Free, private help with official paperwork at two moments in life, for India.

- **Afterwards:** a family claims a relative's bank accounts after a death.
- **Turning 18:** a young adult moves investments and accounts opened for them as a child into their own name.

Both answer the same question: which official form does this institution have to accept from me, and can someone fill it in? Both run on one small engine, in the browser, with no server.

Built for Kiroween 2026 (Skeleton Crew): one skeleton, two apps.

Try it: [afterwards.vercel.app](https://afterwards.vercel.app) and [afterwards.vercel.app/turning-18](https://afterwards.vercel.app/turning-18/)

## What each app does

| | Afterwards | Turning 18 |
|---|---|---|
| You answer | Nominee, Will, dispute and amount, per bank | Fund house, bank or demat account; who can attest; any SIP running |
| It decides | Which of five routes the RBI rules give you | What each account needs to move into your name |
| It fills | RBI claim forms, Annex V to IX | AMFI Form MAM and Annexure 1 |
| It writes | Cover letter, checklist, and a letter if the bank misses its 15-day deadline | Cover letter, checklist, and a letter to the bank branch |
| Sources | RBI (Commercial Banks - Responsible Business Conduct) Directions, 2025, paragraphs 282 to 323 | SEBI circular of 24 Dec 2019, AMFI Best Practices Circular 86/2020-21, RBI Directions paragraph 188 |

In both apps:

- Every rule shows the paragraph it comes from, with a link and the date it was last checked.
- The whole rulebook is one public page inside the app.
- Where no official text could be read, there is no rule. The app says so instead of guessing.
- Everything you type stays in your browser. There is no account, no server and no AI at runtime.
- All papers for one institution download as a single file, in the order to hand them over.

## The skeleton

`engine/` knows nothing about banks, deaths, funds or birthdays. A test fails if such a word appears in its source. It provides:

| Part | File |
|---|---|
| Rule evaluator: first matching rule wins, every rule must carry a source | `engine/rules.ts` |
| PDF filler: writes text, ticks and boxed characters onto official pages at fixed coordinates; letters; merging | `engine/pdf.ts` |
| Deadline arithmetic in calendar days | `engine/clock.ts` |
| App frame: header, steps, navigation, erase-my-data | `engine/shell.tsx` |
| Shared screens: rule card, rulebook page, downloads, checklist, tracker, countdown | `engine/views.tsx` |
| Form inputs, formatting, local storage | `engine/ui.tsx`, `engine/format.ts`, `engine/store.ts` |
| The look | `engine/style.css` |

An app supplies data and wording:

| An app supplies | Afterwards | Turning 18 |
|---|---|---|
| Rulebook, with sources | `apps/afterwards/src/data/rulebook.ts` | `apps/turning-18/src/data/rulebook.ts` |
| Field maps for the official PDFs | `apps/afterwards/src/data/forms.ts` | `apps/turning-18/src/data/forms.ts` |
| Data model and example case | `.../data/model.ts` | `.../data/model.ts` |
| Letters | `.../data/letters.ts` | `.../data/letters.ts` |
| Its question screens and home page | `apps/afterwards/src/*.tsx` | `apps/turning-18/src/*.tsx` |

To add a third life event: write a rulebook where each rule cites its source, map the official PDFs, and write the question screens with the engine's inputs.

## Run it

```
npm install
npm run dev        # Afterwards, http://localhost:5173
npm run dev:18     # Turning 18
npm test           # 31 checks, including property-based tests on both rulebooks
npm run samples    # fills every form with example data into samples/, to check by eye
npm run build      # both apps into apps/afterwards/dist; Turning 18 is served at /turning-18/
```

## Known limits

- The RBI claim forms are filled onto one bank's print of the forms, which carries that bank's logo and the earlier labels (Annex I-A to I-E). The wording of the forms is the same. Replacing it with the RBI's own files is the next job.
- Afterwards covers bank deposits only. Turning 18 covers mutual funds, bank accounts and (as a checklist only) CDSL demat accounts.
- Co-operative banks follow their own RBI Directions. Their limit is cited from the Directions as first issued in September 2025.
- Forms are filled in English letters only. The app warns when a field uses another script.
- No lawyer or chartered accountant has reviewed the output yet.
- The live site counts page views with Vercel Web Analytics (cookieless, no personal data). Nothing you type into the app is sent; it stays in your browser.

## How it was built

The first working version (the engine, Afterwards and Turning 18) was written on 14 and 15 November 2026 with another AI coding assistant; the commit history shows it. Everything in `.kiro/` was then done in Kiro: reviewing the steering files against the code, the four hooks, the rulebook-auditor agent and its check of every rule against the live RBI pages, the map-official-form skill, and the specs. The specs for features that already existed were written after the code, as a record of what they must keep doing.

## Built with Kiro

The `.kiro/` directory holds the full record of how Kiro was used on this project.

### Steering — `.kiro/steering/`

Four always-on files that every Kiro session loads:

| File | What it does |
|---|---|
| [`steering/product.md`](.kiro/steering/product.md) | The rules that never bend: rulebook decides, every rule cites a source, no AI at runtime, nothing leaves the browser |
| [`steering/structure.md`](.kiro/steering/structure.md) | Where code lives: what belongs in `engine/` vs an app, what a rulebook module must export |
| [`steering/tech.md`](.kiro/steering/tech.md) | Stack (npm workspaces, Vite, React, TypeScript, pdf-lib, Vitest), commands, no-new-dependency rule |
| [`steering/rulebook.md`](.kiro/steering/rulebook.md) | Active only on `rulebook.ts` and `rulebook.test.ts` files: source-citation requirements, threshold format, coverage rule |

### Specs — `.kiro/specs/`

Specs written after the first implementation, to record requirements and correctness properties, and to serve as the target for future work:

| Spec | What it covers |
|---|---|
| [`specs/engine-app-shell/`](.kiro/specs/engine-app-shell/) | All shared engine components: Shell, RuleCard, Rulebook, Downloads, Checklist, Tracker, Countdown, form inputs, useStored, the banned-words test |
| [`specs/rulebook-page/`](.kiro/specs/rulebook-page/) | The open rulebook page: one card per rule, every condition worded, no card without a source link |
| [`specs/late-bank-letter/`](.kiro/specs/late-bank-letter/) | Deadline countdown and the late-bank letter: 15-day clock, interest calculation, all figures from the rulebook |
| [`specs/one-packet/`](.kiro/specs/one-packet/) | The merged download: letter + forms + checklist in one file, page count equals sum of parts |
| [`specs/second-app-turning-18/`](.kiro/specs/second-app-turning-18/) | The Turning 18 app: mutual fund forms, bank letter, demat checklist, age check, all property tests |
| [`specs/bugfix-non-latin-warning/`](.kiro/specs/bugfix-non-latin-warning/) | Non-Latin script warning: field-level and download-level, no silent data loss, no new font |
| [`specs/unbranded-forms/`](.kiro/specs/unbranded-forms/) | **Not yet implemented.** Replace the branded RBI PDF with the RBI's own five files, one per annex, with remapped coordinates and a bounds test |

### Hooks — `.kiro/hooks/`

Four hooks that fire automatically during agent work:

| Hook | Trigger | Action |
|---|---|---|
| [`hooks/test-after-task.json`](.kiro/hooks/test-after-task.json) | Any spec task completes | `npm test` |
| [`hooks/test-on-rulebook-change.json`](.kiro/hooks/test-on-rulebook-change.json) | Agent saves any `rulebook*.ts` | `npm test` |
| [`hooks/auditor-reminder.json`](.kiro/hooks/auditor-reminder.json) | Agent saves any `rulebook*.ts` | Reminds the agent to run the rulebook-auditor before committing |
| [`hooks/samples-on-forms-change.json`](.kiro/hooks/samples-on-forms-change.json) | Agent saves any `forms.ts` | `npm run samples` so form coordinates can be checked by eye |

### Agent — `.kiro/agents/`

| Agent | What it does |
|---|---|
| [`agents/rulebook-auditor.md`](.kiro/agents/rulebook-auditor.md) | Audits any `rulebook.ts`: refuses a rule without a source URL, paragraph, and date; checks rule coverage (every answer combination reaches exactly one rule); verifies thresholds are integers; fetches source URLs and checks that the paragraph says what the rule claims |

### Skill — `.kiro/skills/`

| Skill | What it records |
|---|---|
| [`skills/map-official-form/SKILL.md`](.kiro/skills/map-official-form/SKILL.md) | How to map a flat official PDF to a `FormDef`: finding coordinates, width and shrink-to-fit, boxed character fields, what to leave blank, generating and checking samples, and the mistakes made the first time |

### MCP — `.kiro/settings/`

| File | What it does |
|---|---|
| [`settings/mcp.json`](.kiro/settings/mcp.json) | Enables the `mcp-server-fetch` tool, used by the rulebook-auditor to fetch source URLs and verify paragraph text against rule explanations |

## Not legal or financial advice

These apps prepare standard forms from your answers. They say so when a case needs a lawyer. Check every form before you sign it.

## Licence

MIT
