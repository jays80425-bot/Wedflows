# WedFlow

**Every Wedding. Perfectly in Sync.** A mobile-first wedding operations workspace for families and professional planners.

## Current build
- Responsive wedding command-centre dashboard.
- Events, tasks, guest list, vendors and budget modules.
- Create/edit/delete core records with browser-local demo persistence.
- Family/planner workspace switcher and role-oriented navigation.
- Firebase app/auth/Firestore initialisation scaffold.

> The current starter runs in local demo mode until Firebase credentials and production security rules are configured. Do not enter real guest personal or payment data in demo mode.

## Run locally
```bash
npm install
cp .env.example .env.local
# Fill in Firebase web-app values if you have a Firebase project; otherwise demo mode works.
npm run dev
```

## Build
```bash
npm run build
```

## Next implementation milestones
1. Firebase Auth, membership model and Firestore security rules.
2. Multi-wedding planner workspace and secure invitations.
3. Guest QR portal with public-field allowlisting.
4. Capacitor Android/iOS shells, push notifications and production QA.

## Data model direction
`users`, `workspaces`, `weddings/{weddingId}/{members,events,tasks,guests,vendors,expenses}`. All production reads/writes must enforce workspace membership and role permissions in Firestore Security Rules; UI checks alone are not security.
