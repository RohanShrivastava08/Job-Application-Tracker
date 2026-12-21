<h1 align="center">Job Application Tracker</h1>

<p align="center">A focused dashboard for organizing applications and tracking every stage of your job search.</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-147E9B?style=flat-square&amp;logo=react&amp;logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&amp;logo=vite&amp;logoColor=white" />
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-A65B00?style=flat-square&amp;logo=firebase&amp;logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind%20CSS-087E8B?style=flat-square&amp;logo=tailwindcss&amp;logoColor=white" />
</p>

<p align="center">
  <a href="https://job-application-tracker-plum.vercel.app/">Live demo</a> · <a href="#getting-started">Getting started</a> · <a href="https://github.com/RohanShrivastava08/Job-Application-Tracker/issues">Report an issue</a>
</p>

![Job Application Tracker application preview](public/screenshots/kanban-preview.png)

## Overview

A React application that brings job applications, progress tracking and analytics into a single responsive workspace. Firebase Authentication and Cloud Firestore support account-based access and persistent application records.

## Key features

- Kanban board and chronological timeline views.
- Create, view, edit and delete applications with company, role, location, dates, status and notes.
- Move applications between stages using status controls.
- Search by company, role or location; view application statistics.
- Google and GitHub sign-in, theme switching and cloud-backed records.

## Technology stack

| Layer | Technologies |
| --- | --- |
| Application | React 18 · React Router · Vite 6 · JavaScript |
| UI | Tailwind CSS · Framer Motion · Radix UI |
| Data & authentication | Firebase Auth · Cloud Firestore |
| Analytics | Recharts |

## Architecture

```text
Sign in → protected dashboard → Firestore job collection → Kanban, timeline and analytics
```

## Getting started

### 1. Clone and install

Use a compatible Node.js version (Node.js 22.12+ recommended) and npm. The repository includes a package lockfile.

```bash
git clone https://github.com/RohanShrivastava08/Job-Application-Tracker.git
cd Job-Application-Tracker
npm ci
```

### 2. Configure the application

Create a `.env` file in the repository root with your Firebase web app configuration:

```dotenv
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

In your Firebase project, register a web app, enable Google and GitHub authentication providers (including the required GitHub OAuth app configuration), authorize your development/deployment domains, and create a Firestore database. Configure and test security rules so users can access only their own records at `users/{uid}/boards/{boardId}/jobs/{jobId}`. Firebase client configuration is public by design; never put service-account credentials or private OAuth secrets in Vite variables.

### 3. Start the development server

```bash
npm run dev
```

Open `http://localhost:5173` (or the URL printed by the development server).

## Usage

1. Sign in with Google or GitHub.
2. Add an application and update its status as you progress.
3. Switch between Kanban and timeline views, filter records, and review the analytics dashboard.

## Project structure

```text
src/App.jsx                    # Routes, filters and application state
src/components/                # Job cards, forms, timeline and sign-in
src/constants/jobStatuses.js   # Application stages
src/firebase/firebase.js       # Firebase client configuration
src/lib/store.js               # Firestore job operations
src/pages/                     # Home and analytics dashboard
public/screenshots/            # Project screenshot
```

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | `vite` |
| `npm run build` | `vite build` |
| `npm run lint` | `eslint .` |
| `npm run preview` | `vite preview` |

## Notes and limitations

Local setup requires a configured Firebase project. Client-side route protection is not a replacement for Firestore security rules. The repository does not include a Firestore rules file at the root; review rules before deploying.

## Contributing

Issues and pull requests with a clear description are welcome. For larger changes, please discuss the proposal first.

## Author

**Rohan Shrivastava** · [GitHub](https://github.com/RohanShrivastava08) · [Portfolio](https://minimal-portfolio-ten-chi.vercel.app/) · [Peerlist](https://peerlist.io/rohansh08)
