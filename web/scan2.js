/* GD TIỂU HỌC 2.31 — 📷 Quét phiếu thông minh: chụp/chọn nhiều ảnh (phiếu thu, biên lai, ảnh chuyển khoản),
   tự nhận ra học sinh, tháng, loại học phí (học thêm / chính khóa), lớp hoặc khoản thu, số tiền, ngày, hình thức → bấm Lưu là cập nhật học phí. */
'use strict';
const noDia = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
const CK_WORDS = /truong|tieu hoc|mam non|ban tru|tien an|bhyt|bao hiem|hoc ky|quy (lop|phu huynh|hoi)|dong phuc|sach giao khoa|ve sinh|nuoc uong|cham soc|xe dua don|phi dich vu/;
const BANK_WORDS = /chuyen khoan|giao dich|thanh cong|vnd|so tai khoan|stk|vietcombank|techcombank|mb bank|mbbank|bidv|vietinbank|agribank|tpbank|acb|momo|zalopay|vpbank|sacombank|napas/;
/* Chọn ảnh: chụp mới hoặc lấy từ thư viện (app Android cũ chỉ nhận 1 ảnh mỗi lần, nên không bật chọn nhiều trong app) */
function pickImages() {
  return new Promise(ok => {
    const go2 = cam => { closeModal(); const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; if (cam) i.setAttribute('capture', 'environment'); if (!NATIVE && !cam) i.multiple = true;
      i.onchange = () => ok([...(i.files || [])]); i.click(); };
    modal(`${head('📷 Quét phiếu thu')}<p class="mu sm">Chụp phiếu thu, biên lai hoặc chọn ảnh chụp màn hình chuyển khoản.</p>
      <div class="list-a"><div id="pkC">📷 <span class="f"><b>Chụp ảnh phiếu</b><div class="mu sm">Mở máy ảnh</div></span>›</div>
      <div id="pkG">🖼 <span class="f"><b>Chọn ảnh có sẵn</b><div class="mu sm">Ảnh phiếu, ảnh chụp màn hình chuyển khoản${NATIVE ? '' : ' · chọn được nhiều ảnh'}</div></span>›</div></div>`, el => {
      el.querySelector('#pkC').onclick = () => go2(true); el.querySelector('#pkG').onclick = () => go2(false); });
  });
}
function smartParse(raw) {
  const base = parseReceipt(raw), T = noDia(raw), L = raw.split('\n').map(x => x.trim()).filter(Boolean), out = Object.assign({}, base);
  // Số tiền dạng chuyển khoản: "-400,000 VND", "400.000 đ", "400.000đ"
  const bank = []; L.forEach(l => { const m = l.match(/[-+]?\s*(\d{1,3}(?:[.,]\d{3})+)\s*(?:vnd|vnđ|đ|d\b|dong|đồng)/i); if (m) bank.push(+m[1].replace(/[.,]/g, '')); });
  if (bank.length && !/t[ổo]ng|s[ốo] ti[ềe]n/i.test(raw)) out.amount = Math.max(...bank);
  else if (!out.amount && bank.length) out.amount = Math.max(...bank);
  // Ngày dạng 07/12/2026 hoặc 07-12-2026 hh:mm
  if (!out.date) { const d = raw.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](20\d{2})/); if (d) out.date = `${d[3]}-${d[2].padStart(2, '0')}-${d[1].padStart(2, '0')}`; }
  // Tháng học phí: "tháng 12/2026", "T12/2026", "thang 12 nam 2026", "HP thang 12"
  const mm = T.match(/(?:thang|\bt)\s*(\d{1,2})\s*(?:[\/\-.]|nam)\s*(20\d{2})/) || T.match(/(?:thang|\bt)\s*(\d{1,2})\b/);
  if (mm && +mm[1] >= 1 && +mm[1] <= 12) out.month = `${mm[2] || (out.date || today()).slice(0, 4)}-${String(mm[1]).padStart(2, '0')}`;
  else if (out.date) out.month = out.date.slice(0, 7);
  if (!/\d/.test(out.no || '')) out.no = '';
  out.bank = BANK_WORDS.test(T);
  // Nội dung chuyển khoản
  if (!out.note) { const n = L.find(l => /n[ộo]i dung|l[ờo]i nh[ắa]n|ghi ch[úu]/i.test(l)); if (n) out.note = n.replace(/^.*?(n[ộo]i dung( chuy[ểe]n kho[ảa]n)?|l[ờo]i nh[ắa]n|ghi ch[úu])\s*[:.]?\s*/i, ''); }
  out.T = T;
  return out;
}
function guessStudent(T) {
  const A = (S.data.allStudents || S.data.students || []).filter(s => isT(s.active));
  let best = null, bs = 0;
  A.forEach(s => { const n = noDia(s.name).split(/\s+/).filter(Boolean); let sc = 0;
    if (T.includes(n.join(' '))) sc = 10; else if (n.length >= 2 && T.includes(n.slice(-2).join(' '))) sc = 6; else if (n.length && T.includes(' ' + n[n.length - 1] + ' ')) sc = 2;
    if (sc > bs) { bs = sc; best = s; } });
  return { s: best, sure: bs >= 6 };
}
function guessCourse(T, sid) {
  const F = (S.data.__full && S.data.__full.courses) || S.data.courses || [];
  let best = null, bs = 0;
  F.filter(c => !sid || HT.list(c.studentIds).includes(sid)).forEach(c => { let sc = 0;
    [c.name, c.teacher, c.place, c.subject].filter(Boolean).forEach(w => { const k = noDia(w).trim(); if (k.length >= 3 && T.includes(k)) sc += k.length > 5 ? 6 : 3; });
    if (sc > bs) { bs = sc; best = c; } });
  return { c: best, score: bs };
}
async function billFor(sid, month) { const r = await api('bill', { month, studentId: sid }); return r.ok ? r : { bills: [], school: [] }; }
async function smartForm(R, queue) {
  const T = R.T || noDia((R.raw || '') + ' ' + (R.note || ''));
  const gs = guessStudent(T), cur = curStu();
  let sid = (gs.s || cur || {}).id, month = R.month || S.month;
  const gc = guessCourse(T, sid);
  let kind = gc.score >= 3 ? 'ht' : CK_WORDS.test(T) ? 'ck' : (S.tab === 'school' ? 'ck' : 'ht');
  const A = (S.data.allStudents || S.data.students || []).filter(s => isT(s.active));
  const draw = async () => {
    const B = await billFor(sid, month);
    const K = (kind === 'ht' ? B.bills : B.school).map(b => Object.assign({ label: b.feeId ? b.name : (((S.data.__full && S.data.__full.courses) || S.data.courses || []).find(c => c.id === b.courseId) || {}).name || 'Lớp học thêm' }, b));
    let pickI = -1;
    if (kind === 'ht') { const g = guessCourse(T, sid); pickI = K.findIndex(b => g.c && b.courseId === g.c.id); }
    else { let bs = 0; K.forEach((b, i) => { const sc = noDia(b.name).split(/\s+/).filter(w => w.length > 2 && T.includes(w)).length * 3 + (R.amount && Math.abs(b.due - R.amount) < 1 ? 5 : 0); if (sc > bs) { bs = sc; pickI = i; } }); }
    if (pickI < 0 && K.length && kind === 'ht') pickI = 0;
    const newName = kind === 'ck' ? (R.note || '').slice(0, 60) || 'Khoản thu nhà trường' : '';
    const chip = (ok, t) => `<span class="chip" style="background:${ok ? '#dcfce7' : '#fef3c7'}">${ok ? '✔' : '?'} ${t}</span>`;
    modal(`${head('🧾 Phiếu thu ' + (queue && queue.total > 1 ? `(${queue.i}/${queue.total})` : ''))}${R.img ? `<img src="${R.img}" class="rimg">` : ''}
      <div class="row gap" style="flex-wrap:wrap;margin:6px 0">${chip(gs.sure, 'Bé: ' + h((A.find(s => s.id === sid) || {}).name || '—'))}${chip(!!R.month, mLabel(month))}${chip(!!R.amount, money(R.amount || 0))}${chip(kind === 'ht' ? gc.score >= 3 : CK_WORDS.test(T), kind === 'ht' ? 'Học thêm' : 'Chính khóa')}${R.bank ? chip(true, 'Chuyển khoản') : ''}</div>
      <div class="g2"><div><label>Học sinh</label><select id="qS">${A.map(s => `<option value="${s.id}" ${s.id === sid ? 'selected' : ''}>${h(s.name)}</option>`).join('')}</select></div>
        <div><label>Học phí tháng</label><input id="qM" type="month" value="${month}"></div></div>
      <label>Loại</label><div class="row gap"><button class="btn ${kind === 'ht' ? 'p' : 'o'} f s" data-k="ht">📚 Học thêm</button><button class="btn ${kind === 'ck' ? 'p' : 'o'} f s" data-k="ck">🏫 Chính khóa</button></div>
      <label>${kind === 'ht' ? 'Lớp học thêm' : 'Khoản thu'}</label><select id="qK">${K.map((b, i) => `<option value="${i}" ${i === pickI ? 'selected' : ''}>${h(b.label)} · còn ${money(b.due)}</option>`).join('')}
        ${kind === 'ck' ? `<option value="new" ${pickI < 0 ? 'selected' : ''}>➕ Tạo khoản thu mới</option>` : ''}${!K.length && kind === 'ht' ? '<option value="">(Bé chưa có lớp học thêm tháng này)</option>' : ''}</select>
      <div id="qNew" style="display:${kind === 'ck' && pickI < 0 ? 'block' : 'none'}"><label>Tên khoản thu mới</label><input id="qNN" value="${h(newName)}" placeholder="VD: Tiền ăn bán trú tháng 12"></div>
      <div class="g2"><div><label>Số tiền (đ)</label><input id="qA" class="money" inputmode="numeric" value="${R.amount ? fmtN(R.amount) : ''}"></div><div><label>Ngày nộp</label><input id="qD" type="date" value="${R.date || today()}"></div></div>
      <div class="g2"><div><label>Số phiếu</label><input id="qN" value="${h(R.no || '')}"></div><div><label>Hình thức</label><select id="qH"><option ${R.bank ? '' : 'selected'}>Tiền mặt</option><option ${R.bank ? 'selected' : ''}>Chuyển khoản</option></select></div></div>
      <label>Nội dung</label><input id="qT" value="${h(R.note || '')}">
      ${R.raw ? `<details class="mu sm"><summary>Chữ đọc được từ ảnh</summary><pre class="ocr">${h(R.raw.slice(0, 1500))}</pre></details>` : ''}
      <p class="mu sm">✔ xanh: máy đã nhận ra chắc chắn · ? vàng: anh kiểm tra lại giúp.</p>
      <div class="row gap">${queue && queue.i < queue.total ? '<button class="btn o f" id="qSkip">Bỏ qua ảnh này</button>' : ''}<button class="btn p f" id="qSave">💾 Lưu & cập nhật học phí</button></div>`, el => {
      const keep = () => { R.amount = parseN(val(el, 'qA')) || R.amount; R.date = val(el, 'qD'); R.no = val(el, 'qN'); R.note = val(el, 'qT'); };
      el.querySelector('#qS').onchange = e => { keep(); sid = e.target.value; draw(); };
      el.querySelector('#qM').onchange = e => { keep(); month = e.target.value || month; draw(); };
      el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { keep(); kind = b.dataset.k; draw(); });
      el.querySelector('#qK').onchange = e => { el.querySelector('#qNew').style.display = e.target.value === 'new' ? 'block' : 'none'; };
      const sk = el.querySelector('#qSkip'); if (sk) sk.onclick = () => queue.next();
      el.querySelector('#qSave').onclick = async e => {
        const am = parseN(val(el, 'qA')); if (!am) return toast('Nhập số tiền', 'er');
        const kv = val(el, 'qK'), note = ['Phiếu ' + (val(el, 'qN') || ''), val(el, 'qT')].filter(x => x && x !== 'Phiếu ').join(' · ');
        busy(e.target, true);
        let b = kv === 'new' || kv === '' ? null : K[+kv];
        if (kv === 'new') { const nm = val(el, 'qNN') || 'Khoản thu nhà trường';
          const r = await api('saveFee', { item: { id: cid(), studentId: sid, name: nm, amount: am, cycle: 'lan', from: month, to: '', note: 'Tạo từ phiếu quét', active: 1 } });
          if (!r.ok) { busy(e.target, false); return toast(r.error, 'er'); } b = { feeId: r.item.id, name: nm, studentId: sid }; }
        let pid = cid();
        if (b) { const r = await api('savePayment', { payment: { feeId: b.feeId || '', courseId: b.courseId || '', studentId: sid, month, type: 'tt', amount: am, date: val(el, 'qD'), method: val(el, 'qH'), note } });
          if (!r.ok) { busy(e.target, false); return toast(r.error, 'er'); } pid = (r.payment && r.payment.id) || r.id || pid; }
        if (R.img) try { await RDB.put(pid, R.img); } catch (x) { }
        const L = rList(); L.unshift({ id: pid, at: new Date().toISOString(), date: val(el, 'qD'), amount: am, no: val(el, 'qN'), note: val(el, 'qT'), fee: b ? (b.label || b.name || '') : '', sid, month, method: val(el, 'qH') }); LS.set(rKey(), L);
        toast(`✅ Đã ghi ${money(am)} · ${(A.find(s => s.id === sid) || {}).name || ''} · tháng ${mLabel(month)}`, 'ok'); S.bill = S.sum = null;
        if (queue && queue.i < queue.total) queue.next(); else { try { await reload(); } catch (x) { } render(); modal(`${head('✅ Đã lưu phiếu thu')}<p>${money(am)} · ${h((A.find(s => s.id === sid) || {}).name || '')} · ${mLabel(month)}</p><div class="row gap"><button class="btn o f" id="qEnd">Xong</button><button class="btn p f" id="qMore">📷 Quét thêm phiếu</button></div>`, e3 => { e3.querySelector('#qEnd').onclick = closeModal; e3.querySelector('#qMore').onclick = () => scanReceipt(); }); }
      };
    });
  };
  await draw();
}
async function ocrImage(f, i, n) {
  const big = await shrink(f, 1600, .85), small = await shrink(f, 900, .6);
  modal(`${head('📷 Đang đọc phiếu ' + (n > 1 ? `${i}/${n}` : ''))}<img src="${small}" class="rimg"><p class="c" id="ocrP">⏳ Đang tải bộ nhận dạng chữ…</p>`);
  let R = { amount: 0, date: '', no: '', note: '', raw: '' };
  try { const Tz = await loadTess(); const r = await Tz.recognize(big, 'vie', { logger: m => { const e = $('#ocrP'); if (e && m.status === 'recognizing text') e.textContent = '🔎 Đang đọc chữ… ' + Math.round(m.progress * 100) + '%'; } });
    R = smartParse(r.data.text || ''); R.raw = r.data.text || ''; } catch (e) { toast('Không đọc được chữ trên ảnh, anh nhập tay giúp', 'er'); }
  R.img = small; return R;
}
scanReceipt = async function (pre, kind) {
  const files = await pickImages(); if (!files.length) return;
  let i = 0; const q = { total: files.length, i: 0, next: async () => { if (i >= files.length) { closeModal(); try { await reload(); } catch (x) { } render(); return; } q.i = ++i; const R = await ocrImage(files[i - 1], i, files.length); smartForm(R, q); } };
  q.next();
};
