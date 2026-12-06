# Agent instructions

## Purpose

This is a small, local Smart Campus room-availability checker. It filters rooms by capacity and
equipment, then checks whether the selected room can be booked for a time interval.

## Architecture

- `src/App.tsx` owns the React interface and its input state.
- `src/filter.ts` filters room records by capacity and equipment.
- `src/booking.ts` applies booking-time, blocked-room, and overlap rules.
- `src/rooms.ts` contains the room types and sample catalog.
- `src/rooms.test.ts` tests the filtering and booking rules with Vitest.
- `src/main.tsx` mounts the app; `index.html` is the Vite entry page.

## Setup

Use Node.js 20.19+ and npm. From `sis-05/project/`, run `npm ci` to install the exact versions in
`package-lock.json`. Do not copy `node_modules/` into a commit.

## Safe commands

Run these from `sis-05/project/`:

- `npm test` runs the automated unit tests.
- `npm run build` runs the TypeScript compiler and creates a Vite production build.
- `npm run dev -- --host 127.0.0.1` starts the local development server.

There is no standalone lint script. The build's `tsc` step is the configured type check.

## Coding conventions

Use TypeScript, ES modules, the existing React functional-component style, and the current
single-quoted formatting. Keep booking rules in `booking.ts` and filtering rules in `filter.ts`.
Prefer small changes and add focused tests for changed behavior.

## Test expectations

Run `npm test` and `npm run build` after code changes. Add a regression test for each fixed bug.
Do not claim a check passed unless its command was run successfully.

## Forbidden actions

- Never add, print, or commit secrets, credentials, API keys, or personal data.
- Never deploy or publish to production.
- Never run destructive commands (including recursive deletion, force pushes, or hard resets).
- Never change dependencies without explaining the need, reviewing the lockfile diff, and getting
  human approval.

Keep changes in the task scope. Do not merge a pull request; a human must review and approve it.
