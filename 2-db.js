// طبقة قاعدة البيانات: Postgres حقيقي (Supabase / Neon) لو DATABASE_URL موجود، وإلا PGlite محلي للتجربة.
let impl;
async function init() {
  if (process.env.DATABASE_URL) {
    const { Pool } = require('pg');
    const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false }, max: 5 });
    impl = {
      kind: 'postgres',
      query: async (s, p) => (await pool.query(s, p)).rows,
      tx: async (fn) => {
        const c = await pool.connect();
        try {
          await c.query('BEGIN');
          const r = await fn({ query: async (s, p) => (await c.query(s, p)).rows });
          await c.query('COMMIT');
          return r;
        } catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; } finally { c.release(); }
      },
    };
  } else {
    const { PGlite } = require('@electric-sql/pglite');
    const dir = process.env.PGLITE_DIR || './.data';
    const pg = new PGlite(dir);
    await pg.waitReady;
    impl = {
      kind: 'pglite',
      query: async (s, p) => (await pg.query(s, p)).rows,
      tx: async (fn) => pg.transaction(async (t) => fn({ query: async (s, p) => (await t.query(s, p)).rows })),
    };
  }
  return impl;
}
const SCHEMA = `
CREATE TABLE IF NOT EXISTS settings(key text PRIMARY KEY, value jsonb NOT NULL);
CREATE TABLE IF NOT EXISTS services(id serial PRIMARY KEY, name text NOT NULL, description text DEFAULT '', duration_min int NOT NULL, base_price int NOT NULL, active boolean DEFAULT true, sort int DEFAULT 0);
CREATE TABLE IF NOT EXISTS vehicle_types(id serial PRIMARY KEY, name text NOT NULL, multiplier numeric NOT NULL DEFAULT 1, active boolean DEFAULT true, sort int DEFAULT 0);
CREATE TABLE IF NOT EXISTS addons(id serial PRIMARY KEY, name text NOT NULL, price int NOT NULL, duration_min int DEFAULT 0, active boolean DEFAULT true, sort int DEFAULT 0);
CREATE TABLE IF NOT EXISTS employees(id serial PRIMARY KEY, name text NOT NULL, phone text DEFAULT '', active boolean DEFAULT true, hours jsonb NOT NULL, days_off jsonb NOT NULL DEFAULT '[]');
CREATE TABLE IF NOT EXISTS roles(name text PRIMARY KEY, label text NOT NULL, permissions jsonb NOT NULL, builtin boolean DEFAULT false);
CREATE TABLE IF NOT EXISTS users(id serial PRIMARY KEY, username text UNIQUE NOT NULL, name text NOT NULL, role text NOT NULL REFERENCES roles(name), pass_hash text NOT NULL, active boolean DEFAULT true, employee_id int REFERENCES employees(id) ON DELETE SET NULL, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS bookings(id serial PRIMARY KEY, code text UNIQUE NOT NULL, customer_name text NOT NULL, phone text NOT NULL, lat double precision NOT NULL, lon double precision NOT NULL, address text NOT NULL, service_id int REFERENCES services(id), service_name text NOT NULL, vehicle_id int REFERENCES vehicle_types(id), vehicle_name text NOT NULL, car_model text DEFAULT '', car_plate text DEFAULT '', addons jsonb DEFAULT '[]', price int NOT NULL, start_at timestamptz NOT NULL, end_at timestamptz NOT NULL, employee_id int REFERENCES employees(id) ON DELETE SET NULL, status text NOT NULL, payment_method text DEFAULT 'cod', payment_status text DEFAULT 'unpaid', hold_expires timestamptz, notes text DEFAULT '', created_at timestamptz DEFAULT now(), updated_at timestamptz DEFAULT now());
CREATE INDEX IF NOT EXISTS bookings_start ON bookings(start_at);
CREATE INDEX IF NOT EXISTS bookings_emp ON bookings(employee_id, start_at);
CREATE TABLE IF NOT EXISTS notifications(id serial PRIMARY KEY, booking_id int REFERENCES bookings(id) ON DELETE CASCADE, kind text, to_label text, to_phone text NOT NULL, message text NOT NULL, wa_link text NOT NULL, status text NOT NULL DEFAULT 'pending', provider_response text DEFAULT '', created_at timestamptz DEFAULT now(), sent_at timestamptz);
CREATE TABLE IF NOT EXISTS audit(id serial PRIMARY KEY, at timestamptz DEFAULT now(), user_name text, action text, detail text);
`;
module.exports = { init, SCHEMA };
