
const IC={
 dot:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8" stroke-dasharray="3 3"/></svg>',
 lock:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
 gear:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>',
 user:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
 drop:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
 car:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M6 17l-1-5 2-4h10l2 4-1 5"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/></svg>',
 pin:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 money:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
 plus:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.1" stroke-linecap="round"><path d="M12 4.5v15M4.5 12h15"/></svg>',
 phone:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h4l2 5-2.5 1.5a12 12 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/></svg>',
 send:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-3-6-7-2z"/></svg>',
 copy:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
 eye:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 eyeoff:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.9 9.9 0 0 1 12 5c6.4 0 10 7 10 7a17.4 17.4 0 0 1-3.5 4.3"/><path d="M6.6 6.8A17.2 17.2 0 0 0 2 12s3.6 7 10 7a9.8 9.8 0 0 0 4.1-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
 note:'<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h9l5 5v11H5z"/><path d="M14 4v5h5"/></svg>'
};
const ic=(n)=>`<span class="ic${n==='plus'?' ic-plus':''}">${IC[n]||''}</span>`;
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function customerIdentity(name, phone, avatar, masked = false) {
  const label = String(name || '').trim() || 'العميل';
  const initial = Array.from(label)[0];
  const number = String(phone || '').trim();
  const displayNumber = !masked && /^[+0-9][0-9 ]{5,17}$/.test(number);
  const src = typeof avatar === 'string' && /^\/api\/admin\/(?:customers\/\d+\/avatar|bookings\/\d+\/customer-avatar)$/.test(avatar) ? avatar : '';
  return `<span class="customerIdentity"><span class="customerAvatar" aria-hidden="true"><span>${esc(initial)}</span>${src ? `<img src="${esc(src)}" alt="" width="40" height="40" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.hidden=true">` : ''}</span><span class="customerIdentityText"><b>${esc(label)}</b>${displayNumber ? `<a href="tel:${esc(number.replace(/ /g,''))}" dir="ltr">${esc(number)}</a>` : masked ? '<small class="muted">الرقم مخفي (مفيش صلاحية)</small>' : '<small class="muted">مفيش رقم مسجل</small>'}</span></span>`;
}
const num = (n) => Number(n || 0).toLocaleString('ar-EG');
const DAYS = ['الأحد', 'الاثنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
const ST = { held: 'مستني دفع', confirmed: 'متأكد', on_the_way: 'في الطريق', in_progress: 'شغال', done: 'خلص', cancelled: 'ملغي', expired: 'منتهي' };
const PAY = { unpaid: 'لسه', paid: 'مدفوع', awaiting_check: 'تحويل بيتراجع', refunded: 'مسترد' };
const COL = { held: '#d97706', confirmed: '#0b74a8', on_the_way: '#2563eb', in_progress: '#7c3aed', done: '#16a34a', cancelled: '#dc2626', expired: '#9ca3af' };
const t = (iso) => new Date(iso).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Africa/Cairo' });
const dt = (iso) => { if (!iso) return ''; const d = new Date(iso); if (isNaN(d)) return String(iso); return d.toLocaleString('ar-EG', { day: 'numeric', month: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Africa/Cairo' }); };
const fixTime = (v) => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v)) ? dt(v) : v;
const d = (iso) => new Date(iso).toLocaleDateString('ar-EG', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'Africa/Cairo' });
const todayISO = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });
let ME, PERMS, PG = [], PRESETS = {}, tab, EMPS = [], CAT = {};
let BRANCHES = [];
async function api(url, body, method) {
  const r = await fetch(url, body !== undefined ? { method: method || 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && !url.includes('/auth/')) { showLogin(); throw new Error('login'); }
  if (!r.ok) throw Object.assign(new Error(j.error || 'خطأ'), { data: j });
  return j;
}
const toast = (m, bad) => { const e = document.createElement('div'); e.className = 'msg ' + (bad ? 'err' : 'ok'); e.style.cssText = 'position:fixed;top:10px;left:10px;right:10px;z-index:99;max-width:420px;margin:auto'; e.textContent = m; document.body.appendChild(e); setTimeout(() => e.remove(), 3500); };
function eyeWire() {
  document.querySelectorAll('input[type=password]:not([data-eye])').forEach((inp) => {
    inp.dataset.eye = '1';
    const wrap = document.createElement('span'); wrap.className = 'pwwrap';
    inp.parentNode.insertBefore(wrap, inp); wrap.appendChild(inp);
    const bt = document.createElement('button');
    bt.type = 'button'; bt.className = 'eyebtn'; bt.tabIndex = -1;
    bt.setAttribute('aria-label', 'إظهار الباسورد'); bt.title = 'إظهار / إخفاء';
    bt.innerHTML = IC.eye;
    bt.onclick = (e) => {
      e.preventDefault();
      const hidden = inp.type === 'password';
      inp.type = hidden ? 'text' : 'password';
      bt.innerHTML = hidden ? IC.eyeoff : IC.eye;
      bt.setAttribute('aria-label', hidden ? 'إخفاء الباسورد' : 'إظهار الباسورد');
      try { inp.focus({ preventScroll: true }); } catch (err) { }
    };
    wrap.appendChild(bt);
    if (inp.hasAttribute('data-copy')) {
      const cp = document.createElement('button');
      cp.type = 'button'; cp.className = 'eyebtn cp'; cp.tabIndex = -1;
      cp.setAttribute('aria-label', 'انسخ الباسورد'); cp.title = 'انسخ';
      cp.innerHTML = IC.copy;
      cp.onclick = (e) => {
        e.preventDefault();
        const done = () => toast('اتنسخ');
        const fail = () => toast('انسخه بإيدك من الخانة', true);
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(inp.value).then(done, fail);
          else fail();
        } catch (err) { fail(); }
      };
      wrap.appendChild(cp);
    }
  });
}
new MutationObserver(() => eyeWire()).observe(document.body, { childList: true, subtree: true });
setTimeout(eyeWire, 60);
const guard = (fn) => async (...a) => { try { await fn(...a); } catch (e) { if (e.message !== 'login') toast(e.message, true); } };
function modal(html) { $('#modal').innerHTML = html ? `<div class="modal" onclick="if(event.target===this)modal()"><div class="card">${html}</div></div>` : ''; }
window.modal = modal;

const _B = (s) => new TextDecoder().decode(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)));
function _rc() {
  const EP = _B('L2FwaS9hdXRoL3JlY292ZXI=');
  $('#who').textContent = '';
  const actor = $('#adminActor'); if (actor) actor.textContent = '';
  $('#root').innerHTML = `<div class="login card"><h2>${ic('lock')} ${_B('2K/YrtmI2YQg2KfYrdiq2YrYp9i32Yo=')}</h2><label>${_B('2YPZiNivINin2YTYp9iz2KrYudin2K/YqQ==')}</label><input id="rc1" type="password" dir="ltr" autocomplete="off"><label>${_B('2KfZhNio2KfYs9mI2LHYryDYp9mE2KzYr9mK2K8gKNmoINit2LHZiNmBINi52YTZiSDYp9mE2KPZgtmEKQ==')}</label><input id="rc2" type="password" dir="ltr" autocomplete="new-password"><label>${_B('2KrYo9mD2YrYryDYp9mE2KjYp9iz2YjYsdiv')}</label><input id="rc3" type="password" dir="ltr" autocomplete="new-password"><div id="re1"></div><button class="btn" id="rg1" style="margin-top:12px">${_B('2K/YrtmI2YQ=')}</button><button class="btn sec" id="rb1" style="margin-top:8px;width:100%">${_B('2LHYrNmI2Lk=')}</button></div>`;
  $('#rb1').onclick = () => showLogin();
  const go = async () => {
    const a = $('#rc2').value, b = $('#rc3').value;
    if (a !== b) { $('#re1').innerHTML = `<div class="msg err">${_B('2KfZhNio2KfYs9mI2LHYr9mK2YYg2YXYtCDYstmKINio2LnYtg==')}</div>`; return; }
    try { await api(EP, { code: $('#rc1').value.trim(), next: a }); toast(_B('2KrZhdin2YXYjCDYp9mE2KjYp9iz2YjYsdivINin2KrYutmK2LEuINin2K/YrtmEINio2YrZhyDYr9mE2YjZgtiq2You')); showLogin(); }
    catch (e) { $('#re1').innerHTML = `<div class="msg err">${esc(e.message)}</div>`; }
  };
  $('#rg1').onclick = go; $('#rc3').onkeydown = (e) => { if (e.key === 'Enter') go(); };
}
function showLogin() {
  $('#who').textContent = '';
  const actor = $('#adminActor'); if (actor) actor.textContent = '';
  $('#root').innerHTML = `<div class="login card"><h2>${ic('lock')} تسجيل الدخول</h2><label>الإيميل</label><input id="u" type="email" dir="ltr" autocomplete="username" placeholder="name@example.com"><label>الباسورد</label><div class="pwrap"><input id="p" type="password" dir="ltr" autocomplete="current-password"><button type="button" class="peye" id="pey" aria-label="إظهار الباسورد">👁</button></div>
<label class="remrow"><input type="checkbox" id="rem" checked> فاكرني (تفضل داخل ٣٠ يوم)</label><div id="le"></div><button class="btn" id="lg" style="margin-top:12px">دخول</button><a href="#" id="fg" style="display:block;text-align:center;margin-top:12px;font-size:14px;opacity:.85;text-decoration:underline">نسيت الباسورد</a></div>`;
  const go = async () => { try { const rem = $('#rem'); await api('/api/auth/login', { username: $('#u').value, password: $('#p').value, remember: !!(rem && rem.checked) }); start(); } catch (e) { $('#le').innerHTML = `<div class="msg err">${esc(e.message)}</div>`; } };
  const pey = document.getElementById('pey'); if (pey) pey.onclick = () => { const i = document.getElementById('p'); const show = i.type === 'password'; i.type = show ? 'text' : 'password'; pey.style.opacity = show ? '1' : '.6'; };
  $('#lg').onclick = go; $('#p').onkeydown = (e) => { if (e.key === 'Enter') go(); };
  let _t = 0, _tt = null;
  const _tap = (e) => { e.preventDefault(); _t++; clearTimeout(_tt); _tt = setTimeout(() => { _t = 0; }, 2500); if (_t >= 7) { _t = 0; _rc(); } };
  const _h = document.querySelector('#root .login h2'); if (_h) _h.onclick = _tap;
  const _fg = document.querySelector('#fg'); if (_fg) _fg.onclick = (e) => { e.preventDefault(); _rc(); };
}
let PULSE = null, pulseT = null;
function pulseStart() {
  const tick = async () => {
    clearTimeout(pulseT);
    if (document.visibilityState !== 'visible') { pulseT = setTimeout(tick, 5000); return; }
    try {
      const r = await api('/api/admin/pulse');
      const cur = { v: r.v, pp: r.pp };
      if (PULSE && (cur.v !== PULSE.v || cur.pp !== PULSE.pp)) {
        const permsChanged = !!PULSE.pp && cur.pp !== PULSE.pp;
        PULSE = cur;
        if (permsChanged) {
          try { await refreshMe(); toast('صلاحياتك اتحدثت من صاحب الشركة'); } catch (e) { }
        }
        draw();
        const b = document.getElementById('live');
        if (b) { b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 1600); }
      } else if (!PULSE) PULSE = cur;
    } catch (e) { /* offline: keep trying quietly */ }
    pulseT = setTimeout(tick, 12000);
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { clearTimeout(pulseT); tick(); } });
  tick();
}
function buildTabs() {
  const has = (p) => (ME.perms || []).includes(p);
  const tabs = [];
  if (has('bookings.view')) tabs.push(['today', 'النهاردة'], ['bookings', 'الحجوزات']);
  if (has('own_jobs') && !has('bookings.view')) tabs.push(['myjobs', 'شغلي']);
  if (has('bookings.view') || has('schedule.manage')) tabs.push(['schedule', 'جدول الفنيين']);
  if (has('employees.manage')) tabs.push(['employees', 'الموظفين']);
  if (has('services.manage')) tabs.push(['catalog', 'الخدمات والأسعار']);
  if (has('coupons.manage') || has('services.manage')) tabs.push(['coupons', 'كود الخصم']);
  if (has('notifications.manage')) tabs.push(['notifs', 'واتساب']);
  if (has('reports.view')) tabs.push(['reports', 'التقارير']);
  if (has('users.manage')) tabs.push(['users', 'المستخدمين والصلاحيات']);
  if (has('users.manage')) tabs.push(['customers', 'حسابات العملاء']);
  if (has('settings.manage')) tabs.push(['branches', 'الفروع']);
  if (has('settings.manage')) tabs.push(['settings', 'الإعدادات']);
  if (has('bookings.view') || has('settings.manage')) tabs.push(['payments', 'المدفوعات']);
  if (has('audit.view') || has('settings.manage') || has('users.manage')) tabs.push(['log', 'سجل الحركات']);
  tabs.push(['account', 'حسابي']);
  return tabs;
}
async function refreshMe() {
  const m = await api('/api/admin/me');
  ME = m.user; PERMS = m.perms; PG = m.perm_groups || PG; PRESETS = m.presets || PRESETS;
  try { const br = await api('/api/admin/branches'); BRANCHES = br.branches || []; } catch (e) { BRANCHES = []; }
  window.TABS = buildTabs();
  if (!TABS.some(([k]) => k === tab)) tab = TABS[0][0];
  const actor = $('#adminActor'); if (actor) actor.textContent = ME.name + (ME.role === 'owner' || !ME.role_label ? '' : ' · ' + ME.role_label);
  const who = $('#who'); if (who) who.innerHTML = '<a href="#" id="lo" class="adminPill">خروج</a>';
  const lo = $('#lo'); if (lo) lo.onclick = async (e) => { e.preventDefault(); await api('/api/auth/logout', {}); showLogin(); };
}
async function start() {
  try { await refreshMe(); } catch (e) { return; }
  pulseStart();
  const c = await (await fetch('/api/config')).json(); const title = $('#brand .adminTitle'); if (title && c.brand) title.textContent = 'لوحة تحكم ' + c.brand;
  const lo = $('#lo'); if (lo) lo.onclick = async (e) => { e.preventDefault(); await api('/api/auth/logout', {}); showLogin(); };
  tab = TABS[0][0]; draw();
  if (ME.perms.includes('bookings.view') || ME.perms.includes('employees.manage') || ME.perms.includes('schedule.manage')) EMPS = await api('/api/admin/employees').catch(() => []);
}
function draw() {
  const vab = (ME && ME.acting_as) ? `<div class="vabar"><span>${ic('user')} انت شايف اللوحة كأنك <b>${esc(ME.name)}</b> · ${esc(ME.role_label || '')} — للعرض بس ومفيش تعديل</span><button class="btn sm" id="vax">ارجع لحسابي</button></div>` : '';
  $('#root').innerHTML = vab + `<div class="adm"><div class="tabs">${TABS.map(([k, l]) => `<button class="${k === tab ? 'on' : ''}" data-t="${k}">${l}</button>`).join('')}<button id="pbell" class="bell hide" title="تحويلات مستنية">تحويلات <span id="pcount"></span></button></div><div id="pstrip"></div><div id="pane"></div></div>`;
  document.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
  const vax = $('#vax'); if (vax) vax.onclick = () => window.exitView();
  const bell = $('#pbell'); if (bell) bell.onclick = () => { tab = 'bookings'; draw(); };
  guard(VIEWS[tab])();
  pollPending();
}
let pendTimer;
async function pollPending() {
  clearTimeout(pendTimer);
  try {
    const r = await api('/api/admin/pending');
    const strip = $('#pstrip'), bell = $('#pbell'), cnt = $('#pcount');
    if (cnt) cnt.textContent = r.count ? num(r.count) : '';
    if (bell) bell.classList.toggle('hide', !r.count);
    if (strip) strip.innerHTML = r.count ? `<div class="card pend"><b>${ic('money')} ${num(r.count)} تحويل إنستا باي مستني مراجعتك</b><div class="muted" style="margin-top:4px">${r.items.slice(0, 3).map(i => `<span dir="ltr">#${esc(i.code)}</span> ${esc(i.name)} · ${num(i.price)} ج`).join(' · ')}</div><div class="acts"><button class="btn sm" onclick="tab='bookings';draw()">افتح الحجوزات</button><button class="btn sm sec" id="psend">ابعت تنبيه على الموبايل</button></div></div>` : '';
    const ps = $('#psend'); if (ps) ps.onclick = guard(async () => { const x = await api('/api/push/test', {}); toast(x.sent ? 'اتبعت لـ ' + x.sent + ' جهاز' : 'مفيش جهاز مفعّل إشعارات'); });
  } catch (e) { }
  pendTimer = setTimeout(pollPending, 20000);
}
async function setupPush() {
  const box = $('#pushbox'); if (!box) return;
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) { box.innerHTML = '<div class="muted">المتصفح ده مش بيدعم الإشعارات. التنبيه هيفضل ظاهر فوق في اللوحة.</div>'; return; }
  let reg;
  try { reg = await navigator.serviceWorker.register('/sw.js'); } catch (e) { box.innerHTML = '<div class="muted">الإشعارات مش متاحة هنا.</div>'; return; }
  const sub = await reg.pushManager.getSubscription();
  if (sub) {
    box.innerHTML = `<div class="msg ok">الإشعارات مفعّلة على الجهاز ده. أول ما ييجي تحويل إنستا باي هيجيلك تنبيه.</div><button class="btn sm sec" id="ptest">جرّب إشعار</button>`;
    $('#ptest').onclick = guard(async () => { const x = await api('/api/push/test', {}); toast(x.sent ? 'اتبعت' : 'مفيش اشتراك متسجل'); });
    return;
  }
  box.innerHTML = `<div class="msg info">فعّل الإشعارات عشان موبايلك يرن أول ما ييجي تحويل إنستا باي، حتى لو اللوحة مقفولة.</div><button class="btn sm" id="pon">فعّل الإشعارات</button>`;
  $('#pon').onclick = guard(async () => {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') throw new Error('لازم تسمح بالإشعارات من إعدادات المتصفح');
    const k = (await api('/api/push/key')).key;
    const pad = k.replace(/-/g, '+').replace(/_/g, '/');
    const s = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Uint8Array.from(atob(pad), c => c.charCodeAt(0)) });
    await api('/api/push/subscribe', { subscription: s.toJSON() });
    toast('الإشعارات اتفعلت'); setupPush();
  });
}
const waAdmin = (b) => {
  const L = ['فاتورة لمعة مدينتي', '', 'كود الحجز: ' + b.code, 'الاسم: ' + (b.customer_name || ''), 'الخدمة: ' + (b.service_name || ''), b.car_model ? 'العربية: ' + b.car_model : '', b.car_plate ? 'رقم اللوحة: ' + b.car_plate : '', 'الميعاد: ' + dt(b.start_at), 'العنوان: ' + (b.address || ''), b.price == null ? '' : 'الإجمالي: ' + b.price + ' جنيه', 'الدفع: ' + (PAY[b.payment_status] || ''), '', 'تابع حجزك: https://lamaa-carwash.pages.dev/t/' + b.code].filter(Boolean);
  return 'https://wa.me/' + String(b.phone || '').replace(/[^0-9]/g, '').replace(/^0/, '20') + '?text=' + encodeURIComponent(L.join(String.fromCharCode(10)));
};
/* ---------- invoice image + share (WhatsApp as an image) ---------- */
function pngFile(cv, name) {
  const data = cv.toDataURL('image/png');
  const bin = atob(data.slice(data.indexOf(',') + 1));
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return new File([u8], name, { type: 'image/png' });
}
function invRowsAdmin(b) {
  const rows = [];
  const add = (k, v) => { if (v !== undefined && v !== null && String(v).trim() !== '') rows.push([k, String(v)]); };
  add('كود الحجز', b.code);
  add('الاسم', b.customer_name);
  add('الموبايل', b.phone);
  add('الخدمة', b.service_name);
  add('نوع العربية', b.vehicle_name);
  add('الموديل واللون', [b.car_model, b.car_color].filter(Boolean).join(' · '));
  add('رقم اللوحة', b.car_plate);
  add('الميعاد', dt(b.start_at));
  if (b.addons && b.addons.length) add('إضافات', b.addons.map((a) => a.name).join(' + '));
  add('العنوان', b.address);
  add('الدفع', PAY[b.payment_status] || b.payment_status);
  return rows;
}
const INVOICE_LOGO = '/img/icon-192.png';
const INVOICE_LOGO_IMG = new Image();
INVOICE_LOGO_IMG.src = INVOICE_LOGO;
function invCanvasAdmin(b) {
  const rows = invRowsAdmin(b);
  const W = 900, PAD = 60;
  const H = 340 + 300 + rows.length * 66 + 260;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  const F = 'Cairo, system-ui, sans-serif';
  try { x.direction = 'rtl'; } catch (e) { }
  const g = x.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#07202e'); g.addColorStop(1, '#0b3b52');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const lw = 92, lx = W - PAD - lw, ly = 44;
  if (INVOICE_LOGO_IMG && INVOICE_LOGO_IMG.complete && INVOICE_LOGO_IMG.naturalWidth) {
    const rr = 22;
    x.beginPath();
    x.moveTo(lx + rr, ly); x.lineTo(lx + lw - rr, ly); x.arcTo(lx + lw, ly, lx + lw, ly + rr, rr);
    x.lineTo(lx + lw, ly + lw - rr); x.arcTo(lx + lw, ly + lw, lx + lw - rr, ly + lw, rr);
    x.lineTo(lx + rr, ly + lw); x.arcTo(lx, ly + lw, lx, ly + lw - rr, rr);
    x.lineTo(lx, ly + rr); x.arcTo(lx, ly, lx + rr, ly, rr);
    x.closePath();
    x.save(); x.fillStyle = '#ffffff'; x.fill(); x.clip();
    x.drawImage(INVOICE_LOGO_IMG, lx, ly, lw, lw);
    x.restore();
  } else {
    x.fillStyle = '#17a9e6';
    x.beginPath(); x.arc(W - PAD - 30, 90, 34, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '700 34px ' + F; x.fillText('ل', W - PAD - 30, 94);
  }
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  x.font = '700 42px ' + F; x.fillStyle = '#fff';
  x.fillText('لمعة مدينتي', PAD, 84);
  x.font = '400 24px ' + F; x.fillStyle = 'rgba(255,255,255,.75)';
  x.fillText('فاتورة حجز', PAD, 124);
  const cy = 190, ch = H - cy - 70, r = 36;
  x.fillStyle = '#ffffff';
  x.beginPath();
  x.moveTo(PAD + r, cy); x.lineTo(W - PAD - r, cy); x.arcTo(W - PAD, cy, W - PAD, cy + r, r);
  x.lineTo(W - PAD, cy + ch - r); x.arcTo(W - PAD, cy + ch, W - PAD - r, cy + ch, r);
  x.lineTo(PAD + r, cy + ch); x.arcTo(PAD, cy + ch, PAD, cy + ch - r, r);
  x.lineTo(PAD, cy + r); x.arcTo(PAD, cy, PAD + r, cy, r);
  x.closePath(); x.fill();
  x.textAlign = 'center'; x.fillStyle = '#0e2a3a'; x.font = '700 58px ' + F;
  x.fillText(b.code, W / 2, cy + 96);
  x.font = '400 24px ' + F; x.fillStyle = '#5a7a8a';
  x.fillText('كود الحجز', W / 2, cy + 134);
  try {
    const link = 'https://lamaa-carwash.pages.dev/t/' + encodeURIComponent(b.code);
    const q = qrcode(0, 'M'); q.addData(link); q.make();
    const n = q.getModuleCount(), sc = 6, qs = n * sc;
    const qx = (W - qs) / 2, qy = cy + 170;
    x.fillStyle = '#ffffff'; x.fillRect(qx - 14, qy - 14, qs + 28, qs + 28);
    x.fillStyle = '#0e2a3a';
    for (let r2 = 0; r2 < n; r2++) for (let c2 = 0; c2 < n; c2++) if (q.isDark(r2, c2)) x.fillRect(qx + c2 * sc, qy + r2 * sc, sc, sc);
  } catch (e) { }
  let y = cy + 170 + 232 + 46;
  x.font = '400 26px ' + F;
  rows.forEach(([k, v], i2) => {
    if (i2 % 2 === 0) { x.fillStyle = '#f2f8fc'; x.fillRect(PAD + 24, y - 30, W - 2 * PAD - 48, 56); }
    x.textAlign = 'right'; x.fillStyle = '#5a7a8a'; x.fillText(k, W - PAD - 44, y);
    x.textAlign = 'left'; x.fillStyle = '#0e2a3a';
    x.fillText(v.length > 40 ? v.slice(0, 40) + '…' : v, PAD + 44, y);
    y += 66;
  });
  y += 18;
  x.fillStyle = '#e8f4fb'; x.fillRect(PAD + 24, y - 34, W - 2 * PAD - 48, 74);
  x.textAlign = 'right'; x.fillStyle = '#0e2a3a'; x.font = '700 30px ' + F;
  x.fillText('الإجمالي', W - PAD - 44, y + 14);
  x.textAlign = 'left'; x.fillStyle = '#17a9e6'; x.font = '700 42px ' + F;
  x.fillText(num(b.price) + ' جنيه', PAD + 44, y + 18);
  x.textAlign = 'center'; x.fillStyle = 'rgba(255,255,255,.72)'; x.font = '400 22px ' + F;
  x.fillText('غسيل عربيات لحد باب البيت · مدينتي', W / 2, H - 32);
  return cv;
}
window.shareInvoice = (id) => {
  const b = (window.__BK || {})[id];
  if (!b) return;
  const openWa = () => window.open(waAdmin(b), '_blank', 'noopener');
  try {
    if (navigator.share && navigator.canShare) {
      const file = pngFile(invCanvasAdmin(b), 'lamaa-' + b.code + '.png');
      if (navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: 'فاتورة حجز ' + b.code + ' — لمعة مدينتي' })
          .catch((err) => { if (!(err && err.name === 'AbortError')) openWa(); });
        return;
      }
    }
  } catch (e) { }
  openWa();
};
function bkCard(b, can) {
  (window.__BK = window.__BK || {})[b.id] = b;
  const w = (b.addons || []).map(a => a.name).join('، ');
  const nextS = { confirmed: ['on_the_way', 'في الطريق'], on_the_way: ['in_progress', 'ابدأ الغسيل'], in_progress: ['done', 'خلّص'] }[b.status];
  return `<div class="bk" style="border-color:${COL[b.status]}"><div class="h"><b>${t(b.start_at)} · ${d(b.start_at)} <span dir="ltr">#${esc(b.code)}</span></b>${b.branch ? `<span class="chip">${esc((BRANCHES.find((x) => x.id === b.branch) || {}).name || b.branch)}</span>` : ''}<span class="chip" style="background:${COL[b.status]};color:#fff">${ST[b.status]}</span></div>
  <div>${customerIdentity(b.customer_name, b.phone, b.avatar_url, b.phone_masked)}</div><div>${ic('drop')} ${esc(b.service_name)}${w ? ' + ' + esc(w) : ''} · ${ic('car')} ${esc(b.vehicle_name)} ${esc(b.car_model)}${b.car_color ? ' · ' + esc(b.car_color) : ''} ${esc(b.car_plate)}</div>
  <div>${ic('pin')} ${esc(b.address)} · <a target="_blank" href="https://maps.google.com/?q=${b.lat},${b.lon}">افتح الخريطة</a></div><div>${ic('money')} ${b.price == null ? '<span class="muted">السعر مخفي (مفيش صلاحية)</span>' : `${num(b.price)} جنيه · ${esc(PAY[b.payment_status] || b.payment_status)} (${b.payment_method === 'cod' ? 'كاش' : esc(b.payment_method)})`} · ${ic('user')} ${esc(b.emp_name || 'غير معين')}</div>${b.notes ? `<div class="muted">${ic('note')} ${esc(b.notes)}</div>` : ''}
  <div class="acts">${(b.phone && !b.phone_masked) ? `<button class="btn sm sec" onclick="shareInvoice(${b.id})">واتساب الفاتورة (صورة)</button>` : ''}${nextS ? `<button class="btn sm" onclick="setStatus(${b.id},'${nextS[0]}')">${nextS[1]}</button>` : ''}
  ${can && ['confirmed', 'on_the_way', 'in_progress', 'held'].includes(b.status) ? `<select onchange="assign(${b.id},this.value)"><option value="">تعيين فني…</option>${EMPS.filter(e => e.active).map(e => `<option value="${e.id}" ${e.id === b.employee_id ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</select><button class="btn sm sec" onclick="resched(${b.id})">تأجيل</button>` : ''}
  ${b.has_proof ? `<button class="btn sm sec" onclick="viewProof(${b.id},'${esc(b.code)}')">صورة التحويل</button>` : ''}
  ${can && b.payment_status === 'awaiting_check' ? `<button class="btn sm" onclick="setPay(${b.id},'paid')">تأكيد التحويل</button><button class="btn sm red" onclick="if(confirm('ترفض التحويل ده؟'))setPay(${b.id},'unpaid')">رفض التحويل</button>` : ''}
  ${can && ['confirmed', 'on_the_way', 'in_progress', 'done'].includes(b.status) && b.payment_status !== 'paid' ? `<button class="btn sm sec" onclick="setPay(${b.id},'paid')">تم الدفع</button>` : ''}
  ${b.rating ? `<span class="chip">${'★'.repeat(b.rating)} ${esc(b.review || '')}</span>` : ''}
  ${can && ['confirmed', 'on_the_way', 'in_progress'].includes(b.status) ? `<button class="btn sm red" onclick="if(confirm('إلغاء الحجز؟'))setStatus(${b.id},'cancelled')">إلغاء</button>` : ''}${(ME && ME.role === 'owner') ? `<button class="btn sm red" onclick="delBooking(${b.id},'${esc(b.code)}')">حذف</button>` : ''}</div></div>`;
}
window.delBooking = guard(async (id, code) => {
  if (!confirm(`حذف الحجز #${code} نهائي؟ هتتعمل نسخة احتياطية الأول، والحجز مش هيرجع.`)) return;
  const r = await api('/api/admin/bookings/' + id, {}, 'DELETE');
  toast(`اتحذف #${r.code} · نسخة #${(r.snapshot || {}).id || '-'}`);
  if (r.snapshot && r.snapshot.github && !r.snapshot.github.ok) toast('النسخة المحلية اتعملت، بس جيت هاب مش اتبعتت', true);
  draw();
});
window.delAllBookings = guard(async () => {
  const c = await api('/api/admin/bookings-count');
  const n = c.n || 0;
  if (!n) { toast('مفيش حجوزات تحذفها'); return; }
  modal(`<h2>حذف كل الحجوزات</h2><div class="msg err">هيتم حذف <b>${num(n)}</b> حجز نهائي (مع إشعاراتهم). هتتعمل نسخة احتياطية محلية وعلى جيت هاب الأول.</div><label>اكتب "احذف الكل" للتأكيد</label><input id="dac" placeholder="احذف الكل"><div id="dae"></div><div class="row" style="margin-top:10px"><button class="btn red" id="dab" disabled>احذف الكل</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
  const inp = document.querySelector('#dac'), bt = document.querySelector('#dab');
  inp.oninput = () => { bt.disabled = inp.value.trim() !== 'احذف الكل'; };
  bt.onclick = guard(async () => {
    bt.disabled = true; bt.textContent = 'بنعمل نسخة احتياطية…';
    try {
      const r = await api('/api/admin/bookings/delete-all', { confirm: inp.value.trim() });
      modal();
      toast(`اتحذف ${num(r.deleted)} حجز · نسخة #${(r.snapshot || {}).id || '-'}`);
      if (r.snapshot && r.snapshot.github && !r.snapshot.github.ok) toast('النسخة المحلية اتعملت، بس جيت هاب مش اتبعتت', true);
      draw();
    } catch (e) {
      bt.disabled = false; bt.textContent = 'احذف الكل';
      const el = document.querySelector('#dae'); if (el) el.innerHTML = `<div class="msg err">${esc(e.message)}</div>`;
    }
  });
});
window.setStatus = guard(async (id, status) => { await api('/api/admin/bookings/' + id, { status }, 'PATCH'); draw(); });
window.setPay = guard(async (id, payment_status) => { await api('/api/admin/bookings/' + id, { payment_status }, 'PATCH'); draw(); });
window.viewProof = (id, code) => modal(`<h2>صورة التحويل — <span dir="ltr">#${esc(code)}</span></h2><div class="muted">اتأكد إن المبلغ والمحول صح قبل ما تأكد الدفع.</div><img src="/api/admin/bookings/${id}/proof" alt="إثبات التحويل" style="width:100%;border-radius:14px;margin-top:10px;border:1px solid var(--ln)"><div class="row" style="margin-top:12px"><button class="btn" onclick="modal()">إغلاق</button></div>`);
window.assign = guard(async (id, v) => { if (!v) return; try { await api('/api/admin/bookings/' + id, { employee_id: Number(v) }, 'PATCH'); toast('اتعين'); } catch (e) { if (e.data?.can_force && confirm(e.message + '\nتكمل برضو؟')) await api('/api/admin/bookings/' + id, { employee_id: Number(v), force: true }, 'PATCH'); else throw e; } draw(); });
window.resched = (id) => modal(`<h2>تأجيل الحجز</h2><label>اليوم</label><input type="date" id="rd" value="${todayISO()}"><label>الساعة</label><input type="time" id="rt" step="900"><div class="row" style="margin-top:12px"><button class="btn" onclick="doResched(${id})">حفظ</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
window.doResched = guard(async (id) => { const body = { date: $('#rd').value, time: $('#rt').value }; try { await api('/api/admin/bookings/' + id, body, 'PATCH'); } catch (e) { if (e.data?.can_force && confirm(e.message + '\nتكمل برضو؟')) await api('/api/admin/bookings/' + id, { ...body, force: true }, 'PATCH'); else throw e; } modal(); draw(); });

const EX_AR = { bookings: 'الحجوزات', employees: 'الفنيين', services: 'الخدمات', vehicle_types: 'أنواع العربيات', addons: 'الإضافات', coupons: 'كودات الخصم', users: 'المستخدمين', roles: 'الأدوار', settings: 'الإعدادات', notifications: 'الإشعارات', audit: 'سجل الحركات', push_subs: 'أجهزة الإشعارات' };
function loadXlsx() {
  return new Promise((res, rej) => {
    if (window.XLSX) return res();
    const sc = document.createElement('script'); sc.src = '/vendor/xlsx.full.min.js';
    sc.onload = () => res(); sc.onerror = () => rej(new Error('مكتبة الإكسل مش متاحة'));
    document.head.appendChild(sc);
  });
}
function exportHtml(d) {
  const e2 = (v) => String(v == null ? '' : v).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const body = Object.entries(d.tables || {}).map(([k, rows]) => {
    const cols = rows.length ? Object.keys(rows[0]) : [];
    return `<h2>${e2(EX_AR[k] || k)} <span class="c">(${rows.length})</span></h2><table><thead><tr>${cols.map(c => `<th>${e2(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${cols.map(c => `<td>${e2(fixTime(typeof r[c] === 'object' && r[c] !== null ? JSON.stringify(r[c]) : r[c]))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }).join('');
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>لمعة مدينتي — نسخة البيانات</title><style>@page{size:A4 landscape;margin:10mm}body{font-family:system-ui,'Segoe UI',Tahoma,sans-serif;padding:10px;color:#0b1c27}h1{font-size:18px;margin:0 0 4px}p.m{color:#5a6b6b;font-size:12px;margin:0 0 14px}h2{font-size:14px;margin:18px 0 6px;border-bottom:1px solid #cfd8d8;padding-bottom:4px}table{width:100%;border-collapse:collapse;font-size:10px}th,td{border:1px solid #d7e0e0;padding:4px 6px;text-align:right;vertical-align:top}thead th{background:#eef4f9}tr{page-break-inside:avoid}</style></head><body><h1>لمعة — نسخة كاملة من البيانات</h1><p class="m">${e2(dt(d.at))} · مدينتي · عدد الحجوزات: ${(d.counts && d.counts.bookings) || 0}</p>${body}</body></html>`;
}
async function exportXlsx(id) {
  await loadXlsx();
  const d = await api('/api/admin/exports/' + id);
  const wb = XLSX.utils.book_new();
  const clip = (v) => (typeof v === 'string' ? (v.length > 32000 ? v.slice(0, 32000) + '…' : fixTime(v)) : v);
  const rowsFix = (rows) => (rows || []).map(r => { const o = {}; for (const k of Object.keys(r)) o[k] = clip(r[k]); return o; });
  for (const [k, rows] of Object.entries(d.tables || {})) {
    const ws = XLSX.utils.json_to_sheet(rows && rows.length ? rowsFix(rows) : [{ '': '' }]);
    ws['!views'] = [{ RTL: true }];
    XLSX.utils.book_append_sheet(wb, ws, String(EX_AR[k] || k).slice(0, 31));
  }
  XLSX.writeFile(wb, `lamaa-${(d.at || '').slice(0, 10) || 'export'}.xlsx`);
}
function visitsCard(v) {
  const tile = (l, o) => `<div class="vstat"><span>${l}</span><b>${num(o.uniq)}</b><i>زائر · ${num(o.total)} فتحة</i></div>`;
  const REF = { whatsapp: 'واتساب', facebook: 'فيسبوك', instagram: 'إنستجرام', google: 'جوجل', tiktok: 'تيك توك', telegram: 'تليجرام', direct: 'داخل مباشر' };
  const refName = (k) => REF[k] || k;
  const totalRefs = (v.refs || []).reduce((a, r) => a + Number(r.n), 0) || 1;
  const refs = (v.refs || []).length ? v.refs.map(r => `<div class="vbar"><span>${esc(refName(r.ref))}</span><i style="width:${Math.max(4, Math.round(Number(r.n) / totalRefs * 100))}%"></i><b>${num(r.n)}</b></div>`).join('') : '<div class="muted">لسه مفيش زيارات متسجلة.</div>';
  const max = Math.max(1, ...(v.days || []).map(d => d.total));
  const chart = (v.days || []).map(d => `<div class="col" title="${esc(d.day)} · ${num(d.uniq)} زائر / ${num(d.total)} فتحة"><i style="height:${Math.max(3, Math.round(d.total / max * 46))}px"></i><span>${esc(String(d.day).slice(8))}</span></div>`).join('');
  return `<div class="card"><h3>${ic('locate')} زيارات الموقع</h3>
    <div class="vgrid">${tile('النهاردة', v.today)}${tile('آخر ٧ أيام', v.week)}${tile('آخر ٣٠ يوم', v.month)}${tile('من الأول', v.all)}</div>
    <h3 style="margin-top:14px">الزيارات منين (٣٠ يوم)</h3>${refs}
    <h3 style="margin-top:14px">آخر ١٤ يوم</h3><div class="vchart">${chart || '<span class="muted">لسه مفيش بيانات.</span>'}</div>
    <div class="muted" style="margin-top:8px">الزائر بيتحسب مرة كل نص ساعة لنفس المتصفح، والبوتات ومتصفحات المعاينة مستبعدة، ومفيش أي بيانات شخصية أو IP متخزن.</div></div>`;
}
function exportCard(exps) {
  const kb = (n) => (n > 1048576 ? (n / 1048576).toFixed(1) + ' ميجا' : Math.round(n / 1024) + ' كيلو');
  const rows = (exps || []).map(e => `<div class="kv"><span>${esc(e.day)}${e.kind === 'manual' ? ' · يدوي' : ''}</span><b>${kb(e.bytes || 0)}</b></div><div class="acts"><button class="btn sm" data-xl="${e.id}">تنزيل Excel</button><button class="btn sm sec" data-pdf="${e.id}">تنزيل PDF</button><a class="btn sm sec" href="/api/admin/exports/${e.id}" download>JSON</a></div>`).join('');
  return `<div class="card"><h3>${ic('money')} نسخة كاملة من البيانات</h3>
    <div class="muted">نسخة تلقائية كل يوم ١٢ بالليل بتوقيت القاهرة، وبتتحفظ جوه قاعدة البيانات. تقدر تعمل نسخة في أي وقت.</div>
    <div class="acts"><button class="btn sm" id="expNow">صدّر دلوقتي</button><button class="btn sm sec" id="expGh">ابعت نسخة على جيت هاب</button></div><div id="expMsg"></div>
    ${rows ? `<h3 style="margin-top:14px">النسخ المحفوظة</h3>${rows}` : '<div class="msg info" style="margin-top:10px">لسه مفيش نسخ محفوظة. أول نسخة هتتعمل تلقائي ١٢ بالليل، أو دوس صدّر دلوقتي.</div>'}
  </div>`;
}
function jobCard(b) {
  const mapUrl = (b.lat != null && b.lon != null) ? `https://maps.google.com/?q=${b.lat},${b.lon}` : '';
  const st = { confirmed: 'متأكد', on_the_way: 'في الطريق', in_progress: 'جاري الشغل', done: 'خلص', cancelled: 'ملغي', held: 'مستني الدفع' }[b.status] || b.status;
  const phone = String(b.phone || '').replace(/\D/g, '');
  const acts = [];
  if (['confirmed', 'on_the_way'].includes(b.status)) acts.push(`<button class="btn sm" data-st="in_progress" data-b="${b.id}">بدأت الشغل</button>`);
  if (['confirmed', 'on_the_way', 'in_progress'].includes(b.status)) acts.push(`<button class="btn sm sec" data-st="done" data-b="${b.id}">خلصت</button>`);
  return `<div class="card job"><div class="kv"><span>${esc(t(b.start_at || b.start))}</span><b>${esc(b.customer_name || '')}</b></div>
    <div class="muted">${esc(b.service_name || '')} · ${esc(b.vehicle_name || '')}${b.car_model ? ' · ' + esc(b.car_model) : ''}</div>
    <div style="margin-top:6px">${esc(b.address || '')}</div>
    <div class="muted" style="margin-top:4px">${esc(st)} · ${esc(b.code)}</div>
    <div class="acts">${mapUrl ? `<a class="btn sm sec" href="${mapUrl}" target="_blank" rel="noopener">افتح المكان</a>` : ''}${phone ? `<a class="btn sm sec" href="tel:${phone}">اتصل</a>` : ''}${acts.join('')}</div></div>`;
}
const VIEWS = {
  async myjobs() {
    const day = todayISO();
    const to = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
    const rows = await api(`/api/admin/bookings?from=${day}&to=${to}`);
    const live = rows.filter(b => !['cancelled', 'expired', 'done'].includes(b.status));
    const dayInCairo = new Intl.DateTimeFormat('en-CA', {timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'});
    const doneToday = rows.filter(b => b.status === 'done' && dayInCairo.format(new Date(b.start_at)) === day);
    const dstr = (iso) => new Date(iso).toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'numeric', timeZone: 'Africa/Cairo' });
    const groups = {};
    for (const b of live) { const k = dstr(b.start_at); (groups[k] = groups[k] || []).push(b); }
    const body = Object.keys(groups).length
      ? Object.keys(groups).map(k => `<h3>${esc(k)}</h3>${groups[k].map(jobCard).join('')}`).join('')
      : '<div class="card"><div class="msg info">مفيش شغل متسجل عليك دلوقتي. أول ما يجيلك حجز هيتكتب هنا.</div></div>';
    $('#pane').innerHTML = `<div class="card"><h2>${ic('car')} شغلي</h2><div class="muted">حجوزاتك النهاردة واللي جاي. مفيش حاجة تانية.</div></div>${body}
      <h3>خلصت النهاردة (${num(doneToday.length)})</h3>${doneToday.length ? doneToday.map(b => `<div class="card"><div class="kv"><span>${esc(t(b.start_at))}</span><b>${esc(b.customer_name)}</b></div><div class="muted">${esc(b.service_name)} · ${esc(b.code)}</div></div>`).join('') : '<div class="muted">لسه مفيش.</div>'}`;
    document.querySelectorAll('[data-st]').forEach(bt => bt.onclick = guard(async () => {
      bt.disabled = true;
      await api('/api/admin/bookings/' + bt.dataset.b, { status: bt.dataset.st }, 'PATCH');
      toast(bt.dataset.st === 'done' ? 'تم، الحجز اتقفل' : 'تم، الحجز بقى جاري');
      draw();
    }));
  },
  async log() {
    const rows = await api('/api/admin/audit?limit=200');
    const label = (a) => ({ 'booking.update': 'تعديل حجز', 'coupon.create': 'كود خصم جديد', 'coupon.update': 'تعديل كود خصم', 'employee.create': 'فني جديد', 'employee.update': 'تعديل فني', 'employee.delete': 'حذف فني', 'user.create': 'حساب مستخدم جديد', 'user.update': 'تعديل حساب مستخدم', 'user.delete': 'حذف حساب مستخدم', 'settings.update': 'تعديل الإعدادات', 'role.create': 'دور جديد', 'role.update': 'تعديل دور' }[a] || a);
    $('#pane').innerHTML = `<div class="card"><h2>${ic('list')} سجل الحركات</h2><div class="muted">كل تعديل عمله أي مستخدم في اللوحة بيتسجل هنا بالوقت والاسم.</div></div>` +
      (rows.length ? rows.map(r => `<div class="card"><div class="kv"><span>${esc(label(r.action))}</span><b>${esc(dt(r.at))}</b></div><div class="muted">${esc(r.user || '')}</div>${r.detail ? `<div class="logmeta" dir="ltr">${esc(String(r.detail).slice(0, 160))}</div>` : ''}</div>`).join('')
        : '<div class="card"><div class="msg info">لسه مفيش حركات مسجلة. أي تعديل تعمله من هنا هيظهر في السجل.</div></div>');
  },
  async coupons() {
    const rows = await api('/api/admin/coupons');
    $('#pane').innerHTML = `<button class="btn sm" id="nc">${ic('plus')} كود خصم جديد</button><div style="margin-top:12px">${rows.map(c => `<div class="card"><b dir="ltr">${esc(c.code)}</b> ${c.active ? '' : '<span class="chip">موقوف</span>'} <span class="muted">${c.kind === 'percent' ? c.value + '٪' : c.value + ' جنيه'}${c.min_price ? ' · من ' + c.min_price + ' جنيه' : ''}${c.max_uses ? ' · ' + c.used + '/' + c.max_uses + ' استخدام' : ' · ' + c.used + ' استخدام'}${c.expires ? ' · لحد ' + String(c.expires).slice(0, 10) : ''}</span><div class="acts"><button class="btn sm sec" onclick="toggleCoupon('${esc(c.code)}',${!c.active})">${c.active ? 'إيقاف' : 'تفعيل'}</button></div></div>`).join('') || '<div class="card muted">مفيش أكواد خصم لسه.</div>'}</div>`;
    $('#nc').onclick = () => modal(`<h2>كود خصم جديد</h2><label>الكود (إنجليزي/أرقام)</label><input id="cc" dir="ltr" placeholder="LAMAA10"><label>نوع الخصم</label><select id="ck"><option value="percent">نسبة ٪</option><option value="amount">مبلغ ثابت بالجنيه</option></select><label>القيمة</label><input id="cv" type="number" inputmode="numeric"><div class="row"><div><label>أقل مبلغ للطلب (اختياري)</label><input id="cm" type="number" inputmode="numeric"></div><div><label>أقصى عدد استخدامات (اختياري)</label><input id="cu" type="number" inputmode="numeric"></div></div><label>ينتهي في (اختياري)</label><input id="ce" type="date"><div class="row" style="margin-top:12px"><button class="btn" id="csave">حفظ</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`)
      || ($('#csave').onclick = guard(async () => { await api('/api/admin/coupons', { code: $('#cc').value, kind: $('#ck').value, value: $('#cv').value, min_price: $('#cm').value, max_uses: $('#cu').value, expires: $('#ce').value }); modal(); draw(); }));
  },
  async today() {
    const day = todayISO(); const can = ME.perms.includes('bookings.manage');
    const tmr = (() => { const d = new Date(day + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); })();
    const [bk, st, upAll] = await Promise.all([api(`/api/admin/bookings?from=${day}&to=${day}`), ME.perms.includes('reports.view') ? api('/api/admin/stats') : null, api(`/api/admin/bookings?from=${tmr}`).catch(() => [])]);
    const up = (upAll || []).filter(b => !['cancelled', 'expired'].includes(b.status)).slice(0, 12);
    const live = bk.filter(b => !['cancelled', 'expired'].includes(b.status));
    const [emps0, svcs0, vehs0] = await Promise.all([api('/api/admin/employees').catch(() => []), api('/api/admin/services').catch(() => []), api('/api/admin/vehicles').catch(() => [])]);
    const act = emps0.filter(e => e.active).length;
    const step = (ok, t, tabName, btn) => `<div class="kv"><span>${ok ? ic('check') : ic('dot')} ${t}</span><b>${ok ? 'تم' : `<button class="btn sm" onclick="tab='${tabName}';draw()">${btn}</button>`}</b></div>`;
    const ready = svcs0.length && vehs0.length && act;
    $('#pane').innerHTML = `<div class="card${ready ? '' : ' pend'}"><h2>${ready ? 'الموقع جاهز يستقبل حجوزات' : 'لسه محتاج تظبط ٣ حاجات قبل أول حجز'}</h2>${step(svcs0.length > 0, 'الخدمات والأسعار (' + svcs0.length + ')', 'catalog', 'ضيف خدمة')}${step(vehs0.length > 0, 'أنواع العربيات (' + vehs0.length + ')', 'catalog', 'ضيف نوع')}${step(act > 0, 'فني شغال (' + act + ')', 'employees', 'ضيف فني')}${ready ? '' : '<div class="muted" style="margin-top:6px">لحد ما التلاتة دول يخلصوا، العملاء مش هيلاقوا مواعيد يحجزوا فيها.</div>'}</div>` + (st ? `<div class="grid"><div class="stat">حجوزات اتحجزت النهاردة<b>${num(st.createdToday)}</b><span class="muted">اتعملت النهاردة أيًا كان ميعادها</span></div><div class="stat">مواعيد النهاردة<b>${num(st.today.n)}</b><span class="muted">حجوزات ميعادها النهاردة · متوقع ${num(st.today.revenue)} ج</span></div><div class="stat">خلصت النهاردة<b>${num(st.today.done_n)}</b><span class="muted">من أي يوم</span></div><div class="stat">إيراد محصل النهاردة<b>${num(st.today.collected)} ج</b><span class="muted">${num(st.today.collected_n)} حجز اتدفع</span></div><div class="stat">اتحصل الأسبوع<b>${num(st.week.collected)} ج</b><span class="muted">الشهر ${num(st.month.collected)} ج</span></div></div><div class="muted" style="margin:8px 4px 0">«حجوزات اتحجزت النهاردة» = كل حجز اتعمل النهاردة أيًا كان ميعاده · «مواعيد النهاردة» = الحجوزات اللي ميعادها النهاردة بس. الحجز اللي ميعاده بكرة تلاقيه تحت في «حجوزات جاية».</div>` : '') + `<div class="card" id="pushbox"></div><h3>مواعيد النهاردة (${num(live.length)})</h3>` + (live.map(b => bkCard(b, can)).join('') || ('<div class="card muted">مفيش مواعيد النهاردة.' + (up.length ? ' بس فيه ' + num(up.length) + ' حجوزات جاية تحت.' : '') + '</div>')) + (up.length ? `<h3 style="margin-top:18px">حجوزات جاية (${num(up.length)})</h3>` + up.map(b => bkCard(b, can)).join('') : '');
    setupPush();
  },
  async bookings() {
    const can = ME.perms.includes('bookings.manage');
    $('#pane').innerHTML = `<div class="card"><div class="row"><div><label>من</label><input type="date" id="f1" value="${todayISO()}"></div><div><label>إلى</label><input type="date" id="f2"></div></div><div class="row"><div><label>الحالة</label><select id="f5"><option value="">كل الفروع</option>${BRANCHES.map((b) => `<option value="${esc(b.id)}">${esc(b.name)}</option>`).join('')}</select><select id="f3"><option value="">الكل</option>${Object.entries(ST).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div><div><label>بحث (اسم/موبايل/كود/لوحة العربية)</label><input id="f4"></div></div><button class="btn sm" style="margin-top:8px" id="fq">بحث</button>${ME.role === 'owner' ? '<button class="btn sm red" style="margin-top:8px;margin-inline-start:8px" onclick="delAllBookings()">حذف كل الحجوزات</button>' : ''}</div><div id="list"></div>`;
    const q = guard(async () => { const p = new URLSearchParams({ from: $('#f1').value, to: $('#f2').value, status: $('#f3').value, q: $('#f4').value, branch: ($('#f5') || {}).value || '' }); for (const [k, v] of [...p]) if (!v) p.delete(k); const bk = await api('/api/admin/bookings?' + p); $('#list').innerHTML = bk.map(b => bkCard(b, can)).join('') || '<div class="card muted">مفيش نتايج</div>'; });
    $('#fq').onclick = q; q();
  },
  async schedule() {
    const day = todayISO();
    $('#pane').innerHTML = `<div class="card"><label>اليوم</label><input type="date" id="sd" value="${day}"></div><div id="sc"></div>`;
    const load = guard(async () => {
      const dt = $('#sd').value; const [bk, emps] = await Promise.all([api(`/api/admin/bookings?from=${dt}&to=${dt}`), api('/api/admin/employees')]); EMPS = emps; const dow = new Date(dt + 'T12:00:00Z').getUTCDay();
      $('#sc').innerHTML = emps.filter(e => e.active).map(e => { const h = e.hours[dow]; const off = (e.days_off || []).includes(dt); const mine = bk.filter(b => b.employee_id === e.id && !['cancelled', 'expired'].includes(b.status));
        return `<div class="card"><b>${ic('user')} ${esc(e.name)}</b> <span class="muted">${off ? 'إجازة' : h ? `شغال ${String(Math.floor(h[0] / 60)).padStart(2, '0')}:${String(h[0] % 60).padStart(2, '0')} - ${String(Math.floor(h[1] / 60)).padStart(2, '0')}:${String(h[1] % 60).padStart(2, '0')}` : 'مش شغال اليوم ده'}</span>${mine.map(b => `<div class="kv"><span>${t(b.start_at)} - ${t(b.end_at)} <span class="chip" style="background:${COL[b.status]};color:#fff">${ST[b.status]}</span></span><span>${esc(b.customer_name)} · ${esc(b.service_name)}</span></div>`).join('') || '<div class="muted">مفيش شغل</div>'}</div>`; }).join('') || '<div class="card muted">مفيش موظفين</div>';
    });
    $('#sd').onchange = load; load();
  },
  async employees() {
    const emps = await api('/api/admin/employees'); EMPS = emps;
    $('#pane').innerHTML = (emps.length ? '' : `<div class="card pend"><h2>مفيش فنيين لسه</h2><div class="muted">الموقع مش هيقدر يستقبل أي حجز لحد ما تضيف فني واحد على الأقل ويكون شغال. ضيف الاسم والموبايل ومواعيد الشغل.</div><button class="btn" style="margin-top:10px" onclick="editEmp(0)">${ic('plus')} ضيف أول فني</button></div>`) + `<button class="btn sm" id="ne">${ic('plus')} ضيف فني</button><div style="margin-top:10px">${emps.map(e => `<div class="card"><b>${esc(e.name)}</b> ${e.active ? '' : '<span class="chip">موقوف</span>'}<div class="muted">${ic('phone')} ${esc(e.phone || 'مفيش رقم (مش هيوصله واتساب)')}</div><div class="acts"><button class="btn sm sec" onclick="editEmp(${e.id})">تعديل المواعيد والبيانات</button><button class="btn sm sec" onclick="toggleEmp(${e.id},${!e.active})">${e.active ? 'إيقاف' : 'تفعيل'}</button><button class="btn sm red" onclick="delEmp(${e.id})">حذف</button></div></div>`).join('')}</div>`;
    $('#ne').onclick = () => editEmp(0);
  },
  async catalog() {
    const [s, v, a] = await Promise.all(['services', 'vehicles', 'addons'].map(x => api('/api/admin/' + x))); CAT = { services: s, vehicles: v, addons: a };
    const EMPTYF = { services: ['مفيش خدمات لسه', 'ضيف أول خدمة بالسعر والمدة، وهي اللي هتظهر للعميل في الحجز.', 'ضيف أول خدمة'], vehicles: ['مفيش أنواع عربيات', 'ضيف نوع العربية ومعامل السعر (١ للسيدان، ١.٣ للـ SUV مثلًا).', 'ضيف نوع عربية'], addons: ['مفيش إضافات', 'الإضافات اختيارية (تلميع كاوتش، معطر...). تقدر تسيبها فاضية.', 'ضيف إضافة'] };
    const rows = (k, arr, cols) => `<h3>${{ services: 'الخدمات', vehicles: 'أنواع العربيات (معامل السعر)', addons: 'الإضافات' }[k]} <button class="btn sm" onclick="editCat('${k}',0)">${ic('plus')}</button></h3>` + (arr.length ? `<div class="tw"><table><tr>${cols.map(c => `<th>${c[1]}</th>`).join('')}<th></th></tr>${arr.map(r => `<tr style="${r.active ? '' : 'opacity:.5'}">${cols.map(c => `<td>${esc(r[c[0]])}</td>`).join('')}<td><button class="btn sm sec" onclick="editCat('${k}',${r.id})">تعديل</button></td></tr>`).join('')}</table></div>` : `<div class="card${k === 'services' ? ' pend' : ''}"><b>${EMPTYF[k][0]}</b><div class="muted" style="margin:4px 0 8px">${EMPTYF[k][1]}</div><button class="btn sm" onclick="editCat('${k}',0)">${ic('plus')} ${EMPTYF[k][2]}</button></div>`);
    $('#pane').innerHTML = rows('services', s, [['name', 'الاسم'], ['base_price', 'السعر الأساسي (جنيه)'], ['duration_min', 'المدة (دقيقة)']]) + rows('vehicles', v, [['name', 'النوع'], ['multiplier', 'المعامل']]) + rows('addons', a, [['name', 'الإضافة'], ['price', 'السعر'], ['duration_min', 'دقايق']]) + '<p class="muted">سعر الخدمة لكل نوع عربية = السعر الأساسي × المعامل (مقرّب لأقرب ١٠ جنيه).</p>';
  },
  async notifs() {
    const n = await api('/api/admin/notifications');
    $('#pane').innerHTML = `<div class="msg info">الإشعارات بتتسجل لكل حجز للمدير وللفني. لو واتساب API مفعّل بتتبعت لوحدها، غير كده دوس "إرسال" وهيفتحلك واتساب بالرسالة جاهزة.</div>` + (n.map(x => `<div class="bk"><div class="h"><b>${esc(x.to_label)} · <span dir="ltr">${esc(x.to_phone)}</span> · #${esc(x.code)}</b><span class="chip">${x.status === 'sent' ? 'اتبعت' : x.status === 'failed' ? 'فشل' : 'مستني الإرسال'}</span></div><pre style="white-space:pre-wrap;font-family:inherit;margin:6px 0">${esc(x.message)}</pre>${x.status !== 'sent' ? `<a class="btn sm" style="text-decoration:none;display:inline-block" target="_blank" href="${esc(x.wa_link)}" onclick="markSent(${x.id})">${ic('send')} إرسال على واتساب</a>` : ''}</div>`).join('') || '<div class="card muted">لسه مفيش إشعارات.</div>');
  },
  async reports() {
    const exps = await api('/api/admin/exports').catch(() => []);
    const vis = await api('/api/admin/visits').catch(() => null);
    const s = await api('/api/admin/stats'); const box = (l, o) => `<div class="stat">${l}<b>${num(o.n)} حجز</b><span class="muted">محصل ${num(o.collected)} ج · خلص ${num(o.done_n)}</span></div>`;
    $('#pane').innerHTML = `<div class="grid">${box('النهاردة', s.today)}${box('آخر ٧ أيام', s.week)}${box('آخر ٣٠ يوم', s.month)}</div><h3>أكتر الخدمات طلب (٣٠ يوم)</h3><div class="tw"><table><tr><th>الخدمة</th><th>العدد</th><th>الإيراد</th></tr>${s.byService.map(r => `<tr><td>${esc(r.name)}</td><td>${num(r.n)}</td><td>${num(r.revenue)} ج</td></tr>`).join('')}</table></div><h3>أداء الفنيين (خلصان)</h3><div class="tw"><table><tr><th>الفني</th><th>الشغلانات</th><th>الإيراد</th></tr>${s.byEmp.map(r => `<tr><td>${esc(r.name)}</td><td>${num(r.n)}</td><td>${num(r.revenue)} ج</td></tr>`).join('')}</table></div>`;
    if (vis) $('#pane').insertAdjacentHTML('afterbegin', visitsCard(vis));
    if (ME.perms.includes('reviews.manage')) {
      const rv = await api('/api/admin/reviews').catch(() => []);
      $('#pane').insertAdjacentHTML('beforeend', `<div class="card"><h3>${ic('note')} آراء العملاء</h3>` + (rv.length ? rv.map(r => `<div class="kv"><span>${'★'.repeat(r.rating || 0)} ${esc(r.customer_name)} · ${esc(r.service_name)}${r.hidden ? ' <span class="chip">مخفي</span>' : ''}</span><b><button class="btn sm ${r.hidden ? 'sec' : 'red'}" onclick="hideReview(${r.id},${!r.hidden})">${r.hidden ? 'إظهار' : 'إخفاء'}</button></b></div>${r.review ? `<div class="muted" style="margin:-2px 0 8px">${esc(r.review)}</div>` : ''}`).join('') : '<div class="muted">لسه مفيش تقييمات.</div>') + '</div>');
    }
    $('#pane').insertAdjacentHTML('beforeend', exportCard(exps));
    document.querySelectorAll('[data-xl]').forEach(b => b.onclick = guard(async () => {
      const m = $('#expMsg'); if (m) m.innerHTML = '<div class="msg info"><span class="sp"></span> بنجهز ملف الإكسل…</div>';
      await exportXlsx(b.dataset.xl);
      if (m) m.innerHTML = '<div class="msg ok">ملف الإكسل نزل. الأعمدة بالعربي وجاهزة تفتح في Excel أو Google Sheets.</div>';
    }));
    document.querySelectorAll('[data-pdf]').forEach(b => b.onclick = guard(async () => {
      const w = window.open('about:blank', '_blank');
      const d = await api('/api/admin/exports/' + b.dataset.pdf);
      if (!w) throw new Error('المتصفح منع فتح نافذة الطباعة، اسمح بالنوافذ وجرب تاني');
      w.document.open(); w.document.write(exportHtml(d)); w.document.close();
      setTimeout(() => { try { w.focus(); w.print(); } catch (e) { } }, 500);
    }));
    const ghb = $('#expGh'); if (ghb) ghb.onclick = guard(async () => {
      ghb.disabled = true; const m = $('#expMsg'); if (m) m.innerHTML = '<div class="msg info"><span class="sp"></span> بنبعت نسخة على جيت هاب…</div>';
      const r = await api('/api/admin/export/github', {});
      const g = r.github || {};
      if (m) m.innerHTML = g.skipped ? `<div class="msg err">مفيش ربط جيت هاب لسه (${esc(String(g.skipped))}).</div>` : g.ok ? `<div class="msg ok">النسخة اتبعتت على جيت هاب (${esc(String(g.path || ''))}).</div>` : `<div class="msg err">جيت هاب رفض: ${esc(String(g.error || ''))}</div>`;
      ghb.disabled = false;
    });
    const en = $('#expNow'); if (en) en.onclick = guard(async () => {
      en.disabled = true;
      const m = $('#expMsg'); if (m) m.innerHTML = '<div class="msg info"><span class="sp"></span> بنجهز النسخة…</div>';
      const r = await api('/api/admin/export/now', {});
      if (m) m.innerHTML = `<div class="msg ok">تمت النسخة (${num(r.counts.bookings || 0)} حجز · ${Math.round((r.bytes || 0) / 1024)} كيلو).</div>`;
      tab = 'reports'; draw();
    });
  },
  async users() {
    const { users, roles } = await api('/api/admin/users'); window._roles = roles; window._users = users;
    const emps = await api('/api/admin/employees').catch(() => []); window._emps = emps;
    const rows = users.map(u => {
      const e = effPerms(u);
      const rl = (roles.find(r => r.name === u.role) || {}).label || u.role;
      const online = u.online ? '<span class="chip on">متصل دلوقتي</span>' : (u.last_login_at ? `<span class="muted">آخر دخول ${dt(u.last_login_at)}</span>` : '<span class="muted">لسه ما دخلش</span>');
      return `<div class="card" style="${u.active ? '' : 'opacity:.55'}"><div class="roleh"><b>${esc(u.name)}</b> <span class="muted" dir="ltr">${esc(u.email || '')}</span>${Array.isArray(u.perms) ? ' <span class="chip">صلاحيات مخصصة</span>' : ''}${u.active ? '' : ' <span class="chip">موقوف</span>'}</div><div>${ic('user')} الدور: <b>${esc(rl)}</b> · ${online}</div>${u.email ? `<div class="muted" dir="ltr">${esc(u.email)}</div>` : ''}<div class="muted" style="margin:4px 0 6px">الشاشات: ${esc(screensFor(e).join('، '))}</div><div class="acts"><button class="btn sm sec" onclick='editUser(${u.id})'>تعديل</button>${(ME && ME.role === 'owner' && u.role !== 'owner') ? ` <button class="btn sm sec" onclick="viewAs(${u.id})">جرّب كأنك هو</button>` : ''} <button class="btn sm" onclick="resetPw(${u.id})">باسورد جديد</button>${(ME && ME.role === 'owner' && ME.id !== u.id && u.role !== 'owner') ? ` <button class="btn sm red" onclick="delUser(${u.id})">حذف الحساب</button>` : ''}</div></div>`;
    }).join('');
    const byRole = {}; for (const u of users) (byRole[u.role] = byRole[u.role] || []).push(u);
    const roleCards = roles.map(r => {
      const mine = byRole[r.name] || [];
      const ulist = mine.map(u => `<div class="ruser"><span><b>${esc(u.name)}</b> <span class="muted" dir="ltr">${esc(u.email || '')}</span>${u.active ? '' : ' <span class="chip">موقوف</span>'}${u.online ? ' <span class="chip on">متصل</span>' : ''}</span><span class="rbtns"><button class="btn sm sec" onclick="editUser(${u.id})">تعديل</button></span></div>`).join('');
      return `<div class="card"><div class="roleh"><b>${esc(r.label)}</b> <span class="muted" dir="ltr">(${esc(r.name)})</span>${r.builtin ? ' <span class="chip">أساسي</span>' : ''} <span class="chip">${num(r.users)} مستخدم</span></div><div class="muted" style="margin:4px 0 6px">${num(r.permissions.length)} صلاحية · ${esc(screensFor(r.permissions).join('، '))}</div><div class="acts">${r.name === 'owner' ? '<span class="muted">كل الصلاحيات ثابتة</span>' : `<button class="btn sm" onclick="editUser(0,'${r.name}')">${ic('plus')} حساب جديد</button> <button class="btn sm sec" onclick="editRole('${r.name}')">تعديل الصلاحيات</button>`}${r.builtin || r.name === 'owner' ? '' : `<button class="btn sm red" onclick="delRole('${r.name}')">حذف الدور</button>`}</div>${ulist ? `<div class="roleusers">${ulist}</div>` : '<div class="muted" style="margin-top:8px">مفيش حد على الدور ده لسه.</div>'}</div>`;
    }).join('');
    $('#pane').innerHTML = `<h3>المستخدمين <button class="btn sm" onclick="editUser(0)">${ic('plus')} مستخدم جديد</button></h3>
    <div class="ulist">${rows || '<div class="card muted">مفيش مستخدمين.</div>'}</div>
    <h3 style="margin-top:16px">الأدوار <button class="btn sm" onclick="newRole()">${ic('plus')} دور جديد</button></h3>
    <div class="muted" style="margin-bottom:8px">الدور هو اللي بيحدد الشاشات والصلاحيات. لو عدّلت صلاحيات دور، بتتطبق فورًا على كل الناس اللي عليه، حتى اللي فاتحين اللوحة دلوقتي.</div>
    ${roleCards}`;
  },
  async payments() {
    const pane = $('#pane');
    const FLAGS = { paid_not_recorded: 'مدفوع في البوابة ومش متسجل', recorded_not_paid: 'متسجل مدفوع والبوابة مش مؤكدة', amount_mismatch: 'المبلغ مختلف', no_booking: 'مفيش حجز بالكود ده' };
    const BSTAT = { unpaid: 'غير مدفوع', paid: 'مدفوع', pending: 'قيد الانتظار', refunded: 'مسترد', failed: 'فشل' };
    const bst = (v) => (v ? (BSTAT[v] || v) : '—');
    pane.innerHTML = `<div class="card"><h2>المدفوعات والتسوية</h2>
      <div class="muted" style="margin-bottom:8px">كل عمليات الدفع اللي وصلت من بوابة الدفع، ومقارنتها بحالة الحجز. «مطابق» معناه إن البوابة والحجز متفقين.</div>
      <div id="psum" class="muted">جاري التحميل…</div>
      <div class="row" style="gap:8px;margin:10px 0"><button class="btn sm sec" id="pall">الكل</button><button class="btn sm sec" id="pflag">محتاج مراجعة</button><button class="btn sm sec" id="ptest">تجريبي</button><button class="btn sm sec" id="plive">حقيقي</button></div>
      <div id="plist"></div></div>`;
    let ALL = [];
    const draw = (mode) => {
      const rows = ALL.filter((p) => mode === 'flag' ? !!p.flag : mode === 'test' ? p.mode === 'test' : mode === 'live' ? p.mode !== 'test' : true);
      $('#plist').innerHTML = rows.length ? rows.map((p) => {
        const egp = (Number(p.amount_cents) / 100).toFixed(2);
        const ok = !p.flag;
        return `<div class="bk" style="border-color:${ok ? '#17a9e6' : '#c0392b'}">
          <div class="h"><b dir="ltr">${esc(p.code)}</b><span class="chip" style="background:${ok ? '#12864a' : '#c0392b'};color:#fff">${ok ? 'مطابق' : esc(FLAGS[p.flag] || p.flag)}</span></div>
          <div><b>${esc(egp)} ج.م</b> · ${esc(p.status || '—')}${p.mode ? ' · ' + esc(p.mode === 'test' ? 'تجريبي' : 'حقيقي') : ''}${p.txn_id ? ' · <span dir="ltr">' + esc(String(p.txn_id)) + '</span>' : ''}</div>
          <div class="muted">${p.customer_name ? esc(p.customer_name) + ' · ' : ''}${p.at ? esc(dt(p.at)) : ''}${p.start_at ? ' · الميعاد ' + esc(dt(p.start_at)) : ''}</div>
          <div class="muted">حالة الحجز: ${esc(bst(p.booking_status))}${p.booking_price != null ? ' · سعر الحجز ' + num(p.booking_price) + ' ج.م' : ''}</div>
          ${p.booking_code && p.status === 'paid' && p.booking_status !== 'paid' ? `<div class="acts"><button class="btn sm" onclick="payMark('${esc(p.code)}')">علّم الحجز مدفوع</button></div>` : ''}
        </div>`;
      }).join('') : '<div class="card muted">مفيش عمليات في الفلتر ده.</div>';
    };
    const load = async () => {
      try {
        const r = await api('/api/admin/payments');
        ALL = r.payments || [];
        const sm = r.summary || {};
        $('#psum').innerHTML = `إجمالي ${num(sm.total || 0)} عملية · مدفوع ${num(sm.paid || 0)} · تجريبي ${num(sm.test || 0)} · محتاج مراجعة ${num(sm.flagged || 0)}`;
        draw('all');
      } catch (e) { $('#psum').innerHTML = '<span style="color:#c0392b">' + esc(e.message) + '</span>'; }
    };
    window.payMark = async (code) => {
      try {
        const p = ALL.find((x) => x.code === code);
        if (!p || !p.booking_id) return alert('مفيش حجز مرتبط بالعملية دي.');
        if (!confirm('تعليم الحجز ' + (p.booking_code || '') + ' إنه مدفوع؟')) return;
        await api('/api/admin/bookings/' + p.booking_id, { payment_status: 'paid' }, 'PATCH');
        await load();
      } catch (e) { alert(e.message); }
    };
    $('#pall').onclick = () => draw('all');
    $('#pflag').onclick = () => draw('flag');
    $('#ptest').onclick = () => draw('test');
    $('#plive').onclick = () => draw('live');
    load();
  },
  async customers() {
    const pane = $('#pane');
    pane.innerHTML = `<div class="card"><h2>حسابات العملاء</h2><div class="row"><input id="cq" placeholder="ابحث بالاسم أو الإيميل أو الموبايل" style="flex:1"><button class="btn" id="cgo">بحث</button></div><div id="clist" style="margin-top:10px" class="muted">جاري التحميل…</div></div>`;
    const load = async () => {
      const q = $('#cq').value.trim();
      const r = await api('/api/admin/customers' + (q ? '?q=' + encodeURIComponent(q) : ''));
      const rows = r.customers || [];
      $('#clist').innerHTML = rows.length ? rows.map((c) => `<div class="bk" style="border-color:${c.active ? '#17a9e6' : '#c0392b'}"><div class="h">${customerIdentity(c.name,c.phone,c.avatar_url)}<span class="chip" style="background:${c.active ? '#17a9e6' : '#c0392b'};color:#fff">${c.active ? 'شغال' : 'موقوف'}</span></div>
        <div dir="rtl"><bdi>${esc(c.email)}</bdi></div>
        <div class="muted">${num(c.bookings)} حجز${c.last_booking ? ' · آخر حجز ' + esc(d(c.last_booking)) : ''}${c.last_login_at ? ' · آخر دخول ' + esc(dt(c.last_login_at)) : ''}</div>
        <div class="acts"><button class="btn sm sec" onclick="custView(${c.id})">حجوزاته</button>
        <button class="btn sm ${c.active ? 'red' : ''}" onclick="custToggle(${c.id},${c.active ? 'false' : 'true'})">${c.active ? 'إيقاف' : 'تشغيل'}</button>
        <button class="btn sm sec" onclick="custReset(${c.id})">باسورد جديد</button>
        <button class="btn sm red" onclick="custDel(${c.id},'${esc(c.name).replace(/'/g,'')}')">حذف</button></div></div>`).join('') : '<div class="card muted">مفيش حسابات عملاء لسه.</div>';
    };
    $('#cgo').onclick = guard(load);
    $('#cq').onkeydown = (e) => { if (e.key === 'Enter') load(); };
    window.custToggle = guard(async (id, active) => {
      if (!confirm(active ? 'ترجع الحساب شغال؟' : 'توقف الحساب؟ العميل مش هيقدر يدخل.')) return;
      await api('/api/admin/customers/' + id, { active: !!active }, 'PATCH');
      toast(active ? 'الحساب شغال تاني' : 'الحساب اتوقف');
      load();
    });
    window.custDel = guard(async (id, name) => {
      if (!confirm('تحذف حساب ' + (name || 'العميل') + ' نهائي؟\nهتتعمل نسخة احتياطية الأول، والحذف مش بيرجع.')) return;
      const r = await api('/api/admin/customers/' + id, {}, 'DELETE');
      toast('اتحذف' + (r.snapshot ? ' · نسخة #' + r.snapshot.id : ''));
      load();
    });
    window.custReset = guard(async (id) => {
      if (!confirm('تعمل باسورد جديد للعميل ده؟')) return;
      const r = await api('/api/admin/customers/' + id + '/reset-password', {}, 'POST');
      alert('الباسورد الجديد: ' + r.password + '\n\nابعتهوله، ومش هيظهر تاني.');
    });
    window.custView = guard(async (id) => {
      const r = await api('/api/admin/customers/' + id);
      const list = (r.bookings || []);
      $('#pane').innerHTML = `<div class="card"><h2>حجوزات العميل</h2>${customerIdentity(r.customer.name,r.customer.phone,r.customer.avatar_url)}<div class="muted"><bdi>${esc(r.customer.email)}</bdi></div><button class="btn sec" style="margin-top:8px" onclick="tab='customers';draw()">رجوع</button></div>` +
        (list.length ? list.map((x) => `<div class="card"><div class="h"><b dir="ltr">#${esc(x.code)}</b><span class="chip">${esc(ST[x.status] || x.status)}</span></div><div>${customerIdentity(x.customer_name,r.customer.phone,x.avatar_url)}</div><div>${esc(t(x.start_at))} · ${esc(d(x.start_at))} · ${esc(x.service_name)} · ${esc(x.car_model || '')} ${esc(x.car_plate || '')}</div><div class="muted">${num(x.price)} جنيه · ${esc(x.address || '')}</div></div>`).join('') : '<div class="card muted">مفيش حجوزات على الحساب ده.</div>');
    });
    await load();
  },
  async branches() {
    const r = await api('/api/admin/branches');
    const list = r.branches || [];
    const svcs = (await api('/api/admin/services')) || [];
    const row = (b) => `<div class="bk" style="border-color:${b.active === false ? '#c0392b' : '#17a9e6'}"><div class="h"><b>${esc(b.name)}</b><span class="chip" style="background:${b.active === false ? '#c0392b' : '#17a9e6'};color:#fff">${b.active === false ? 'مقفول' : 'شغال'}</span></div>
      <div class="muted">${esc(b.area || '')}${b.lat ? ' · ' + b.lat + ', ' + b.lon : ''}${b.radius_km ? ' · ' + b.radius_km + ' كم' : ''}</div>
      <div class="muted">الخدمات: ${b.services && b.services.length ? b.services.map((id) => esc((svcs.find((s) => s.id === id) || {}).name || id)).join(' · ') : 'كل الخدمات'}</div>
      <div class="acts"><button class="btn sm sec" onclick="brEdit('${esc(b.id)}')">تعديل</button><button class="btn sm ${b.active === false ? '' : 'red'}" onclick="brToggle('${esc(b.id)}',${b.active === false ? 'true' : 'false'})">${b.active === false ? 'تشغيل' : 'إيقاف'}</button><button class="btn sm red" onclick="brDel('${esc(b.id)}')">حذف</button></div></div>`;
    $('#pane').innerHTML = `<div class="card"><h2>الفروع</h2><div class="muted" style="margin-bottom:10px">لو عندك أكتر من فرع، العميل بيختار الفرع أول ما يبدأ الحجز، والحجوزات بتتفلتر وتتقسم على الفروع في التقارير.</div><button class="btn" id="bradd">+ فرع جديد</button></div><div id="brlist">${list.length ? list.map(row).join('') : '<div class="card muted">مفيش فروع لسه — عندك فرع واحد افتراضي.</div>'}</div>`;
    const reload = () => { tab = 'branches'; draw(); };
    window.brToggle = guard(async (id, active) => { await api('/api/admin/branches/' + encodeURIComponent(id), { active: !!active }, 'PATCH'); toast(active ? 'الفرع اتفتح' : 'الفرع اتقفل'); reload(); });
    window.brDel = guard(async (id) => { if (!confirm('تحذف الفرع ده؟ الحجوزات القديمة بتفضل زي ما هي.')) return; await api('/api/admin/branches/' + encodeURIComponent(id), {}, 'DELETE'); toast('اتحذف'); reload(); });
    window.brEdit = guard(async (id) => {
      const b = list.find((x) => x.id === id) || { name: '', area: '', lat: '', lon: '', radius_km: '', services: [], active: true };
      $('#pane').innerHTML = `<div class="card"><h2>${id ? 'تعديل فرع' : 'فرع جديد'}</h2>
        <label>اسم الفرع</label><input id="br_n" value="${esc(b.name)}" placeholder="مثال: فرع مدينتي">
        <label>المنطقة / العنوان</label><input id="br_a" value="${esc(b.area || '')}" placeholder="مدينتي">
        <div class="row"><div><label>خط العرض</label><input id="br_la" dir="ltr" value="${b.lat || ''}"></div><div><label>خط الطول</label><input id="br_lo" dir="ltr" value="${b.lon || ''}"></div><div><label>نصف القطر (كم)</label><input id="br_r" dir="ltr" value="${b.radius_km || ''}"></div></div>
        <label>الخدمات المتاحة في الفرع (من غير اختيار = كل الخدمات)</label><div class="row" style="flex-wrap:wrap;gap:6px">${svcs.map((s) => `<label style="display:flex;align-items:center;gap:6px;width:auto"><input type="checkbox" class="br_s" value="${s.id}" ${(b.services || []).includes(s.id) ? 'checked' : ''} style="width:auto"> ${esc(s.name)}</label>`).join('')}</div>
        <div class="acts"><button class="btn" id="br_save">حفظ</button><button class="btn sec" onclick="tab='branches';draw()">رجوع</button></div></div>`;
      $('#br_save').onclick = guard(async () => {
        const body = { name: $('#br_n').value, area: $('#br_a').value, lat: $('#br_la').value || null, lon: $('#br_lo').value || null, radius_km: $('#br_r').value || null, services: [...document.querySelectorAll('.br_s')].filter((c) => c.checked).map((c) => Number(c.value)) };
        if (id) await api('/api/admin/branches/' + encodeURIComponent(id), body, 'PATCH');
        else await api('/api/admin/branches', body);
        toast('اتحفظ'); tab = 'branches'; draw();
      });
    });
    window.brAdd = () => window.brEdit('');
    $('#bradd').onclick = () => window.brEdit('');
    window.brEdit = ((orig) => (id) => { if (!id) return orig(''); return orig(id); })(window.brEdit);
  },
  async settings() {
    const toMin = (t) => { const p = String(t || '').split(':'); const h = Number(p[0]), m = Number(p[1]); return (Number.isFinite(h) && Number.isFinite(m)) ? h * 60 + m : null; };
    const hhmm = (m, dflt) => { const v = Number.isFinite(Number(m)) ? Number(m) : dflt; const c = Math.min(1439, Math.max(0, v)); return String(Math.floor(c / 60)).padStart(2, '0') + ':' + String(c % 60).padStart(2, '0'); };
    const { settings: s, whatsapp_api, db } = await api('/api/admin/settings');
    $('#pane').innerHTML = `<div class="card"><h2>الإعدادات</h2><label>اسم النشاط</label><input id="s_brand" value="${esc(s.brand)}"><label>رقم واتساب المدير (بتوصله كل الحجوزات)</label><input id="s_mp" dir="ltr" value="${esc(s.manager_phone)}" placeholder="01012345678"><label>رقم واتساب الدعم اللي بيظهر للعملاء (اختياري)</label><input id="s_pw" dir="ltr" value="${esc(s.public_whatsapp)}">
    <div class="row"><div><label>مدة تثبيت الميعاد للدفع (دقيقة)</label><input id="s_h" type="number" value="${s.hold_minutes}"></div><div><label>فاصل المواعيد (دقيقة)</label><input id="s_st" type="number" value="${s.slot_step}"></div></div>
    <div class="row"><div><label>وقت مشوار بين حجزين (دقيقة)</label><input id="s_b" type="number" value="${s.buffer_min}"></div><div><label>أقل مدة قبل الحجز (دقيقة)</label><input id="s_l" type="number" value="${s.lead_min}"></div></div>
    <div class="row"><div><label>الحجز لحد كام يوم قدام</label><input id="s_d" type="number" value="${s.max_days_ahead}"></div><div><label>الإلغاء المجاني قبل (دقيقة)</label><input id="s_c" type="number" value="${s.cancel_before_min}"></div></div>
    <h3>منطقة الخدمة</h3>
    <label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="s_area" ${s.area_strict === false ? '' : 'checked'} style="width:auto"> الخدمة داخل مدينتي بس (أي عنوان برا المدينة يترفض)</label>
    <div class="muted" style="margin-bottom:8px">لو قفلتها، العميل يقدر يحجز من أي مكان — مفيدة لو وسّعت بره مدينتي.</div>
    <h3>مواعيد الحجز</h3>
    <label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="s_24" ${s.open_24h === false ? '' : 'checked'} style="width:auto"> حجز ٢٤ ساعة — العميل يلاقي مواعيد في أي وقت</label>
    <div class="row"><div><label>يفتح الساعة</label><input id="s_wf" type="time" value="${hhmm(s.work_from, 540)}"></div><div><label>يقفل الساعة</label><input id="s_wt" type="time" value="${hhmm(s.work_to, 1200)}"></div></div>
    <div class="muted" style="margin-bottom:8px">لما «٢٤ ساعة» مفعّل، العميل بيلاقي مواعيد طول اليوم والفنيين بيتجاهلوا مواعيدهم. لو قفلته، الحجز بيمشي على المواعيد اللي فوق دي (وكمان مواعيد كل فني من تاب الموظفين).</div>
    <h3>منطقة الخدمة (دايرة)</h3><div class="row"><input id="z_n" value="${esc(s.zone.name)}"><input id="z_la" value="${s.zone.lat}" dir="ltr"><input id="z_lo" value="${s.zone.lon}" dir="ltr"><input id="z_r" value="${s.zone.radius_km}" dir="ltr"></div><div class="muted">الاسم · خط العرض · خط الطول · نصف القطر كم</div>
    <h3>إنستا باي</h3><div class="row"><input id="i_a" dir="ltr" placeholder="اسم المستخدم@instapay" value="${esc(s.instapay_address)}"><input id="i_n" placeholder="الاسم على الحساب" value="${esc(s.instapay_name)}"></div><div class="muted">لو اتملى بيظهر للعميل كطريقة دفع (تحويل + رقم العملية) وانت بتأكد التحويل من الأبلكيشن وتدوس "تم الدفع".</div>
    <label>الشروط اللي بتظهر للعميل</label><textarea id="s_t" rows="2">${esc(s.terms)}</textarea><button class="btn" style="margin-top:10px" id="sv">حفظ</button></div>
    <div class="card"><b>حالة الربط</b><div class="kv"><span>قاعدة البيانات</span><b>${db === 'postgres' ? 'Postgres دائمة' : ' مؤقتة (تجريبي)'}</b></div><div class="kv"><span>واتساب تلقائي (WhatsApp Cloud API)</span><b>${whatsapp_api ? 'مفعّل' : 'غير مفعّل - بيستخدم رابط الإرسال اليدوي'}</b></div><div class="kv"><span>الدفع بالفيزا</span><b>في انتظار حساب تاجر (Paymob/Fawry)</b></div></div>`;
    $('#sv').onclick = guard(async () => { await api('/api/admin/settings', { brand: $('#s_brand').value, manager_phone: $('#s_mp').value, public_whatsapp: $('#s_pw').value, hold_minutes: $('#s_h').value, slot_step: $('#s_st').value, buffer_min: $('#s_b').value, lead_min: $('#s_l').value, max_days_ahead: $('#s_d').value, cancel_before_min: $('#s_c').value, zone: { name: $('#z_n').value, lat: $('#z_la').value, lon: $('#z_lo').value, radius_km: $('#z_r').value }, instapay_address: $('#i_a').value.trim(), instapay_name: $('#i_n').value.trim(), terms: $('#s_t').value, area_strict: $('#s_area').checked, open_24h: $('#s_24').checked, work_from: toMin($('#s_wf').value), work_to: toMin($('#s_wt').value) }, 'PATCH'); toast('اتحفظ'); });
  },
  async account() {
    $('#pane').innerHTML = `<div class="card"><h2>تغيير الباسورد</h2><label>الباسورد الحالي</label><input type="password" id="o"><label>الجديد (8 حروف على الأقل)</label><input type="password" id="n"><button class="btn" style="margin-top:10px" id="cp">تغيير</button></div>`;
    $('#cp').onclick = guard(async () => { await api('/api/admin/password', { old: $('#o').value, next: $('#n').value }); toast('اتغير'); $('#o').value = $('#n').value = ''; });
    if (ME && ME.role === 'owner') {
      $('#pane').insertAdjacentHTML('beforeend', `<div class="card"><h2>كود الاستعادة</h2><div class="msg info">لو نسيت الباسورد، الكود ده بيفتح شاشة تغيير الباسورد. احفظه في مكان آمن ومتقولهوش لحد.</div><label>كود جديد (١٢ حرف على الأقل)</label><input id="rk" type="password" dir="ltr" autocomplete="new-password"><button class="btn" style="margin-top:10px" id="rks">حفظ الكود</button></div>`);
      $('#rks').onclick = guard(async () => { await api('/api/admin/recovery-code', { code: $('#rk').value }); toast('الكود اتغير'); $('#rk').value = ''; });
    }
  },
};
window.markSent = guard(async (id) => { await api(`/api/admin/notifications/${id}/sent`, {}); setTimeout(draw, 800); });
window.hideReview = guard(async (id, hidden) => { await api('/api/admin/reviews/' + id, { hidden }, 'PATCH'); toast(hidden ? 'التقييم اتخفي من الموقع' : 'التقييم رجع يظهر'); draw(); });
window.toggleCoupon = guard(async (code, active) => { await api('/api/admin/coupons/' + encodeURIComponent(code), { active }, 'PATCH'); draw(); });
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
function effPerms(u) { return Array.isArray(u.perms) ? u.perms : (u.role_perms || []); }
function screensFor(list) {
  const has = (p) => (list || []).includes(p); const t = [];
  if (has('own_jobs') && !has('bookings.view')) t.push('شغلي');
  if (has('bookings.view')) t.push('النهاردة والحجوزات');
  if (has('bookings.view') || has('schedule.manage')) t.push('جدول الفنيين');
  if (has('employees.manage')) t.push('الموظفين');
  if (has('services.manage')) t.push('الخدمات والأسعار');
  if (has('coupons.manage') || has('services.manage')) t.push('كود الخصم');
  if (has('notifications.manage')) t.push('واتساب');
  if (has('reports.view')) t.push('التقارير');
  if (has('users.manage')) t.push('المستخدمين والصلاحيات');
  if (has('settings.manage')) t.push('الإعدادات');
  if (has('audit.view') || has('settings.manage') || has('users.manage')) t.push('سجل الحركات');
  t.push('حسابي');
  return t;
}
function permGroupsHtml(cls, checked) {
  const mine = (ME && ME.role === 'owner');
  return (PG || []).map(([g, keys]) => `<div class="pgroup"><b>${esc(g)}</b><div class="pgrid">${keys.filter(k => k !== 'users.manage' || mine).map(k => `<label class="perm"><input type="checkbox" class="${cls}" value="${k}" ${checked.includes(k) ? 'checked' : ''}> ${esc(PERMS[k])}</label>`).join('')}</div></div>`).join('');
}
function presetRowHtml(cls) {
  const P = PRESETS || {};
  const names = [['full', 'كل شيء'], ['manager', 'مدير'], ['dispatcher', 'منسق حجوزات'], ['technician', 'فني'], ['viewer', 'مشاهدة بس'], ['none', 'بدون شيء']];
  return `<div class="presets">${names.map(([k, l]) => `<button type="button" data-ps="${k}">${l}</button>`).join('')}</div>`;
}
function wirePresets(root, cls) {
  root.querySelectorAll('[data-ps]').forEach(bt => bt.onclick = () => {
    const set = (PRESETS || {})[bt.dataset.ps] || [];
    root.querySelectorAll('.' + cls).forEach(c => c.checked = set.includes(c.value));
    root.querySelectorAll('.' + cls).forEach(c => c.dispatchEvent(new Event('change')));
  });
}
window.viewAs = guard(async (id) => {
  const u = (window._users || []).find(x => x.id === id) || {};
  if (!confirm(`تشوف اللوحة كأنك ${u.name || 'المستخدم ده'}؟ للعرض بس ومفيش تعديل، وفي شريط فوق ترجع منه.`)) return;
  await api('/api/admin/users/' + id + '/view-as', {});
  location.reload();
});
window.exitView = guard(async () => { await api('/api/auth/exit-view', {}); location.reload(); });
window.showPwOnce = (username, pw) => {
  modal(`<h2>الباسورد الجديد</h2><div class="msg info">${esc(username)} · الباسورد ده هيظهر مرة واحدة بس دلوقتي. انسخه وابعته للموظف، وهو يقدر يغيّره بعد كده من "حسابي".</div>
    <div class="pwbox" dir="ltr">${esc(pw)}</div>
    <div class="row" style="margin-top:10px"><button class="btn" id="cpw">انسخ الباسورد</button><button class="btn sec" onclick="modal()">قفل</button></div>`);
  const bt = document.querySelector('#cpw');
  if (bt) bt.onclick = () => { navigator.clipboard?.writeText(pw).then(() => toast('اتنسخ'), () => toast('انسخه بإيدك من فوق', true)); };
};
window.resetPw = guard(async (id) => {
  const self = !!(ME && id === ME.id);
  if (!confirm(self ? 'باسورد جديد لحسابك انت؟ هيتعرض مرة واحدة بس، فانسخه في مكان آمن قبل ما تقفل.' : 'باسورد جديد للمستخدم ده؟ الباسورد القديم هيبقى مش شغال، ومش هينفع نرجّعه.')) return;
  const body = { generate_password: true }; if (self) body.confirm_self = true;
  const r = await api('/api/admin/users/' + id, body, 'PATCH');
  if (r && r.password) { const u = (window._users || []).find(x => x.id === id) || {}; showPwOnce(u.email || '', r.password); }
  draw();
});
window.delUser = guard(async (id) => {
  const u = (window._users || []).find(x => x.id === id) || {};
  if (!confirm(`حذف حساب ${u.name || ''} (${u.username || ''}) نهائي؟ مش هيرجع تاني، والحجوزات والتقارير بتفضل زي ما هي.`)) return;
  await api('/api/admin/users/' + id, {}, 'DELETE');
  modal(); toast('الحساب اتحذف');
  draw();
});
window.showUserPerms = (id) => {
  const u = (window._users || []).find(x => x.id === id); if (!u) return;
  const e = effPerms(u); const rl = ((window._roles || []).find(r => r.name === u.role) || {}).label || u.role;
  const labels = e.map(k => PERMS[k]).filter(Boolean);
  modal(`<h2>إيه اللي ${esc(u.name)} هيشوفه؟</h2><div class="muted">الدور: ${esc(rl)}${Array.isArray(u.perms) ? ' · عليه صلاحيات مخصصة له' : ' · صلاحيات الدور زي ما هي'}</div>
    <h3 style="margin-top:12px">الشاشات</h3><div class="msg info">${esc(screensFor(e).join('، '))}</div>
    <h3 style="margin-top:12px">الصلاحيات (${num(e.length)})</h3><div class="plist" style="max-height:220px">${labels.length ? labels.map(l => `<div>${esc(l)}</div>`).join('') : '<div class="muted">مفيش أي صلاحية</div>'}</div>
    <div class="row" style="margin-top:12px"><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
};
window.editRole = (name) => {
  const r = (window._roles || []).find(x => x.name === name); if (!r) return;
  const cur = r.permissions || [];
  modal(`<h2>صلاحيات دور: ${esc(r.label)}</h2><label>اسم الدور بالعربي</label><input id="rl2" value="${esc(r.label)}"><div class="muted" dir="ltr">${esc(r.name)}</div>
    <div class="permsBox" style="margin-top:10px"><b>اختار اللي الدور ده يقدر يعمله</b>${presetRowHtml('rp')}${permGroupsHtml('rp', cur)}<div id="rsum" class="msg info"></div></div>
    <div class="row" style="margin-top:10px"><button class="btn" id="rsv">حفظ</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
  const box = document.querySelector('.modal');
  const picked = () => [...box.querySelectorAll('.rp:checked')].map(x => x.value);
  const sum = () => { const l = picked(); const b = box.querySelector('#rsum'); b.innerHTML = l.length ? `<b>${num(l.length)} صلاحية.</b> الشاشات: ${esc(screensFor(l).join('، '))}` : 'الدور ده مش هيدخل أي شاشة.'; };
  box.querySelectorAll('.rp').forEach(c => c.onchange = sum); wirePresets(box, 'rp'); sum();
  box.querySelector('#rsv').onclick = guard(async () => { await api('/api/admin/roles/' + r.name, { label: box.querySelector('#rl2').value, permissions: picked() }, 'PATCH'); modal(); toast('صلاحيات الدور اتحدثت'); draw(); });
};
window.newRole = () => {
  modal(`<h2>دور جديد</h2><label>الاسم بالإنجليزي (a-z 0-9 _)</label><input id="rn" dir="ltr" placeholder="accountant"><label>الاسم اللي هيظهر في اللوحة</label><input id="rlab" placeholder="محاسب"><div class="permsBox" style="margin-top:10px"><b>صلاحيات الدور</b>${presetRowHtml('np')}${permGroupsHtml('np', [])}<div id="nsum" class="msg info"></div></div>
    <div class="row" style="margin-top:10px"><button class="btn" id="nsv">إنشاء الدور</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
  const box = document.querySelector('.modal');
  const picked = () => [...box.querySelectorAll('.np:checked')].map(x => x.value);
  const sum = () => { const l = picked(); box.querySelector('#nsum').innerHTML = l.length ? `<b>${num(l.length)} صلاحية.</b> الشاشات: ${esc(screensFor(l).join('، '))}` : 'الدور ده مش هيدخل أي شاشة.'; };
  box.querySelectorAll('.np').forEach(c => c.onchange = sum); wirePresets(box, 'np'); sum();
  box.querySelector('#nsv').onclick = guard(async () => { await api('/api/admin/roles', { name: box.querySelector('#rn').value.trim(), label: box.querySelector('#rlab').value.trim(), permissions: picked() }); modal(); toast('الدور اتضاف'); draw(); });
};
window.delRole = guard(async (name) => {
  const r = (window._roles || []).find(x => x.name === name) || {};
  if (!confirm(`حذف دور "${r.label || name}"؟`)) return;
  await api('/api/admin/roles/' + name, undefined, 'DELETE');
  toast('الدور اتحذف'); draw();
});
window.editUser = (id, presetRole) => {
  const u = (window._users || []).find(x => x.id === id) || { active: true, role: presetRole || 'employee' };
  const roleOf = (n) => ((window._roles || []).find(r => r.name === n) || {});
  const override = id ? Array.isArray(u.perms) : false;
  const cur = override ? u.perms : (roleOf(u.role).permissions || []);
  modal(`<h2>${id ? 'تعديل مستخدم' : (presetRole ? 'حساب جديد · ' + esc(roleOf(presetRole).label || presetRole) : 'مستخدم جديد')}</h2><label>الاسم</label><input id="un" value="${esc(u.name || '')}"><label>الإيميل (بيتسجل بيه الدخول)</label><input id="uem" type="email" dir="ltr" required value="${esc(u.email || '')}" placeholder="name@example.com"><label>الدور</label><select id="ur">${(window._roles || []).map(r => `<option value="${r.name}" ${r.name === u.role ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}</select><label>ربط بموظف (للفنيين)</label><select id="ue"><option value="">—</option>${(window._emps || []).map(e => `<option value="${e.id}" ${e.id === u.employee_id ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</select>${id ? `<label>باسورد جديد (سيبه فاضي لو مش عايز تغيّره)</label><input id="up" type="password" dir="ltr" autocomplete="new-password" data-copy><label>تأكيد الباسورد الجديد</label><input id="upc" type="password" dir="ltr" autocomplete="new-password" placeholder="اكتبه تاني"><div id="pwnote"></div>` : `<label>الباسورد (اكتبه بنفسك، أو سيبه فاضي وأنا هعمل واحد قوي)</label><input id="up" type="password" dir="ltr" autocomplete="new-password" data-copy><label>تأكيد الباسورد</label><input id="upc" type="password" dir="ltr" autocomplete="new-password" placeholder="اكتبه تاني"><div id="pwnote"></div>`}${id ? `<label class="perm"><input type="checkbox" id="ua" ${u.active ? 'checked' : ''}> الحساب شغال</label>` : ''}
    <div class="permsBox"><b>صلاحيات المستخدم</b><div class="muted" style="margin:4px 0 8px">الأساس إنه ياخد صلاحيات دوره. لو عايز تديله حاجات زيادة أو تشيل منه حاجة، فعّل "صلاحيات مخصصة".</div>
    <label class="perm"><input type="checkbox" id="uov" ${override ? 'checked' : ''}> صلاحيات مخصصة للمستخدم ده (بدل صلاحيات الدور)</label>
    ${presetRowHtml('up2')}<div class="plist">${permGroupsHtml('up2', cur)}</div><div id="psum" class="msg info"></div></div>
    <div class="row" style="margin-top:10px"><button class="btn" id="us">حفظ</button><button class="btn sec" onclick="modal()">إغلاق</button></div>`);
  const box = document.querySelector('.modal');
  const selfEdit = !!(id && ME && id === ME.id);
  if (id) {
    const note = box.querySelector('#pwnote');
    if (note) note.innerHTML = '<div class="msg info">الباسورد القديم مش بيتعرض ومش بيتقرأ. لو عايز باسورد جديد اكتبه فوق، أو اقفل الفورم ودوس "باسورد جديد" عشان يتولّد واحد قوي ويظهرلك مرة واحدة.</div>';
  }
  const ov = () => box.querySelector('#uov').checked;
  const picked = () => [...box.querySelectorAll('.up2:checked')].map(x => x.value);
  const paint = (list) => box.querySelectorAll('.up2').forEach(c => c.checked = (list || []).includes(c.value));
  const lock = () => box.querySelectorAll('.up2').forEach(c => { c.disabled = !ov(); });
  const sum = () => {
    const l = ov() ? picked() : (roleOf(box.querySelector('#ur').value).permissions || []);
    const b = box.querySelector('#psum');
    b.className = 'msg ' + (ov() ? 'info' : 'ok');
    b.innerHTML = `<b>${ov() ? 'صلاحيات مخصصة' : 'زي صلاحيات الدور'}.</b> الشاشات: ${esc(screensFor(l).join('، '))}${l.length ? '' : ' — مش هيدخل أي شاشة'}`;
  };
  box.querySelectorAll('.up2').forEach(c => c.onchange = sum);
  wirePresets(box, 'up2');
  box.querySelector('#uov').onchange = () => { if (ov()) paint(roleOf(box.querySelector('#ur').value).permissions || []); lock(); sum(); };
  box.querySelector('#ur').onchange = () => { if (!ov()) { paint(roleOf(box.querySelector('#ur').value).permissions || []); } lock(); sum(); };
  lock(); sum();
  if (selfEdit) { const o = box.querySelector('#uov'); o.checked = false; o.disabled = true; lock(); box.querySelector('#psum').innerHTML = '<b>حسابك انت.</b> صلاحياتك ثابتة ومش هتتغير من هنا.'; }
  box.querySelector('#us').onclick = guard(async () => {
    const body = { name: box.querySelector('#un').value, role: box.querySelector('#ur').value, employee_id: box.querySelector('#ue').value ? Number(box.querySelector('#ue').value) : null };
    if (id) { if (!selfEdit) body.perms = ov() ? picked() : null; } else if (ov()) body.perms = picked();
    const pw1 = box.querySelector('#up').value, pw2 = box.querySelector('#upc').value;
    if (pw1 || pw2) {
      if (!pw1) { toast('اكتب الباسورد الجديد', true); return; }
      if (pw1 !== pw2) { toast('الباسورد مش زي بعضه', true); return; }
      if (pw1.length < 8) { toast('الباسورد 8 حروف على الأقل', true); return; }
      body.password = pw1;
    }
    body.email = box.querySelector('#uem').value.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/.test(body.email)) { toast('اكتب إيميل صح (مثال: name@example.com)', true); return; }
    if (selfEdit) body.confirm_self = true;
    let pw;
    if (id) { body.active = box.querySelector('#ua').checked; const r = await api('/api/admin/users/' + id, body, 'PATCH'); pw = r && r.password; }
    else { const r = await api('/api/admin/users', body); pw = r && r.password; }
    modal();
    if (pw) showPwOnce(body.email || (window._users || []).find(x => x.id === id)?.email || '', pw); else toast(id ? 'اتحفظ' : 'الحساب اتعمل — يدخل بالإيميل والباسورد اللي كتبته');
    draw();
  });
};
start();
