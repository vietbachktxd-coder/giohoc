/* GIỜ HỌC 2.14 — Học phí nhanh (bộ nhớ đệm) · 📷 Quét phiếu thu học phí chính khóa · 🗂 Kho phiếu thu */
'use strict';

/* ============ ⚡ Học phí hiện ngay: dùng kết quả lần trước, cập nhật ngầm ============ */
const _apiF = api, feeFetchAt = {};
api = async function (a, p) {
  if (a !== 'bill' && a !== 'summary') { if (!['load', 'ping', 'notifs'].includes(a)) Object.keys(feeFetchAt).forEach(k => feeFetchAt[k] = 0); return _apiF(a, p); }
  const k = 'fc_' + a + '_' + ((S.me || {}).id || '') + '_' + (p.month || p.year), c = LS.get(k, null);
  const fresh = () => _apiF(a, p).then(r => {
    if (r.ok) { const ch = !c || JSON.stringify(r) !== JSON.stringify(c); LS.set(k, r);
      if (c && ch) { S.bill = S.sum = S.feeCache = null; if (['fee', 'stat', 'school'].includes(S.tab) && !$('#modal').innerHTML) { const y = scrollY; render(); setTimeout(() => scrollTo(0, y), 50); } } }
    return r; });
  if (c && c.ok) { if (Date.now() - (feeFetchAt[k] || 0) > 15000) { feeFetchAt[k] = Date.now(); fresh(); } return c; }
  feeFetchAt[k] = Date.now(); return fresh();
};
/* Tính sẵn học phí tháng này ngay sau khi mở app, để mở tab Học phí là có số liệu */
setTimeout(() => { if (S.token && S.me && S.me.role !== 'hs') api('bill', { month: thisMonth() }); }, 2500);

/* ============ 🗂 Kho phiếu thu (lưu ảnh trên máy bằng IndexedDB) ============ */
const RDB = (() => { let dbp; const open = () => dbp || (dbp = new Promise((ok, no) => { const r = indexedDB.open('giohoc_rcpt', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const tx = async (m, f) => { const db = await open(); return new Promise((ok, no) => { const t = db.transaction('img', m), s = t.objectStore('img'), q = f(s); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); };
  return { put: (k, v) => tx('readwrite', s => s.put(v, k)), get: k => tx('readonly', s => s.get(k)), del: k => tx('readwrite', s => s.delete(k)) }; })();
const rKey = () => 'rcpts_' + ((S.me || {}).id || 'x');
const rList = () => LS.get(rKey(), []);

/* ============ 📷 Quét phiếu: chụp ảnh → nhận dạng chữ (OCR tiếng Việt) → điền sẵn phiếu ============ */
let tessP = null;
const loadTess = () => tessP || (tessP = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'; s.onload = () => ok(window.Tesseract); s.onerror = () => { tessP = null; no(new Error('Không tải được bộ nhận dạng chữ (cần mạng)')); }; document.head.appendChild(s); }));
function pickImage() { return new Promise(ok => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.setAttribute('capture', 'environment'); i.onchange = () => ok(i.files[0] || null); i.click(); }); }
function shrink(file, max, q) { return new Promise((ok, no) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', q)); }; im.onerror = no; im.src = u; }); }
function parseReceipt(txt) {
  const T = txt.replace(/\r/g, ''), L = T.split('\n').map(x => x.trim()).filter(Boolean), out = { amount: 0, date: '', no: '', note: '' };
  const num = s => +String(s).replace(/[.,\s]/g, '');
  const amts = []; L.forEach(l => (l.match(/\d{1,3}(?:[.,\s]\d{3})+|\d{5,9}/g) || []).forEach(m => { const v = num(m); if (v >= 10000 && v < 1e9) amts.push({ v, key: /t[ổo]ng|s[ốo] ti[ềe]n|th[àa]nh ti[ềe]n|c[ộo]ng|ph[ảa]i (thu|n[ộo]p)|h[ọo]c ph[íi]/i.test(l) }); }));
  const key = amts.filter(a => a.key); out.amount = (key.length ? key : amts).reduce((m, a) => Math.max(m, a.v), 0);
  const dm = T.match(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(20\d{2})/) || T.match(/ng[àa]y\s*(\d{1,2})\s*th[áa]ng\s*(\d{1,2})\s*n[ăa]m\s*(20\d{2})/i);
  if (dm) out.date = `${dm[3]}-${String(dm[2]).padStart(2, '0')}-${String(dm[1]).padStart(2, '0')}`;
  const no = T.match(/(?:s[ốo]\s*(?:phi[ếe]u|ch[ứu]ng t[ừu]|h[óo]a [đd][ơo]n)?|no\.?)\s*[:#]?\s*([A-Z0-9\-\/]{3,})/i); if (no) out.no = no[1];
  const nt = L.find(l => /n[ộo]i dung|l[ýy] do|v[ềe] kho[ảa]n|di[ễe]n gi[ảa]i/i.test(l)); if (nt) out.note = nt.replace(/^.*?(n[ộo]i dung|l[ýy] do( n[ộo]p)?|v[ềe] kho[ảa]n|di[ễe]n gi[ảa]i)\s*[:.]?\s*/i, '');
  return out;
}
async function scanReceipt(pre, kind) {
  const f = await pickImage(); if (!f) return;
  const big = await shrink(f, 1600, .85), small = await shrink(f, 900, .6);
  modal(`${head('📷 Đang đọc phiếu thu…')}<img src="${small}" class="rimg"><p class="c" id="ocrP">⏳ Đang tải bộ nhận dạng chữ…</p>`);
  let info = { amount: 0, date: '', no: '', note: '' }, raw = '';
  try {
    const Tz = await loadTess();
    const r = await Tz.recognize(big, 'vie', { logger: m => { const e = $('#ocrP'); if (e && m.status === 'recognizing text') e.textContent = '🔎 Đang nhận dạng chữ… ' + Math.round(m.progress * 100) + '%'; } });
    raw = r.data.text || ''; info = parseReceipt(raw);
  } catch (e) { toast((e && e.message) || 'Không đọc được chữ trên ảnh, anh nhập tay giúp', 'er'); }
  receiptForm(Object.assign(info, { img: small, raw }), pre, kind);
}
async function receiptForm(R, pre, kind) {
  kind = kind || (S.tab === 'fee' ? 'ht' : 'ck');
  if (!S.bill || S.bill.month !== S.month) { const r = await api('bill', { month: S.month }); if (r.ok) S.bill = r; }
  const K = ((S.bill && (kind === 'ht' ? S.bill.bills : S.bill.school)) || []).map(b => Object.assign({ name: b.feeId ? b.name : C(b.courseId).name }, b)), txt = ((R.raw || '') + ' ' + (R.note || '')).toLowerCase();
  const sc = b => String(b.name || '').toLowerCase().split(/\s+/).filter(w => w.length > 2 && txt.includes(w)).length * 10 + (b.due > 0 ? 1 : 0) + (R.amount && Math.abs(b.due - R.amount) < 1 ? 5 : 0);
  let pick = pre != null ? pre : K.reduce((bi, b, i) => sc(b) > sc(K[bi]) ? i : bi, 0);
  modal(`${head(kind === 'ht' ? '🧾 Phiếu thu học phí học thêm' : '🧾 Phiếu thu học phí chính khóa')}${R.img ? `<img src="${R.img}" class="rimg" id="rI">` : ""}
    ${K.length ? `<label>Khoản thu</label><select id="rK">${K.map((b, i) => `<option value="${i}" ${i === pick ? 'selected' : ''}>${h(b.name)}${multiStudent() ? ' · ' + h(SN(b.studentId)) : ''} · còn ${money(b.due)}</option>`).join('')}</select>` : `<p class="warn">Chưa có khoản thu ${kind === 'ht' ? 'học thêm' : 'chính khóa'} tháng này. Phiếu vẫn được lưu vào kho.</p>`}
    <div class="g2"><div><label>Số tiền (đ)</label><input id="rA" class="money" inputmode="numeric" value="${R.amount ? fmtN(R.amount) : ''}"></div><div><label>Ngày nộp</label><input id="rD" type="date" value="${R.date || today()}"></div></div>
    <div class="g2"><div><label>Số phiếu</label><input id="rN" value="${h(R.no || '')}"></div><div><label>Hình thức</label><select id="rM"><option>Tiền mặt</option><option>Chuyển khoản</option></select></div></div>
    <label>Nội dung</label><input id="rT" value="${h(R.note || '')}" placeholder="VD: Học phí tháng 12, tiền ăn bán trú…">
    ${R.raw ? `<details class="mu sm"><summary>Chữ đọc được từ ảnh</summary><pre class="ocr">${h(R.raw.slice(0, 1500))}</pre></details>` : ''}
    <p class="mu sm">Kiểm tra lại số tiền và ngày trước khi lưu: máy đọc chữ có thể sai với phiếu viết tay hoặc ảnh mờ.</p>
    <button class="btn p w" id="rS">💾 Lưu phiếu thu</button>`, el => {
    el.querySelector('#rS').onclick = async e => {
      const am = parseN(val(el, 'rA')); if (!am) return toast('Nhập số tiền', 'er');
      const b = K[+(val(el, 'rK') || 0)], note = ['Phiếu ' + (val(el, 'rN') || ''), val(el, 'rT')].filter(x => x && x !== 'Phiếu ').join(' · ');
      busy(e.target, true); let pid = cid();
      if (b) { const r = await api('savePayment', { payment: { feeId: b.feeId, courseId: b.courseId, studentId: b.studentId, month: S.month, type: 'tt', amount: am, date: val(el, 'rD'), method: val(el, 'rM'), note } });
        if (!r.ok) { busy(e.target, false); return toast(r.error, 'er'); } pid = r.id || (r.payment && r.payment.id) || pid; }
      if (R.img) try { await RDB.put(pid, R.img); } catch (x) { }
      const L = rList(); L.unshift({ id: pid, at: new Date().toISOString(), date: val(el, 'rD'), amount: am, no: val(el, 'rN'), note: val(el, 'rT'), fee: b ? b.name : '', sid: b ? b.studentId : '', month: S.month, method: val(el, 'rM') }); LS.set(rKey(), L);
      closeModal(); toast('✅ Đã lưu phiếu thu và cập nhật học phí', 'ok'); S.bill = S.sum = null; render();
    };
  });
}
function receiptArchive() {
  const L = rList(), tot = L.reduce((t, x) => t + (+x.amount || 0), 0);
  modal(`${head('🗂 Kho phiếu thu (' + L.length + ')')}${L.length ? `<p class="mu sm">Tổng đã lưu: <b>${money(tot)}</b> · ảnh phiếu lưu trên máy này.</p>
    <div class="list-a">${L.map(x => `<div data-r="${x.id}"><span class="rth" data-th="${x.id}">🧾</span><span class="f"><b>${money(x.amount)}</b> · ${dmy(x.date)}<div class="mu sm">${h([x.fee, x.no && 'Phiếu ' + x.no, x.note].filter(Boolean).join(' · '))}</div></span><span class="mu">›</span></div>`).join('')}</div>
    <div class="row gap" style="margin-top:10px"><button class="btn o f" id="rX">⬇ Tải bảng kê (Excel)</button><button class="btn p f" id="rNew">📷 Quét phiếu mới</button></div>`
    : '<p>Chưa có phiếu nào. Bấm <b>📷 Quét phiếu thu</b> để chụp và lưu phiếu đầu tiên.</p><button class="btn p w" id="rNew">📷 Quét phiếu mới</button>'}`, el => {
    el.querySelector('#rNew').onclick = () => scanReceipt();
    const x = el.querySelector('#rX'); if (x) x.onclick = () => download('PhieuThu_' + today() + '.csv', '﻿Ngày,Số tiền,Số phiếu,Khoản thu,Học sinh,Hình thức,Nội dung,Tháng\n' + L.map(r => [dmy(r.date), r.amount, r.no, r.fee, SN(r.sid), r.method, r.note, r.month].map(v => '"' + String(v || '').replace(/"/g, '""') + '"').join(',')).join('\n'), 'text/csv');
    el.querySelectorAll('[data-th]').forEach(async t => { try { const im = await RDB.get(t.dataset.th); if (im) t.innerHTML = `<img src="${im}">`; } catch (e) { } });
    el.querySelectorAll('[data-r]').forEach(d => d.onclick = async () => { const r = L.find(z => z.id === d.dataset.r), im = await RDB.get(r.id).catch(() => null);
      modal(`${head('🧾 ' + money(r.amount) + ' · ' + dmy(r.date))}${im ? `<img src="${im}" class="rimg big">` : '<p class="mu">Không còn ảnh trên máy này</p>'}<p class="sm">${h([r.fee, SN(r.sid), r.no && 'Phiếu ' + r.no, r.method, r.note].filter(Boolean).join(' · '))}</p>
        <div class="row gap">${im && NATIVE && Native.shareImage ? '<button class="btn o f" id="sh">📤 Chia sẻ ảnh</button>' : ''}<button class="btn o f" id="bk">‹ Kho phiếu</button><button class="btn o f" id="dl" style="color:var(--er)">🗑 Xóa phiếu</button></div>`, e2 => {
        e2.querySelector('#bk').onclick = receiptArchive;
        const sh = e2.querySelector('#sh'); if (sh) sh.onclick = () => Native.shareImage('PhieuThu_' + r.date + '.jpg', im.split(',')[1], 'Phiếu thu ' + money(r.amount));
        dblTap(e2.querySelector('#dl'), '🗑 Xóa phiếu', async () => { LS.set(rKey(), rList().filter(z => z.id !== r.id)); try { await RDB.del(r.id); } catch (e) { } toast('Đã xóa phiếu khỏi kho (khoản đã nộp trong học phí giữ nguyên)', 'ok'); receiptArchive(); }); }); });
  });
}
/* Thanh công cụ trên cả Học thêm và Chính khóa: Quét phiếu · Nhập tay · Kho phiếu */
function feeBar(kind) {
  if (S.me.role !== 'ph' || $('#rBar')) return;
  const nav = $('#v .card'); if (!nav) return;
  nav.insertAdjacentHTML('beforebegin', `<div class="row gap" id="rBar" style="margin-bottom:8px"><button class="btn p f s" id="rScan">📷 Quét phiếu</button><button class="btn o f s" id="rHand">✍ Nhập tay</button><button class="btn o f s" id="rArc">🗂 Kho (${rList().length})</button></div>`);
  $('#rScan').onclick = () => scanReceipt(null, kind); $('#rArc').onclick = receiptArchive; $('#rHand').onclick = () => handEntry(kind);
  document.querySelectorAll('#v [data-pay]').forEach(b => b.insertAdjacentHTML('afterend', `<button class="btn o s" data-scan="${b.dataset.pay}">📷 Quét</button>`));
  document.querySelectorAll('[data-scan]').forEach(b => b.onclick = () => scanReceipt(+b.dataset.scan, kind));
}
function handEntry(kind) {
  const K = (S.bill && (kind === 'ht' ? S.bill.bills : S.bill.school)) || [], sid = S.filter.s || (S.data.students[0] || {}).id;
  modal(`${head('✍ Nhập tay')}<div class="list-a">
    ${K.length ? `<div id="hP">💵 <span class="f"><b>Ghi khoản đã nộp</b><div class="mu sm">Chọn khoản rồi nhập số tiền, ngày nộp</div></span>›</div>` : ''}
    <div id="hR">🧾 <span class="f"><b>Lưu phiếu thu không cần ảnh</b><div class="mu sm">Nhập số phiếu, số tiền, nội dung vào kho phiếu</div></span>›</div>
    ${kind === 'ht' ? `<div id="hC">📚 <span class="f"><b>Học thêm: lớp, đơn giá, cách tính tiền</b><div class="mu sm">Thêm hoặc sửa lớp học thêm</div></span>›</div>`
      : `<div id="hF">🏫 <span class="f"><b>Khai báo khoản thu chính khóa</b><div class="mu sm">Học phí trường, bán trú, tiền ăn, BHYT…</div></span>›</div>`}</div>`, el => {
    const on = (id, f) => { const e = el.querySelector('#' + id); if (e) e.onclick = f; };
    on('hP', () => modal(`${head('💵 Chọn khoản')}<div class="list-a">${K.map((b, i) => `<div data-k="${i}"><span class="f"><b>${h(b.feeId ? b.name : C(b.courseId).name)}</b>${multiStudent() ? ' · ' + h(SN(b.studentId)) : ''}<div class="mu sm">Còn ${money(b.due)}</div></span>›</div>`).join('')}</div>`, e2 => e2.querySelectorAll('[data-k]').forEach(d => d.onclick = () => payForm(K[+d.dataset.k], 'tt'))));
    on('hR', () => receiptForm({ amount: 0, date: today(), no: '', note: '', img: '', raw: '' }, null, kind));
    on('hC', () => courseList(sid)); on('hF', () => feeList(sid));
  });
}
const _vSchoolF = vSchool; vSchool = async function () { await _vSchoolF(); if (S.tab === 'school') feeBar('ck'); };
const _vFeeF = vFee; vFee = async function () { await _vFeeF(); if (S.tab === 'fee') feeBar('ht'); };

/* ============ 🔔 Lịch học sắp tới lên nút chuông (điện thoại: nhắc bằng thông báo của máy) ============ */
function upcoming() {
  if (!S.data || !S.me) return [];
  const n = new Date(), mm = n.getHours() * 60 + n.getMinutes(), d = HT.dow(today()), out = [];
  myStudents().forEach(st => dayItems(st.id, d).forEach(x => { const m0 = HT.min(x.start); if (m0 >= mm - 5 && m0 - mm <= 180) out.push(Object.assign({ sn: st.name, key: today() + st.id + x.title + x.start, left: m0 - mm }, x)); }));
  return out.sort((a, b) => a.left - b.left);
}
function bellUpd() {
  const b = $('#bell'); if (!b || !S.data) return;
  const seen = LS.get('upSeen', {}), up = upcoming().filter(x => !seen[x.key]).length, u = (S.data.unread || 0) + up;
  b.innerHTML = '🔔' + (u ? `<b>${u > 9 ? '9+' : u}</b>` : ''); b.classList.toggle('ring', up > 0);
}
const _renderN = render; render = function () { _renderN(); bellUpd(); };
setInterval(bellUpd, 60000);
const _showN = showNotifs;
showNotifs = function () {
  const up = upcoming(), seen = LS.get('upSeen', {}); up.forEach(x => seen[x.key] = 1); LS.set('upSeen', seen);
  _showN();
  const m = $('#modal .sh'); if (!m) return;
  const perm = !NATIVE && window.Notification && Notification.permission === 'default';
  m.querySelector('h2, .hd, header')?.insertAdjacentHTML('afterend', `${up.length ? `<div class="card up"><b>⏰ Lịch học sắp tới hôm nay</b>${up.map(x => `<div class="item"><div class="bar" style="background:${x.color}"></div><div class="f"><b>${x.start} · ${h(x.title)}</b> <span class="chip">${x.kind === 'ck' ? 'Chính khóa' : 'Học thêm'}</span><div class="mu sm">${multiStudent() ? h(x.sn) + ' · ' : ''}${x.left > 0 ? 'còn ' + (x.left >= 60 ? Math.floor(x.left / 60) + ' giờ ' : '') + (x.left % 60 ? x.left % 60 + ' phút' : '') : 'đang đến giờ'}</div></div></div>`).join('')}</div>` : ''}
    ${perm ? '<button class="btn o w s" id="npm" style="margin-bottom:8px">🔔 Bật thông báo lịch học trên máy này</button>' : ''}`);
  const b = $('#npm'); if (b) b.onclick = () => Notification.requestPermission().then(() => { b.remove(); toast('Đã bật thông báo', 'ok'); });
  bellUpd();
};
