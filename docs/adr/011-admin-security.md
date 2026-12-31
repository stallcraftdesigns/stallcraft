# 011. Admin logins, passwords and API access

## Context

Admin API routes did not check who was calling, sessions were signed with a key written in the code, and passwords
were stored as plain text.

## Decision

- **Every API handler is wrapped in `withAdmin`** unless it is on the list in `tests/security.test.mjs`: log in, log out,
  the contact form and the testimonial form. The test fails when a new handler has no guard. The middleware only
  chooses which page to show; it is not the protection for the data.
- **Sessions** are HS256 tokens in an HttpOnly, SameSite=Strict cookie for one day. The key is derived from the Firebase
  private key. A separate secret would need to be set on each environment first, and a missing one would lock the admin.
- **`jose` replaces `jsonwebtoken`**, because the middleware runs on the Edge runtime.
- **Passwords** are hashed with scrypt from Node itself, so there is no native package to maintain. An existing plain
  password is replaced by its hash the first time it is used on production.
- **Rate limits** are counted in the Firestore collection `rateLimits`, by hashed address: 10 logins in 15 minutes,
  10 enquiries and 5 testimonials an hour. Memory is not shared between serverless instances, and Redis would be a new paid service.

## Trade-offs

- A session can't be ended early for one person. It lasts up to a day, or until the Firebase key is rotated.
- Limits are per address, so an attacker with many addresses gets more guesses. A limit per account would let anyone lock the owner out.
- Each login attempt and public form costs one extra Firestore read and write.
