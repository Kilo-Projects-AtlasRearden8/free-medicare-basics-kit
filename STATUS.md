# STATUS — Free Medicare Basics Kit

## What was built

A free, fillable, printable Medicare basics kit for adults new to Medicare, published by Asdale Dynamics, LLC (education only, not insurance advice). No account, no install, no secrets.

Kit documents (HTML, each self-contained with embedded CSS; Markdown source alongside):

1. `enrollment-timeline.html` / `.md` — Medicare enrollment windows (IEP, GEP, AEP, Medicare Advantage Open Enrollment, Medigap Open Enrollment, SEP), personal deadline tracker, late-enrollment penalty warning, turning-65 checklist, key phone numbers.
2. `plan-comparison-worksheet.html` / `.md` — Original Medicare vs. Medicare Advantage vs. Part D vs. Medigap comparison table, personal-situation fields, three-column plan comparison, decision checklist, where to get real plan numbers.
3. `coverage-log.html` / `.md` — coverage snapshot, doctors/providers log, prescription drug log, claims and out-of-pocket cost tracker, quarterly cost summary, how to read MSN/EOB statements, records to keep.
4. `claim-appeal-templates.html` / `.md` — five levels of Original Medicare appeal, two fill-in appeal templates (Original Medicare redetermination; Medicare Advantage/Part D appeal), what to include, where to send appeals, deadline warning.

Also: `README.md` (with Usage section and copy-paste commands), `LICENSE` (MIT, Copyright (c) 2026 Asdale Dynamics, LLC), `package.json` (test script `node --test`, no dependencies), `test/kit.test.js` (41 offline assertions), `idea.md`, `STATUS.md`.

## How to run it

Open any HTML page directly in a browser — no build step, no internet required after download:

```bash
# open a kit page
open enrollment-timeline.html

# fill in the fields, then print to paper or PDF (Ctrl+P / Cmd+P)
# print styles hide buttons and keep filled answers

# run the offline test suite
npm test
```

Markdown `.md` files are the plain-text source versions of each page.

## Verification results

- `npm test` (Node.js built-in test runner, offline): **41/41 passing** — page existence, fillable fields (input/textarea/select), print CSS, education-only disclaimers, Asdale Dynamics, LLC credit, local links resolve to existing files, no stubs/TODOs/placeholders, 3000+ combined words across kit pages, README Usage section, exact LICENSE copyright line, no `.github/workflows`.
- No build step needed; kit is local-first HTML. No package dependencies installed or required.
- Not tested: printing to PDF depends on the user's browser; external links (Medicare.gov, ssa.gov, shiphelp.org) require internet.

## Known gaps

- Each page is standalone HTML; no shared stylesheet or combined index page by design (keeps pages printable individually).
- No automated PDF export — users print via browser (Ctrl+P/Cmd+P), as intended for a printable kit.
- Medicare rules, dates, and penalty amounts can change; kit states it is education only and points users to Medicare.gov / 1-800-MEDICARE for verification.
- No personal data, API keys, or secrets are stored anywhere in the project.
