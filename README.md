# Playvia

A civic learning web and Android mobile app built with **React**, **Vite**, **Capacitor**, and **Supabase**.

## Features
- Interactive civic tracks, learning materials, quizzes, and mini-games (Matching, Scenario, True/False, Timed Challenge)
- Dashboard, analytics, leaderboard, search hub, and notifications
- Admin dashboard and Supabase-backed schema (`supabase/schema.sql`)
- Android packaging via Capacitor (`org.playvia.civic`)

## Tech Stack
- **Frontend**: React 18, Vite 5, `lucide-react`
- **Mobile**: Capacitor Android
- **Backend**: Supabase (`src/lib/supabaseClient.js`)
- **CI**: GitHub Actions (`.github/workflows/build-apk.yml`)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Android APK Build

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

The debug APK is output to:
`android/app/build/outputs/apk/debug/app-debug.apk`

## Download APK from GitHub Actions
Every push to `main` or `master` runs the **Build Playvia Android APK** workflow. Download the latest `playvia-debug-apk` artifact from the **Actions** tab of this repository.
