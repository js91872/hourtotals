# WorkTimeCheck

Production source for **WorkTimeCheck.com**, a fast U.S.-focused time and work-hours calculator site.

## Launch routes

- Time/work-hours experience on the homepage
- Time Card Calculator
- Clock Out Time Calculator
- Hours & Minutes Calculator
- Decimal Time Calculator
- Biweekly Time Card Calculator

## Local development

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

All calculations are client-side. No database or account is required.

The former weekly calculator aliases (`/hours-calculator`, `/work-hours-calculator`, `/time-clock-calculator`, and `/time-card-calculator-with-lunch`) return HTTP 301 to `/time-card-calculator`. The weekly calculator accepts manually entered times and does not record live punches.
