# Kin Local Demo App

Kin is a working local MVP for coordinating everyday care for aging parents. It is an application demo, not a promotional website. It has no email sending, email notifications, contact form, or mailto feature. Email addresses are only used as account identifiers and for manually shared family invitations.

## Run the app

Requirements: Node.js 20+ and MongoDB Community running locally, or a MongoDB Atlas connection string.

1. Copy .env.example to .env and set a private JWT_SECRET. The default local database URL is mongodb://127.0.0.1:27017/kin.
2. In PowerShell, from this folder, run these commands:

   npm.cmd install
   npm.cmd run seed
   npm.cmd run dev

3. Open http://localhost:5173. The API is at http://localhost:4000/api/health.

The seed command creates fictional demo accounts and sample family data. It clears and recreates the Kin app collections, so use it only with a demo database.

## Demo accounts

All seeded accounts use password KinDemo2026!. The sign-in screen has one-click demo access for the family dashboard, parent view, and admin overview.

| Role | Login email |
| --- | --- |
| Family administrator | maya@kin.demo |
| Family member | daniel@kin.demo |
| Parent | parent@kin.demo |
| Caregiver | caregiver@kin.demo |
| Platform administrator | admin@kin.demo |

## Working demo features

- Cookie-based sign-in, account registration, and sign-out.
- Create a family space, list family members, and invite an existing account with a manually shared, expiring token.
- Add and manage parent profiles, medications, appointments, tasks, documents, emergency contacts, daily check-ins, providers, and service requests.
- Log medication doses as taken or skipped and mark tasks complete.
- Upload and download private PDF/JPG/PNG documents (5 MB maximum) within the family space.
- View and clear in-app notifications. Background jobs check upcoming dose and appointment due times.
- Explore fictional marketplace provider listings and submit a demo service request.
- Use the seeded platform administrator dashboard.

## Privacy and demo boundaries

All demo content is fictional. No email is sent by Kin. Invitation tokens are displayed for manual sharing. Password recovery by email is not included.

Kin reminders are organizational tools, not medical advice. Check-ins are family updates, not diagnoses. The app does not contact emergency services, book caregivers, process payments, or connect to medical systems. Provider entries are unverified demo data.

This is a local MVP. Do not enter real health or identity information. Add a security review, audit logging, production storage, backups, and stronger role-specific permissions before any real use.

## Build and verify

Run npm.cmd test, npm.cmd run smoke, and npm.cmd run build.

The smoke check requires the local MongoDB database to be seeded and the API running with npm.cmd run dev:server.

## Deployment note

GitHub Pages serves a browser demo mode that works without the API: demo sign-in, sample records, CRUD actions, and notifications use localStorage in that browser. Changes do not sync to other devices and uploaded demo documents are stored only in that browser. For shared accounts, cross-device family data, scheduled reminders, and private server-side uploads, host the Node API and MongoDB separately and configure VITE_API_URL, MONGODB_URI, JWT_SECRET, CLIENT_ORIGIN, and private persistent storage.

## Deploy the full-stack app on Render

GitHub Pages runs the browser-only demo, where each browser has its own local data. To run the shared API and MongoDB-backed features, deploy the app as one full-stack Render web service. The React app and API then share the same site origin.

1. Create a MongoDB Atlas cluster and database user. Copy its application connection string and replace the password/database name as instructed by Atlas.
2. In Atlas Network Access, allow the outbound IP ranges listed in your Render service's **Connect ? Outbound** panel. Atlas only accepts connections from addresses on the project's access list.
3. In Render, choose **New ? Blueprint**, connect this GitHub repository, and select `render.yaml`.
4. When Render asks for `MONGODB_URI`, paste the Atlas connection string. Render generates `JWT_SECRET` for the service.
5. Wait for the service health check at `/api/health` to pass, then open the `onrender.com` URL shown in Render. Choose **Create a new account**, register your account, and create your family space. This works with an empty Atlas database.

To use the prebuilt demo accounts instead, run `npm run seed` from a trusted local environment with the Atlas `MONGODB_URI` configured. This command clears existing Kin users, family records, items, and notifications before it seeds sample data. Only run it on a fresh database or when you are prepared to replace its contents.

Render's free web services can spin down when idle, so the first visit may take longer while the service starts. Uploaded documents are stored in MongoDB so they survive service restarts and deploys. Keep uploads within the app's 5 MB limit.

To connect GitHub Pages to the hosted API instead, set the repository variable `VITE_API_URL` to `https://kin-family-care-phanindra.onrender.com/api`, then rerun the Pages workflow. The Render CORS and secure cookie settings include the Pages origin; the Render-hosted app remains the simpler same-origin option.
