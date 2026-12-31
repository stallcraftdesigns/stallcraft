# Admin access

## Reset or change a password

1. Firebase console, Firestore, collection `users`, open the person's document.
2. Add or edit the text field `password` with the new password. Leave `passwordHash` alone.
3. Log in on the live site straight away. That replaces both fields with a new hash. Until then the password is readable in the console.

## Add an admin

Add a document to `users` with the text fields `email` and `password`, then have them log in.

## Remove an admin

Delete their document. A session they already have lasts up to 24 hours. To end it now, rotate the Firebase key.

## Log everyone out, or replace a leaked Firebase key

1. Google Cloud console, IAM, Service accounts: create a new JSON key.
2. Put it in `FIREBASE_SERVICE_ACCOUNT` on Vercel and redeploy.
3. Check that the site and the admin work, then delete the old key.

## "Too many attempts"

It clears by itself after 15 minutes. To clear it now, delete the documents in the `rateLimits` collection.
Optional: set a Firestore TTL policy on `rateLimits.expiresAt` so that old counters remove themselves.

## Roll back past this change

Versions before password hashing need the plain `password` field. After rolling back, set it as in "Reset" above,
or nobody can log in. Those versions also leave the admin API open, so roll forward as soon as possible.
