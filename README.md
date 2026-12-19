# لمعة مدينتي — Lamaa Madinaty

Mobile car-wash booking system for Madinaty (مدينتي), Egypt: a customer site plus a separate admin panel, both served from Cloudflare Pages with the API in a Pages Function (`_worker.js`) and data in Neon Postgres.

- Customer site: https://lamaa-carwash.pages.dev
- Admin panel: https://lamaa-admin.pages.dev

## Stack

| Layer | What |
| --- | --- |
| Frontend | Plain HTML/CSS/JS (no framework), Arabic RTL, PWA (`sw.js`, manifests), Leaflet map, client-side invoice canvas + QR |
| Backend | Cloudflare Pages Functions — one `_worker.js` serves both sites, routes by hostname |
| Database | Neon Postgres (serverless driver over HTTP) |
| Payments | Paymob (card / wallet) — test mode until the merchant account is activated |
| Email/WhatsApp | Click-to-WhatsApp; no automatic WhatsApp or SMS |

## Repository layout

```
index.html            customer site shell
app.js                customer app (booking, tracking, invoice)
admin.html            admin shell
admin.js              admin app (bookings, customers, branches, reports, payments)
style.css             both sites
sw.js                 service worker (offline shell)
_worker.js            API + server-rendered assets (single Pages Function)
img/                  logos, icons, background media
vendor/               Leaflet, fonts, QR, xlsx
manifest.webmanifest  customer PWA manifest
admin-manifest.webmanifest  admin PWA manifest
```

## Deploy

Both Pages projects deploy the same directory; each project keeps its own copy of `_worker.js`, so **always deploy both** after a change.

```bash
export CLOUDFLARE_API_TOKEN=...        # token with Cloudflare Pages:Edit
export CLOUDFLARE_ACCOUNT_ID=cd004ce55bc14b04d6d8e17fc8b66c94

npx wrangler pages deploy . --project-name lamaa-carwash --branch main --commit-dirty=true
npx wrangler pages deploy . --project-name lamaa-admin   --branch main --commit-dirty=true
```

Test a change on a preview URL first: deploy with `--branch preview-<name>` and open the `https://<hash>.lamaa-carwash.pages.dev` URL it prints.

## Configuration

Runtime settings live in the database (table `settings`, values stored as `jsonb`) and are edited from the admin panel or `PATCH /api/admin/settings`. Keys include: `brand`, `zone`, `area`, `area_strict`, `hold_minutes`, `slot_step`, `max_days_ahead`, `cancel_before_min`, `manager_phone`, `public_whatsapp`, `terms`, `google_client_id`, `google_login_enabled`, `paymob_enabled`, `paymob_mode`, `paymob_secret_key`, `paymob_public_key`, `paymob_hmac_secret`, `paymob_integration_card`, `paymob_customer_email`.

`GET /api/config` is edge-cached for 5 minutes — after a settings change, save once more to purge it.

## Google sign-in

`google_client_id` must be a Web OAuth client whose authorized JavaScript origins include both `https://lamaa-carwash.pages.dev` and `https://lamaa-admin.pages.dev`; `google_login_enabled` turns the button on. The consent screen must be published, otherwise customers see an "unverified app" warning.

## Database

Role `lamaa_app` can read and write rows but cannot `ALTER` or `CREATE TABLE`. Anything schema-shaped is stored as a settings key instead. Safety snapshots are taken before destructive admin actions and can be restored with `POST /api/admin/restore-bookings`.

## Notes

- Rate limiting is per worker instance (in-memory), not shared across the edge.
- Payment amounts are stored in piasters (`36000` = 360 EGP).
- Bookings are keyed by a short code (e.g. `FY4MZ4`); tracking works by code, phone or QR.
