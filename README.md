# Explore Vizag

**Discover Visakhapatnam. Experience More.**  
Live URL (GitHub Pages): `https://swaramkal.github.io/Explore-Vizag/`

Explore Vizag is an independent tourism information and discovery platform for Visakhapatnam, Andhra Pradesh, India—helping tourists, families, students, and local residents discover destinations, plan trips manually, read travel guides, and enquire about transportation.

> **Independence Notice:** Explore Vizag is an independent project. It is **not** an ADZUMEX product and does not use or modify any ADZUMEX Firebase project.

---

## Features

- **Responsive Editorial Design**: Mobile-first HTML5, CSS3, and Vanilla ES Module JavaScript with Unicode font support for **English**, **Telugu (`తెలుగు`)**, and **Hindi (`हिन्दी`)**.
- **Accurate Geographical Directory**: Destinations organized into **Group A: Visakhapatnam City**, **Group B: Visakhapatnam District**, and **Group C: Nearby Destinations Outside Visakhapatnam District** (e.g., Araku Valley & Borra Caves under *Alluri Sitharama Raju* district; Bojjannakonda & Kondakarla Ava under *Anakapalli* district).
- **Entry-Price Verification**: Never invents prices. Displays `Free entry`, verified ticket prices with source URL and verification date, or `Entry price: Not verified` (never `₹0` for unknown prices).
- **Interactive Map**: Powered by Leaflet with district-grouped markers, detail links, and Google Maps directions.
- **Manual Trip Planner**: Multi-day itinerary builder with manual destination ordering, personal notes, local browser persistence, JSON export, print view, and shareable URLs (no AI-generated itineraries).
- **Travel Guides & Blogs**: Searchable articles with category filtering, related guides, and draft/published workflow.
- **Single Associated Travels Provider**: Transportation enquiry system routed exclusively to **Vizag Coastal Travels** (Hatchback, Sedan, SUV, Force Traveller, Tourist Coach; no self-drive rentals; no auto-confirmed bookings).
- **Moderated Visitor Contributions**: Reviews and photo submissions enter a `pending` moderation queue before publication.
- **Secure Role-Based Admin Dashboard (`/admin/`)**: Protected by Firebase Authentication and server-verified Custom Claims (`super_admin`, `content_manager`, `transport_manager`, `review_moderator`).

---

## Project Structure

```text
explore-vizag/
├── index.html                  # Homepage
├── 404.html                    # GitHub Pages 404 page
├── robots.txt                  # Disallows /admin/ indexing
├── sitemap.xml                 # Public pages sitemap
├── assets/
│   ├── css/styles.css          # Editorial design system
│   ├── images/                 # Optimized destination photography
│   └── js/
│       ├── app.js              # Shared layout, relative pathing, Firestore loaders
│       ├── data.js             # Verified baseline dataset
│       ├── firebase-config.js  # Dedicated Explore Vizag Firebase config
│       ├── i18n.js             # English, Telugu, Hindi translations
│       └── pages/              # Modular page controllers
├── destinations/               # Directory & detail.html?id=...
├── experiences/                # Curated safe experience categories
├── trip-planner/               # Manual multi-day trip planner
├── guides/                     # Blog listing & article.html?id=...
├── transportation/             # Associated travels enquiry form
├── updates/                    # Verified travel updates
├── tools/                      # Distance & budget estimators, checklist, QR, FAQs
├── about/                      # About Explore Vizag
├── contact/                    # Contact & correction suggestion form
├── legal/                      # Privacy Policy, Terms, Disclaimer
├── admin/                      # Hidden role-based Admin Dashboard
├── firebase/                   # firestore.rules, storage.rules, firestore.indexes.json
├── scripts/                    # set-admin-claim.js (Firebase Admin SDK)
└── tests/                      # Automated verification suite
```

---

## Setup & Deployment

1. **Create a Dedicated Firebase Project** (separate from ADZUMEX):
   - Enable **Firebase Authentication** (Email/Password).
   - Enable **Cloud Firestore** and deploy `firebase/firestore.rules` and `firebase/firestore.indexes.json`.
   - Enable **Firebase Storage** and deploy `firebase/storage.rules`.
   - Paste your web app config into `assets/js/firebase-config.js`.
2. **Assign Admin Roles**:
   - Download a service account key locally (never commit it to Git).
   - Run `node scripts/set-admin-claim.js your-admin@example.com super_admin`.
3. **Deploy to GitHub Pages**:
   - Push this folder's contents to the `main` branch (or `gh-pages` branch) of `https://github.com/swaramkal/Explore-Vizag`.
   - In repository **Settings → Pages**, select the branch and `/ (root)`.
   - All asset links use relative paths so the site works cleanly at `https://swaramkal.github.io/Explore-Vizag/`.
4. **Run Automated Verification Tests**:
   - Run `python3 tests/verify_site.py` to validate relative paths, HTML/JS syntax, i18n keys, coordinate validity, and entry-price verification compliance.
