const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (n) => Number(n || 0).toLocaleString('ar-EG');
const DAYS = ['الأحد', 'الاثنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
const ST = { held: 'مستني دفع', confirmed: 'متأكد', on_the_way: 'في الطريق', in_progress: 'شغال', done: 'خلص', cancelled: 'ملغي', expired: 'منتهي' };
const PAY = { unpaid: 'لسه', paid: 'مدفوع', awaiting_check: 'تحويل بيتراجع', refunded: 'مسترد' };
const COL = { held: '#d97706', confirmed: '#0e7c86', on_the_way: '#2563eb', in_progress: '#7c3aed', done: '#16a34a', cancelled: '#dc2626', expired: '#9ca3af' };
const t = (iso) => new Date(iso).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Cairo' });
const d = (iso) => new Date(iso).toLocaleDateString('ar-EG', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Cairo' });
const todayISO = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
let ME, PERMS, tab, EMPS = [], CAT = {};
async function api(url, body, method) {
  const r = await fetch(url, body !== undefined ? { method: method || 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && !url.includes('/auth/')) { showLogin(); throw new Error('login'); }
  if (!r.ok) throw Object.assign(new Error(j.error || 'خطأ'), { data: j });
  return j;
}
const toast = (m, bad) => { const e = document.createElement('div'); e.className = 'msg ' + (bad ? 'err' : 'ok'); e.style.cssText = 'position:fixed;top:10px;left:10px;right:10px;z-index:99;max-width:420px;margin:auto'; e.textContent = m; document.body.appendChild(e); setTimeout(() => e.remove(), 3500); };
const guard = (fn) => async (...a) => { try { await fn(...a); } catch (e) { if (e.message !== 'login') toast(e.message, true); } };
function modal(html) { $('#modal').innerHTML = html ? `<div class="modal" onclick="if(event.target===this)modal()"><div class="card">${html}</div></div>` : ''; }
window.modal = modal;

function showLogin() {
  $('#who').textContent = '';
  $('#root').innerHTML = `<div class="login card"><h2>🔐 تسجيل الدخول</h2><label>اسم المستخدم</label><input id="u" dir="ltr" autocomplete="username"><label>الباسورد</label><input id="p" type="password" dir="ltr" autocomplete="current-password"><div id="le"></div><button class="btn" id="lg" style="margin-top:12px">دخول</button></div>`;
  const go = async () => { try { await api('/api/auth/login', { username: $('#u').value, password: $('#p').value }); start(); } catch (e) { $('#le').innerHTML = `<div class="msg err">${esc(e.message)}</div>`; } };
  $('#lg').onclick = go; $('#p').onkeydown = (e) => { if (e.key === 'Enter') go(); };
}
async function start() {
  try { const m = await api('/api/admin/me'); ME = m.user; PERMS = m.perms; } catch (e) { return; }
  const c = await (await fetch('/api/config')).json(); $('#brand').textContent = '⚙️ ' + c.brand;
  $('#who').innerHTML = `${esc(ME.name)} · ${esc(ME.role_label)} <a href="#" id="lo" style="margin-inline-start:8px">خروج</a>`;
  $('#lo').onclick = async (e) => { e.preventDefault(); await api('/api/auth/logout', {}); showLogin(); };
  const has = (p) => ME.perms.includes(p);
  const tabs = [];
  if (has('bookings.view') || has('own_jobs')) tabs.push(['today', has('own_jobs') && !has('bookings.view') ? 'شغلي النهاردة' : 'النهاردة'], ['bookings', 'الحجوزات']);
  if (has('bookings.view')) tabs.push(['schedule', 'جدول الفنيين']);
  if (has('employees.manage')) tabs.push(['employees', 'الموظفين']);
  if (has('services.manage')) tabs.push(['catalog', 'الخدمات والأسعار']);
  if (has('notifications.manage')) tabs.push(['notifs', 'واتساب']);
  if (has('reports.view')) tabs.push(['reports', 'التقارير']);
  if (has('users.manage')) tabs.push(['users', 'المستخدمين والصلاحيات']);
  if (has('settings.manage')) tabs.push(['settings', 'الإعدادات']);
  tabs.push(['account', 'حسابي']);
  window.TABS = tabs; tab = tabs[0][0]; draw();
  if (has('bookings.view') || has('employees.manage')) EMPS = await api('/api/admin/employees').catch(() => []);
}
function draw() {
  $('#root').innerHTML = `<div class="adm"><div class="tabs">${TABS.map(([k, l]) => `<button class="${k === tab ? 'on' : ''}" data-t="${k}">${l}</button>`).join('')}</div><div id="pane"></div></div>`;
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
  guard(VIEWS[tab])();
}
function bkCard(b, can) {
  const w = (b.addons || []).map(a => a.name).join('، ');
  const nextS = { confirmed: ['on_the_way', 'في الطريق'], on_the_way: ['in_progress', 'ابدأ الغسيل'], in_progress: ['done', 'خلّص'] }[b.status];
  return `<div class="bk" style="border-color:${COL[b.status]}"><div class="h"><b>${t(b.start_at)} · ${d(b.start_at)} <span dir="ltr">#${esc(b.code)}</span></b><span class="chip" style="background:${COL[b.status]};color:#fff">${ST[b.status]}</span></div>
  <div>👤 ${esc(b.customer_name)} · <a href="tel:${esc(b.phone)}" dir="ltr">${esc(b.phone)}</a></div><div>🧽 ${esc(b.service_name)}${w ? ' + ' + esc(w) : ''} · 🚘 ${esc(b.vehicle_name)} ${esc(b.car_model)} ${esc(b.car_plate)}</div>
  <div>📍 ${esc(b.address)} · <a target="_blank" href="https://maps.google.com/?q=${b.lat},${b.lon}">افتح الخريطة</a></div><div>💰 ${num(b.price)} جنيه · ${esc(PAY[b.payment_status] || b.payment_status)} (${b.payment_method === 'cod' ? 'كاش' : esc(b.payment_method)}) · 👷 ${esc(b.emp_name || 'غير معين')}</div>${b.notes ? `<div class="muted">📝 ${esc(b.notes)}</div>` : ''}
  <div class="acts">${nextS ? `<button class="btn sm" onclick="setStatus(${b.id},'${nextS[0]}')">${nextS[1]}</button>` : ''}
  ${can && ['confirmed', 'on_the_way', 'in_progress', 'held'].includes(b.status) ? `<select onchange="assign(${b.id},this.value)"><option value="">تعيين فني…</option>${EMPS.filter(e => e.active).map(e => `<option value="${e.id}" ${e.id === b.employee_id ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</select><button class="btn sm sec" onclick="resched(${b.id})">تأجيل</button>` : ''}
  ${can && ['confirmed', 'on_the_way', 'in_progress', 'done'].includes(b.status) && b.payment_status !== 'paid' ? `<button class="btn sm sec" onclick="setPay(${b.id},'paid')">تم الدفع</button>` : ''}
  ${can && ['confirmed', 'on_the_way', 'in_progress'].includes(b.status) ? `<button class="btn sm red" onclick="if(confirm('إلغاء الحجز؟'))setStatus(${b.id},'cancelled')">إلغاء</button>` : ''}</div></div>`;
}
window.setStatus = guard(async (id, status) => { await api('/api/admin/bookings/' + id, { status }, 'PATCH'); draw(); });
window.setPay = guard(async (id, payment_status) => { await api('/api/admin/bookings/' + id, { payment_status }, 'PATCH'); draw(); });
window.assign = guard(async (id, v) => { if (!v) return; try { await api('/api/admin/bookings/' + id, { employee_id: Number(v) }, 'PATCH'); toast('اتعين'); } catch (e) { if (e.data?.can_force && confirm(e.message + '\nتكمل برضو؟')) await api('/api/admin/bookings/' + id, { employee_id: Number(v), force: true }, 'PATCH'); else throw e; } draw(); });
window.resched = (id) => modal(`<h2>تأجيل الحجز</h2><label>اليوم</label><input type="date" id="rd" value="${todayISO()}"><label>الساعة</label><input type="time" id="rt" step="900"><div class="row" style="margin-top:12px"><button class="btn" onclick="doResched(${id})">حفظ</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
window.doResched = guard(async (id) => { const body = { date: $('#rd').value, time: $('#rt').value }; try { await api('/api/admin/bookings/' + id, body, 'PATCH'); } catch (e) { if (e.data?.can_force && confirm(e.message + '\nتكمل برضو؟')) await api('/api/admin/bookings/' + id, { ...body, force: true }, 'PATCH'); else throw e; } modal(); draw(); });

const VIEWS = {
  async today() {
    const day = todayISO(); const can = ME.perms.includes('bookings.manage');
    const [bk, st] = await Promise.all([api(`/api/admin/bookings?from=${day}&to=${day}`), ME.perms.includes('reports.view') ? api('/api/admin/stats') : null]);
    const live = bk.filter(b => !['cancelled', 'expired'].includes(b.status));
    $('#pane').innerHTML = (st ? `<div class="grid"><div class="stat">حجوزات النهاردة<b>${num(st.today.n)}</b></div><div class="stat">إيراد متوقع<b>${num(st.today.revenue)} ج</b></div><div class="stat">خلصت<b>${num(st.today.done)}</b></div><div class="stat">إيراد محصل<b>${num(st.today.done_revenue)} ج</b></div></div>` : '') + `<h3>حجوزات النهاردة (${num(live.length)})</h3>` + (live.map(b => bkCard(b, can)).join('') || '<div class="card muted">مفيش حجوزات النهاردة.</div>');
  },
  async bookings() {
    const can = ME.perms.includes('bookings.manage');
    $('#pane').innerHTML = `<div class="card"><div class="row"><div><label>من</label><input type="date" id="f1" value="${todayISO()}"></div><div><label>إلى</label><input type="date" id="f2"></div></div><div class="row"><div><label>الحالة</label><select id="f3"><option value="">الكل</option>${Object.entries(ST).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div><div><label>بحث (اسم/موبايل/كود)</label><input id="f4"></div></div><button class="btn sm" style="margin-top:8px" id="fq">بحث</button></div><div id="list"></div>`;
    const q = guard(async () => { const p = new URLSearchParams({ from: $('#f1').value, to: $('#f2').value, status: $('#f3').value, q: $('#f4').value }); for (const [k, v] of [...p]) if (!v) p.delete(k); const bk = await api('/api/admin/bookings?' + p); $('#list').innerHTML = bk.map(b => bkCard(b, can)).join('') || '<div class="card muted">مفيش نتايج</div>'; });
    $('#fq').onclick = q; q();
  },
  async schedule() {
    const day = todayISO();
    $('#pane').innerHTML = `<div class="card"><label>اليوم</label><input type="date" id="sd" value="${day}"></div><div id="sc"></div>`;
    const load = guard(async () => {
      const dt = $('#sd').value; const [bk, emps] = await Promise.all([api(`/api/admin/bookings?from=${dt}&to=${dt}`), api('/api/admin/employees')]); EMPS = emps; const dow = new Date(dt + 'T12:00:00Z').getUTCDay();
      $('#sc').innerHTML = emps.filter(e => e.active).map(e => { const h = e.hours[dow]; const off = (e.days_off || []).includes(dt); const mine = bk.filter(b => b.employee_id === e.id && !['cancelled', 'expired'].includes(b.status));
        return `<div class="card"><b>👷 ${esc(e.name)}</b> <span class="muted">${off ? 'إجازة' : h ? `شغال ${String(Math.floor(h[0] / 60)).padStart(2, '0')}:${String(h[0] % 60).padStart(2, '0')} - ${String(Math.floor(h[1] / 60)).padStart(2, '0')}:${String(h[1] % 60).padStart(2, '0')}` : 'مش شغال اليوم ده'}</span>${mine.map(b => `<div class="kv"><span>${t(b.start_at)} - ${t(b.end_at)} <span class="chip" style="background:${COL[b.status]};color:#fff">${ST[b.status]}</span></span><span>${esc(b.customer_name)} · ${esc(b.service_name)}</span></div>`).join('') || '<div class="muted">مفيش شغل</div>'}</div>`; }).join('') || '<div class="card muted">مفيش موظفين</div>';
    });
    $('#sd').onchange = load; load();
  },
  async employees() {
    const emps = await api('/api/admin/employees'); EMPS = emps;
    $('#pane').innerHTML = `<button class="btn sm" id="ne">➕ موظف جديد</button><div style="margin-top:10px">${emps.map(e => `<div class="card"><b>${esc(e.name)}</b> ${e.active ? '' : '<span class="chip">موقوف</span>'}<div class="muted">📞 ${esc(e.phone || 'مفيش رقم (مش هيوصله واتساب)')}</div><div class="acts"><button class="btn sm sec" onclick="editEmp(${e.id})">تعديل المواعيد والبيانات</button><button class="btn sm sec" onclick="toggleEmp(${e.id},${!e.active})">${e.active ? 'إيقاف' : 'تفعيل'}</button><button class="btn sm red" onclick="delEmp(${e.id})">حذف</button></div></div>`).join('')}</div>`;
    $('#ne').onclick = () => editEmp(0);
  },
  async catalog() {
    const [s, v, a] = await Promise.all(['services', 'vehicles', 'addons'].map(x => api('/api/admin/' + x))); CAT = { services: s, vehicles: v, addons: a };
    const rows = (k, arr, cols) => `<h3>${{ services: 'الخدمات', vehicles: 'أنواع العربيات (معامل السعر)', addons: 'الإضافات' }[k]} <button class="btn sm" onclick="editCat('${k}',0)">➕</button></h3><div class="tw"><table><tr>${cols.map(c => `<th>${c[1]}</th>`).join('')}<th></th></tr>${arr.map(r => `<tr style="${r.active ? '' : 'opacity:.5'}">${cols.map(c => `<td>${esc(r[c[0]])}</td>`).join('')}<td><button class="btn sm sec" onclick="editCat('${k}',${r.id})">تعديل</button></td></tr>`).join('')}</table></div>`;
    $('#pane').innerHTML = rows('services', s, [['name', 'الاسم'], ['base_price', 'السعر الأساسي (جنيه)'], ['duration_min', 'المدة (دقيقة)']]) + rows('vehicles', v, [['name', 'النوع'], ['multiplier', 'المعامل']]) + rows('addons', a, [['name', 'الإضافة'], ['price', 'السعر'], ['duration_min', 'دقايق']]) + '<p class="muted">سعر الخدمة لكل نوع عربية = السعر الأساسي × المعامل (مقرّب لأقرب ١٠ جنيه).</p>';
  },
  async notifs() {
    const n = await api('/api/admin/notifications');
    $('#pane').innerHTML = `<div class="msg info">الإشعارات بتتسجل لكل حجز للمدير وللفني. لو واتساب API مفعّل بتتبعت لوحدها، غير كده دوس "إرسال" وهيفتحلك واتساب بالرسالة جاهزة.</div>` + (n.map(x => `<div class="bk"><div class="h"><b>${esc(x.to_label)} · <span dir="ltr">${esc(x.to_phone)}</span> · #${esc(x.code)}</b><span class="chip">${x.status === 'sent' ? 'اتبعت ✅' : x.status === 'failed' ? 'فشل' : 'مستني الإرسال'}</span></div><pre style="white-space:pre-wrap;font-family:inherit;margin:6px 0">${esc(x.message)}</pre>${x.status !== 'sent' ? `<a class="btn sm" style="text-decoration:none;display:inline-block" target="_blank" href="${esc(x.wa_link)}" onclick="markSent(${x.id})">📲 إرسال على واتساب</a>` : ''}</div>`).join('') || '<div class="card muted">لسه مفيش إشعارات.</div>');
  },
  async reports() {
    const s = await api('/api/admin/stats'); const box = (l, o) => `<div class="stat">${l}<b>${num(o.n)} حجز</b><span class="muted">إيراد ${num(o.revenue)} ج · محصل ${num(o.done_revenue)} ج</span></div>`;
    $('#pane').innerHTML = `<div class="grid">${box('النهاردة', s.today)}${box('آخر ٧ أيام', s.week)}${box('آخر ٣٠ يوم', s.month)}</div><h3>أكتر الخدمات طلب (٣٠ يوم)</h3><div class="tw"><table><tr><th>الخدمة</th><th>العدد</th><th>الإيراد</th></tr>${s.byService.map(r => `<tr><td>${esc(r.name)}</td><td>${num(r.n)}</td><td>${num(r.revenue)} ج</td></tr>`).join('')}</table></div><h3>أداء الفنيين (خلصان)</h3><div class="tw"><table><tr><th>الفني</th><th>الشغلانات</th><th>الإيراد</th></tr>${s.byEmp.map(r => `<tr><td>${esc(r.name)}</td><td>${num(r.n)}</td><td>${num(r.revenue)} ج</td></tr>`).join('')}</table></div>`;
  },
  async users() {
    const { users, roles } = await api('/api/admin/users'); const emps = await api('/api/admin/employees'); window._roles = roles; window._emps = emps;
    $('#pane').innerHTML = `<h3>المستخدمين <button class="btn sm" onclick="editUser(0)">➕</button></h3><div class="tw"><table><tr><th>الاسم</th><th>المستخدم</th><th>الدور</th><th>ربط بموظف</th><th></th></tr>${users.map(u => `<tr style="${u.active ? '' : 'opacity:.5'}"><td>${esc(u.name)}</td><td dir="ltr">${esc(u.username)}</td><td>${esc((roles.find(r => r.name === u.role) || {}).label || u.role)}</td><td>${esc((emps.find(e => e.id === u.employee_id) || {}).name || '—')}</td><td><button class="btn sm sec" onclick='editUser(${JSON.stringify(u.id)})'>تعديل</button></td></tr>`).join('')}</table></div>
    <h3>الأدوار والصلاحيات</h3>${roles.map(r => `<div class="card"><b>${esc(r.label)}</b> <span class="muted" dir="ltr">(${esc(r.name)})</span><div>${Object.entries(PERMS).filter(([k]) => k !== 'users.manage').map(([k, l]) => `<label class="perm"><input type="checkbox" data-r="${r.name}" value="${k}" ${r.permissions.includes(k) ? 'checked' : ''} ${r.name === 'owner' ? 'disabled' : ''}> ${l}</label>`).join('')}${r.name === 'owner' ? '<div class="muted">صاحب الشركة عنده كل الصلاحيات (بما فيها إدارة المستخدمين).</div>' : `<button class="btn sm" style="margin-top:6px" onclick="saveRole('${r.name}')">حفظ</button>`}</div></div>`).join('')}<button class="btn sm sec" onclick="newRole()">➕ دور جديد</button>`;
    window._users = users;
  },
  async settings() {
    const { settings: s, whatsapp_api, db } = await api('/api/admin/settings');
    $('#pane').innerHTML = `<div class="card"><h2>الإعدادات</h2><label>اسم النشاط</label><input id="s_brand" value="${esc(s.brand)}"><label>رقم واتساب المدير (بتوصله كل الحجوزات)</label><input id="s_mp" dir="ltr" value="${esc(s.manager_phone)}" placeholder="01012345678"><label>رقم واتساب الدعم اللي بيظهر للعملاء (اختياري)</label><input id="s_pw" dir="ltr" value="${esc(s.public_whatsapp)}">
    <div class="row"><div><label>مدة تثبيت الميعاد للدفع (دقيقة)</label><input id="s_h" type="number" value="${s.hold_minutes}"></div><div><label>فاصل المواعيد (دقيقة)</label><input id="s_st" type="number" value="${s.slot_step}"></div></div>
    <div class="row"><div><label>وقت مشوار بين حجزين (دقيقة)</label><input id="s_b" type="number" value="${s.buffer_min}"></div><div><label>أقل مدة قبل الحجز (دقيقة)</label><input id="s_l" type="number" value="${s.lead_min}"></div></div>
    <div class="row"><div><label>الحجز لحد كام يوم قدام</label><input id="s_d" type="number" value="${s.max_days_ahead}"></div><div><label>الإلغاء المجاني قبل (دقيقة)</label><input id="s_c" type="number" value="${s.cancel_before_min}"></div></div>
    <h3>منطقة الخدمة (دايرة)</h3><div class="row"><input id="z_n" value="${esc(s.zone.name)}"><input id="z_la" value="${s.zone.lat}" dir="ltr"><input id="z_lo" value="${s.zone.lon}" dir="ltr"><input id="z_r" value="${s.zone.radius_km}" dir="ltr"></div><div class="muted">الاسم · خط العرض · خط الطول · نصف القطر كم</div>
    <h3>إنستا باي</h3><div class="row"><input id="i_a" dir="ltr" placeholder="اسم المستخدم@instapay" value="${esc(s.instapay_address)}"><input id="i_n" placeholder="الاسم على الحساب" value="${esc(s.instapay_name)}"></div><div class="muted">لو اتملى بيظهر للعميل كطريقة دفع (تحويل + رقم العملية) وانت بتأكد التحويل من الأبلكيشن وتدوس "تم الدفع".</div>
    <label>الشروط اللي بتظهر للعميل</label><textarea id="s_t" rows="2">${esc(s.terms)}</textarea><button class="btn" style="margin-top:10px" id="sv">حفظ</button></div>
    <div class="card"><b>حالة الربط</b><div class="kv"><span>قاعدة البيانات</span><b>${db === 'postgres' ? 'Postgres دائمة ✅' : '⚠️ مؤقتة (تجريبي)'}</b></div><div class="kv"><span>واتساب تلقائي (WhatsApp Cloud API)</span><b>${whatsapp_api ? 'مفعّل ✅' : 'غير مفعّل - بيستخدم رابط الإرسال اليدوي'}</b></div><div class="kv"><span>الدفع بالفيزا</span><b>في انتظار حساب تاجر (Paymob/Fawry)</b></div></div>`;
    $('#sv').onclick = guard(async () => { await api('/api/admin/settings', { brand: $('#s_brand').value, manager_phone: $('#s_mp').value, public_whatsapp: $('#s_pw').value, hold_minutes: $('#s_h').value, slot_step: $('#s_st').value, buffer_min: $('#s_b').value, lead_min: $('#s_l').value, max_days_ahead: $('#s_d').value, cancel_before_min: $('#s_c').value, zone: { name: $('#z_n').value, lat: $('#z_la').value, lon: $('#z_lo').value, radius_km: $('#z_r').value }, instapay_address: $('#i_a').value.trim(), instapay_name: $('#i_n').value.trim(), terms: $('#s_t').value }, 'PATCH'); toast('اتحفظ ✅'); });
  },
  async account() {
    $('#pane').innerHTML = `<div class="card"><h2>تغيير الباسورد</h2><label>الباسورد الحالي</label><input type="password" id="o"><label>الجديد (8 حروف على الأقل)</label><input type="password" id="n"><button class="btn" style="margin-top:10px" id="cp">تغيير</button></div>`;
    $('#cp').onclick = guard(async () => { await api('/api/admin/password', { old: $('#o').value, next: $('#n').value }); toast('اتغير ✅'); $('#o').value = $('#n').value = ''; });
  },
};
window.markSent = guard(async (id) => { await api(`/api/admin/notifications/${id}/sent`, {}); setTimeout(draw, 800); });
window.toggleEmp = guard(async (id, a) => { await api('/api/admin/employees/' + id, { active: a }, 'PATCH'); draw(); });
window.delEmp = guard(async (id) => { if (!confirm('حذف الموظف نهائي؟')) return; const r = await fetch('/api/admin/employees/' + id, { method: 'DELETE' }); const j = await r.json(); if (!r.ok) throw new Error(j.error); draw(); });
const hm = (m) => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); const pm = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
window.editEmp = (id) => {
  const e = EMPS.find(x => x.id === id) || { name: '', phone: '', hours: { 0: [540, 1200], 1: [540, 1200], 2: [540, 1200], 3: [540, 1200], 4: [540, 1200], 5: [840, 1200], 6: [540, 1200] }, days_off: [] };
  modal(`<h2>${id ? 'تعديل موظف' : 'موظف جديد'}</h2><label>الاسم</label><input id="en" value="${esc(e.name)}"><label>موبايل واتساب (بيوصله تفاصيل الحجز)</label><input id="ep" dir="ltr" value="${esc(e.phone)}" placeholder="01012345678"><h3>مواعيد الشغل (سيب فاضي = إجازة)</h3>${[6, 0, 1, 2, 3, 4, 5].map(i => `<div class="hrs"><span>${DAYS[i]}</span><input type="time" id="hs${i}" value="${e.hours[i] ? hm(e.hours[i][0]) : ''}"><input type="time" id="he${i}" value="${e.hours[i] ? hm(e.hours[i][1]) : ''}"><span></span></div>`).join('')}<label>إجازات (تواريخ، واحد في كل سطر بصيغة 2026-12-25)</label><textarea id="eo" rows="2" dir="ltr">${esc((e.days_off || []).join('\n'))}</textarea><div id="me"></div><div class="row" style="margin-top:10px"><button class="btn" id="es">حفظ</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
  $('#es').onclick = guard(async () => { const hours = {}; for (let i = 0; i < 7; i++) { const a = $('#hs' + i).value, b = $('#he' + i).value; hours[i] = a && b ? [pm(a), pm(b)] : null; } const body = { name: $('#en').value, phone: $('#ep').value, hours, days_off: $('#eo').value.split(/\s+/).filter(Boolean) }; if (id) await api('/api/admin/employees/' + id, body, 'PATCH'); else await api('/api/admin/employees', body); modal(); draw(); });
};
const CATF = { services: [['name', 'الاسم', 'text'], ['description', 'الوصف', 'text'], ['base_price', 'السعر الأساسي', 'number'], ['duration_min', 'المدة بالدقيقة', 'number'], ['sort', 'الترتيب', 'number']], vehicles: [['name', 'الاسم', 'text'], ['multiplier', 'معامل السعر', 'number'], ['sort', 'الترتيب', 'number']], addons: [['name', 'الاسم', 'text'], ['price', 'السعر', 'number'], ['duration_min', 'دقايق إضافية', 'number'], ['sort', 'الترتيب', 'number']] };
window.editCat = (k, id) => {
  const r = CAT[k].find(x => x.id === id) || { active: true };
  modal(`<h2>${id ? 'تعديل' : 'إضافة'}</h2>${CATF[k].map(([f, l, ty]) => `<label>${l}</label><input id="c_${f}" type="${ty}" step="any" value="${esc(r[f] ?? (ty === 'number' ? 0 : ''))}">`).join('')}<label class="perm"><input type="checkbox" id="c_active" ${r.active ? 'checked' : ''}> شغال (ظاهر للعملاء)</label><div class="row" style="margin-top:10px"><button class="btn" id="cs">حفظ</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
  $('#cs').onclick = guard(async () => { const body = { active: $('#c_active').checked }; for (const [f, , ty] of CATF[k]) body[f] = ty === 'number' ? Number($('#c_' + f).value) : $('#c_' + f).value; if (id) await api(`/api/admin/${k}/${id}`, body, 'PATCH'); else await api('/api/admin/' + k, body); modal(); draw(); });
};
window.editUser = (id) => {
  const u = (window._users || []).find(x => x.id === id) || { active: true, role: 'employee' };
  modal(`<h2>${id ? 'تعديل مستخدم' : 'مستخدم جديد'}</h2>${id ? '' : '<label>اسم المستخدم (إنجليزي)</label><input id="uu" dir="ltr">'}<label>الاسم</label><input id="un" value="${esc(u.name || '')}"><label>الدور</label><select id="ur">${_roles.map(r => `<option value="${r.name}" ${r.name === u.role ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}</select><label>ربط بموظف (للفنيين)</label><select id="ue"><option value="">—</option>${_emps.map(e => `<option value="${e.id}" ${e.id === u.employee_id ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</select><label>${id ? 'باسورد جديد (سيبه فاضي لو مش عايز تغيره)' : 'الباسورد (8 حروف على الأقل)'}</label><input id="up" type="password">${id ? `<label class="perm"><input type="checkbox" id="ua" ${u.active ? 'checked' : ''}> الحساب شغال</label>` : ''}<div class="row" style="margin-top:10px"><button class="btn" id="us">حفظ</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
  $('#us').onclick = guard(async () => { const body = { name: $('#un').value, role: $('#ur').value, employee_id: $('#ue').value ? Number($('#ue').value) : null }; if ($('#up').value) body.password = $('#up').value; if (id) { body.active = $('#ua').checked; await api('/api/admin/users/' + id, body, 'PATCH'); } else { body.username = $('#uu').value; await api('/api/admin/users', body); } modal(); draw(); });
};
window.saveRole = guard(async (name) => { const permissions = [...document.querySelectorAll(`[data-r="${name}"]:checked`)].map(x => x.value); await api('/api/admin/roles/' + name, { permissions }, 'PATCH'); toast('اتحفظ ✅'); });
window.newRole = () => modal(`<h2>دور جديد</h2><label>الاسم بالإنجليزي (حروف صغيرة)</label><input id="rn" dir="ltr"><label>العنوان بالعربي</label><input id="rl">${Object.entries(PERMS).filter(([k]) => k !== 'users.manage').map(([k, l]) => `<label class="perm"><input type="checkbox" class="np" value="${k}"> ${l}</label>`).join('')}<div class="row" style="margin-top:10px"><button class="btn" id="rs">حفظ</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`) || ($('#rs').onclick = guard(async () => { await api('/api/admin/roles', { name: $('#rn').value, label: $('#rl').value, permissions: [...document.querySelectorAll('.np:checked')].map(x => x.value) }); modal(); draw(); }));
start();
