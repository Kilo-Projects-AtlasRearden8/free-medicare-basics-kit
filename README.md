# Free Medicare Basics Kit

A free, fillable, printable kit for adults new to Medicare — enrollment timeline, plan-comparison worksheet, coverage log, and claim-appeal templates. No account required. Education only, not insurance advice.

Published by **Asdale Dynamics, LLC** (Indiana, formed Oct 2026) — beginner-friendly AI education, books, guides, and practical tools. See [dylanasdale.github.io](https://dylanasdale.github.io).

## What's inside

| Document | What it helps with |
|---|---|
| `enrollment-timeline.html` | Medicare enrollment windows (IEP, GEP, AEP, MA-OEP, Medigap OEP) and a personal deadline tracker |
| `plan-comparison-worksheet.html` | Side-by-side comparison of Original Medicare vs. Medicare Advantage vs. Part D vs. Medigap |
| `coverage-log.html` | Track doctors, prescriptions, claims, and out-of-pocket costs in one place |
| `claim-appeal-templates.html` | Fill-in templates for Medicare claim appeals and grievances |

Markdown source versions of each document live alongside the HTML files.

## Usage

Open any kit page directly in your browser — no install, no account, no internet needed after download:

```bash
# 1. Download or clone this folder, then open a kit page
open enrollment-timeline.html

# 2. Fill in the form fields in your browser, then print (Ctrl+P / Cmd+P) to paper or PDF
#    Print styles hide buttons and keep your filled answers on the page.

# 3. Run the offline test suite
npm test
```

If you prefer plain text, read the matching `.md` source files instead.

## Who this is for

Adults turning 65, people newly eligible for Medicare, and caregivers helping them enroll. Especially useful if you want to avoid missing enrollment deadlines or paying someone to fill out paperwork you can do yourself.

## Education only — not insurance advice

This kit is educational information only. It is not insurance advice, medical advice, or a substitute for counsel from a licensed insurance professional or SHIP counselor. Medicare rules change. Always verify deadlines, penalties, and coverage details at [Medicare.gov](https://www.medicare.gov) or by calling 1-800-MEDICARE (1-800-633-4227). Asdale Dynamics, LLC is not affiliated with the U.S. government or the Medicare program.

## Credit

Created and published by **Asdale Dynamics, LLC** (Dylan Asdale, founder — registered nurse turned AI author). Learn more at [dylanasdale.github.io](https://dylanasdale.github.io).

## License

[MIT License](LICENSE) — Copyright (c) 2026 Asdale Dynamics, LLC.

## Tests

This kit includes an offline test suite (Node.js built-in test runner, no dependencies):

```bash
npm test
```

## Privacy

No data leaves your computer. The HTML forms submit nowhere — they are local-first, printable worksheets. No secrets, API keys, or personal data are stored in this project.
