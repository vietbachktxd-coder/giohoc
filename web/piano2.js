/* GD TIỂU HỌC 2.37 — gắn tab 🎹 Piano vào thanh điều hướng */
'use strict';
TABS.splice(3, 0, ['piano', '🎹', 'Piano']);
FEATS.splice(3, 0, ['piano', '🎹 Học piano']);
const _applyPN = applyProg;
applyProg = function () { if (S.tab === 'piano') { SUBJ = ALL_SUBJ.filter(s => s.piano); return; } _applyPN(); };
const _endPlayPN = endPlay;
endPlay = function () { const t = S.tab; _endPlayPN.apply(this, arguments); if (t === 'piano') { try { applyProg(); vPiano(); } catch (e) { } } };
