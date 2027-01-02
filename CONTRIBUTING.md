# Contributing to FindIT

## Before changing code

- Read the relevant server routes and existing tests.
- Keep prices, role checks, enrollment, subscription, and progress rules on the server.
- Never place secrets or real payment details in source files.
- Use the existing Express, SQLite, and Node.js test patterns.

## Development setup

```powershell
npm install
Copy-Item .env.example .env
npm start
```

Set a strong `JWT_SECRET` in `.env`. Set `PAYMENT_INSTRUCTIONS` for payment flows.

## Running checks

```powershell
npm test
```

Add or update tests when changing registration, login lockouts, role authorization, payments, subscriptions, course access, migrations, or lesson progress.

## Pull requests

1. Create a focused branch.
2. Keep the change limited to one bug or feature.
3. Run `npm test`.
4. Describe the behavior changed, how to verify it, and any configuration or migration impact.
5. Include screenshots for visible UI changes.
6. Do not commit `.env`, SQLite databases, WAL/SHM files, or `node_modules`.
