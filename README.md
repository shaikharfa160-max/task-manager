# Task Manager

A Next.js task manager that stores tasks in Firebase Cloud Firestore.

## Firebase setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).
2. Add a Web app in Project settings and copy its Firebase configuration.
3. Create a **Cloud Firestore** database in the project.
4. In **Authentication → Sign-in method**, enable **Anonymous**.
5. Publish the rules in `firestore.rules` in **Firestore → Rules**.
6. Copy `.env.example` to `.env.local` and replace each placeholder with the matching value from the Web app configuration.
7. Restart the dev server after changing `.env.local`:

```bash
npm run dev
```

Tasks are stored in the Firestore `tasks` collection. Add, complete, and delete changes are written to Firestore, and a live listener refreshes the list. Anonymous sign-in gives each browser a Firebase user ID; Firestore rules restrict task access to that ID. This keeps data persistent in the same browser profile, but anonymous tasks do not follow you to a different browser or device. Use a permanent sign-in provider if you need that. The Firebase web API key is intended for client use; Firestore security rules provide access control.
