/* GIỜ HỌC 2.17 — Mỗi học sinh một chương trình học · Chọn học sinh cho toàn bộ phần mềm (chỉ quản trị xem được tất cả) */
'use strict';
const PROGS = [['mn3', 'Nhà trẻ – mầm (3 tuổi)'], ['mn', 'Mẫu giáo 4–5 tuổi (chồi, lá)'], ['1', 'Lớp 1 – đầy đủ các môn'], ['2', 'Lớp 2 – nâng cao, ôn tập lớp 1']];
const progName = p => p === 'mn3' ? 'nhà trẻ 3 tuổi' : p === 'mn' ? 'mẫu giáo 4–5 tuổi' : 'lớp ' + p;
/* Cài đặt riêng của từng học sinh (chương trình, chức năng) lưu kèm hồ sơ học sinh trên máy chủ → mọi máy đồng bộ */
const CFG_RE = /\n?##cfg:(\{.*\})\s*$/;
const noteText = n => String(n || '').replace(CFG_RE, '');
function cfgOf(s) { try { const m = String((s && s.note) || '').match(CFG_RE); return m ? JSON.parse(m[1]) : {}; } catch (e) { return {}; } }
const withCfg = (note, c) => noteText(note) + '\n##cfg:' + JSON.stringify(c);
const FEATS = [['tkb', '🗓 Thời khóa biểu'], ['learn', '📚 Bài học'], ['game', '🎮 Trò chơi'], ['story', '📖 Truyện'], ['fee', '💰 Học phí'], ['menu', '🍱 Thực đơn']];
const featOn = (s, f) => { if (!s) return true; const off = (cfgOf(s).off || []).concat(String(s.feat || '').split(',')); return !off.includes(f); };
function progOf(s) {
  if (!s) return '1';
  const c = cfgOf(s), age = +c.age || 0;
  const p = s.prog || c.prog || (age ? (age <= 3 ? 'mn3' : age <= 5 ? 'mn' : age === 6 ? '1' : '2') : '') || LS.get('prog_' + s.id, ''); if (p) return String(p);
  if (/m[ầa]m|nh[àa] tr[ẻe]/i.test(String(s.grade || ''))) return 'mn3';
  if (/ch[ồo]i|m[ẫa]u gi[áa]o|^mg|(^|\s)l[áa](\s|$)/i.test(String(s.grade || ''))) return 'mn';
  const g = parseInt(String(s.grade || '').replace(/\D+/g, ' ').trim(), 10); return g === 2 ? '2' : '1';
}
/* Chương trình theo từng học sinh: Lớp 1 hiện đủ môn; Lớp 2 đưa phần nâng cao lên đầu, lớp 1 thành ôn tập */
const ALL_SUBJ = SUBJ.slice();
function progSubj(p) {
  if (p === 'mn3') return ALL_SUBJ.filter(s => s.mn3);
  if (p === 'mn') return ALL_SUBJ.filter(s => s.mn);
  if (p !== '2') return ALL_SUBJ.filter(s => !s.mn && !s.mn3);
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
  if (L.length) { LS.set(onlyKey(), L[0].id); return [L[0]]; }   // mọi tab luôn thuộc 1 học sinh
  return L;
};
const _multiP = multiStudent;
multiStudent = function () { return false; };
function setOnly(id) {
  LS.set(onlyKey(), id); S.filter = S.filter || {}; S.filter.s = id; LS.set('learnSid', id); try { LSID = id; } catch (e) { }
  S.bill = S.sum = null; S.homeDay = null; closeModal(); render(); scrollTo(0, 0);
  const s = (S.data.students || []).find(x => x.id === id); if (s) toast('👤 ' + s.name + ' · chương trình ' + progName(progOf(s)), 'ok');
}
function whoPicker() {
  const L = _myStudentsP(), o = LS.get(onlyKey(), '');
  modal(`${head('👤 Chọn học sinh')}<p class="mu sm">Toàn bộ phần mềm (thời khóa biểu, điểm danh, học phí, bài học, trò chơi, truyện) sẽ chỉ hiện của học sinh được chọn, theo chương trình học của học sinh đó.</p>
    <div class="list-a">${L.map(s => `<div data-o="${s.id}"><span class="gi">${s.id === o ? '✅' : '🧒'}</span><span class="f"><b>${h(s.name)}</b><div class="mu sm">${[s.grade && (/^l[ớo]p/i.test(s.grade) ? s.grade : 'Lớp ' + s.grade), s.school, 'Chương trình ' + progName(progOf(s))].filter(Boolean).map(h).join(' · ')}</div></span>›</div>`).join('')}
    </div>${isAdmin() ? '<div class="row gap" style="margin-top:10px"><button class="btn o f" id="addS">＋ Thêm học sinh</button><button class="btn o f" id="ovw">📊 Tổng hợp (quản trị)</button></div>' : ''}`, el => {
    el.querySelectorAll('[data-o]').forEach(d => d.onclick = () => setOnly(d.dataset.o));
    const a = el.querySelector('#addS'); if (a) a.onclick = () => studentForm({});
    const v = el.querySelector('#ovw'); if (v) v.onclick = adminOverview;
  });
}
function whoChip() {
  if (!S.me || S.me.role === 'hs' || !S.data || !$('#ttl')) return;
  const L = _myStudentsP(); if (!L.length || (L.length < 2 && !isAdmin())) return;
  const o = LS.get(onlyKey(), ''), s = L.find(x => x.id === o);
  let b = $('#who'); if (!b) { $('#ttl').insertAdjacentHTML('afterend', '<button class="who" id="who"></button>'); b = $('#who'); }
  b.textContent = kidIc(s || L[0]) + ' ' + (s || L[0]).name.split(' ').slice(-2).join(' ') + ' ▾'; b.onclick = whoPicker;
}
const _renderP = render;
render = function () { applyProg(); _renderP(); whoChip(); };

/* Tab Bài học: ghi rõ đang học chương trình nào */
const kidIc = s => { const c = cfgOf(s); return c.sex === 'g' ? '👧' : c.sex === 'b' ? '👦' : '🧒'; };
const kidAge = s => +cfgOf(s).age || 0;
const _vLearnP = vLearn;
vLearn = function () {
  applyProg(); _vLearnP();
  const s = stuL().find(x => x.id === curSid()); if (!s) return;
  $('#v').insertAdjacentHTML('afterbegin', `<div class="progbar">${kidIc(s)} <b>${h(s.name)}</b>${kidAge(s) ? ' · ' + kidAge(s) + ' tuổi' : ''} · Chương trình ${progName(progOf(s))}${S.me.role === 'ph' ? ' <u id="pgCh">Đổi</u>' : ''}</div>`);
  const c = $('#pgCh'); if (c) c.onclick = () => studentForm(s);
  const sl = $('#srcL'); if (sl && /^mn/.test(progOf(s))) sl.innerHTML = '📚 Theo Chương trình Giáo dục mầm non (VBHN 01/VBHN-BGDĐT 2021) · câu hỏi tự biên soạn — <u>Xem nguồn</u>';
};

/* ===== Chức năng riêng từng học sinh: ẩn tab / mục không dùng ===== */
const curStu = () => (S.data && S.data.students && S.me) ? myStudents()[0] : null;
const _myTabsP = myTabs;
myTabs = function () {
  const st = curStu(), T = _myTabsP(); if (!st) return T;
  return T.filter(t => t[0] === 'more' || (t[0] === 'home' ? (featOn(st, 'tkb') || featOn(st, 'fee') || featOn(st, 'menu')) : featOn(st, t[0])));
};
function featPrune() {
  const st = curStu(); if (!st) return;
  if (!featOn(st, 'fee')) document.querySelectorAll('#v [data-sg="fee"],#v [data-sg="stat"],#v [data-sg="school"]').forEach(b => b.remove());
  if (!featOn(st, 'menu')) document.querySelectorAll('#v [data-v="menu"],#v [data-tv="menu"]').forEach(b => b.remove());
  if (!featOn(st, 'tkb')) document.querySelectorAll('#v [data-v="today"],#v [data-tv="today"],#v [data-v="week"],#v [data-tv="week"]').forEach(b => b.remove());
  const nav = [...document.querySelectorAll('nav button')].map(b => b.dataset.t), ok = myTabs().map(t => t[0]);
  if (nav.join() !== ok.join()) { const nv = $('nav'); if (nv) { nv.innerHTML = myTabs().map(t => `<button data-t="${t[0]}"><i>${t[1]}</i>${t[2]}</button>`).join(''); nv.querySelectorAll('button').forEach(b => b.onclick = () => go(b.dataset.t === grpOf(S.tab) ? b.dataset.t : LS.get('sub_' + b.dataset.t, b.dataset.t))); } }
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === grpOf(S.tab)));
  const g = grpOf(S.tab); if (!ok.includes(g)) { setTimeout(() => go(ok[0]), 0); return; }
  if (g === 'home' && ['fee', 'stat', 'school'].includes(S.tab) && !featOn(st, 'fee')) setTimeout(() => go('home'), 0);
  if (!featOn(st, 'tkb') && (S.tab === 'log' || (S.tab === 'home' && (!S.tk || S.tk.view !== 'menu')))) {
    if (featOn(st, 'menu')) { S.tk = Object.assign(S.tk || { s: '', q: '' }, { view: 'menu' }); setTimeout(() => go('home'), 0); } else if (featOn(st, 'fee') && S.tab !== 'fee') setTimeout(() => go('fee'), 0); }
}
const _renderF = render; render = function () { if (S.data && S.me) { S.filter = S.filter || {}; S.filter.s = (curStu() || {}).id || ''; } _renderF(); featPrune(); };

/* ===== 📊 Tổng hợp tất cả học sinh — chỉ quản trị ===== */
function adminOverview() {
  if (!isAdmin()) return;
  const L = _myStudentsP(), mo = thisMonth();
  modal(`${head('📊 Tổng hợp học sinh')}<p class="mu sm">Chỉ quản trị xem được. Bấm vào học sinh để chuyển sang làm việc với học sinh đó.</p>${L.map(s => {
    const ss = (S.data.sessions || []).filter(x => x.studentId === s.id && String(x.date).startsWith(mo)), lr = (typeof rowsOf === 'function' ? rowsOf(s.id) : []), stars = lr.reduce((t, r) => t + (+r.stars || 0), 0);
    const off = FEATS.filter(f => !featOn(s, f[0])).map(f => f[1]);
    return `<div class="card ovc" data-o="${s.id}"><b>🧒 ${h(s.name)}</b> <span class="mu sm">${h([s.grade, s.school].filter(Boolean).join(' · '))}</span>
      <div class="sm">📚 Chương trình ${progName(progOf(s))} · ⭐ ${stars} sao · ${lr.length} lượt học</div>
      <div class="sm">🗓 Tháng này: ${ss.length} buổi học thêm${off.length ? ' · Tắt: ' + off.join(', ') : ''}</div></div>`; }).join('')}`, el => {
    el.querySelectorAll('[data-o]').forEach(d => d.onclick = () => setOnly(d.dataset.o));
  });
}
