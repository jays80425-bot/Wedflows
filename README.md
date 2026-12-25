# WedFlow

**Every Wedding. Perfectly in Sync.** A mobile-first wedding operations workspace for families and professional planners.

## Current milestone: interactive frontend foundation

- Responsive dashboard and mobile navigation.
- Events, tasks, guest list, vendors and budget views.
- Add/delete events, tasks, guests and vendors.
- Mark tasks complete.
- Search guest list.
- Browser-local persistence for the demo.
- Export wedding demo data as JSON.
- Firebase SDK configuration scaffold is present, but authentication and cloud sync are not yet connected.

> **Demo-mode warning:** This build stores sample and entered data in the current browser only. It is not multi-user, cloud-backed or suitable for real guest personal data or financial records. Do not enter sensitive real wedding information yet.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
```

## Next milestones

1. Firebase Auth and verified user sessions.
2. Firestore workspace membership, family/planner roles and secure invitations.
3. Cloud-backed events, tasks, guests, vendors and expenses.
4. QR guest portal with explicit public-field allowlisting.
5. Planner multi-wedding dashboard.
6. Capacitor Android/iOS packaging and push notifications.
7. Independent security and privacy testing.

## Security

The included Firestore rules are deny-all by default. Do not loosen them until membership and role checks have been implemented and tested. UI visibility is not an authorization boundary.
