const crypto = require('crypto');
const TZ = 'Africa/Cairo';
const fmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
function parts(ms) { const p = Object.fromEntries(fmt.formatToParts(new Date(ms)).map(x => [x.type, x.value])); return p; }
function tzOffsetMin(ms) { const p = parts(ms); return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - ms) / 60000); }
function localToUtc(dateStr, min) { const [y, m, d] = dateStr.split('-').map(Number); const g = Date.UTC(y, m - 1, d, 0, min); const t = g - tzOffsetMin(g) * 60000; return g - tzOffsetMin(t) * 60000; }
function localDate(ms) { const p = parts(ms); return `${p.year}-${p.month}-${p.day}`; }
function localMin(ms) { const p = parts(ms); return Number(p.hour) * 60 + Number(p.minute); }
function dow(dateStr) { return new Date(dateStr + 'T12:00:00Z').getUTCDay(); }
function addDays(dateStr, n) { const d = new Date(dateStr + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
const hh = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
function hashPw(pw) { const salt = crypto.randomBytes(16).toString('hex'); return salt + ':' + crypto.scryptSync(pw, salt, 64).toString('hex'); }
function checkPw(pw, stored) { const [salt, h] = stored.split(':'); const x = crypto.scryptSync(pw, salt, 64); const y = Buffer.from(h, 'hex'); return x.length === y.length && crypto.timingSafeEqual(x, y); }
function normPhone(p) { p = String(p || '').replace(/[\s\-()]/g, '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)); if (p.startsWith('+20')) p = '0' + p.slice(3); else if (p.startsWith('0020')) p = '0' + p.slice(4); else if (p.startsWith('20') && p.length === 12) p = '0' + p.slice(2); return /^01[0125]\d{8}$/.test(p) ? p : null; }
const waNum = (p) => '2' + p; // 01xxxxxxxxx -> 201xxxxxxxxx
function waLink(phone, text) { return `https://wa.me/${waNum(phone)}?text=${encodeURIComponent(text)}`; }
function haversine(a, b, c, d) { const R = 6371, r = Math.PI / 180; const x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
function code() { const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 6; i++) s += a[crypto.randomInt(a.length)]; return s; }
const DAYS_AR = ['الأحد', 'الاثنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
function arDate(ms) { const d = localDate(ms); return `${DAYS_AR[dow(d)]} ${Number(d.slice(8))}/${Number(d.slice(5, 7))}`; }
function arTime(ms) { const m = localMin(ms); const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); const ap = h >= 12 ? 'م' : 'ص'; return `${((h + 11) % 12) + 1}:${mm} ${ap}`; }
module.exports = { TZ, localToUtc, localDate, localMin, dow, addDays, hh, hashPw, checkPw, normPhone, waLink, haversine, code, arDate, arTime };
