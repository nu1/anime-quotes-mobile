# Anime Quotes Mobile

A React Native (Expo) mobile application built to **evaluate and compare three mobile backend architectures** behind a single client interface (`useDatabase()` and `useAuthentication()`).

The app’s primary feature—a full-screen, endless-scrolling anime quote feed (`FlatList` with `pagingEnabled` and `onEndReached` cursor pagination) paired with live quote generation—serves as a practical testbed for comparing cursor pagination semantics, anonymous/guest auth models, and developer experience across:

1. **`bare` (Default)** — Self-hosted Express + MongoDB REST API ([`anime-quotes-server`](https://github.com/nu1/anime-quotes-server))
2. **`firebase`** — Firebase Realtime Database + Firebase Anonymous Auth
3. **`amplify`** — AWS Amplify Gen 2 (AppSync GraphQL + DynamoDB + Cognito Identity Pool guest IAM)

> Companion API repository: **[nu1/anime-quotes-server](https://github.com/nu1/anime-quotes-server)**

---

## Backend Comparison

| Dimension | `bare` (Express + MongoDB) | `firebase` (RTDB) | `amplify` (Gen 2) |
| :--- | :--- | :--- | :--- |
| **Data Layer** | Express REST + Mongoose | Firebase Realtime Database | AppSync GraphQL + DynamoDB |
| **Cursor Pagination** | Explicit `_id: { $gt: cursor }` query | `orderByKey()` + `startAt()` + `limitToFirst(N + 1)` overlap trim (no `startAfter` in RN Firebase) | Native opaque `nextToken` cursor |
| **Auth Model** | Open local REST API | Firebase Anonymous Auth (`signInAnonymously`) | Cognito Guest IAM (`allow.guest()`) |
| **Schema & IaC** | Mongoose schema (`storyModel.js`) | Schemaless JSON + `database.rules.json` | TypeScript schema (`amplify/data/resource.ts`) |
| **Local Dev Setup** | Docker Compose (`mongo` + `api`) | Cloud Firebase project + native config files | `npx ampx sandbox` (ephemeral AWS stack) |

---

## Project Structure

- `app/raskin.tsx` — Full-screen vertical pager / endless scroller consuming `fetchStories(nextToken)`
- `app/create.tsx` — Single and batch quote generation (Animechan + AniList GraphQL enrichment)
- `constants/StoryThemes.ts` — Curated multi-color comic story themes, deterministic FNV-1a hashing/shuffling, and WCAG 2.1 contrast helpers
- `hooks/useDatabase.ts` — Unified `createStory` / `fetchStories` adapter switching on `backend`
- `hooks/useAuthentication.ts` — Unified anonymous/guest sign-in adapter
- `backend-config.ts` — Conditional Amplify / Firebase initialization
- `app.config.js` — Dynamic Expo config reading `BACKEND`, `BASE_URL`, and local Firebase/Amplify files
- `amplify/` — AWS Amplify Gen 2 auth and data resource definitions
- `config/firebase/` — Example Firebase configs and Realtime Database rules
- `scripts/seed-stories.ts` — CLI script to seed random anime quote stories into the `bare` server

---

## Story Themes & WCAG AA Accessibility

Each card in the quote feed uses a coordinated comic palette from `STORY_THEMES` in [`constants/StoryThemes.ts`](./constants/StoryThemes.ts) covering the `StoryView` background `LinearGradient`, `ComicImagePanel`, `ComicTextPanel` (with distinct colors for quote vs. synopsis modes), and `AwesomeButton`.

- **Varied without flicker:** `app/raskin.tsx` shuffles `STORY_THEMES` once per session via `shuffleThemes()` so consecutive cards stay varied without repeating or changing color on re-render; standalone `StoryView` instances fall back to deterministic `getStoryTheme()` hashing.
- **WCAG 2.1 AA contrast compliance:** Built-in sRGB relative luminance and contrast ratio helpers (`getRelativeLuminance`, `getContrastRatio`, `getReadableTextColor`, `isLightColor`) ensure readable ink colors and disable dark text shadows on light-paper themes.
- **Automated contrast verification:** [`constants/__tests__/StoryThemes.test.ts`](./constants/__tests__/StoryThemes.test.ts) asserts that every theme meets `>= 4.5:1` (WCAG AA) contrast across quote text, synopsis text, and title button labels:

```bash
npm test -- --watchAll=false constants/__tests__/StoryThemes.test.ts
```

---

## Quick Start (Default `bare` Backend + Docker)

A fresh checkout defaults to `BACKEND=bare` pointing at `http://localhost:3000`, so you can run everything locally without any cloud accounts.

### 1. Start the local server with Docker

Clone and start the companion server ([`anime-quotes-server`](https://github.com/nu1/anime-quotes-server)):

```bash
git clone git@github.com:nu1/anime-quotes-server.git
cd anime-quotes-server
docker compose up -d --build
```

Verify the server is healthy:

```bash
curl http://localhost:3000/test
# test ok
```

### 2. Install mobile dependencies & seed sample stories

```bash
cd anime-quotes-mobile
npm install
npm run seed -- 10
```

> **Note:** On Android emulators, `localhost` refers to the emulator itself—use `BASE_URL=http://10.0.2.2:3000` when running the app (for seeding from your host machine, `http://127.0.0.1:3000` is used by default).

### 3. Run the app

Copy `.env.example` if you want to customize environment variables:

```bash
cp .env.example .env
```

Start Expo / build native dev client:

```bash
# Start Metro bundler with default bare backend
npm run start:bare

# Or build and run natively
npm run ios
BASE_URL=http://10.0.2.2:3000 npm run android
```

---

## Optional: Switching to Firebase (Bring Your Own Account)

The `firebase` backend uses `@react-native-firebase/app`, `@react-native-firebase/auth`, and `@react-native-firebase/database`, which require native configuration files from your own Firebase project.

1. **Create a Firebase project** in the [Firebase Console](https://console.firebase.google.com/).
2. **Enable Anonymous Authentication** (*Authentication → Sign-in method → Anonymous*).
3. **Create a Realtime Database** (*Build → Realtime Database → Create Database*).
   > **Important:** Enable Realtime Database **before** downloading the config files so `firebase_url` (`google-services.json`) and `DATABASE_URL` (`GoogleService-Info.plist`) are automatically included.
4. **Apply database rules** using [`config/firebase/database.rules.json`](./config/firebase/database.rules.json) so authenticated/anonymous users can read and write `/stories`.
5. **Register iOS & Android apps** using your bundle/package ID (default `com.animequotes.mobile`, or set `APP_BUNDLE_ID`), then download and place the files at:
   - `config/firebase/GoogleService-Info.plist` (see [`GoogleService-Info.plist.example`](./config/firebase/GoogleService-Info.plist.example))
   - `config/firebase/google-services.json` (see [`google-services.json.example`](./config/firebase/google-services.json.example))
6. **Prebuild native projects** (required whenever native Firebase configs are added):
   ```bash
   npm run prebuild:clean
   ```
7. **Run with the `firebase` backend:**
   ```bash
   npm run start:firebase
   # or build & run:
   BACKEND=firebase npm run ios
   BACKEND=firebase npm run android
   ```

### Local Firebase Emulator Suite (Optional)

You can run Auth (`:9099`) and Realtime Database (`:9000`) locally using [`firebase.json`](./firebase.json) and [`config/firebase/database.rules.json`](./config/firebase/database.rules.json) (Emulator UI at `http://localhost:4000`, requires Java):

```bash
# Terminal 1: start Auth + RTDB emulators
npm run firebase:emulators

# Terminal 2: start Expo pointed at the local emulators
npm run start:firebase:emulator
```

*(Uses `127.0.0.1` on iOS/Web and `10.0.2.2` on Android emulators automatically, or override with `FIREBASE_EMULATOR_HOST`.)*

---

## Optional: Switching to AWS Amplify Gen 2 (Bring Your Own Account)

The `amplify` backend uses the Gen 2 definitions in [`amplify/backend.ts`](./amplify/backend.ts) (Cognito guest IAM + AppSync + DynamoDB).

1. **Configure AWS credentials** locally (via `aws configure` or SSO profile) with permissions to deploy Amplify Gen 2 / CDK stacks.
2. **Start an Amplify sandbox** to deploy your personal backend and generate `amplify_outputs.json` (see [`amplify_outputs.example.json`](./amplify_outputs.example.json)):
   ```bash
   npm run amplify:sandbox
   ```
3. **Run the app with the `amplify` backend:**
   ```bash
   npm run start:amplify
   # or build & run:
   BACKEND=amplify npm run ios
   BACKEND=amplify npm run android
   ```

---

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm start` | Start Expo dev server (uses `BACKEND` from `.env` or defaults to `bare`) |
| `npm run start:bare` | Start Expo with `BACKEND=bare` |
| `npm run start:firebase` | Start Expo with `BACKEND=firebase` |
| `npm run start:firebase:emulator` | Start Expo connected to the local Firebase Emulator Suite |
| `npm run start:amplify` | Start Expo with `BACKEND=amplify` |
| `npm run firebase:emulators` | Start local Firebase Auth & Realtime Database emulators |
| `npm run amplify:sandbox` | Deploy/watch AWS Amplify Gen 2 sandbox (`npx ampx sandbox`) |
| `npm run prebuild` / `prebuild:clean` | Generate native `ios/` and `android/` directories |
| `npm run ios` / `android` / `web` | Build and launch on target platform |
| `npm run seed -- <count>` | Seed `<count>` anime quote stories into the `bare` API |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run lint` | Run Expo linter |

---

## Secrets & Git Hygiene

Sensitive and account-specific files are gitignored so credentials are never committed:

- `.env` and `.env*.local`
- `amplify_outputs*` and `amplifyconfiguration*` (only `amplify_outputs.example.json` is tracked)
- `**/GoogleService-Info.plist` and `**/google-services.json` (only `.example` templates are tracked)
- Native `/ios` and `/android` build directories
