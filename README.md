# WedFlow

**Every Wedding. Perfectly in Sync.** A mobile-first wedding operations workspace for families and professional planners.

## Current features

- Responsive dashboard and mobile navigation.
- Events, tasks, guest list, vendors and budget views.
- Add/delete events, tasks, guests and vendors; mark tasks complete.
- Search guest list and export a JSON backup.
- Local demo mode when Firebase is not configured.
- Google sign-in through Firebase Authentication.
- Firestore cloud sync for the signed-in account across that account's devices.
- Firestore rules restrict the wedding data document to the authenticated owner.

> **Important scope note:** The current cloud milestone syncs one private workspace per Google account. Shared partner/planner invitations and multi-member roles are not implemented yet. Do not use real guest details until you have deployed the rules, tested access with two separate accounts, and reviewed your privacy obligations.

## Firebase setup

1. Create a Firebase project at https://console.firebase.google.com/.
2. Add a Web app in Project settings and copy its configuration.
3. In **Authentication → Sign-in method**, enable **Google** and configure the support email.
4. In **Firestore Database**, create a database.
5. In **Authentication → Settings → Authorized domains**, add the domain where WedFlow will run (localhost is normally present for local development).
6. Copy `.env.example` to `.env.local` and fill in the values from the Firebase Web app configuration:

   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`

7. Deploy the included Firestore rules from the Firebase console, or with the Firebase CLI:

   ```bash
   firebase deploy --only firestore:rules
   ```

8. Run the app:

   ```bash
   npm install
   npm run dev
   ```

The app writes one document at `workspaces/{your-auth-uid}/data/main`. The rules allow only the authenticated user whose UID matches the workspace ID to read or write it. Never replace these rules with public read/write access.

## Production build

```bash
npm run build
```

## Next milestones

1. Shared couple/planner workspaces with invitation-based membership and role checks.
2. Expense-level budget tracking and payment reminders.
3. QR guest portal with explicit public-field allowlisting.
4. Planner multi-wedding dashboard.
5. Capacitor Android/iOS packaging and push notifications.
6. Independent security and privacy testing.

## Security

Firebase web configuration is not a secret; Firestore Security Rules and Authentication are the authorization boundary. Do not commit service-account keys or private credentials. The app currently stores guest/vendor data in a single private document for the signed-in account; production scaling should move to validated subcollections and test rules with the Firebase Emulator Suite.
