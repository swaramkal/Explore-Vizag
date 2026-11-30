# Firebase setup — Explore Vizag

Project ID: `explore-vizag`
Admin email: `swaramkalkintali@gmail.com`

1. In Firebase Console, confirm Authentication Email/Password provider is enabled.
2. Create the admin Auth user yourself in the Firebase Console. Never share its password or OTP in chat.
3. Provision the custom claim from a trusted local environment using Firebase Admin SDK and a service-account credential stored outside the repository. Set only `{ role: "super_admin" }` for the designated account. Do not put a service-account JSON file in this project or commit it.
4. Force a fresh ID token after provisioning (sign out/in or refresh token).
5. Review and deploy `firebase/firestore.rules` and `firebase/storage.rules` from the Firebase Console or Firebase CLI only after testing. These rules are project security controls; never deploy unreviewed rules to production.
6. Add the Firestore collections as content is managed. Public destination/blog/update queries must filter for `status == published` because Firestore rules are not query filters.
7. Restrict Storage upload size and content type. Client MIME checks are not a substitute for server-side image inspection or abuse controls.

The frontend checks both the exact email and custom claim, but Firestore/Storage rules are the actual authorization boundary. Do not use email alone as authorization.
