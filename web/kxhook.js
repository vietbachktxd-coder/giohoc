/* 2.44 — Thêm môn kỹ năng (STEM, Âm nhạc, Mĩ thuật, GDTC, TA giao tiếp) vào chương trình lớp 1–5 */
'use strict';
{ const _ps = progSubj; progSubj = function (p) { let r = _ps(p).filter(s => s && !s.kx); if (/^[1-5]$/.test(p)) { const add = ALL_SUBJ.filter(s => s.kx === p), i = r.findIndex(s => /^Ôn tập/.test(s.name || '')); r.splice(i < 0 ? r.length : i, 0, ...add); } return r; }; }
