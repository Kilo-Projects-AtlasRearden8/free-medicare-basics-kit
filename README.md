# Free Medicare Basics Kit

A free, fillable, printable kit for adults new to Medicare — enrollment timeline, plan-comparison worksheet, coverage log, and claim-appeal templates. No account required. Education only, not insurance advice.

Published by **Asdale Dynamics, LLC** (Indiana, formed Oct 2026) — beginner-friendly books, guides, and practical tools. Learn more at [dylanasdale.github.io](https://dylanasdale.github.io).

## What this kit does

Medicare paperwork can feel overwhelming, and it's easy to miss a deadline or end up paying someone to fill out forms you can do yourself. This kit gives you one place to write down your key dates, compare your coverage options, track your doctors and prescriptions, and appeal a denied claim — all on paper you can print at home, with no account and nothing to install.

Each page works by itself. Open it in your browser, type in your answers, and print. Or read the plain-text Markdown version if you prefer.

## What's inside

| Document | What it helps with |
|---|---|
| `enrollment-timeline.html` | Medicare enrollment windows (IEP, GEP, AEP, MA-OEP, Medigap OEP) and a personal deadline tracker |
| `plan-comparison-worksheet.html` | Side-by-side comparison of Original Medicare vs. Medicare Advantage vs. Part D vs. Medigap |
| `coverage-log.html` | Track doctors, prescriptions, claims, and out-of-pocket costs in one place |
| `claim-appeal-templates.html` | Fill-in templates for Medicare claim appeals and grievances |

Markdown source versions of each document live alongside the HTML files.

## Usage

You don't need to install anything or create an account. Just open a page and fill it in.

```bash
# 1. Open any kit page in your browser
open enrollment-timeline.html

# 2. Type in your answers directly in the browser form

# 3. Print to paper or PDF (Ctrl+P on Windows, Cmd+P on Mac)
#    Print styles hide the buttons so only your filled answers show on the page.

# 4. Keep the printed page with your important papers

# 5. Run the offline test suite (optional, verifies the kit files are intact)
npm test
```

If you'd rather read plain text, open the matching `.md` file instead of the HTML.

## Who this is for

Adults turning 65, people newly eligible for Medicare, and caregivers helping them enroll. Especially useful if you want to avoid missing enrollment deadlines or paying someone to fill out paperwork you can do yourself.

## Education only — not insurance advice

This kit is educational information only. It is not insurance advice, medical advice, or a substitute for counsel from a licensed insurance professional or a SHIP counselor. Medicare rules change. Always verify deadlines, penalties, and coverage details at [Medicare.gov](https://www.medicare.gov) or by calling 1-800-MEDICARE (1-800-633-4227). Asdale Dynamics, LLC is not affiliated with the U.S. government or the Medicare program.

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
