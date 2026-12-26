/* GD TIỂU HỌC 2.51 — Đồng bộ kỷ lục & sao (Piano, Đọc nốt nhanh, Thử thách 60 giây, mục tiêu) qua máy chủ
   để điện thoại và máy tính bảng thấy như nhau. Lưu gọn trong cấu hình học sinh; số lấy giá trị lớn nhất. */
'use strict';
const SY = {
  re: sid => new RegExp('^gh_(pnStar|pnRush|fast|pnGoal|pnLv)_' + sid.replace(/[^\w-]/g, '') + '(_.*)?$'),
  local: sid => { const o = {}, re = SY.re(sid); for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (re.test(k)) { try { o[k.slice(3)] = JSON.parse(localStorage.getItem(k)); } catch (e) { } } } return o; },
  stu: sid => (S.data && (S.data.allStudents || S.data.students) || []).find(s => s.id === sid),
  can: () => S.me && S.me.role !== 'hs' && !S.demo,
  pull: sid => { const s = SY.stu(sid); if (!s) return; const c0 = cfgOf(s);
    /* Sổ tay câu sai: bản nào mới hơn thì dùng */ if (Array.isArray(c0.mist) && (+c0.mistAt || 0) > (+LS.get('mistAt_' + sid, 0) || 0)) { LS.set('mist_' + sid, c0.mist); LS.set('mistAt_' + sid, +c0.mistAt); }
    const r = c0.ls || {}; Object.keys(r).forEach(k => { const cur = LS.get(k, null), v = r[k];
    if (cur === null || (typeof v === 'number' && typeof cur === 'number' && v > cur)) LS.set(k, v); }); },
  tm: 0,
  push: () => { clearTimeout(SY.tm); SY.tm = setTimeout(() => { try { if (!SY.can()) return; const sid = curSid(), s = SY.stu(sid); if (!s) return; const c = cfgOf(s), loc = SY.local(sid), old = c.ls || {};
    const m = Object.assign({}, old); Object.keys(loc).forEach(k => { const a = loc[k], b = old[k]; m[k] = typeof a === 'number' && typeof b === 'number' ? Math.max(a, b) : a; });
    const la = +LS.get('mistAt_' + sid, 0) || 0, mistNew = la > (+c.mistAt || 0);
    if (mistNew) { c.mist = (LS.get('mist_' + sid, []) || []).filter(x => JSON.stringify(x).length < 700).slice(-30); c.mistAt = la; }
    if (JSON.stringify(m) === JSON.stringify(old) && !mistNew) return; c.ls = m; const x = Object.assign({}, s, { note: withCfg(s.note, c) }); mut('saveStudent', { student: x }, () => upsert('students', x)); } catch (e) { } }, 3000); }
};
{ let lastSid = ''; const _rs = render;
  render = function () { try { const sid = curSid(); if (sid && sid !== lastSid) { lastSid = sid; SY.pull(sid); } } catch (e) { } return _rs.apply(this, arguments); }; }
{ const _ep = endPlay; endPlay = function () { const r = _ep.apply(this, arguments); SY.push(); return r; }; }
{ const _cm = closeModal; closeModal = function () { const r = _cm.apply(this, arguments); SY.push(); return r; }; }
document.addEventListener('visibilitychange', () => { if (document.hidden) SY.push(); });
/* Ghi thời điểm sửa Sổ tay câu sai để biết bản nào mới hơn */
if (typeof FT !== 'undefined') { const _sm = FT.setMist; FT.setMist = (sid, L) => { _sm(sid, L); LS.set('mistAt_' + sid, Date.now()); }; }
