/* GIỜ HỌC 2.16 — 🔎 Tìm kiếm toàn bộ phần mềm · 📴 Chạy độc lập, tiết kiệm dữ liệu */
'use strict';
const nz = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();

/* ============ Chỉ mục tìm kiếm: mọi dữ liệu và chức năng trong phần mềm ============ */
function searchIndex() {
  const D = S.data || {}, ph = S.me && S.me.role === 'ph', o = [], add = (g, ic, t, sub, fn, kw) => o.push({ g, ic, t, sub: sub || '', fn, k: nz([t, sub, kw].join(' ')) });
  const sts = typeof myStudents === 'function' ? myStudents() : [];
  sts.forEach(s => add('Học sinh', '🧒', s.name, [s.grade && 'Lớp ' + s.grade, s.school].filter(Boolean).join(' · '), () => ph ? (go('setup'), typeof studentForm === 'function' && studentForm(s)) : go('home')));
  sts.forEach(st => { for (let d = 1; d <= 7; d++) dayItems(st.id, d).forEach(x => add('Thời khóa biểu', x.kind === 'ck' ? '🏫' : '📚', `${x.title} · ${WD[d]} ${x.start}–${x.end}`, [x.kind === 'ck' ? 'Chính khóa' : 'Học thêm', x.who, x.where, sts.length > 1 && st.name].filter(Boolean).join(' · '),
    () => { S.homeDay = d; S.tk = Object.assign(S.tk || { s: '', q: '' }, { view: 'today', d }); go('home'); setTimeout(() => $('[data-hd]') && $('[data-hd="' + d + '"]').scrollIntoView({ block: 'center' }), 80); }, 'lich hoc ' + WDS[d])); });
  (D.courses || []).forEach(c => add('Học thêm', '📚', c.name, [c.teacher, c.place, +c.rate ? money(c.rate) + (c.mode === 'gio' ? '/giờ' : '/buổi') : '', +c.monthlyFee ? money(c.monthlyFee) + '/tháng' : ''].filter(Boolean).join(' · '), () => ph ? courseForm(c) : go('home'), 'lop hoc them don gia hoc phi'));
  (D.sessions || []).slice().sort((a, b) => (b.date + b.start) < (a.date + a.start) ? -1 : 1).slice(0, 300).forEach(s => add('Nhật ký buổi học', '📒', `${C(s.courseId).name} · ${dmy(s.date)}`, [s.start && s.start + (s.end ? '–' + s.end : ''), ST[s.status], multiStudent() && SN(s.studentId), s.note].filter(Boolean).join(' · '), () => sessionForm(s), 'diem danh buoi hoc nhat ky'));
  (D.schoolfees || []).forEach(f => add('Học phí chính khóa', '🏫', f.name, [money(f.amount), CYCLE[f.cycle], f.note].filter(Boolean).join(' · '), () => { go('school'); }, 'hoc phi khoan thu'));
  (D.payments || []).forEach(p => add('Đã nộp học phí', '💵', `${money(p.amount)} · ${dmy(p.date)}`, [p.feeId ? ((D.schoolfees || []).find(f => f.id === p.feeId) || {}).name : C(p.courseId).name, p.method, p.note].filter(Boolean).join(' · '), () => go(p.feeId ? 'school' : 'fee'), 'thanh toan nop tien'));
  if (typeof rList === 'function') rList().forEach(r => add('Phiếu thu', '🧾', `${money(r.amount)} · ${dmy(r.date)}`, [r.fee, r.no && 'Phiếu ' + r.no, r.note].filter(Boolean).join(' · '), receiptArchive, 'phieu thu bien lai'));
  (D.menus || []).forEach(m => add('Thực đơn', '🍱', `${WD[m.d]} · ${HT.MEAL[m.meal] || ''}`, m.dishes, () => { S.tk = Object.assign(S.tk || { s: '', q: '' }, { view: 'menu', d: +m.d }); go('home'); }, 'thuc don mon an'));
  [['subjects', 'Môn học', '📘'], ['teachers', 'Thầy cô', '👩‍🏫'], ['dishes', 'Món ăn', '🍲']].forEach(([k, g, ic]) => (D[k] || []).forEach(x => add('Danh mục ' + g.toLowerCase(), ic, x.name, [x.teacher, x.phone, x.room].filter(Boolean).join(' · '), () => ph ? go('setup') : go('home'))));
  (D.notifs || []).forEach(n => add('Thông báo', '🔔', n.title, n.body, showNotifs));
  if (typeof SUBJ !== 'undefined') SUBJ.forEach(sj => { add('Bài học', sj.ic, 'Môn ' + sj.name, sj.units.filter(u => !String(u[0]).startsWith('#')).length + ' bài', () => { go('learn'); setTimeout(() => subjView(sj.id), 60); });
    sj.units.forEach(u => { if (String(u[0]).startsWith('#')) return; add('Bài học', u[3] || sj.ic, u[1], sj.name, () => { go('learn'); setTimeout(() => play(u[0]), 60); }); }); });
  if (typeof STORIES !== 'undefined') STORIES.filter(s => typeof storyOK !== 'function' || storyOK(progOf(curStu()), s[0])).forEach(s => add('Truyện', s[1], s[2], s[3] + ' · ' + s[5], () => { go('story'); setTimeout(() => readStory(s[0]), 60); }, s[4]));
  if (typeof GAMES !== 'undefined') GAMES.filter(g => gLv() || ['mem', 'order', 'odd', 'count', 'listen', 'patt'].includes(g[0])).forEach(g => add('Trò chơi', g[1], g[2], g[3], () => { go('game'); setTimeout(() => GFN[g[0]](), 60); }));
  const F = [['⏰', 'Nhắc lịch học', 'thông báo trước giờ học', () => remindForm()], ['🔊', 'Giọng đọc cô giáo', 'tốc độ, giọng miền Bắc', () => voiceForm()], ['🔑', 'Đổi mật khẩu', '', () => changePass(false)],
    ['🌓', 'Giao diện sáng / tối', '', () => go('more')], ['📒', 'Nhật ký, lịch tháng', '', () => { S.logView = 'list'; go('log'); }], ['💰', 'Học phí học thêm', '', () => go('fee')], ['🏫', 'Học phí chính khóa', '', () => go('school')],
    ['📊', 'Thống kê học phí', '', () => go('stat')], ['ℹ', 'Nguồn chương trình học', 'GDPT 2018, SGK', () => srcInfo()], ['⬆', 'Kiểm tra cập nhật phần mềm', 'phiên bản mới ' + APPV, () => { NATIVE && Native.checkUpdate ? Native.checkUpdate(true) : autoUpdate(); toast('Đang kiểm tra bản mới…'); }]];
  if (ph) F.push(['📷', 'Quét phiếu thu', 'chụp phiếu, đọc số tiền', () => scanReceipt(null, 'ck')], ['🗂', 'Kho phiếu thu', '', () => receiptArchive()], ['🗓', 'Thêm buổi học thêm vào TKB', '', () => htSlotForm((S.data.students[0] || {}).id, HT.dow(today()))],
    ['🏫', 'Thêm tiết chính khóa', '', () => ttForm({ studentId: (S.data.students[0] || {}).id, d: HT.dow(today()), start: '07:00', end: '07:45' })], ['🧩', 'Thiết lập', 'học sinh, thời khóa biểu, học thêm, thực đơn', () => go('setup')],
    ['🗑', 'Xóa kết quả học cũ', '', () => clearLearnForm()], ['🧹', 'Dọn dữ liệu lỗi', 'buổi quên kết thúc', () => fixDataForm()], ['👤', 'Tài khoản người dùng', '', () => userList()], ['💾', 'Sao lưu dữ liệu', '', () => { go('more'); setTimeout(() => $('#mBak') && $('#mBak').click(), 80); }]);
  F.forEach(f => add('Chức năng', f[0], f[1], f[2], f[3]));
  return o;
}
function globalSearch() {
  let IDX = null, q0 = LS.get('srchLast', '');
  modal(`${head('🔎 Tìm trong phần mềm')}<input id="gq" placeholder="Gõ: tên môn, thầy cô, thứ, số tiền, truyện, chức năng…" value="${h(q0)}" autocomplete="off"><div id="gr" class="gres"></div>`, el => {
    const inp = el.querySelector('#gq'), box = el.querySelector('#gr');
    const run = () => {
      IDX = IDX || searchIndex(); const q = nz(inp.value.trim()); LS.set('srchLast', inp.value.trim());
      if (!q) { box.innerHTML = `<p class="mu sm">Tìm được: học sinh, thời khóa biểu, học thêm, nhật ký buổi học, học phí, phiếu thu, thực đơn, danh mục, bài học, truyện, trò chơi và các chức năng.</p>`; return; }
      const W = q.split(/\s+/), hits = IDX.filter(x => W.every(w => x.k.includes(w))).slice(0, 80);
      if (!hits.length) { box.innerHTML = '<p class="empty">Không tìm thấy</p>'; return; }
      const G = {}; hits.forEach((x, i) => (G[x.g] = G[x.g] || []).push(i));
      box.innerHTML = Object.keys(G).map(g => `<div class="gh">${h(g)} <span class="mu">(${G[g].length})</span></div><div class="list-a">${G[g].slice(0, 8).map(i => `<div data-h="${i}"><span class="gi">${hits[i].ic}</span><span class="f"><b>${h(hits[i].t)}</b>${hits[i].sub ? `<div class="mu sm">${h(hits[i].sub)}</div>` : ''}</span>›</div>`).join('')}</div>`).join('');
      box.querySelectorAll('[data-h]').forEach(d => d.onclick = () => { const x = hits[+d.dataset.h]; closeModal(); try { x.fn(); } catch (e) { toast('Không mở được mục này', 'er'); } });
    };
    let t; inp.oninput = () => { clearTimeout(t); t = setTimeout(run, 120); }; run(); setTimeout(() => inp.focus(), 50);
  });
}
headerExtras = function () {
  if (!$('#bell')) return;
  if (!$('#srch')) $('#bell').insertAdjacentHTML('beforebegin', '<button class="ib" id="srch">🔎</button>');
  $('#srch').onclick = globalSearch;
};
if ($('#srch')) $('#srch').onclick = globalSearch;

/* ============ 📴 Chạy độc lập, tiết kiệm dữ liệu ============ */
// Quay lại app: chỉ hỏi máy chủ nếu đã quá 2 phút kể từ lần tải trước (đỡ tốn 3G/4G)
let lastSync = Date.now();
window.__nativeResume = (orig => () => { if (Date.now() - lastSync > 120000 && S.token && S.data) { lastSync = Date.now(); bgSync(); } try { autoUpdate(); } catch (e) { } })(window.__nativeResume);
// Báo trạng thái mạng: không có mạng vẫn dùng bình thường, thao tác được lưu và tự gửi khi có mạng
function netBar() {
  let b = $('#netBar');
  if (navigator.onLine) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('div'); b.id = 'netBar'; document.body.appendChild(b); }
  b.textContent = '📴 Không có mạng: vẫn dùng bình thường, dữ liệu lưu trên máy và tự gửi khi có mạng';
}
addEventListener('online', () => { netBar(); try { runQ(); } catch (e) { } if (S.token && S.data) bgSync(); });
addEventListener('offline', netBar); setTimeout(netBar, 1500);
