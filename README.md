# Abinatu Ventures — Loan Management

A responsive loan-management dashboard built with Next.js, React, TypeScript, and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard. Use `npm run build` to create a production build and `npm start` to serve it.

## Dashboard features

- Portfolio summary, performance chart, and loan-status distribution
- Upcoming repayments and recent activity
- Searchable, status-filtered loan table
- New-loan form with pending status and immediate table update
- Responsive sidebar, notification popover, and mobile layout

The current dashboard uses sample data and keeps new loans in browser memory. Connect it to an authenticated API and persistent database before using it for real borrower or loan records.

## Brand mark

The dashboard currently uses an inline placeholder mark in the `Logo` component in `app/page.tsx`. The supplied logo image was not present among the project files; add it to `public/` and replace that component’s inline SVG when the asset is available.
