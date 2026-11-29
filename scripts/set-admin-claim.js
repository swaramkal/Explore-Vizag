/**
 * Explore Vizag — Server-Side Admin Role Assignment Script
 * Run locally with Node.js and a Firebase Service Account JSON (NEVER commit the key!).
 *
 * Usage:
 *   export GOOGLE_APPLICATION_CREDENTIALS="/path/to/explore-vizag-service-account.json"
 *   node scripts/set-admin-claim.js admin@example.com super_admin
 *
 * Allowed roles: super_admin, content_manager, transport_manager, review_moderator
 */

const admin = require("firebase-admin");

const ALLOWED_ROLES = ["super_admin", "content_manager", "transport_manager", "review_moderator"];
const [, , email, role] = process.argv;

if (!email || !ALLOWED_ROLES.includes(role)) {
  console.error("Usage: node scripts/set-admin-claim.js <email> <role>");
  console.error("Allowed roles:", ALLOWED_ROLES.join(", "));
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.applicationDefault()
});

async function run() {
  const user = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(user.uid, { role });
  await admin.firestore().collection("admins").doc(user.uid).set(
    {
      email: user.email,
      role,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    },
    { merge: true }
  );
  console.log(`Assigned role "${role}" to ${email} (UID: ${user.uid}).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
