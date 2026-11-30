# Explore Vizag — rebuilt project

Responsive, multilingual tourism information website for Visakhapatnam and nearby destinations.

## Features
- English, Telugu and Hindi language selector.
- Destination directory, detail pages, category and region filters.
- Pricing policy: verified adult/child prices require a source URL and last-verified date; unknown prices are never represented as free.
- Manual multi-day itinerary planner stored locally in the browser.
- Travel guides, visitor updates, experiences, official contacts and FAQs.
- Associated-provider transport enquiry form.
- Firebase Authentication Super Admin gate and Firestore content management for destinations, blogs, updates, reviews, visitor photos and transport enquiries.
- Firebase Firestore and Storage security rules.
- Responsive layout for mobile, tablet and desktop.

## Firebase
The public Firebase web configuration in `assets/js/firebase-config.js` is for project `explore-vizag`. It is not a service-account credential. Never add service-account keys or passwords to this repository.

Admin email: `swaramkalkintali@gmail.com`. Admin access additionally requires the server-provisioned custom claim `role=super_admin`. Do not trust client-side email checks alone. See `docs/FIREBASE_SETUP.md`.

## Local preview
Serve this folder over HTTP (ES modules and Firebase CDN imports do not work reliably from `file://`). For example, use Python's local server or any static host.

## Deployment
GitHub Pages is the prototype/testing target. Firebase Hosting is configured separately and must not be deployed until rules, authentication, content and browser tests have been reviewed.
