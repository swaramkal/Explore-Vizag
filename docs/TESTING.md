# Testing checklist

- Test all pages at 360px, 390px, 768px, 1024px and desktop widths.
- Test language selector on every route; verify all content is translated where translations exist and fallback is clear.
- Verify every destination link, image, map link and source link.
- Verify unknown prices display as not verified; paid price requires adult price, source name, source URL and last verified date.
- Test trip planner create-day, add/remove destination, export, share and local persistence.
- Test transport enquiry validation and Firestore write with rules enabled.
- Test admin login with the designated Auth account and custom claim; verify non-admin accounts are denied.
- Test admin create/edit/delete/publish operations and visitor moderation.
- Test Firestore and Storage rules with Firebase Emulator before production deployment.
- Confirm no secrets or service-account credentials are committed.
