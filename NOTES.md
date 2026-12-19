# Open issues / next steps (19 Dec 2026)

State: live on lamaa-carwash.pages.dev + lamaa-admin.pages.dev, source here is the exact deployed tree.

## 1. Google sign-in: session not established after consent (open)

- OAuth consent screen and Web client are created in the Google Cloud project `lamaa-car-wash` (account hamoudaabdo689@gmail.com) and published to production.
- Client ID: `297943650431-vaptfljerosvjhrhg55o0tlbguos26ru.apps.googleusercontent.com`, stored in settings (`google_client_id`, `google_login_enabled`).
- A real sign-in reached the consent screen and was accepted, but the page then showed the generic server error and `GET /api/customer/me` returned `customer: null`, i.e. no `cid` cookie.
- `POST /api/customer/google` with a malformed credential returns the expected 400, so routing, boot and token verification are reachable.
- Customer id 35 (`hamoudaabdo100@gmail.com`) exists in `users` with role `customer`; confirm from `/api/admin/customers` whether it was created by this attempt and delete it once the flow is verified.
- Next: run `wrangler pages deployment tail <deployment-id> --project-name lamaa-carwash` while repeating the sign-in and read the logged exception (the handler's `wrap()` logs it with `console.error` before returning the generic 500).

## 2. Small bug: google flag

`GET /api/customer/me` returns `google: !!process.env.GOOGLE_CLIENT_ID`, which ignores the settings value. It should read the same value `/api/config` uses.

## 3. Tooling

- Deploy with `wrangler@4`; wrangler 3 fails to publish this worker ("Object.defineProperty called on non-object").
- Static files are embedded in `_worker.js`. After editing `index.html`, `app.js`, `admin.js`, `style.css` or adding a file, run `python3 repack.py` before deploying.
- Pages preview deployments use the Preview environment, which has no database variables: `/` and `/api/*` return 500 there, while static routes work. Use previews for static/worker-loading checks only.

## 4. Queue after that

Paymob admin reconciliation screen (live keys only after the merchant account is activated) → password eye toggle / remember me / duplicate-email switch / autocomplete / forgot password → Madinaty-only enforcement toggle → detailed Madinaty address → free email notifications → static assets to CDN + indexes/pagination + load-test re-run.
