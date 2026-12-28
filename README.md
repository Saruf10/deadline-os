# Last Minute Saver

Last Minute Saver is a deadline tracker and AI day planner. Track assignments and projects, see upcoming deadlines on a calendar, and turn a rough list of commitments into a schedule you can save as tasks.

[Open the live app](https://lastminutesaver.vercel.app)

## Features

- **Task management** — Create, edit, complete, and delete tasks with priorities, deadlines, and estimated durations.
- **Dashboard and calendar** — Review task completion, spot overdue work, and see deadlines by date.
- **AI Planner** — Describe your day in plain language, review the schedule Gemini generates, and save it to your task list.
- **AI Rescue** — Get a rescheduling suggestion for a missed deadline.
- **Google sign-in** — Use Firebase Authentication to sign in and Cloud Firestore to store tasks.

## Run locally

You’ll need Node.js 22 or newer, npm, Git, a Firebase project with a registered web app, and a Gemini API key.

1. Clone the repository and install dependencies.

   ```sh
   git clone https://github.com/Saruf10/deadline-os.git
   cd deadline-os
   npm ci
   ```

2. Enable [Google sign-in](https://firebase.google.com/docs/auth/web/google-signin) in Firebase Authentication and create the default Cloud Firestore database. Add `localhost` under **Authentication → Settings → Authorized domains** if needed.

3. Create `.env.local` in the project root. Copy the Firebase values from **Project settings → Your apps → SDK setup and configuration**, and get a Gemini key from [Google AI Studio](https://aistudio.google.com/apikey).

   ```dotenv
   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=
   GEMINI_API_KEY=
   ```

   Keep `.env.local` out of Git and use the server-only `GEMINI_API_KEY` variable for Gemini.

4. Start the development server.

   ```sh
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000), choose **Continue with Google** on the login page, then open **AI Planner**. Try “I have class from 9 AM to noon, need an hour for coding, and want to finish my slides by 4 PM.”

   On Windows PowerShell, use `npm.cmd` if PowerShell blocks `npm.ps1`.

### Firestore setup

The app stores tasks in the `tasks` collection. Configure [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/rules-conditions) so a signed-in user can read and delete only tasks whose `userId` matches their UID, create tasks only with their own UID, and update only their own tasks while preserving the owner. The app filters by `userId` and sorts by `deadline`. If Firestore reports a missing index, follow the link in the error to create it.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Builds the app for production |
| `npm start` | Serves the production build locally after a successful build |
| `npm run lint` | Runs ESLint |

## Deploy to Vercel

1. Import the repository as a **Next.js** project using the repository root.
2. Add the seven variables listed above to **Settings → Environment Variables** for **Production**. Set `GEMINI_API_KEY` as a secret and set the Firebase web values as configuration. Add the same variables to **Preview** if you want preview deployments to run.
3. Deploy, then add the production hostname to Firebase Authentication’s **Authorized domains**. Add any preview hostname where you need Google sign-in.
4. Open the deployed site, sign in, create a task, and generate a sample schedule.

### Troubleshooting

| Symptom | What to check |
| --- | --- |
| The build fails with `auth/invalid-api-key` | Confirm the Firebase web configuration is set for the Vercel environment being built, then redeploy. |
| Google sign-in reports `auth/unauthorized-domain` | Add the hostname you opened to Firebase Authentication’s authorized domains. |
| Tasks fail to load or save | Check that Firestore is enabled in the configured project, then review task ownership rules and missing-index errors. |
| The AI Planner fails or times out | Check the server logs, Gemini key and quota, and the server’s network access to Gemini. Restart locally or redeploy after changing environment variables. |

## Project layout

| Path | Purpose |
| --- | --- |
| `app/` | Next.js App Router pages, dashboard, and API routes |
| `components/` | Landing page, dashboard, and planner components |
| `contexts/AuthContext.tsx` | Firebase sign-in state |
| `lib/firebase.ts`, `lib/firestore.ts` | Firebase configuration and task storage |
| `app/api/generate-schedule/`, `app/api/reschedule/` | Server-side Gemini requests |
| `types/` | Task and schedule types |

Built with Next.js, React, TypeScript, Tailwind CSS, Firebase, and Google Gemini.
