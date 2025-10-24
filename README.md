ME+EM Analytics Test – Umut Kafadar
✅ Overview

This project implements tracking events for the ME+EM technical test using Next.js, a mock analytics server, and consent-aware logic.
All tracking requests are handled according to user consent and securely proxied when required.

🧩 Implemented Tasks
Task	Description	Status
1	add_to_cart → /collect/gtm only	✅
2	checkout_success → /api/analytics → /collect/secure	✅
3	add_to_cart → all endpoints (GTM, Algolia, Ometria, Secure)	✅
4	page_view → all endpoints (sent only if consent is given)	✅

⚙️ Implementation Details
Consent Handling

The app reads the analytics_consent cookie (true / false).

All events (page_view, add_to_cart, checkout_success) are sent only if consent = true.

If consent is declined or missing, no tracking requests are sent.

PII Protection

User email is hashed using SHA-256 before being sent to the secure endpoint (checkout_success event only).

Non-Blocking Tracking

Uses navigator.sendBeacon (fallback: fetch(..., { keepalive: true })) for checkout events to avoid blocking page navigation.

React Strict Mode Safety

Added useRef guards to prevent duplicate sends caused by React 18 Strict Mode.

🗂 Folder Structure
src/
 ┣ app/
 ┃ ┣ api/analytics/route.ts        // Secure proxy
 ┃ ┗ confirmation/page.tsx         // checkout_success
 ┣ components/PageViewTracker.tsx  // page_view
 ┣ lib/
 ┃ ┣ consent.ts                    // cookie reader
 ┃ ┗ pii.ts                        // SHA-256 hashing

▶️ How to Run
1. Install dependencies
pnpm install

2. Start both servers
pnpm run mock-server   # Mock analytics server (http://localhost:4000)
pnpm run dev           # Frontend app (http://localhost:3000)

3. Test

Open http://localhost:3000
 → Accept or Decline cookies

Perform actions (Add to Cart, Checkout)

Open http://localhost:4000/report
 → View received events