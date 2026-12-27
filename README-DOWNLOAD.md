# FindIT Platform

## Run locally

1. Install Node.js 24 or newer.
2. Copy `.env.example` to `.env`, set a strong `JWT_SECRET`, and add your public manual-transfer instructions to `PAYMENT_INSTRUCTIONS`.
3. Run `npm install` and `npm start` from this folder. The SQLite database is created under `data/`.
4. Run `npm test` for registration, authorization, payment, subscription, course-creation, migration, and progress checks.

## Server-backed workflows

- Registration and profile information are stored in SQLite. Passwords are bcrypt-hashed. Card numbers are not collected.
- Teachers create draft courses in Studio. An administrator reviews and publishes them before students can purchase or subscribe.
- Course purchase and one-month subscription requests use server-calculated prices. Requests stay pending until an administrator enters a verified Payme, Click, or Uzum transaction reference. A subscription expires after its paid month and does not renew automatically.
- Payment requests are disabled until `PAYMENT_INSTRUCTIONS` is configured. This project has no merchant credentials or live Payme/Click/Uzum integration, so it must not be presented as automatically charging or verifying payments. Configure the receiving instructions and reconcile payments before confirming them.
- Enrollments and lesson completions are server-owned. Profile sync cannot create purchases or progress, and course access is granted only after payment confirmation.

## Administration

Admin API access requires a logged-in user whose database role is `admin`. Promote a verified account with a trusted SQLite operation:

```sql
UPDATE users SET role = 'admin' WHERE email = lower('<verified-admin-email>');
```

The admin dashboard reviews draft courses and pending payments. Confirm a payment only after checking the matching provider transaction and amount.

## GitHub

The local `main` branch tracks `origin/main`. Stage and commit your changes, then `git push` sends the commit to GitHub:

```powershell
git add -A
git commit -m "Describe the change"
git push
```

`.env`, SQLite files, and `node_modules` are ignored; do not force-push over the existing GitHub history.
