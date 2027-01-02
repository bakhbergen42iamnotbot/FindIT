# FindIT

FindIT is a server-backed course marketplace for students, teachers, and administrators. It combines course discovery, role-based Studio workflows, payment-request reconciliation, subscriptions, and lesson progress in a single Node.js application.

## Why FindIT

FindIT helps an education team replace separate course catalogs, payment spreadsheets, and progress tracking with one auditable workflow:

- Students register, discover courses, submit purchases or subscriptions, and track lesson completion.
- Teachers create draft courses and submit their course content for administrator review.
- Administrators publish courses and verify manual payment references before granting access.
- The server owns authentication, roles, purchases, subscriptions, and lesson progress instead of trusting browser state.

This project is intended for manual-payment operations. It does not contact Payme, Click, or Uzum directly and does not collect card details.

## Features

- Role-based student, teacher, and administrator experiences
- SQLite-backed profiles and server-owned course enrollment
- Teacher Studio for course drafts
- Administrator review and course publishing
- Server-calculated course and subscription prices
- Pending, verified, and rejected manual-payment workflows
- One-month subscriptions that do not renew automatically
- Lesson completion and course progress
- Uzbek, Russian, and English interface support
- Password lockouts and authorization checks

## Technology stack

- Node.js 24+ and Express 4
- SQLite via Node's built-in `node:sqlite`
- Zod request validation
- bcryptjs password hashing and JSON Web Token authentication
- Bootstrap 5 and vanilla JavaScript
- Node.js built-in test runner

## Architecture

```text
Browser
  |  HTTP and JSON
  v
Express server (server.js)
  |  bcrypt, JWT cookies, role checks, Zod validation
  v
SQLite database (data/findit.sqlite)
```

Static pages and assets are served by Express. The API validates data and applies payment, subscription, course-access, and authorization rules on the server.

## Screenshots

These screenshots show the FindIT sign-in screen and a signed-in application view:

![FindIT sign-in and role selection](docs/screenshots/findit-login.png)

![FindIT signed-in empty courses view](docs/screenshots/findit-dashboard.png)

The signed-in screenshot shows the empty courses state from a local student account; no usage or adoption is implied. To refresh these screenshots, start the app locally and capture the sign-in screen and a signed-in view.

## Quick start

Requirements:

- Node.js 24 or newer
- npm

```powershell
cd findit-platform-download
npm install
Copy-Item .env.example .env
npm start
```

Open `http://localhost:3000`.

Before starting, set `JWT_SECRET` and `PAYMENT_INSTRUCTIONS` in `.env`. Never commit `.env` or SQLite data. See [README-DOWNLOAD.md](./README-DOWNLOAD.md) for the complete setup and administration guide.

## Configuration

| Variable | Purpose |
| --- | --- |
| `PORT` | HTTP port; defaults to `3000` |
| `NODE_ENV` | Environment mode |
| `FRONTEND_ORIGIN` | Optional allowed browser origin |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `FINDIT_DATABASE_PATH` | Optional SQLite database path |
| `PAYMENT_INSTRUCTIONS` | Public manual-transfer instructions shown to users |

## Testing

```powershell
npm test
```

The security and workflow suite covers registration, authorization, payment handling, subscriptions, course creation, database migration, and profile/progress synchronization.

## Maintenance

- Keep server-owned behavior behind API validation and database checks.
- Update migrations when changing SQLite tables or stored fields.
- Add a focused test for authentication, authorization, payment, subscription, or progress behavior before changing those paths.
- Do not present manual payment reconciliation as a live provider integration.
- Use descriptive commits and keep the README in sync with configuration and workflow changes.

## Project evolution

FindIT has progressed through a sequence of repository milestones:

- [`823c053`](https://github.com/bakhbergen42iamnotbot/FindIT/commit/823c053) — established the server-backed marketplace and refined the interface.
- [`a64ce67`](https://github.com/bakhbergen42iamnotbot/FindIT/commit/a64ce67) — completed UI repairs and security fixes.
- [`3e36e8c`](https://github.com/bakhbergen42iamnotbot/FindIT/commit/3e36e8c) — refined course cards, the sidebar, and loading states.
- [`ce48667`](https://github.com/bakhbergen42iamnotbot/FindIT/commit/ce48667) — expanded repository documentation and contribution setup.

See the [complete commit history](https://github.com/bakhbergen42iamnotbot/FindIT/commits/main) for all changes.

## Roadmap

- Keep setup, screenshots, and contribution guidance aligned with the application.
- Define deployment and operational requirements before recommending a production host.
- Add a payment-provider integration only after merchant credentials and server-side verification are available; until then, payments remain manually reconciled.
- Create the first versioned release after release readiness and versioning are confirmed.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Bug reports and feature requests can be filed using the repository issue templates.

## Documentation

- [Local setup and administration](./README-DOWNLOAD.md)
- [Contribution guide](./CONTRIBUTING.md)
