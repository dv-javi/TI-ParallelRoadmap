# Quick Setup Guide

## 1. Install dependencies
```bash
npm install
```

## 2. Create .env.local
```bash
cp .env.example .env.local
# Fill in VITE_INSFORGE_URL and VITE_INSFORGE_ANON_KEY
```

## 3. Run migrations (requires @insforge/cli)
```bash
npx @insforge/cli db migrations up --all
```

## 4. Configure OAuth in InsForge Dashboard
- Authentication → Providers → Enable Google + Apple
- Authentication → URL Config → add http://localhost:5173/auth/callback

## 5. Start dev server
```bash
npm run dev
```

## First login
Sign in with Google or Apple. The app automatically seeds your 62 topics,
8 labs, 10 projects, 8 certifications, and 22 resources into InsForge.
Every stat starts at zero and updates in real time as you make progress.
