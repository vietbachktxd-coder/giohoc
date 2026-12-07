/* GD TIỂU HỌC 2.30 — Tách biệt dữ liệu theo từng học sinh: học thêm, buổi học, thời khóa biểu, thực đơn, món ăn,
   môn học, thầy cô, khoản thu, thanh toán, học phí. Dữ liệu cũ chưa gắn học sinh thuộc về học sinh đầu tiên (Đặng Minh Anh). */
'use strict';
const SC_KEYS = ['courses', 'sessions', 'timetable', 'menus', 'schoolfees', 'payments', 'dishes', 'subjects', 'teachers', 'assign'];
const SC_CAT = ['dishes', 'subjects', 'teachers'];
const legacySid = () => { const A = (S.data && S.data.allStudents) || []; const m = A.find(s => /MINH ANH/i.test(s.name)); return (m || A[0] || {}).id || ''; };
const scSid = () => { try { const s = curStu(); return s ? s.id : ''; } catch (e) { return ''; } };
function ownMap() { const m = {}; ((S.data && S.data.allStudents) || []).forEach(s => { const o = cfgOf(s).own || {}; Object.keys(o).forEach(t => (o[t] || []).forEach(id => { m[t + ':' + id] = s.id; })); }); return m; }
function scOK(k, x, sid, leg, own) {
  if (k === 'courses') return HT.list(x.studentIds).includes(sid);
  if (k === 'assign') { const L = HT.list(x.studentIds); return !L.length ? sid === leg : L.includes(sid); }
  if (SC_CAT.includes(k)) return (own[k + ':' + x.id] || leg) === sid;
  return x.studentId ? x.studentId === sid : sid === leg;
}
function scopeData() {
  const D = S.data; if (!D || !D.students) return;
  const sid = scSid(); if (!sid) return;
  const F = D.__full || (D.__full = {}), seen = D.__seen || (D.__seen = {}), leg = legacySid(), own = ownMap();
  SC_KEYS.forEach(k => {
    if (!Array.isArray(D[k]) && !Array.isArray(F[k])) return;
    if (!F[k]) F[k] = (D[k] || []).slice();
    else { // gộp thay đổi cục bộ (thêm/sửa/xóa) từ mảng đang hiển thị vào bản đầy đủ
      const cur = new Map((D[k] || []).map(x => [x.id, x])), was = seen[k] || new Set();
      F[k] = F[k].filter(x => !(was.has(x.id) && !cur.has(x.id))).map(x => cur.get(x.id) || x);
      cur.forEach((x, id) => { if (!F[k].some(y => y.id === id)) F[k].push(x); });
    }
    D[k] = F[k].filter(x => scOK(k, x, sid, leg, own));
    seen[k] = new Set(D[k].map(x => x.id));
  });
  D.__sid = sid;
}
/* Gắn chủ cho mục danh mục mới (món ăn, môn học, thầy cô) = học sinh đang chọn */
const _upsertSC = upsert;
upsert = function (t, item) {
  const r = _upsertSC.apply(this, arguments);
  try {
    if (SC_CAT.includes(t) && item && item.id) { const sid = scSid(), leg = legacySid(), own = ownMap();
      if (sid && sid !== leg && !own[t + ':' + item.id]) { const s = (S.data.allStudents || []).find(x => x.id === sid); if (s) { const c = cfgOf(s); c.own = c.own || {}; c.own[t] = (c.own[t] || []).concat(item.id);
        const x = Object.assign({}, s, { note: withCfg(s.note, c) }); mut('saveStudent', { student: x }, () => { _upsertSC('students', x); }); } } }
  } catch (e) { }
  return r;
};
/* Học phí, tổng hợp: chỉ của học sinh đang chọn */
const _apiSC = api;
api = async function (a, p) {
  const sid = (p && p.studentId) || scSid();
  const r = await _apiSC(a, (a === 'bill' || a === 'summary') && sid ? Object.assign({}, p, { studentId: sid }) : p);
  try {
    if (r && r.ok && sid) {
      if (a === 'bill') { r.bills = (r.bills || []).filter(b => b.studentId === sid); const leg = legacySid(); r.school = (r.school || []).filter(b => b.studentId ? b.studentId === sid : sid === leg); }
      if (a === 'summary' && !r.scoped) { const mine = new Set(((S.data && S.data.__full && S.data.__full.courses) || (S.data || {}).courses || []).filter(c => HT.list(c.studentIds).includes(sid)).map(c => c.id));
        (r.months || []).forEach(m => { const all = m.fee; let mi = 0, fe = 0, at = 0; Object.keys(m.byCourse || {}).forEach(id => { if (!mine.has(id)) { delete m.byCourse[id]; return; } const b = m.byCourse[id]; mi += b.minutes; fe += b.fee; at += b.attended; });
          const k = all ? fe / all : 0; m.minutes = mi; m.attended = at; m.fee = fe; m.paid = Math.round(m.paid * k); m.due = fe - m.paid; m.absent = Math.round(m.absent * k); }); }
    }
  } catch (e) { }
  return r;
};
const _reloadSC = reload;
reload = async function () { const ok = await _reloadSC.apply(this, arguments); try { scopeData(); } catch (e) { } return ok; };
const _renderSC = render;
render = function () { try { if (S.data && S.data.__sid !== scSid()) { S.bill = S.sum = null; } scopeData(); } catch (e) { } return _renderSC.apply(this, arguments); };
