# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Project

A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
the tests are in `src/booking.test.ts`.

Use one fictional room and invented bookings only; do not use real campus, timetable, student or personal data.

## Acceptance contract

- AC1 Reject start ≥ end and requests in the past.
- AC2 Enforce the maximum allowed duration (120 minutes).
- AC3 Reject a blocked room.
- AC4 Reject overlaps; allow requests that only touch a booking at an endpoint.
- AC5 Return Available / Unavailable without changing booking data.
- AC6 Preserve clear UI feedback on desktop and mobile.

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Tests: `npx vitest run`
- Build: `npm run build`

## You may

- Edit any file in the project.
- Do not add a login, database, or persistent booking service.
- Never add or commit secrets, credentials, or passwords.

## Before you finish

- Make sure the page still loads.
- Run `npx vitest run` and `npm run build`; both must pass before proposing acceptance.
- Tests must pass before proposing a change as done.
- Do not deploy or publish to an external production service.
