/* GIỜ HỌC 2.17 — Mỗi học sinh một chương trình học · Chọn học sinh cho toàn bộ phần mềm (chỉ quản trị xem được tất cả) */
'use strict';
const PROGS = [['mn3', 'Nhà trẻ – mầm (3 tuổi)'], ['mn', 'Mẫu giáo 4–5 tuổi (chồi, lá)'], ['1', 'Lớp 1 – đầy đủ các môn'], ['2', 'Lớp 2 – đầy đủ các môn'], ['3', 'Lớp 3 – đầy đủ các môn'], ['4', 'Lớp 4 – đầy đủ các môn'], ['5', 'Lớp 5 – đầy đủ các môn']];
const progName = p => p === 'mn3' ? 'nhà trẻ 3 tuổi' : p === 'mn' ? 'mẫu giáo 4–5 tuổi' : 'lớp ' + p;
/* Cài đặt riêng của từng học sinh (chương trình, chức năng) lưu kèm hồ sơ học sinh trên máy chủ → mọi máy đồng bộ */
const CFG_RE = /\n?##cfg:(\{.*\})\s*$/;
const noteText = n => String(n || '').replace(CFG_RE, '');
function cfgOf(s) { try { const m = String((s && s.note) || '').match(CFG_RE); return m ? JSON.parse(m[1]) : {}; } catch (e) { return {}; } }
const withCfg = (note, c) => noteText(note) + '\n##cfg:' + JSON.stringify(c);
const FEATS = [['tkb', '🗓 Thời khóa biểu'], ['learn', '📚 Bài học'], ['game', '🎮 Trò chơi'], ['story', '📖 Truyện'], ['fee', '💰 Học phí'], ['menu', '🍱 Thực đơn']];
const featOn = (s, f) => { if (!s) return true; const off = (cfgOf(s).off || []).concat(String(s.feat || '').split(',')); return !off.includes(f); };
const ageProg = a => a <= 3 ? 'mn3' : a <= 5 ? 'mn' : a === 6 ? '1' : a === 7 ? '2' : a === 8 ? '3' : a === 9 ? '4' : '5';
function gradeProg(g) {   // "Lớp 3A", "3", "Lá", "Mầm"… → chương trình
  g = String(g || '').trim(); if (!g) return '';
  if (/m[ầa]m|nh[àa] tr[ẻe]/i.test(g)) return 'mn3';
  if (/ch[ồo]i|m[ẫa]u gi[áa]o|^mg|(^|\s)l[áa](\s|$)/i.test(g)) return 'mn';
  const n = parseInt(g.replace(/\D+/g, ' ').trim(), 10); return n >= 1 && n <= 5 ? String(n) : '';
}
/* Ưu tiên: chương trình chọn tay > lớp đang học > tuổi > dữ liệu cũ */
function progOf(s) {
  if (!s) return '1';
  const c = cfgOf(s), age = +c.age || 0;
  return String((c.pm && c.prog) || gradeProg(s.grade) || (age ? ageProg(age) : '') || s.prog || c.prog || LS.get('prog_' + s.id, '') || '1');
}
/* Chương trình theo từng học sinh: Lớp 1 hiện đủ môn; Lớp 2 đưa phần nâng cao lên đầu, lớp 1 thành ôn tập */
const ALL_SUBJ = SUBJ.slice();
function progSubj(p) {
  if (p === 'mn3') return ALL_SUBJ.filter(s => s.mn3);
  if (p === 'mn') return ALL_SUBJ.filter(s => s.mn);
  if (p === '5') { const by = id => ALL_SUBJ.find(s => s.id === id); return ['toan5', 'tv5', 'ta5', 'kh5', 'ls5', 'dd5', 'th5', 'cn5', 'kn', 'ma', 'nk', 'toan4', 'tv4'].map(by).filter(Boolean).map(s => s.id === 'toan4' || s.id === 'tv4' ? Object.assign({}, s, { name: 'Ôn tập ' + s.name }) : s); }
  if (p === '4') { const by = id => ALL_SUBJ.find(s => s.id === id); return ['toan4', 'tv4', 'ta4', 'kh4', 'ls4', 'dd4', 'th4', 'cn4', 'kn', 'ma', 'nk', 'toan3', 'tv3'].map(by).filter(Boolean).map(s => s.id === 'toan3' || s.id === 'tv3' ? Object.assign({}, s, { name: 'Ôn tập ' + s.name }) : s); }
  if (p === '3') { const by = id => ALL_SUBJ.find(s => s.id === id); return ['toan3', 'tv3', 'ta3', 'xh3', 'dd3', 'th3', 'cn3', 'kn', 'ma', 'nk', 'toan2', 'tv2'].map(by).filter(Boolean).map(s => s.id === 'toan2' || s.id === 'tv2' ? Object.assign({}, s, { name: 'Ôn tập ' + s.name }) : s); }
  if (p !== '2') return ALL_SUBJ.filter(s => !s.mn && !s.mn3 && !s.l2 && !s.l3 && !s.l4 && !s.l5);
  const by = id => ALL_SUBJ.find(s => s.id === id), cp = (s, name) => s && Object.assign({}, s, { name });
  return [by('toan2'), by('tv2'), by('ta'), by('xh2'), by('dd2'), by('kn'), by('ma'), by('nk'), cp(by('nc'), 'Nâng cao'), cp(by('toan'), 'Ôn tập Toán lớp 1'), cp(by('tv'), 'Ôn tập Tiếng Việt lớp 1')].filter(Boolean);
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
    <div class="list-a">${L.map(s => `<div data-o="${s.id}"><span class="gi">${s.id === o ? '✅' : kidIc(s)}</span><span class="f"><b>${h(s.name)}</b><div class="mu sm">${[s.grade && (/^l[ớo]p/i.test(s.grade) ? s.grade : 'Lớp ' + s.grade), s.school, 'Chương trình ' + progName(progOf(s))].filter(Boolean).map(h).join(' · ')}</div></span>›</div>`).join('')}
    </div>${isAdmin() ? '<div class="row gap" style="margin-top:10px"><button class="btn o f" id="addS">＋ Thêm học sinh</button><button class="btn o f" id="ovw">📊 Tổng hợp (quản trị)</button></div>' : ''}`, el => {
    el.querySelectorAll('[data-o]').forEach(d => { d.onclick = () => setOnly(d.dataset.o);
      if (isAdmin()) { d.insertAdjacentHTML('beforeend', '<button class="btn s o" data-ed>✏ Sửa</button>'); d.querySelector('[data-ed]').onclick = e => { e.stopPropagation(); studentForm(L.find(x => x.id === d.dataset.o)); }; } });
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

/* ===== Truyện theo độ tuổi: bé 3 tuổi có truyện rất ngắn riêng; mẫu giáo có truyện ngắn; lớp 1 trở lên đọc đủ ===== */
STORIES.push(
  ['m3ga', '🐥', 'Gà con tìm mẹ', 'Truyện cho bé 3 tuổi', 'Gà con chơi ngoài sân. Gà con không thấy mẹ đâu. Gà con kêu: “Chíp chíp, mẹ ơi!” Gà mẹ nghe thấy, chạy lại: “Cục tác, mẹ đây!” Gà con vui quá, rúc vào cánh mẹ.', 'Đi chơi phải ở gần mẹ.',
    [['Gà con kêu thế nào?', ['Chíp chíp', 'Gâu gâu']], ['Ai chạy lại với gà con?', ['Gà mẹ', 'Con mèo']]]],
  ['m3tho', '🐰', 'Thỏ con rửa tay', 'Truyện cho bé 3 tuổi', 'Thỏ con chơi đất, tay bẩn lắm. Đến giờ ăn, mẹ bảo: “Con rửa tay đã nhé!” Thỏ con lấy xà phòng, rửa tay thật sạch. Tay thơm tho, thỏ con ăn cà rốt ngon lành.', 'Trước khi ăn phải rửa tay.',
    [['Trước khi ăn, thỏ con làm gì?', ['Rửa tay', 'Đi ngủ']], ['Thỏ con ăn gì?', ['Cà rốt', 'Cá']]]],
  ['m3gau', '🐻', 'Gấu con đánh răng', 'Truyện cho bé 3 tuổi', 'Gấu con ăn nhiều mật ong. Buổi tối, gấu con lười đánh răng. Sáng ra, răng gấu con bị đau. Từ đó, sáng nào tối nào gấu con cũng đánh răng. Răng gấu con trắng tinh.', 'Bé đánh răng sáng và tối.',
    [['Gấu con thích ăn gì?', ['Mật ong', 'Cà rốt']], ['Để răng trắng, gấu con làm gì?', ['Đánh răng', 'Ăn kẹo']]]],
  ['m3meo', '🐱', 'Mèo con đi ngủ', 'Truyện cho bé 3 tuổi', 'Trời tối rồi. Mẹ mèo bảo: “Mèo con ơi, đi ngủ thôi!” Mèo con cất đồ chơi vào giỏ. Mèo con chúc mẹ ngủ ngon. Mèo con nằm ngoan và ngủ say.', 'Chơi xong cất đồ chơi, tối đi ngủ đúng giờ.',
    [['Trước khi ngủ, mèo con làm gì?', ['Cất đồ chơi', 'Chạy nhảy']], ['Lúc mèo con đi ngủ, trời thế nào?', ['Trời tối', 'Trời sáng']]]],
  ['m3vit', '🦆', 'Vịt con biết chào', 'Truyện cho bé 3 tuổi', 'Vịt con đi học. Gặp cô giáo, vịt con khoanh tay: “Con chào cô ạ!” Cô giáo khen: “Vịt con ngoan quá!” Vịt con vui lắm, cười cạc cạc.', 'Gặp người lớn, bé chào hỏi lễ phép.',
    [['Gặp cô giáo, vịt con làm gì?', ['Khoanh tay chào cô', 'Chạy đi']], ['Vịt con cười thế nào?', ['Cạc cạc', 'Meo meo']]]],
  ['m3xe', '🚗', 'Ô tô đỏ', 'Truyện cho bé 3 tuổi', 'Ô tô đỏ chạy trên đường: bíp bíp! Đèn đỏ bật lên, ô tô dừng lại. Đèn xanh bật lên, ô tô lại chạy. Ô tô đỏ đưa bé về nhà an toàn.', 'Đèn đỏ thì dừng lại, đèn xanh thì đi.',
    [['Đèn đỏ, ô tô làm gì?', ['Dừng lại', 'Chạy nhanh']], ['Ô tô kêu thế nào?', ['Bíp bíp', 'Ụm bò']]]]
);
const ST_MN3 = ['m3ga', 'm3tho', 'm3gau', 'm3meo', 'm3vit', 'm3xe'], ST_MN = ST_MN3.concat(['rua', 'quacao', 'kien', 'sutu', 'binh', 'de', 'heo', 'nho', 'bodua']);
const storyOK = (p, id) => p === 'mn3' ? ST_MN3.includes(id) : p === 'mn' ? ST_MN.includes(id) : !ST_MN3.includes(id);
const _vStoryA = vStory;
vStory = function () {
  _vStoryA();
  const s = curStu(), p = progOf(s); let n = 0, rd = LS.get('stRead_' + curSid(), {}), done = 0;
  document.querySelectorAll('#v [data-st]').forEach(b => { if (!storyOK(p, b.dataset.st)) b.remove(); else { n++; if (rd[b.dataset.st]) done++; } });
  const hd = $('#v .card .mu'); if (hd) hd.textContent = ` · ${done}/${n} truyện đã đọc · dành cho ${s ? h(s.name) + ', ' : ''}chương trình ${progName(p)}`;
};

/* ===== Chưa khai tuổi → hiện thẻ chọn nhanh ngay trên tab Bài học / Trò chơi / Truyện (tránh dùng nhầm chương trình) ===== */
function ageCard() {
  const s = curStu(); if (!s || !['learn', 'game', 'story'].includes(S.tab) || $('#ageCard')) return;
  const c = cfgOf(s); if (c.age || gradeProg(s.grade)) return;
  $('#v').insertAdjacentHTML('afterbegin', `<div class="card warnc" id="ageCard"><b>⚠ ${h(s.name)} chưa có tuổi</b><div class="sm mu">Chọn tuổi để phần mềm hiện đúng bài học, trò chơi, truyện của bé:</div>
    <div class="qk" style="margin-top:6px">${[3, 4, 5, 6, 7, 8].map(a => `<button data-age="${a}">${a} tuổi</button>`).join('')}</div>
    ${S.me.role === 'ph' ? '' : '<div class="sm mu">Chỉ quản trị (phụ huynh) đổi được.</div>'}</div>`);
  if (S.me.role !== 'ph') return;
  document.querySelectorAll('[data-age]').forEach(b => b.onclick = () => {
    const a = +b.dataset.age, prog = ageProg(a);
    const x = Object.assign({}, s, { prog, note: withCfg(s.note, Object.assign({}, cfgOf(s), { age: a, prog })) });
    LS.set('prog_' + s.id, prog); mut('saveStudent', { student: x }, () => upsert('students', x)); toast(`✅ ${s.name} · ${a} tuổi · chương trình ${progName(prog)}`, 'ok'); render();
  });
}
const _renderA = render; render = function () { _renderA(); try { ageCard(); } catch (e) { } };
