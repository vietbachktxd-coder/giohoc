/* GIỜ HỌC 2.17 — Mỗi học sinh một chương trình học · Chọn học sinh cho toàn bộ phần mềm (chỉ quản trị xem được tất cả) */
'use strict';
const PROGS = [['mn', 'Mầm non (mẫu giáo 4–6 tuổi)'], ['1', 'Lớp 1 – đầy đủ các môn'], ['2', 'Lớp 2 – nâng cao, ôn tập lớp 1']];
const progName = p => p === 'mn' ? 'mầm non' : 'lớp ' + p;
function progOf(s) {
  if (!s) return '1';
  const p = s.prog || LS.get('prog_' + s.id, ''); if (p) return String(p);
  if (/m[ầa]m|ch[ồo]i|m[ẫa]u gi[áa]o|^mg|(^|\s)l[áa](\s|$)/i.test(String(s.grade || ''))) return 'mn';
  const g = parseInt(String(s.grade || '').replace(/\D+/g, ' ').trim(), 10); return g === 2 ? '2' : '1';
}
/* Chương trình theo từng học sinh: Lớp 1 hiện đủ môn; Lớp 2 đưa phần nâng cao lên đầu, lớp 1 thành ôn tập */
const ALL_SUBJ = SUBJ.slice();
function progSubj(p) {
  if (p === 'mn') return ALL_SUBJ.filter(s => s.mn);
  if (p !== '2') return ALL_SUBJ.filter(s => !s.mn);
  const by = id => ALL_SUBJ.find(s => s.id === id), cp = (s, name) => s && Object.assign({}, s, { name });
  return [cp(by('nc'), 'Lớp 2 · Toán & TV'), by('ta'), by('nk'), by('kn'), by('dd'), by('ma'), cp(by('toan'), 'Ôn tập Toán lớp 1'), cp(by('tv'), 'Ôn tập Tiếng Việt lớp 1'), by('xh')].filter(Boolean);
}
function applyProg() { try { const s = stuL().find(x => x.id === curSid()); SUBJ = progSubj(progOf(s)); } catch (e) { } }

/* ===== Học sinh đang xem: cả phần mềm (TKB, điểm danh, học phí, bài học) chỉ hiện của học sinh này ===== */
const onlyKey = () => 'only_' + ((S.me || {}).id || '');
const isAdmin = () => S.me && S.me.role === 'ph';
const _myStudentsP = myStudents;
myStudents = function () {
  const L = _myStudentsP(); if (!S.me || S.me.role === 'hs') return L;
  const o = LS.get(onlyKey(), ''); if (o && L.some(s => s.id === o)) return L.filter(s => s.id === o);
  if (!isAdmin() && L.length) { LS.set(onlyKey(), L[0].id); return [L[0]]; }   // tài khoản thường: luôn 1 học sinh
  return L;
};
const _multiP = multiStudent;
multiStudent = function () { return S.me && S.me.role !== 'hs' && !LS.get(onlyKey(), '') ? _multiP() : false; };
function setOnly(id) {
  LS.set(onlyKey(), id); S.filter = S.filter || {}; S.filter.s = id; LS.set('learnSid', id); try { LSID = id; } catch (e) { }
  S.bill = S.sum = null; S.homeDay = null; closeModal(); render(); scrollTo(0, 0);
  const s = (S.data.students || []).find(x => x.id === id); toast(s ? '👤 Đang xem: ' + s.name + ' · chương trình ' + progName(progOf(s)) : '👥 Đang xem tất cả học sinh (quản trị)', 'ok');
}
function whoPicker() {
  const L = _myStudentsP(), o = LS.get(onlyKey(), '');
  modal(`${head('👤 Chọn học sinh')}<p class="mu sm">Toàn bộ phần mềm (thời khóa biểu, điểm danh, học phí, bài học, trò chơi, truyện) sẽ chỉ hiện của học sinh được chọn, theo chương trình học của học sinh đó.</p>
    <div class="list-a">${L.map(s => `<div data-o="${s.id}"><span class="gi">${s.id === o ? '✅' : '🧒'}</span><span class="f"><b>${h(s.name)}</b><div class="mu sm">${[s.grade && (/^l[ớo]p/i.test(s.grade) ? s.grade : 'Lớp ' + s.grade), s.school, 'Chương trình ' + progName(progOf(s))].filter(Boolean).map(h).join(' · ')}</div></span>›</div>`).join('')}
    ${isAdmin() ? `<div data-o=""><span class="gi">${!o ? '✅' : '👥'}</span><span class="f"><b>Tất cả học sinh</b><div class="mu sm">Chỉ quản trị xem được</div></span>›</div>` : ''}</div>
    ${isAdmin() ? '<button class="btn o w" id="addS" style="margin-top:10px">＋ Thêm học sinh</button>' : ''}`, el => {
    el.querySelectorAll('[data-o]').forEach(d => d.onclick = () => setOnly(d.dataset.o));
    const a = el.querySelector('#addS'); if (a) a.onclick = () => studentForm({});
  });
}
function whoChip() {
  if (!S.me || S.me.role === 'hs' || !S.data || !$('#ttl')) return;
  const L = _myStudentsP(); if (L.length < 2 && !isAdmin()) return;
  const o = LS.get(onlyKey(), ''), s = L.find(x => x.id === o);
  let b = $('#who'); if (!b) { $('#ttl').insertAdjacentHTML('afterend', '<button class="who" id="who"></button>'); b = $('#who'); }
  b.textContent = (s ? '🧒 ' + s.name.split(' ').slice(-2).join(' ') : '👥 Tất cả') + ' ▾'; b.onclick = whoPicker;
}
const _renderP = render;
render = function () { applyProg(); _renderP(); whoChip(); };

/* Tab Bài học: ghi rõ đang học chương trình nào */
const _vLearnP = vLearn;
vLearn = function () {
  applyProg(); _vLearnP();
  const s = stuL().find(x => x.id === curSid()); if (!s) return;
  $('#v').insertAdjacentHTML('afterbegin', `<div class="progbar">📚 <b>${h(s.name)}</b> · Chương trình ${progName(progOf(s))}${S.me.role === 'ph' ? ' <u id="pgCh">Đổi</u>' : ''}</div>`);
  const c = $('#pgCh'); if (c) c.onclick = () => studentForm(s);
  const sl = $('#srcL'); if (sl && progOf(s) === 'mn') sl.innerHTML = '📚 Theo Chương trình Giáo dục mầm non (VBHN 01/VBHN-BGDĐT 2021) · câu hỏi tự biên soạn — <u>Xem nguồn</u>';
};
