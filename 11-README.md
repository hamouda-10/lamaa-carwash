# لمعة - نظام حجز غسيل عربيات (Node + Postgres)
Run: `DATABASE_URL=postgres://... OWNER_PASSWORD=... npm start`. Without DATABASE_URL it uses a temporary local DB (demo only).
Env: DATABASE_URL, OWNER_PASSWORD (first owner, user `owner`), MANAGER_PHONE, WHATSAPP_TOKEN + WHATSAPP_PHONE_ID (optional WhatsApp Cloud API).
