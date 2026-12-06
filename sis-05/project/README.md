# Smart Campus Room Availability

A local React and TypeScript app for filtering sample campus rooms by capacity and equipment,
then checking whether a room is available for a requested time.

## Requirements and setup

Use Node.js 20.19+ and npm. From this directory:

```sh
npm ci
```

## Run and verify

```sh
npm test
npm run build
npm run dev -- --host 127.0.0.1
```

`npm run build` also runs the TypeScript compiler. There is no separate lint command.
The lockfile is committed; `npm ci` reproduces the dependency tree. `npm audit` currently reports
advisories in development tooling; see the SIS #05 risk register before changing dependencies.

Room data is sample-only and stored in `src/rooms.ts`. The app does not connect to a real campus
service or store personal information.
