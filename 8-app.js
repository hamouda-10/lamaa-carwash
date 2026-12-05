const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const AR = ['الأحد', 'الاثنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
const num = (n) => Number(n).toLocaleString('ar-EG');
const S = { step: 1, lat: null, lon: null, address: '', service: null, vehicle: null, addons: [], date: null, slot: null, name: '', phone: '', model: '', plate: '', notes: '', booking: null };
let C, map, marker, timerId;
async function api(url, body, method) {
  const r = await fetch(url, body ? { method: method || 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || 'حصل خطأ'), { status: r.status });
  return j;
}
const fmtTime = (iso) => new Date(iso).toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit', timeZone: 'Africa/Cairo' });
const fmtDate = (iso) => new Date(iso).toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Cairo' });
function price() { if (!S.service || !S.vehicle) return null; return Math.round(S.service.base_price * S.vehicle.multiplier / 10) * 10 + S.addons.reduce((a, id) => a + C.addons.find(x => x.id === id).price, 0); }
function bar(show, txt, btn, backShow) { $('#bar').classList.toggle('hide', !show); $('#sumTxt').textContent = txt || ''; const p = price(); $('#sumPrice').textContent = p ? num(p) + ' جنيه' : ''; $('#next').textContent = btn || 'التالي'; $('#back').classList.toggle('hide', !backShow); }
function steps(n) { return `<div class="steps">${[1, 2, 3, 4].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>`; }
function go(n) { S.step = n; render(); window.scrollTo(0, 0); }

async function boot() {
  C = await api('/api/config'); $('#brand').textContent = '🚗 ' + C.brand; document.title = C.brand + ' | غسيل عربيات لحد باب بيتك';
  S.date = C.today;
  window.addEventListener('hashchange', route); route();
}
function route() { clearInterval(timerId); const h = location.hash; if (h.startsWith('#pay/')) return payScreen(h.slice(5)); if (h.startsWith('#b/')) return trackScreen(h.slice(3)); if (h === '#track') return lookupScreen(); render(); }

function render() {
  const a = $('#app');
  if (S.step === 1) {
    a.innerHTML = steps(1) + `<div class="card"><h2>📍 فين العربية؟</h2><div class="muted" style="margin-bottom:8px">حرّك الدبوس على مكانك بالظبط، أو دوس "مكاني الحالي". بنوصلك في ${esc(C.zone.name)}.</div><div id="map"></div>
    <button class="btn sec" id="loc" style="margin-top:8px">📡 مكاني الحالي</button>
    <label>العنوان بالتفصيل (شارع، عمارة، علامة مميزة)</label><textarea id="addr" rows="2" placeholder="مثال: ١٢ شارع التحرير، الدقي، جنب مسجد…">${esc(S.address)}</textarea><div id="e1"></div></div>`;
    initMap(); bar(true, 'الخطوة ١ من ٤', 'التالي: العربية والخدمة', false);
    $('#loc').onclick = () => navigator.geolocation ? navigator.geolocation.getCurrentPosition(p => setPin(p.coords.latitude, p.coords.longitude, true), () => err('e1', 'مقدرناش نحدد مكانك. حرّك الدبوس بإيدك.'), { enableHighAccuracy: true, timeout: 10000 }) : err('e1', 'المتصفح مش بيدعم تحديد الموقع');
    $('#addr').oninput = (e) => S.address = e.target.value;
    $('#next').onclick = () => {
      if (S.lat == null) return err('e1', 'حط الدبوس على مكانك الأول');
      if (distKm(S.lat, S.lon, C.zone.lat, C.zone.lon) > C.zone.radius_km) return err('e1', `المكان ده برة منطقة الخدمة (${C.zone.name}).`);
      if (S.address.trim().length < 3) return err('e1', 'اكتب العنوان بالتفصيل');
      go(2);
    };
  } else if (S.step === 2) {
    a.innerHTML = steps(2) + `<div class="card"><h2>🚘 نوع العربية</h2>${C.vehicles.map(v => `<button class="opt ${S.vehicle?.id === v.id ? 'sel' : ''}" data-v="${v.id}"><span class="n">${esc(v.name)}</span></button>`).join('')}
    <label>موديل العربية (اختياري)</label><div class="row"><input id="model" placeholder="مثال: هيونداي إلنترا" value="${esc(S.model)}"><input id="plate" placeholder="رقم اللوحة" value="${esc(S.plate)}"></div></div>
    <div class="card"><h2>🧽 الخدمة</h2><div id="svc"></div><div id="adds"></div><div id="e2"></div></div>`;
    const draw = () => {
      $('#svc').innerHTML = C.services.map(s => { const p = S.vehicle ? Math.round(s.base_price * S.vehicle.multiplier / 10) * 10 : s.base_price; return `<button class="opt ${S.service?.id === s.id ? 'sel' : ''}" data-s="${s.id}"><span><span class="n">${esc(s.name)}</span><br><span class="d">${esc(s.description)} · حوالي ${num(s.duration_min)} دقيقة</span></span><span class="pr">${S.vehicle ? '' : 'من '}${num(p)} جنيه</span></button>`; }).join('');
      $('#adds').innerHTML = C.addons.length ? `<h3>إضافات</h3>` + C.addons.map(x => `<button class="opt ${S.addons.includes(x.id) ? 'sel' : ''}" data-a="${x.id}"><span class="n">${esc(x.name)}</span><span class="pr">+${num(x.price)}</span></button>`).join('') : '';
      document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { S.service = C.services.find(s => s.id == b.dataset.s); S.slot = null; draw(); upd(); });
      document.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const id = +b.dataset.a; S.addons = S.addons.includes(id) ? S.addons.filter(x => x !== id) : [...S.addons, id]; S.slot = null; draw(); upd(); });
    };
    const upd = () => bar(true, 'الخطوة ٢ من ٤', 'التالي: الميعاد', true);
    document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { S.vehicle = C.vehicles.find(v => v.id == b.dataset.v); S.slot = null; document.querySelectorAll('[data-v]').forEach(x => x.classList.toggle('sel', x === b)); draw(); upd(); });
    draw(); upd();
    $('#model').oninput = (e) => S.model = e.target.value; $('#plate').oninput = (e) => S.plate = e.target.value;
    $('#back').onclick = () => go(1);
    $('#next').onclick = () => { if (!S.vehicle) return err('e2', 'اختار نوع العربية'); if (!S.service) return err('e2', 'اختار الخدمة'); go(3); };
  } else if (S.step === 3) {
    const days = []; for (let i = 0; i <= C.max_days_ahead; i++) { const d = new Date(C.today + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + i); days.push({ iso: d.toISOString().slice(0, 10), dow: d.getUTCDay(), n: d.getUTCDate() }); }
    a.innerHTML = steps(3) + `<div class="card"><h2>📅 اليوم والميعاد</h2><div class="days">${days.map(d => `<div class="day ${S.date === d.iso ? 'sel' : ''}" data-d="${d.iso}"><small>${AR[d.dow]}</small><b>${num(d.n)}</b></div>`).join('')}</div><div id="slots" class="muted" style="margin-top:10px">بندوّر على المواعيد المتاحة…</div><div id="e3"></div></div>`;
    bar(true, 'الخطوة ٣ من ٤', 'التالي: بياناتك', true);
    document.querySelectorAll('.day').forEach(d => d.onclick = () => { S.date = d.dataset.d; S.slot = null; document.querySelectorAll('.day').forEach(x => x.classList.toggle('sel', x === d)); loadSlots(); });
    loadSlots();
    $('#back').onclick = () => go(2);
    $('#next').onclick = () => S.slot ? go(4) : err('e3', 'اختار ميعاد');
  } else if (S.step === 4) {
    a.innerHTML = steps(4) + `<div class="card"><h2>👤 بياناتك</h2><label>الاسم</label><input id="nm" value="${esc(S.name)}" autocomplete="name"><label>رقم الموبايل (واتساب)</label><input id="ph" inputmode="tel" placeholder="01012345678" value="${esc(S.phone)}" autocomplete="tel"><label>ملاحظات للفني (اختياري)</label><textarea id="nt" rows="2">${esc(S.notes)}</textarea><div id="e4"></div></div>
    <div class="card"><h2>📋 ملخص الحجز</h2><div class="kv"><span>الخدمة</span><b>${esc(S.service.name)}</b></div><div class="kv"><span>العربية</span><b>${esc(S.vehicle.name)}</b></div>${S.addons.length ? `<div class="kv"><span>إضافات</span><b>${S.addons.map(id => esc(C.addons.find(x => x.id === id).name)).join('، ')}</b></div>` : ''}<div class="kv"><span>الميعاد</span><b>${esc(fmtDate(S.slot.start))} - ${esc(fmtTime(S.slot.start))}</b></div><div class="kv"><span>العنوان</span><b style="max-width:60%;text-align:left">${esc(S.address)}</b></div><div class="kv"><span>الإجمالي</span><b>${num(price())} جنيه</b></div><p class="muted">${esc(C.terms)}</p></div>`;
    bar(true, 'الخطوة ٤ من ٤', 'احجز وكمّل الدفع', true);
    $('#back').onclick = () => go(3);
    $('#next').onclick = async () => {
      S.name = $('#nm').value; S.phone = $('#ph').value; S.notes = $('#nt').value;
      if (S.name.trim().length < 2) return err('e4', 'اكتب اسمك');
      if (!/^(\+?20|0)?1[0125]\d{8}$/.test(S.phone.replace(/[\s-]/g, ''))) return err('e4', 'رقم الموبايل لازم يبقى مصري صح، مثال 01012345678');
      $('#next').disabled = true;
      try {
        const r = await api('/api/bookings', { name: S.name, phone: S.phone, lat: S.lat, lon: S.lon, address: S.address, service_id: S.service.id, vehicle_id: S.vehicle.id, addon_ids: S.addons, car_model: S.model, car_plate: S.plate, notes: S.notes, start: S.slot.start });
        sessionStorage.setItem('ph_' + r.code, S.phone); location.hash = '#pay/' + r.code;
      } catch (e) { err('e4', e.message); $('#next').disabled = false; if (e.status === 409) { S.slot = null; setTimeout(() => go(3), 1800); } }
    };
  }
}
function err(id, m) { const e = $('#' + id); if (e) e.innerHTML = `<div class="msg err">${esc(m)}</div>`; }
async function loadSlots() {
  const box = $('#slots'); box.innerHTML = 'بندوّر على المواعيد المتاحة…';
  try {
    const r = await api('/api/slots', { date: S.date, service_id: S.service.id, vehicle_id: S.vehicle.id, addon_ids: S.addons });
    if (!r.slots.length) { box.innerHTML = '<div class="msg info">مفيش مواعيد فاضية في اليوم ده. جرب يوم تاني.</div>'; return; }
    box.className = 'slots'; box.innerHTML = r.slots.map(s => `<div class="slot ${S.slot?.start === s.start ? 'sel' : ''}" data-s="${s.start}">${esc(fmtTime(s.start))}</div>`).join('');
    box.querySelectorAll('.slot').forEach(el => el.onclick = () => { S.slot = { start: el.dataset.s }; box.querySelectorAll('.slot').forEach(x => x.classList.toggle('sel', x === el)); });
  } catch (e) { box.className = 'muted'; box.innerHTML = `<div class="msg err">${esc(e.message)}</div>`; }
}
function distKm(a, b, c, d) { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); }
let geoT;
function setPin(lat, lon, fly) {
  S.lat = lat; S.lon = lon;
  if (marker) marker.setLatLng([lat, lon]); else marker = L.marker([lat, lon], { draggable: true }).addTo(map).on('dragend', e => { const p = e.target.getLatLng(); setPin(p.lat, p.lng); });
  if (fly) map.setView([lat, lon], 17);
  clearTimeout(geoT); geoT = setTimeout(async () => { try { const r = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=ar&lat=${lat}&lon=${lon}`)).json(); if (r.display_name && !S.addressEdited && $('#addr') && !$('#addr').value.trim()) { S.address = r.display_name.split('،').slice(0, 4).join('،'); $('#addr').value = S.address; } } catch (e) { } }, 600);
}
function initMap() {
  map = L.map('map').setView(S.lat != null ? [S.lat, S.lon] : [C.zone.lat, C.zone.lon], S.lat != null ? 16 : 11);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
  L.circle([C.zone.lat, C.zone.lon], { radius: C.zone.radius_km * 1000, color: '#0e7c86', fillOpacity: .05, weight: 1 }).addTo(map);
  marker = null; if (S.lat != null) setPin(S.lat, S.lon);
  map.on('click', e => setPin(e.latlng.lat, e.latlng.lng));
}
// ---------- payment ----------
async function payScreen(code) {
  const a = $('#app'); $('#bar').classList.add('hide');
  const phone = sessionStorage.getItem('ph_' + code);
  let b; try { b = await api(`/api/bookings/${code}?phone=${encodeURIComponent(phone || '')}`); } catch (e) { a.innerHTML = `<div class="card"><div class="msg err">${esc(e.message)}</div></div>`; return; }
  if (b.status !== 'held') return trackScreen(code);
  const end = new Date(b.hold_expires).getTime();
  const pm = C.payment_methods; let sel = 'cod';
  a.innerHTML = `<div class="card"><h2>💳 كمّل الدفع</h2><div class="muted" style="text-align:center">الميعاد محجوزلك لمدة</div><div class="timer" id="tm">--:--</div>
  <div class="kv"><span>${esc(b.service)} · ${esc(b.vehicle)}</span><b>${esc(fmtDate(b.start))} ${esc(fmtTime(b.start))}</b></div><div class="kv"><span>الإجمالي</span><b style="font-size:20px">${num(b.price)} جنيه</b></div></div>
  <div class="card"><h3>طريقة الدفع</h3>${pm.map(m => `<button class="opt ${m.enabled ? '' : 'dis'} ${m.id === sel ? 'sel' : ''}" data-m="${m.id}" ${m.enabled ? '' : 'disabled'}><span class="n">${esc(m.label)}</span>${m.enabled ? '' : `<span class="pr" style="color:var(--mut);font-size:13px">${esc(m.note || 'قريباً')}</span>`}</button>`).join('')}<div id="mx"></div><div id="e5"></div><button class="btn" id="pay" style="margin-top:8px">تأكيد الحجز</button><button class="btn sec" id="cx" style="margin-top:8px">إلغاء</button></div>`;
  const mx = () => { const m = pm.find(x => x.id === sel); $('#mx').innerHTML = sel === 'cod' ? '<div class="msg info">هتدفع كاش للفني بعد ما يخلص الغسيل. مفيش عربون.</div>' : `<div class="msg info">حوّل <b>${num(b.price)} جنيه</b> على إنستا باي:<br><b dir="ltr">${esc(m.address)}</b>${m.holder ? '<br>باسم: ' + esc(m.holder) : ''}<br>وبعدين اكتب رقم العملية:</div><input id="ref" placeholder="رقم العملية / المرجع">`; };
  mx();
  document.querySelectorAll('[data-m]').forEach(el => el.onclick = () => { sel = el.dataset.m; document.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('sel', x === el)); mx(); });
  const tick = () => { const s = Math.max(0, Math.round((end - Date.now()) / 1000)); $('#tm').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); if (!s) { clearInterval(timerId); a.innerHTML = '<div class="card"><div class="msg err">الوقت خلص والميعاد اتفك.</div><button class="btn" onclick="location.hash=\'\';S.step=3;S.slot=null;render()">احجز ميعاد تاني</button></div>'; } };
  tick(); timerId = setInterval(tick, 1000);
  $('#pay').onclick = async () => { $('#pay').disabled = true; try { await api(`/api/bookings/${code}/pay`, { phone, method: sel, reference: $('#ref')?.value }); location.hash = '#b/' + code; } catch (e) { err('e5', e.message); $('#pay').disabled = false; } };
  $('#cx').onclick = async () => { if (!confirm('تلغي الحجز؟')) return; await api(`/api/bookings/${code}/cancel`, { phone }).catch(() => { }); S.slot = null; location.hash = ''; S.step = 3; render(); };
}
const ST = { held: ['مستني الدفع', '#d97706'], confirmed: ['اتأكد ✅', '#16a34a'], on_the_way: ['الفني في الطريق 🚗', '#0e7c86'], in_progress: ['الغسيل شغال 🧽', '#0e7c86'], done: ['خلص ✨', '#16a34a'], cancelled: ['اتلغى', '#dc2626'], expired: ['انتهى الوقت', '#dc2626'] };
async function trackScreen(code) {
  const a = $('#app'); $('#bar').classList.add('hide'); clearInterval(timerId);
  const phone = sessionStorage.getItem('ph_' + code);
  if (!phone) { sessionStorage.setItem('want', code); return lookupScreen(code); }
  let b; try { b = await api(`/api/bookings/${code}?phone=${encodeURIComponent(phone)}`); } catch (e) { a.innerHTML = `<div class="card"><div class="msg err">${esc(e.message)}</div></div>`; return; }
  const st = ST[b.status] || [b.status, '#666'];
  a.innerHTML = `<div class="card"><div class="big">${b.status === 'confirmed' || b.status === 'done' ? '✅' : b.status === 'cancelled' || b.status === 'expired' ? '❌' : '🚗'}</div><h2 style="text-align:center">${b.status === 'confirmed' ? 'حجزك اتأكد!' : 'حجز رقم ' + esc(b.code)}</h2><div style="text-align:center"><span class="chip" style="background:${st[1]};color:#fff">${st[0]}</span></div>
  <div class="kv"><span>كود الحجز</span><b dir="ltr">${esc(b.code)}</b></div><div class="kv"><span>الخدمة</span><b>${esc(b.service)}</b></div><div class="kv"><span>العربية</span><b>${esc(b.vehicle)}</b></div><div class="kv"><span>الميعاد</span><b>${esc(fmtDate(b.start))} ${esc(fmtTime(b.start))}</b></div><div class="kv"><span>العنوان</span><b style="max-width:60%;text-align:left">${esc(b.address)}</b></div>${b.employee ? `<div class="kv"><span>الفني</span><b>${esc(b.employee)}</b></div>` : ''}<div class="kv"><span>الإجمالي</span><b>${num(b.price)} جنيه</b></div><div class="kv"><span>الدفع</span><b>${b.payment_status === 'paid' ? 'مدفوع' : b.payment_method === 'instapay' ? 'إنستا باي - بيتراجع' : 'كاش للفني'}</b></div></div>
  <div class="card"><div class="msg info">احتفظ بالكود <b dir="ltr">${esc(b.code)}</b> ورقم موبايلك لمتابعة الحجز.</div><div id="e6"></div>${C.public_whatsapp ? `<a class="btn sec" style="display:block;text-align:center;text-decoration:none;margin-bottom:8px" href="https://wa.me/2${C.public_whatsapp}">كلّم الدعم على واتساب</a>` : ''}${['confirmed'].includes(b.status) ? '<button class="btn red" id="cx">إلغاء الحجز</button>' : ''}<button class="btn sec" id="nw" style="margin-top:8px">حجز جديد</button></div>`;
  if ($('#cx')) $('#cx').onclick = async () => { if (!confirm('متأكد إنك عايز تلغي؟')) return; try { await api(`/api/bookings/${code}/cancel`, { phone }); trackScreen(code); } catch (e) { err('e6', e.message); } };
  $('#nw').onclick = () => { Object.assign(S, { step: 1, slot: null }); location.hash = ''; };
  if (['confirmed', 'on_the_way', 'in_progress'].includes(b.status)) timerId = setTimeout(() => trackScreen(code), 20000);
}
function lookupScreen(code) {
  const a = $('#app'); $('#bar').classList.add('hide');
  a.innerHTML = `<div class="card"><h2>🔎 تابع حجزك</h2><label>كود الحجز</label><input id="lc" dir="ltr" value="${esc(code || '')}" style="text-transform:uppercase"><label>رقم الموبايل</label><input id="lp" inputmode="tel" placeholder="01012345678"><div id="e7"></div><button class="btn" id="go" style="margin-top:10px">عرض الحجز</button></div>`;
  $('#go').onclick = async () => { const c = $('#lc').value.trim().toUpperCase(), p = $('#lp').value.trim(); try { await api(`/api/bookings/${c}?phone=${encodeURIComponent(p)}`); sessionStorage.setItem('ph_' + c, p); location.hash = '#b/' + c; trackScreen(c); } catch (e) { err('e7', e.message); } };
}
boot();
