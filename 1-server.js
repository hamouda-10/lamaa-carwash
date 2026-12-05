const express = require('express');
const crypto = require('crypto');
const path = require('path');
const { init, SCHEMA } = require('./db');
const L = require('./lib');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '200kb' }));
let db;
const ACTIVE = `('held','confirmed','on_the_way','in_progress')`;
const ALL_PERMS = {
  'bookings.view': 'عرض كل الحجوزات', 'bookings.manage': 'تعديل الحجوزات وتعيين الفنيين',
  'employees.manage': 'إدارة الموظفين ومواعيد الشغل', 'services.manage': 'إدارة الخدمات والأسعار',
  'users.manage': 'إدارة المستخدمين والصلاحيات', 'settings.manage': 'الإعدادات',
  'reports.view': 'التقارير والإيرادات', 'notifications.manage': 'إرسال إشعارات واتساب', 'own_jobs': 'شغل الفني الخاص بيه بس',
};
const ROLES = [
  ['owner', 'صاحب الشركة', Object.keys(ALL_PERMS).filter(p => p !== 'own_jobs')],
  ['manager', 'مدير', ['bookings.view', 'bookings.manage', 'employees.manage', 'services.manage', 'reports.view', 'notifications.manage']],
  ['dispatcher', 'منسق حجوزات', ['bookings.view', 'bookings.manage', 'notifications.manage']],
  ['employee', 'فني', ['own_jobs']],
];
const DEFAULT_HOURS = { 0: [540, 1200], 1: [540, 1200], 2: [540, 1200], 3: [540, 1200], 4: [540, 1200], 5: [840, 1200], 6: [540, 1200] };
const DEFAULT_SETTINGS = {
  brand: 'لمعة', hold_minutes: 10, slot_step: 30, buffer_min: 30, lead_min: 120, max_days_ahead: 14,
  zone: { lat: 30.0444, lon: 31.2357, radius_km: 50, name: 'القاهرة الكبرى' },
  manager_phone: '', public_whatsapp: '', terms: 'الدفع كاش للفني بعد انتهاء الخدمة. ممكن تلغي أو تأجل لحد ساعتين قبل الميعاد.',
  cancel_before_min: 120, instapay_address: '', instapay_name: '',
};

async function getSettings(q = db) {
  const rows = await q.query('SELECT key,value FROM settings');
  const s = { ...DEFAULT_SETTINGS };
  for (const r of rows) s[r.key] = r.value;
  return s;
}
async function setSetting(k, v) { await db.query('INSERT INTO settings(key,value) VALUES($1,$2) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value', [k, JSON.stringify(v)]); }

async function migrate() {
  for (const stmt of SCHEMA.split(';\n').map(s => s.trim()).filter(Boolean)) await db.query(stmt);
  for (const [n, l, p] of ROLES) await db.query('INSERT INTO roles(name,label,permissions,builtin) VALUES($1,$2,$3,true) ON CONFLICT(name) DO NOTHING', [n, l, JSON.stringify(p)]);
  if (!(await db.query("SELECT 1 FROM settings WHERE key='session_secret'")).length) await setSetting('session_secret', crypto.randomBytes(32).toString('hex'));
  if (!(await db.query('SELECT 1 FROM settings WHERE key=$1', ['seeded'])).length) {
    const sv = [['غسيل خارجي', 'شامبو + شطف + تنشيف + تلميع الزجاج', 60, 180], ['غسيل داخلي وخارجي', 'غسيل خارجي + تنظيف داخلي بالمكنسة والتنشيف', 90, 300], ['غسيل وتلميع (واكس)', 'غسيل كامل + واكس حماية للبودي', 120, 500], ['تنظيف داخلي عميق', 'فرش وسقف وتابلوه وأبواب بالبخار', 180, 800], ['باقة VIP كاملة', 'غسيل + واكس + تنظيف عميق + معطر', 240, 1200]];
    for (let i = 0; i < sv.length; i++) await db.query('INSERT INTO services(name,description,duration_min,base_price,sort) VALUES($1,$2,$3,$4,$5)', [...sv[i], i]);
    const vt = [['سيدان / هاتشباك', 1], ['SUV / كروس أوفر', 1.3], ['دفع رباعي كبير / ميني فان', 1.6]];
    for (let i = 0; i < vt.length; i++) await db.query('INSERT INTO vehicle_types(name,multiplier,sort) VALUES($1,$2,$3)', [...vt[i], i]);
    const ad = [['تلميع الكاوتش', 50, 10], ['معطر داخلي', 40, 5], ['تنظيف الموتور', 150, 30], ['إزالة شعر الحيوانات', 120, 30]];
    for (let i = 0; i < ad.length; i++) await db.query('INSERT INTO addons(name,price,duration_min,sort) VALUES($1,$2,$3,$4)', [...ad[i], i]);
    for (const n of ['فني ١ (غيّر الاسم)', 'فني ٢ (غيّر الاسم)']) await db.query('INSERT INTO employees(name,hours) VALUES($1,$2)', [n, JSON.stringify(DEFAULT_HOURS)]);
    await setSetting('manager_phone', process.env.MANAGER_PHONE || '');
    await setSetting('seeded', true);
  }
  const owner = process.env.OWNER_USERNAME || 'owner';
  if (!(await db.query("SELECT 1 FROM users WHERE role='owner' LIMIT 1")).length) {
    const pw = process.env.OWNER_PASSWORD;
    if (pw) { await db.query('INSERT INTO users(username,name,role,pass_hash) VALUES($1,$2,$3,$4)', [owner, 'صاحب الشركة', 'owner', L.hashPw(pw)]); console.log('owner created'); }
    else console.log('NO OWNER: set OWNER_PASSWORD env to create the first owner');
  }
}

// ---------- availability ----------
function priceFor(svc, veh, addons) { return Math.round(svc.base_price * Number(veh.multiplier) / 10) * 10 + addons.reduce((a, x) => a + x.price, 0); }
async function loadQuote(q, { service_id, vehicle_id, addon_ids }) {
  const svc = (await q.query('SELECT * FROM services WHERE id=$1 AND active', [Number(service_id)]))[0];
  const veh = (await q.query('SELECT * FROM vehicle_types WHERE id=$1 AND active', [Number(vehicle_id)]))[0];
  if (!svc || !veh) return null;
  const ids = (Array.isArray(addon_ids) ? addon_ids : []).map(Number).filter(Number.isInteger);
  const addons = ids.length ? await q.query('SELECT * FROM addons WHERE active AND id = ANY($1::int[])', [ids]) : [];
  const duration = svc.duration_min + addons.reduce((a, x) => a + x.duration_min, 0);
  return { svc, veh, addons, duration, price: priceFor(svc, veh, addons) };
}
async function employeeBusy(q, empId, startMs, endMs, buf, excludeId) {
  const r = await q.query(`SELECT 1 FROM bookings WHERE employee_id=$1 AND status IN ${ACTIVE} AND (status<>'held' OR hold_expires>now()) AND id<>$4 AND start_at < $3 AND end_at > $2 LIMIT 1`,
    [empId, new Date(startMs - buf * 60000), new Date(endMs + buf * 60000), excludeId || 0]);
  return r.length > 0;
}
function empWorks(emp, dateStr, startMs, endMs) {
  if ((emp.days_off || []).includes(dateStr)) return false;
  const h = emp.hours[L.dow(dateStr)];
  if (!h) return false;
  return startMs >= L.localToUtc(dateStr, h[0]) && endMs <= L.localToUtc(dateStr, h[1]);
}
async function freeEmployees(q, st, startMs, endMs, excludeId) {
  const dateStr = L.localDate(startMs);
  const emps = await q.query('SELECT * FROM employees WHERE active ORDER BY id');
  const out = [];
  for (const e of emps) if (empWorks(e, dateStr, startMs, endMs) && !(await employeeBusy(q, e.id, startMs, endMs, st.buffer_min, excludeId))) out.push(e);
  if (out.length > 1) { // الأقل شغل في اليوم الأول
    const cnt = await q.query(`SELECT employee_id, count(*)::int c FROM bookings WHERE status IN ${ACTIVE} AND start_at>=$1 AND start_at<$2 GROUP BY 1`, [new Date(L.localToUtc(dateStr, 0)), new Date(L.localToUtc(L.addDays(dateStr, 1), 0))]);
    const m = Object.fromEntries(cnt.map(r => [r.employee_id, r.c]));
    out.sort((a, b) => (m[a.id] || 0) - (m[b.id] || 0));
  }
  return out;
}
async function slotsFor(dateStr, quote) {
  const st = await getSettings();
  const now = Date.now();
  const today = L.localDate(now);
  if (dateStr < today || dateStr > L.addDays(today, st.max_days_ahead)) return [];
  const emps = await db.query('SELECT * FROM employees WHERE active');
  const res = [];
  const mins = new Set();
  for (const e of emps) { const h = e.hours[L.dow(dateStr)]; if (h && !(e.days_off || []).includes(dateStr)) for (let m = h[0]; m + quote.duration <= h[1]; m += st.slot_step) mins.add(m); }
  for (const m of [...mins].sort((a, b) => a - b)) {
    const s = L.localToUtc(dateStr, m), e = s + quote.duration * 60000;
    if (s < now + st.lead_min * 60000) continue;
    const free = await freeEmployees(db, st, s, e);
    if (free.length) res.push({ time: L.hh(m), start: new Date(s).toISOString() });
  }
  return res;
}

// ---------- notifications ----------
async function sendWhatsApp(phone, text) {
  const token = process.env.WHATSAPP_TOKEN, id = process.env.WHATSAPP_PHONE_ID;
  if (!token || !id) return null;
  try {
    const r = await fetch(`https://graph.facebook.com/v20.0/${id}/messages`, { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify({ messaging_product: 'whatsapp', to: '2' + phone, type: 'text', text: { body: text } }) });
    const j = await r.text();
    return { ok: r.ok, body: j.slice(0, 500) };
  } catch (e) { return { ok: false, body: String(e).slice(0, 300) }; }
}
function bookingText(b, title, empName, st) {
  const pay = b.payment_status === 'paid' ? 'مدفوع' : b.payment_method === 'instapay' ? 'إنستا باي - لسه بيتراجع' : 'كاش عند الخدمة';
  const addons = (b.addons || []).map(a => a.name).join('، ');
  return [`${title} #${b.code}`, `الاسم: ${b.customer_name}`, `الموبايل: ${b.phone}`, `الخدمة: ${b.service_name}${addons ? ' + ' + addons : ''}`, `العربية: ${b.vehicle_name}${b.car_model ? ' - ' + b.car_model : ''}${b.car_plate ? ' - ' + b.car_plate : ''}`,
    `الميعاد: ${L.arDate(new Date(b.start_at).getTime())} الساعة ${L.arTime(new Date(b.start_at).getTime())}`, `العنوان: ${b.address}`, `الموقع: https://maps.google.com/?q=${b.lat},${b.lon}`, `المبلغ: ${b.price} جنيه (${pay})`, `الفني: ${empName || 'لسه متعينش'}`, b.notes ? `ملاحظات: ${b.notes}` : null].filter(Boolean).join('\n');
}
async function notify(b, kind, title) {
  const st = await getSettings();
  const emp = b.employee_id ? (await db.query('SELECT * FROM employees WHERE id=$1', [b.employee_id]))[0] : null;
  const text = bookingText(b, title, emp && emp.name, st);
  const targets = [];
  if (st.manager_phone && L.normPhone(st.manager_phone)) targets.push(['المدير', L.normPhone(st.manager_phone)]);
  if (emp && emp.phone && L.normPhone(emp.phone)) targets.push(['الفني ' + emp.name, L.normPhone(emp.phone)]);
  for (const [label, phone] of targets) {
    const r = await sendWhatsApp(phone, text);
    await db.query('INSERT INTO notifications(booking_id,kind,to_label,to_phone,message,wa_link,status,provider_response,sent_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)',
      [b.id, kind, label, phone, text, L.waLink(phone, text), r ? (r.ok ? 'sent' : 'failed') : 'pending', r ? r.body : '', r && r.ok ? new Date() : null]);
  }
}

// ---------- auth ----------
let SECRET;
function sign(o) { const p = Buffer.from(JSON.stringify(o)).toString('base64url'); return p + '.' + crypto.createHmac('sha256', SECRET).update(p).digest('base64url'); }
function verify(t) { if (!t) return null; const [p, s] = t.split('.'); if (!p || !s) return null; const e = crypto.createHmac('sha256', SECRET).update(p).digest('base64url'); if (e.length !== s.length || !crypto.timingSafeEqual(Buffer.from(e), Buffer.from(s))) return null; const o = JSON.parse(Buffer.from(p, 'base64url').toString()); return o.exp > Date.now() ? o : null; }
function cookie(req, n) { const m = (req.headers.cookie || '').split(/;\s*/).find(c => c.startsWith(n + '=')); return m ? decodeURIComponent(m.slice(n.length + 1)) : null; }
const hits = new Map();
function limit(key, max, winMs) { const now = Date.now(); const a = (hits.get(key) || []).filter(t => now - t < winMs); a.push(now); hits.set(key, a); return a.length > max; }
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (!v.some(t => now - t < 3600000)) hits.delete(k); }, 600000).unref();
async function auth(req, res, next) {
  const s = verify(cookie(req, 'sid'));
  if (!s) return res.status(401).json({ error: 'سجل دخول الأول' });
  const u = (await db.query('SELECT u.*, r.permissions, r.label role_label FROM users u JOIN roles r ON r.name=u.role WHERE u.id=$1 AND u.active', [s.uid]))[0];
  if (!u) return res.status(401).json({ error: 'الحساب مش شغال' });
  req.user = { id: u.id, username: u.username, name: u.name, role: u.role, role_label: u.role_label, employee_id: u.employee_id, perms: u.permissions };
  next();
}
const can = (...perms) => (req, res, next) => perms.some(p => req.user.perms.includes(p)) ? next() : res.status(403).json({ error: 'مفيش صلاحية للعملية دي' });
const wrap = (fn) => (req, res) => Promise.resolve(fn(req, res)).catch(e => { console.error(e); res.status(500).json({ error: 'حصل خطأ في السيرفر' }); });
const audit = (u, a, d) => db.query('INSERT INTO audit(user_name,action,detail) VALUES($1,$2,$3)', [u.username, a, String(d).slice(0, 500)]).catch(() => {});

// ---------- public API ----------
app.get('/healthz', (q, r) => r.json({ ok: true, db: db.kind }));
app.get('/api/config', wrap(async (req, res) => {
  const st = await getSettings();
  res.json({
    brand: st.brand, zone: st.zone, hold_minutes: st.hold_minutes, terms: st.terms, max_days_ahead: st.max_days_ahead, public_whatsapp: st.public_whatsapp, cancel_before_min: st.cancel_before_min, today: L.localDate(Date.now()),
    services: await db.query('SELECT id,name,description,duration_min,base_price FROM services WHERE active ORDER BY sort,id'),
    vehicles: await db.query('SELECT id,name,multiplier::float multiplier FROM vehicle_types WHERE active ORDER BY sort,id'),
    addons: await db.query('SELECT id,name,price,duration_min FROM addons WHERE active ORDER BY sort,id'),
    payment_methods: [{ id: 'cod', label: 'كاش للفني بعد الخدمة', enabled: true }, { id: 'instapay', label: 'إنستا باي (تحويل)', enabled: !!st.instapay_address, address: st.instapay_address, holder: st.instapay_name, note: st.instapay_address ? '' : 'قريباً' }, { id: 'card', label: 'فيزا / ماستركارد', enabled: !!process.env.PAYMOB_API_KEY, note: process.env.PAYMOB_API_KEY ? '' : 'قريباً (في انتظار حساب التاجر)' }],
  });
}));
app.post('/api/quote', wrap(async (req, res) => {
  const qt = await loadQuote(db, req.body);
  if (!qt) return res.status(400).json({ error: 'اختار الخدمة ونوع العربية' });
  res.json({ price: qt.price, duration: qt.duration });
}));
app.post('/api/slots', wrap(async (req, res) => {
  if (limit('slots' + req.ip, 120, 600000)) return res.status(429).json({ error: 'استنى شوية وجرب تاني' });
  const qt = await loadQuote(db, req.body);
  if (!qt || !/^\d{4}-\d{2}-\d{2}$/.test(req.body.date || '')) return res.status(400).json({ error: 'بيانات ناقصة' });
  res.json({ slots: await slotsFor(req.body.date, qt), price: qt.price, duration: qt.duration });
}));
app.post('/api/bookings', wrap(async (req, res) => {
  if (limit('book' + req.ip, 10, 3600000)) return res.status(429).json({ error: 'حجزت كتير في وقت قصير، جرب بعد شوية' });
  const b = req.body;
  const phone = L.normPhone(b.phone);
  const name = String(b.name || '').trim().slice(0, 80);
  const address = String(b.address || '').trim().slice(0, 300);
  const lat = Number(b.lat), lon = Number(b.lon);
  if (name.length < 2) return res.status(400).json({ error: 'اكتب اسمك' });
  if (!phone) return res.status(400).json({ error: 'رقم الموبايل لازم يبقى مصري صح (مثال 01012345678)' });
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || address.length < 3) return res.status(400).json({ error: 'حدد مكانك على الخريطة واكتب العنوان' });
  const st = await getSettings();
  if (L.haversine(lat, lon, st.zone.lat, st.zone.lon) > st.zone.radius_km) return res.status(400).json({ error: `مكانك برة منطقة الخدمة (${st.zone.name})` });
  const start = Date.parse(b.start);
  if (!Number.isFinite(start)) return res.status(400).json({ error: 'اختار الميعاد' });
  try {
    const row = await db.tx(async (t) => {
      await t.query('SELECT pg_advisory_xact_lock(7001)').catch(() => {});
      const qt = await loadQuote(t, b);
      if (!qt) throw Object.assign(new Error('x'), { http: [400, 'الخدمة أو العربية مش متاحة'] });
      const end = start + qt.duration * 60000;
      if (start < Date.now() + st.lead_min * 60000 || L.localDate(start) > L.addDays(L.localDate(Date.now()), st.max_days_ahead)) throw Object.assign(new Error('x'), { http: [409, 'الميعاد ده مبقاش متاح'] });
      const free = await freeEmployees(t, st, start, end);
      if (!free.length) throw Object.assign(new Error('x'), { http: [409, 'الميعاد ده اتحجز لسه، اختار ميعاد تاني'] });
      const hold = new Date(Date.now() + st.hold_minutes * 60000);
      let c, tries = 0;
      do { c = L.code(); tries++; } while ((await t.query('SELECT 1 FROM bookings WHERE code=$1', [c])).length && tries < 5);
      const r = await t.query(`INSERT INTO bookings(code,customer_name,phone,lat,lon,address,service_id,service_name,vehicle_id,vehicle_name,car_model,car_plate,addons,price,start_at,end_at,employee_id,status,hold_expires,notes)
        VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,'held',$18,$19) RETURNING *`,
        [c, name, phone, lat, lon, address, qt.svc.id, qt.svc.name, qt.veh.id, qt.veh.name, String(b.car_model || '').slice(0, 60), String(b.car_plate || '').slice(0, 20), JSON.stringify(qt.addons.map(a => ({ id: a.id, name: a.name, price: a.price }))), qt.price, new Date(start), new Date(end), free[0].id, hold, String(b.notes || '').slice(0, 300)]);
      return r[0];
    });
    res.json({ code: row.code, price: row.price, hold_expires: row.hold_expires, start: row.start_at });
  } catch (e) { if (e.http) return res.status(e.http[0]).json({ error: e.http[1] }); throw e; }
}));
async function publicBooking(code, phone) {
  const b = (await db.query('SELECT b.*, e.name emp_name FROM bookings b LEFT JOIN employees e ON e.id=b.employee_id WHERE b.code=$1', [String(code || '').toUpperCase()]))[0];
  if (!b) return null;
  if (phone && L.normPhone(phone) !== b.phone) return null;
  if (b.status === 'held' && new Date(b.hold_expires) < new Date()) { await db.query("UPDATE bookings SET status='expired', updated_at=now() WHERE id=$1", [b.id]); b.status = 'expired'; }
  return b;
}
function shapePublic(b) { return { code: b.code, status: b.status, name: b.customer_name, service: b.service_name, vehicle: b.vehicle_name, addons: b.addons, address: b.address, price: b.price, start: b.start_at, hold_expires: b.hold_expires, payment_method: b.payment_method, payment_status: b.payment_status, employee: b.status === 'held' ? null : b.emp_name }; }
app.get('/api/bookings/:code', wrap(async (req, res) => {
  if (limit('look' + req.ip, 60, 600000)) return res.status(429).json({ error: 'استنى شوية' });
  const b = await publicBooking(req.params.code, req.query.phone);
  if (!b) return res.status(404).json({ error: 'مفيش حجز بالبيانات دي' });
  res.json(shapePublic(b));
}));
app.post('/api/bookings/:code/pay', wrap(async (req, res) => {
  const { phone, method } = req.body;
  const b = await publicBooking(req.params.code, phone);
  if (!b) return res.status(404).json({ error: 'الحجز مش موجود' });
  if (b.status === 'expired') return res.status(410).json({ error: 'الوقت خلص والميعاد اتفك. احجز من الأول.' });
  if (b.status !== 'held') return res.json(shapePublic(b));
  const st = await getSettings();
  let pstat = 'unpaid';
  if (method === 'instapay') {
    const ref = String(req.body.reference || '').trim();
    if (!st.instapay_address) return res.status(400).json({ error: 'إنستا باي لسه مش متاح' });
    if (ref.length < 6 || ref.length > 40) return res.status(400).json({ error: 'اكتب رقم العملية اللي ظهر بعد التحويل' });
    pstat = 'awaiting_check';
    await db.query("UPDATE bookings SET notes = notes || $2 WHERE id=$1", [b.id, ` | InstaPay ref: ${ref}`]);
  } else if (method !== 'cod') return res.status(400).json({ error: 'طريقة الدفع دي لسه مش متاحة' });
  await db.query("UPDATE bookings SET status='confirmed', payment_method=$2, payment_status=$3, hold_expires=NULL, updated_at=now() WHERE id=$1 AND status='held'", [b.id, method, pstat]);
  const nb = (await db.query('SELECT b.*, e.name emp_name FROM bookings b LEFT JOIN employees e ON e.id=b.employee_id WHERE b.id=$1', [b.id]))[0];
  await notify(nb, 'new', 'حجز جديد');
  res.json(shapePublic(nb));
}));
app.post('/api/bookings/:code/cancel', wrap(async (req, res) => {
  const b = await publicBooking(req.params.code, req.body.phone);
  if (!b) return res.status(404).json({ error: 'الحجز مش موجود' });
  const st = await getSettings();
  if (!['held', 'confirmed'].includes(b.status)) return res.status(409).json({ error: 'الحجز ده مينفعش يتلغي دلوقتي' });
  if (b.status === 'confirmed' && new Date(b.start_at).getTime() - Date.now() < st.cancel_before_min * 60000) return res.status(409).json({ error: 'فات وقت الإلغاء المجاني، كلم الدعم' });
  await db.query("UPDATE bookings SET status='cancelled', updated_at=now() WHERE id=$1", [b.id]);
  if (b.status === 'confirmed') await notify({ ...b, status: 'cancelled' }, 'cancel', 'تم إلغاء الحجز من العميل');
  res.json({ ok: true });
}));

// ---------- auth API ----------
app.post('/api/auth/login', wrap(async (req, res) => {
  const { username, password } = req.body;
  if (limit('login' + req.ip, 10, 600000) || limit('loginu' + String(username).toLowerCase(), 10, 600000)) return res.status(429).json({ error: 'محاولات كتير، استنى 10 دقايق' });
  const u = (await db.query('SELECT * FROM users WHERE lower(username)=lower($1) AND active', [String(username || '')]))[0];
  if (!u || !L.checkPw(String(password || ''), u.pass_hash)) return res.status(401).json({ error: 'اسم المستخدم أو الباسورد غلط' });
  res.setHeader('Set-Cookie', `sid=${encodeURIComponent(sign({ uid: u.id, exp: Date.now() + 7 * 864e5 }))}; HttpOnly; Path=/; Max-Age=${7 * 86400}; SameSite=Lax${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`);
  res.json({ ok: true });
}));
app.post('/api/auth/logout', (req, res) => { res.setHeader('Set-Cookie', 'sid=; HttpOnly; Path=/; Max-Age=0'); res.json({ ok: true }); });
app.get('/api/admin/me', auth, (req, res) => res.json({ user: req.user, perms: ALL_PERMS }));
app.post('/api/admin/password', auth, wrap(async (req, res) => {
  const { old, next } = req.body;
  const u = (await db.query('SELECT * FROM users WHERE id=$1', [req.user.id]))[0];
  if (!L.checkPw(String(old || ''), u.pass_hash)) return res.status(400).json({ error: 'الباسورد القديم غلط' });
  if (String(next || '').length < 8) return res.status(400).json({ error: 'الباسورد الجديد لازم 8 حروف على الأقل' });
  await db.query('UPDATE users SET pass_hash=$1 WHERE id=$2', [L.hashPw(next), u.id]);
  res.json({ ok: true });
}));

// ---------- admin: bookings ----------
const BSEL = `SELECT b.*, e.name emp_name, e.phone emp_phone FROM bookings b LEFT JOIN employees e ON e.id=b.employee_id`;
app.get('/api/admin/bookings', auth, can('bookings.view', 'own_jobs'), wrap(async (req, res) => {
  const { from, to, status, q } = req.query;
  const w = [`(b.status<>'held' OR b.hold_expires>now() OR $1)`], p = [req.query.holds === '1'];
  if (!req.user.perms.includes('bookings.view')) { p.push(req.user.employee_id || 0); w.push(`b.employee_id=$${p.length}`); w.push(`b.status<>'held'`); }
  if (/^\d{4}-\d{2}-\d{2}$/.test(from || '')) { p.push(new Date(L.localToUtc(from, 0))); w.push(`b.start_at>=$${p.length}`); }
  if (/^\d{4}-\d{2}-\d{2}$/.test(to || '')) { p.push(new Date(L.localToUtc(L.addDays(to, 1), 0))); w.push(`b.start_at<$${p.length}`); }
  if (status) { p.push(status); w.push(`b.status=$${p.length}`); }
  if (q) { p.push('%' + q + '%'); w.push(`(b.customer_name ILIKE $${p.length} OR b.phone ILIKE $${p.length} OR b.code ILIKE $${p.length})`); }
  res.json(await db.query(`${BSEL} WHERE ${w.join(' AND ')} ORDER BY b.start_at LIMIT 500`, p));
}));
const FLOW = { confirmed: ['on_the_way', 'in_progress', 'done', 'cancelled'], on_the_way: ['in_progress', 'done', 'cancelled'], in_progress: ['done', 'cancelled'], held: ['confirmed', 'cancelled'] };
app.patch('/api/admin/bookings/:id', auth, can('bookings.manage', 'own_jobs'), wrap(async (req, res) => {
  const id = Number(req.params.id);
  const b = (await db.query(`${BSEL} WHERE b.id=$1`, [id]))[0];
  if (!b) return res.status(404).json({ error: 'الحجز مش موجود' });
  const manage = req.user.perms.includes('bookings.manage');
  if (!manage && b.employee_id !== req.user.employee_id) return res.status(403).json({ error: 'الحجز ده مش بتاعك' });
  const st = await getSettings();
  const { status, employee_id, payment_status, date, time } = req.body;
  const set = [], p = [];
  let notifyTitle = null;
  if (status && status !== b.status) {
    if (!manage && !['on_the_way', 'in_progress', 'done'].includes(status)) return res.status(403).json({ error: 'مفيش صلاحية' });
    if (!(FLOW[b.status] || []).includes(status)) return res.status(409).json({ error: 'مينفعش تغير الحالة دي' });
    p.push(status); set.push(`status=$${p.length}`);
    if (status === 'confirmed') set.push('hold_expires=NULL');
    if (status === 'done' && b.payment_method === 'cod' && b.payment_status === 'unpaid') { set.push("payment_status='paid'"); }
    if (status === 'cancelled') notifyTitle = 'تم إلغاء الحجز';
  }
  if (manage && payment_status && ['paid', 'unpaid', 'refunded', 'awaiting_check'].includes(payment_status)) { p.push(payment_status); set.push(`payment_status=$${p.length}`); }
  let newStart = new Date(b.start_at).getTime(), newEnd = new Date(b.end_at).getTime(), newEmp = b.employee_id;
  if (manage && date && time) {
    const [h, m] = time.split(':').map(Number); const dur = newEnd - newStart;
    newStart = L.localToUtc(date, h * 60 + m); newEnd = newStart + dur;
    p.push(new Date(newStart)); set.push(`start_at=$${p.length}`); p.push(new Date(newEnd)); set.push(`end_at=$${p.length}`);
    notifyTitle = 'تم تغيير ميعاد الحجز';
  }
  if (manage && employee_id !== undefined && Number(employee_id) !== b.employee_id) { newEmp = Number(employee_id); p.push(newEmp); set.push(`employee_id=$${p.length}`); notifyTitle = notifyTitle || 'تعيين فني على الحجز'; }
  if ((employee_id !== undefined || (date && time)) && manage && newEmp) {
    const emp = (await db.query('SELECT * FROM employees WHERE id=$1 AND active', [newEmp]))[0];
    if (!emp) return res.status(400).json({ error: 'الفني مش موجود أو موقوف' });
    if (await employeeBusy(db, newEmp, newStart, newEnd, st.buffer_min, id)) return res.status(409).json({ error: 'الفني ده عنده شغل في الوقت ده' });
    if (!req.body.force && !empWorks(emp, L.localDate(newStart), newStart, newEnd)) return res.status(409).json({ error: 'الوقت ده برة مواعيد شغل الفني. ابعت force لو عايز تكمل.', can_force: true });
  }
  if (!set.length) return res.json(b);
  set.push('updated_at=now()');
  p.push(id);
  await db.query(`UPDATE bookings SET ${set.join(',')} WHERE id=$${p.length}`, p);
  const nb = (await db.query(`${BSEL} WHERE b.id=$1`, [id]))[0];
  if (notifyTitle && nb.status !== 'held') await notify(nb, 'update', notifyTitle);
  await audit(req.user, 'booking.update', `#${b.code} ${JSON.stringify(req.body)}`);
  res.json(nb);
}));
app.get('/api/admin/stats', auth, can('reports.view'), wrap(async (req, res) => {
  const today = L.localDate(Date.now());
  const r = async (a, b) => (await db.query(`SELECT count(*)::int n, coalesce(sum(price) FILTER (WHERE status<>'cancelled'),0)::int revenue, count(*) FILTER (WHERE status='done')::int done, coalesce(sum(price) FILTER (WHERE status='done'),0)::int done_revenue FROM bookings WHERE status NOT IN ('held','expired') AND start_at>=$1 AND start_at<$2`, [new Date(L.localToUtc(a, 0)), new Date(L.localToUtc(b, 0))]))[0];
  const byService = await db.query(`SELECT service_name name, count(*)::int n, sum(price)::int revenue FROM bookings WHERE status IN ('confirmed','on_the_way','in_progress','done') AND start_at>=$1 GROUP BY 1 ORDER BY 2 DESC`, [new Date(L.localToUtc(L.addDays(today, -29), 0))]);
  const byEmp = await db.query(`SELECT coalesce(e.name,'—') name, count(*)::int n, sum(b.price)::int revenue FROM bookings b LEFT JOIN employees e ON e.id=b.employee_id WHERE b.status='done' AND b.start_at>=$1 GROUP BY 1 ORDER BY 2 DESC`, [new Date(L.localToUtc(L.addDays(today, -29), 0))]);
  res.json({ today: await r(today, L.addDays(today, 1)), week: await r(L.addDays(today, -6), L.addDays(today, 1)), month: await r(L.addDays(today, -29), L.addDays(today, 1)), byService, byEmp });
}));

// ---------- admin: employees ----------
app.get('/api/admin/employees', auth, can('bookings.view', 'employees.manage'), wrap(async (req, res) => res.json(await db.query('SELECT * FROM employees ORDER BY id'))));
function cleanHours(h) { const o = {}; for (let d = 0; d < 7; d++) { const x = h && h[d]; if (x && Number.isInteger(x[0]) && Number.isInteger(x[1]) && x[0] >= 0 && x[1] <= 1440 && x[0] < x[1]) o[d] = [x[0], x[1]]; else o[d] = null; } return o; }
app.post('/api/admin/employees', auth, can('employees.manage'), wrap(async (req, res) => {
  const b = req.body; const phone = b.phone ? L.normPhone(b.phone) : '';
  if (!String(b.name || '').trim()) return res.status(400).json({ error: 'اكتب اسم الموظف' });
  if (b.phone && !phone) return res.status(400).json({ error: 'رقم الموبايل مش صح' });
  const r = await db.query('INSERT INTO employees(name,phone,hours,days_off) VALUES($1,$2,$3,$4) RETURNING *', [b.name.trim(), phone, JSON.stringify(cleanHours(b.hours || DEFAULT_HOURS)), JSON.stringify([])]);
  await audit(req.user, 'employee.create', b.name); res.json(r[0]);
}));
app.patch('/api/admin/employees/:id', auth, can('employees.manage'), wrap(async (req, res) => {
  const b = req.body, id = Number(req.params.id); const set = [], p = [];
  if (b.name !== undefined) { p.push(String(b.name).trim()); set.push(`name=$${p.length}`); }
  if (b.phone !== undefined) { const ph = b.phone ? L.normPhone(b.phone) : ''; if (b.phone && !ph) return res.status(400).json({ error: 'رقم الموبايل مش صح' }); p.push(ph); set.push(`phone=$${p.length}`); }
  if (b.active !== undefined) { p.push(!!b.active); set.push(`active=$${p.length}`); }
  if (b.hours) { p.push(JSON.stringify(cleanHours(b.hours))); set.push(`hours=$${p.length}`); }
  if (Array.isArray(b.days_off)) { p.push(JSON.stringify(b.days_off.filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d)))); set.push(`days_off=$${p.length}`); }
  if (!set.length) return res.json({ ok: true });
  p.push(id); await db.query(`UPDATE employees SET ${set.join(',')} WHERE id=$${p.length}`, p);
  await audit(req.user, 'employee.update', id + ' ' + Object.keys(b).join(','));
  res.json((await db.query('SELECT * FROM employees WHERE id=$1', [id]))[0]);
}));
app.delete('/api/admin/employees/:id', auth, can('employees.manage'), wrap(async (req, res) => {
  const id = Number(req.params.id);
  const n = (await db.query(`SELECT count(*)::int c FROM bookings WHERE employee_id=$1 AND status IN ('confirmed','on_the_way','in_progress') AND start_at>now()`, [id]))[0].c;
  if (n) return res.status(409).json({ error: `عنده ${n} حجوزات جاية. انقلها لفني تاني أو وقفه بدل ما تمسحه.` });
  await db.query('DELETE FROM employees WHERE id=$1', [id]); await audit(req.user, 'employee.delete', id); res.json({ ok: true });
}));

// ---------- admin: catalog ----------
const CAT = { services: ['services', ['name', 'description', 'duration_min', 'base_price', 'active', 'sort']], vehicles: ['vehicle_types', ['name', 'multiplier', 'active', 'sort']], addons: ['addons', ['name', 'price', 'duration_min', 'active', 'sort']] };
for (const [route, [table, cols]] of Object.entries(CAT)) {
  app.get(`/api/admin/${route}`, auth, can('services.manage', 'bookings.view'), wrap(async (req, res) => res.json(await db.query(`SELECT * FROM ${table} ORDER BY sort,id`))));
  app.post(`/api/admin/${route}`, auth, can('services.manage'), wrap(async (req, res) => {
    const b = req.body; if (!String(b.name || '').trim()) return res.status(400).json({ error: 'الاسم مطلوب' });
    const use = cols.filter(c => b[c] !== undefined);
    const r = await db.query(`INSERT INTO ${table}(${use.join(',')}) VALUES(${use.map((_, i) => '$' + (i + 1)).join(',')}) RETURNING *`, use.map(c => b[c]));
    await audit(req.user, route + '.create', b.name); res.json(r[0]);
  }));
  app.patch(`/api/admin/${route}/:id`, auth, can('services.manage'), wrap(async (req, res) => {
    const b = req.body, use = cols.filter(c => b[c] !== undefined); if (!use.length) return res.json({ ok: true });
    const p = use.map(c => b[c]); p.push(Number(req.params.id));
    await db.query(`UPDATE ${table} SET ${use.map((c, i) => `${c}=$${i + 1}`).join(',')} WHERE id=$${p.length}`, p);
    await audit(req.user, route + '.update', req.params.id + ' ' + use.join(',')); res.json({ ok: true });
  }));
}

// ---------- admin: users & roles ----------
app.get('/api/admin/users', auth, can('users.manage'), wrap(async (req, res) => res.json({ users: await db.query('SELECT id,username,name,role,active,employee_id,created_at FROM users ORDER BY id'), roles: await db.query('SELECT * FROM roles ORDER BY builtin DESC,name') })));
app.post('/api/admin/users', auth, can('users.manage'), wrap(async (req, res) => {
  const b = req.body;
  if (!/^[a-zA-Z0-9_.]{3,30}$/.test(b.username || '')) return res.status(400).json({ error: 'اسم المستخدم 3-30 حرف إنجليزي أو أرقام' });
  if (String(b.password || '').length < 8) return res.status(400).json({ error: 'الباسورد 8 حروف على الأقل' });
  if (!(await db.query('SELECT 1 FROM roles WHERE name=$1', [b.role])).length) return res.status(400).json({ error: 'الدور مش موجود' });
  if (b.role === 'owner' && req.user.role !== 'owner') return res.status(403).json({ error: 'بس صاحب الشركة يضيف صاحب شركة' });
  try { const r = await db.query('INSERT INTO users(username,name,role,pass_hash,employee_id) VALUES($1,$2,$3,$4,$5) RETURNING id', [b.username, String(b.name || b.username).trim(), b.role, L.hashPw(b.password), b.employee_id || null]); await audit(req.user, 'user.create', b.username); res.json({ id: r[0].id }); }
  catch (e) { if (/unique/i.test(String(e))) return res.status(409).json({ error: 'اسم المستخدم موجود' }); throw e; }
}));
app.patch('/api/admin/users/:id', auth, can('users.manage'), wrap(async (req, res) => {
  const id = Number(req.params.id), b = req.body; const t = (await db.query('SELECT * FROM users WHERE id=$1', [id]))[0];
  if (!t) return res.status(404).json({ error: 'مش موجود' });
  if (t.role === 'owner' && req.user.role !== 'owner') return res.status(403).json({ error: 'مفيش صلاحية' });
  if (id === req.user.id && (b.active === false || (b.role && b.role !== t.role))) return res.status(400).json({ error: 'مينفعش تغير حسابك انت' });
  const set = [], p = [];
  for (const k of ['name', 'role', 'active', 'employee_id']) if (b[k] !== undefined) { p.push(b[k]); set.push(`${k}=$${p.length}`); }
  if (b.password) { if (b.password.length < 8) return res.status(400).json({ error: 'الباسورد 8 حروف على الأقل' }); p.push(L.hashPw(b.password)); set.push(`pass_hash=$${p.length}`); }
  if (!set.length) return res.json({ ok: true });
  p.push(id); await db.query(`UPDATE users SET ${set.join(',')} WHERE id=$${p.length}`, p); await audit(req.user, 'user.update', t.username + ' ' + Object.keys(b).filter(k => k !== 'password').join(','));
  res.json({ ok: true });
}));
app.post('/api/admin/roles', auth, can('users.manage'), wrap(async (req, res) => {
  const { name, label, permissions } = req.body;
  if (!/^[a-z_]{3,20}$/.test(name || '') || !label) return res.status(400).json({ error: 'اسم الدور بالإنجليزي صغير + عنوان عربي' });
  const perms = (permissions || []).filter(p => ALL_PERMS[p] && p !== 'users.manage');
  await db.query('INSERT INTO roles(name,label,permissions) VALUES($1,$2,$3) ON CONFLICT(name) DO UPDATE SET label=EXCLUDED.label, permissions=EXCLUDED.permissions WHERE roles.builtin=false', [name, label, JSON.stringify(perms)]);
  await audit(req.user, 'role.save', name); res.json({ ok: true });
}));
app.patch('/api/admin/roles/:name', auth, can('users.manage'), wrap(async (req, res) => {
  const r = (await db.query('SELECT * FROM roles WHERE name=$1', [req.params.name]))[0];
  if (!r) return res.status(404).json({ error: 'مش موجود' });
  if (r.name === 'owner') return res.status(400).json({ error: 'صلاحيات صاحب الشركة ثابتة' });
  const perms = (req.body.permissions || []).filter(p => ALL_PERMS[p] && p !== 'users.manage');
  await db.query('UPDATE roles SET permissions=$1 WHERE name=$2', [JSON.stringify(perms), r.name]); await audit(req.user, 'role.perms', r.name); res.json({ ok: true });
}));

// ---------- admin: notifications / settings ----------
app.get('/api/admin/notifications', auth, can('notifications.manage'), wrap(async (req, res) => res.json(await db.query('SELECT n.*, b.code FROM notifications n JOIN bookings b ON b.id=n.booking_id ORDER BY n.id DESC LIMIT 100'))));
app.post('/api/admin/notifications/:id/sent', auth, can('notifications.manage'), wrap(async (req, res) => { await db.query("UPDATE notifications SET status='sent', sent_at=now(), provider_response='manual' WHERE id=$1 AND status<>'sent'", [Number(req.params.id)]); res.json({ ok: true }); }));
app.get('/api/admin/settings', auth, can('settings.manage'), wrap(async (req, res) => { const s = await getSettings(); delete s.session_secret; delete s.seeded; res.json({ settings: s, whatsapp_api: !!process.env.WHATSAPP_TOKEN, db: db.kind }); }));
app.patch('/api/admin/settings', auth, can('settings.manage'), wrap(async (req, res) => {
  const b = req.body, ok = ['brand', 'hold_minutes', 'slot_step', 'buffer_min', 'lead_min', 'max_days_ahead', 'zone', 'manager_phone', 'public_whatsapp', 'terms', 'cancel_before_min', 'instapay_address', 'instapay_name'];
  for (const k of Object.keys(b)) {
    if (!ok.includes(k)) continue;
    let v = b[k];
    if (['manager_phone', 'public_whatsapp'].includes(k) && v) { v = L.normPhone(v); if (!v) return res.status(400).json({ error: 'رقم الموبايل مش صح' }); }
    if (['hold_minutes', 'slot_step', 'buffer_min', 'lead_min', 'max_days_ahead', 'cancel_before_min'].includes(k)) { v = Number(v); if (!Number.isFinite(v) || v < 0) return res.status(400).json({ error: 'قيمة غلط في ' + k }); if (k === 'slot_step' && v < 15) return res.status(400).json({ error: 'أقل فاصل 15 دقيقة' }); }
    if (k === 'zone') v = { name: String(v.name || 'منطقة الخدمة'), lat: Number(v.lat), lon: Number(v.lon), radius_km: Number(v.radius_km) };
    await setSetting(k, v);
  }
  await audit(req.user, 'settings.update', Object.keys(b).join(',')); res.json({ ok: true });
}));

const PAGES = { '/': 'index.html', '/admin': 'admin.html', '/app.js': 'app.js', '/admin.js': 'admin.js', '/style.css': 'style.css' };
app.get(Object.keys(PAGES), (req, res) => res.sendFile(path.join(__dirname, PAGES[req.path]), { maxAge: '5m' }));
app.use('/api', (req, res) => res.status(404).json({ error: 'مش موجود' }));

(async () => {
  db = await init();
  await migrate();
  SECRET = (await getSettings()).session_secret;
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log('listening', port, db.kind));
})();
