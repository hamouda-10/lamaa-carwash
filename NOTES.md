# Notes / open items (19 Dec 2026)

Live: https://lamaa-carwash.pages.dev · https://lamaa-admin.pages.dev
Source here is the exact deployed tree.

## Google sign-in — working

Flow: the button links to `GET /api/customer/google/start`, which 302s to Google with a CSRF `state` cookie; Google returns to `GET /api/customer/google/callback`, which exchanges the code at `oauth2.googleapis.com/token`, verifies the ID token (signature, `aud`, `iss`, `exp`), finds or creates the customer, sets the `cid` session cookie and redirects to `/`. No popups, no GIS iframe, so it behaves the same on mobile.

Google Cloud project `lamaa-car-wash` (account hamoudaabdo689@gmail.com), consent screen «لمعة مدينتي» published to production.

| Setting | Value |
| --- | --- |
| `google_client_id` | `297943650431-fhno737nbel0aii09fqkjfp660623q6s.apps.googleusercontent.com` (client «Lamaa Web Server») |
| `google_client_secret` | stored in settings, not in this repo |
| redirect URI | `https://lamaa-carwash.pages.dev/api/customer/google/callback` |

The older client `297943650431-vaptfljerosvjhrhg55o0tlbguos26ru` («Lamaa Web», JS origins only) is now unused; `POST /api/customer/google` (ID-token) still exists and accepts it, so it can be deleted once nothing calls it.

Privacy policy and terms (required by Google before publishing): `/privacy` and `/terms`, both served by the worker.

## Server errors

`wrap()` now writes every unhandled exception to the `audit` table with the stack (action `error`), readable at `GET /api/admin/audit`. That is how the Google 500 was found: `could not determine data type of parameter $1` from `jsonb_build_object('gsub',$1)` — fixed with a `::text` cast (the same cast was added to the phone update).

## Tooling

- Deploy with `wrangler@4`; wrangler 3 fails to publish this worker.
- Static files are embedded in `_worker.js`: after editing any file in this directory run `python3 repack.py` before deploying.
- Pages preview deployments have no database variables, so only static routes work there.
- Always deploy both projects (`lamaa-carwash` and `lamaa-admin`); each keeps its own copy of the worker.

## Queue

Paymob admin reconciliation screen (live keys only after the merchant account is activated) → password eye toggle on every field / remember-me session length / duplicate-email switch / autocomplete attributes / customer forgot-password → Madinaty-only toggle in admin → detailed Madinaty address → free email notifications → static assets to CDN + indexes/pagination + load-test re-run.
