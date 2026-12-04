# Kin — Family Care MVP

Kin is a local-first MVP that extends the existing branded introduction page at `landing.html` into an authenticated family care dashboard. The application uses React/Vite, Express, MongoDB/Mongoose, JWT httpOnly cookies, Zod validation, bcrypt, and private local document uploads.

## Run locally

1. Install Node.js 20 or newer and MongoDB Community locally, or create a MongoDB Atlas database.
2. In this folder, copy `.env.example` to `.env`; set `MONGODB_URI` and replace `JWT_SECRET` with a long random value.
3. Open a terminal in this folder and run:

   ```sh
   npm.cmd install
   npm.cmd run seed
   npm.cmd run dev
   ```

   `npm.cmd` is shown for PowerShell systems where script execution prevents running `npm.ps1`. On macOS/Linux use `npm`.

4. Open `http://localhost:5173`. The API listens on `http://localhost:4000/api/health`. The original promotional page remains at `http://localhost:5173/landing.html`.

### Demo accounts (local development only)

All demo accounts use password `KinDemo2026!`:

| Role | Email |
| --- | --- |
| Family administrator | `maya@kin.demo` |
| Family member | `daniel@kin.demo` |
| Parent | `parent@kin.demo` |
| Caregiver | `caregiver@kin.demo` |
| Platform administrator | `admin@kin.demo` |

Seed data is fictional. Run `npm.cmd run seed` only against a development database; it clears the app collections before reseeding.

## MongoDB setup

For local MongoDB, start the MongoDB service and use `mongodb://127.0.0.1:27017/kin`. For Atlas, create a database user, allow your development IP in Network Access, and copy the driver connection string into `MONGODB_URI`. Keep `.env` private.

## What works in this MVP

- Registration, sign-in/out, password hashing, httpOnly session cookies, profile edit, reset-token development flow, and protected API routes.
- Family space creation, family-scoped records, member list, invitation tokens with seven-day expiry, and invitation acceptance for the invited email.
- Create/list/update/delete care records for parent profiles, medication schedules, appointments, family tasks, emergency contacts, check-ins, providers, and service requests. Medication doses can be logged as taken or skipped. Task completion can be updated.
- Private PDF/JPG/PNG document uploads up to 5 MB and family-authorized downloads.
- Notifications, mark-read/clear, a 15-minute server reminder job, dashboard summaries, demo providers, and an admin summary endpoint.
- Responsive navigation and layouts for desktop, tablet, and mobile.

## Current MVP boundaries

- Appointment and medication reminders are basic due-time checks; they are not a medical alert service. Kin reminders are organizational tools, not medical advice. Check-ins are family updates, not diagnoses. Kin does not contact emergency services.
- Invitations and password reset tokens are returned in development responses. SMTP configuration is not wired yet. Do not expose development token responses in a public deployment.
- Marketplace entries are demo listings and are not verified. Service requests are records only; there are no real bookings, provider dispatch, payments, or real-time provider dashboard workflow.
- This is a starter MVP, not a completed healthcare compliance/security review. Before storing real sensitive records, add security review, audit logging, account recovery email, stronger role-level permissions, backups, and production file storage/retention controls.
- Mongo item records use a typed common collection for iteration speed. Backend access is scoped to the signed-in user's family for family data; administrator routes are role checked.

## Tests and build

```sh
npm.cmd test
npm.cmd run build
```

Tests run without a database. To exercise the API, run MongoDB, seed the local database, and follow the demo flows above.

## Hosting

This app needs a Node host for the API and MongoDB Atlas (or another reachable MongoDB instance). The Vite frontend can be deployed to Netlify/Vercel with build command `npm run build` and output folder `dist`. Configure `VITE_API_URL` to the hosted API base ending in `/api`. Host `server/index.js` on a Node service and set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `COOKIE_SECURE=true`, and `UPLOAD_DIR` to persistent private storage. Keep frontend/API HTTPS and configure credentialed CORS to the exact frontend origin. `landing.html` is included in the Vite output.

Local disk uploads are not durable on many serverless/ephemeral hosts; configure persistent private storage before deployment. Never commit `.env` or demo credentials to a production repository.

### GitHub Pages (static preview only)

The repository includes a GitHub Actions workflow that builds the Vite app at `/kin-landing-page/` and deploys the static files when `main` is updated. In the GitHub repository, open **Settings → Pages** and choose **GitHub Actions** as the source. The workflow deploys the UI and introductory page; GitHub Pages cannot host the Express API, MongoDB, or private file uploads. To make sign-in and data features work online, deploy the API and MongoDB separately, then add the API base URL as the repository variable `VITE_API_URL` (include `/api`) under **Settings → Secrets and variables → Actions → Variables**.
