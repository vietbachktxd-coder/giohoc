/* GD TIỂU HỌC 2.37 — 🎹 Tab Học piano: đàn piano cảm ứng 2 quãng tám (âm thanh tổng hợp bằng Web Audio),
   tập đàn theo bài hát (giai điệu thuộc phạm vi công cộng), bài học nhạc lí – đọc nốt khuông khóa Son, trò chơi âm nhạc, nhật ký luyện đàn. */
'use strict';
/* ---------- Âm thanh ---------- */
let PN_AC = null;
const NOTE_I = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const nFreq = n => { const m = n.match(/^([A-G]#?)(\d)$/); return 440 * Math.pow(2, (NOTE_I[m[1]] + (+m[2] + 1) * 12 - 69) / 12); };
function pnPlay(n, dur) {
  try { PN_AC = PN_AC || new (window.AudioContext || window.webkitAudioContext)(); if (PN_AC.state === 'suspended') PN_AC.resume();
    const ac = PN_AC, t = ac.currentTime, f = nFreq(n), d = dur || 1.6, out = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(Math.min(9000, f * 9), t); lp.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2), t + d);
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.32 * (window.PN_VEL || 1), t + .008); out.gain.exponentialRampToValueAtTime(.12 * (window.PN_VEL || 1), t + .25); out.gain.exponentialRampToValueAtTime(.0008, t + d);
    [[1, 'triangle', .9], [2, 'sine', .35], [3, 'sine', .12], [4, 'sine', .05]].forEach(([k, type, g]) => { const o = ac.createOscillator(), gg = ac.createGain(); o.type = type; o.frequency.value = f * k; o.detune.value = (k - 1) * 1.5; gg.gain.value = g; o.connect(gg); gg.connect(lp); o.start(t); o.stop(t + d + .05); });
    lp.connect(out); out.connect(ac.destination);
  } catch (e) { }
}
window.PN_GAMES = [['simon', '🧠', 'Nhắc lại giai điệu', 'Nghe và đàn lại', ['so', 'tc', 'cc']], ['earkb', '👂', 'Đoán nốt bằng tai', 'Nghe rồi chạm phím', ['so', 'tc', 'cc']]];
const pnSeq = (L, bpm) => { const b = 60 / (bpm || 100) * 1000; let t = 0; L.forEach(([n, d]) => { setTimeout(() => n !== 'R' && pnPlay(n, Math.max(.6, d * b / 1000 + .4)), t); t += d * b; }); return t; };
/* ---------- Tên nốt ---------- */
const SOLF = { C: 'Đô', D: 'Rê', E: 'Mi', F: 'Fa', G: 'Son', A: 'La', B: 'Si' };
const KEYCOL = { C: '#ef4444', D: '#f97316', E: '#eab308', F: '#22c55e', G: '#06b6d4', A: '#3b82f6', B: '#a855f7' };
const nName = (n, mode) => { const l = n[0], sh = n[1] === '#', fl = n[1] === 'b'; return mode === 'abc' ? l + (sh ? '♯' : fl ? '♭' : '') : SOLF[l] + (sh ? ' thăng' : fl ? ' giáng' : ''); };
const pnMode = () => LS.get('pnLbl', 'sol');
const WHITES = o => ['C', 'D', 'E', 'F', 'G', 'A', 'B'].map(l => l + o);
/* ---------- Bàn phím ---------- */
function kbHtml(oct, opt) {
  opt = opt || {}; let W = [];
  if (opt.full) { W = ['A0', 'B0']; for (let o = 1; o <= 7; o++) WHITES(o).forEach(n => W.push(n)); W.push('C8'); }
  else { oct.forEach(o => WHITES(o).forEach(n => W.push(n))); if (opt.topC) W.push('C' + (oct[oct.length - 1] + 1)); }
  const lbl = opt.label || pnMode(), col = opt.color;
  return `<div class="pkb ${opt.full ? 'full' : ''}" ${opt.id ? `id="${opt.id}"` : ''}>${W.map((n, i) => { const l = n[0], blk = ['C', 'D', 'F', 'G', 'A'].includes(l) && i < W.length - 1 ? l + '#' + n.slice(1) : '', mid = n === 'C4';
    return `<div class="pw ${mid ? 'mid' : ''}" data-n="${n}" style="${col ? `--kc:${KEYCOL[l]}` : ''}">${mid ? '<em>Đô giữa</em>' : ''}${opt.full && l === 'C' ? `<u>C${n.slice(-1)}</u>` : ''}${lbl !== 'off' ? `<span>${nName(n, lbl)}</span>` : ''}${blk ? `<div class="pb" data-n="${blk}"></div>` : ''}</div>`; }).join('')}</div>`;
}
/* Bàn phím theo lựa chọn: 2 quãng tám hoặc đủ 88 phím như đàn thật */
const kbUser = (id, color) => kbHtml([4, 5], { color, id, topC: true, full: LS.get('pnKb', '2') === '88' });
const kbScroll = (root, n) => { try { const k = root.querySelector(`[data-n="${n || 'C4'}"]`), w = root.closest('.pkwrap'); if (k && w) { const kk = k.classList.contains('pb') ? k.parentElement : k; w.scrollLeft = kk.offsetLeft - w.clientWidth / 2 + kk.offsetWidth / 2; } } catch (e) { } };
function kbBind(root, on) {
  root._on = on;
  const press = (k, e) => { if (!k) return; e.preventDefault(); e.stopPropagation(); const n = k.dataset.n; pnPlay(n); k.classList.add('dn'); setTimeout(() => k.classList.remove('dn'), 180); pnTick(); on && on(n, k); };
  root.querySelectorAll('.pw,.pb').forEach(k => k.addEventListener('pointerdown', e => press(e.target.closest('.pb') || e.target.closest('.pw'), e)));
}
/* ---------- Khuông nhạc khóa Son ---------- */
const DIA = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const dIdx = n => DIA.indexOf(n[0]) + (+n.slice(-1) - 4) * 7;   // C4 = 0
function staffSvg(notes, kind, clef, ks) {
  /* clef 'F' = khóa Fa; ks = số dấu hóa ở bộ khóa (+ thăng, − giáng); nốt có # vẽ dấu thăng, 'b' cuối tên (Bb4) vẽ dấu giáng */
  const F = clef === 'F', ref = F ? dIdx('G2') : 2, kN = Math.abs(ks || 0), kx = kN ? 30 + kN * 9 : 0;
  const W = 70 + kx + notes.length * 46, sp = 10, bot = 80, line = k => bot - k * sp * 2, yOf = di => bot - (di - ref) * sp;
  let s = `<svg viewBox="0 0 ${W} 120" class="stf" style="width:${Math.min(330, W * 1.6)}px;max-width:100%;height:auto;overflow:visible">`;
  for (let k = 0; k < 5; k++) s += `<line x1="6" x2="${W - 6}" y1="${line(k)}" y2="${line(k)}" stroke="#334155" stroke-width="1.2"/>`;
  s += F ? `<text x="8" y="${bot - 22}" font-size="44" font-family="serif" fill="#334155">𝄢</text>` : `<text x="8" y="${bot + 6}" font-size="66" font-family="serif" fill="#334155">𝄞</text>`;
  if (kN) { const SH = F ? ['F3', 'C3', 'G3', 'D3', 'A2', 'E3', 'B2'] : ['F5', 'C5', 'G5', 'D5', 'A4', 'E5', 'B4'], FL = F ? ['B2', 'E3', 'A2', 'D3', 'G2', 'C3', 'F2'] : ['B4', 'E5', 'A4', 'D5', 'G4', 'C5', 'F4'];
    (ks > 0 ? SH : FL).slice(0, kN).forEach((n, k) => { s += `<text x="${44 + k * 9}" y="${yOf(dIdx(n)) + (ks > 0 ? 6 : 4)}" font-size="${ks > 0 ? 20 : 22}" fill="#0f172a">${ks > 0 ? '♯' : '♭'}</text>`; }); }
  notes.forEach((n0, i) => { const fl = /^[A-G]b\d$/.test(n0), n = fl ? n0[0] + n0.slice(-1) : n0, x = 66 + kx + i * 46, di = dIdx(n), y = yOf(di), kd = kind || 'q', rel = di - ref;
    if (n0.includes('#')) s += `<text x="${x - 26}" y="${y + 6}" font-size="20" fill="#0f172a">♯</text>`; if (fl) s += `<text x="${x - 24}" y="${y + 4}" font-size="22" fill="#0f172a">♭</text>`;
    if (rel <= -2) for (let d = -2; d >= rel; d -= 2) s += `<line x1="${x - 13}" x2="${x + 13}" y1="${yOf(ref + d)}" y2="${yOf(ref + d)}" stroke="#334155" stroke-width="1.2"/>`;
    if (rel >= 10) for (let d = 10; d <= rel; d += 2) s += `<line x1="${x - 13}" x2="${x + 13}" y1="${yOf(ref + d)}" y2="${yOf(ref + d)}" stroke="#334155" stroke-width="1.2"/>`;
    const fill = kd === 'w' || kd === 'h' ? 'none' : '#0f172a';
    s += `<ellipse cx="${x}" cy="${y}" rx="8.5" ry="6.2" transform="rotate(-20 ${x} ${y})" fill="${fill}" stroke="#0f172a" stroke-width="2.2"/>`;
    if (kd !== 'w') { const up = rel < 4, sx = up ? x + 7.6 : x - 7.6, y2 = up ? y - 34 : y + 34; s += `<line x1="${sx}" x2="${sx}" y1="${y}" y2="${y2}" stroke="#0f172a" stroke-width="2"/>`;
      if (kd === 'e') s += `<path d="M${sx} ${y2} q 12 ${up ? 10 : -10} 6 ${up ? 26 : -26}" stroke="#0f172a" stroke-width="2.4" fill="none"/>`; } });
  return s + '</svg>';
}
const pnChord = (L, d) => L.forEach(n => pnPlay(n, d || 2));
/* ---------- Câu hỏi bài học ---------- */
const nOpts = (right, pool, mode) => { const rn = nName(right, mode), oth = [...new Set(pool.map(x => nName(x, mode)))].filter(x => x !== rn), o = shuf([rn, ...shuf(oth).slice(0, Math.min(3, vN() - 1))]); return { o, a: o.indexOf(rn) }; };
const qKey = (pool) => () => { const n = pick(pool), mode = pnMode() === 'abc' ? 'abc' : 'sol';
  return Object.assign({ t: 'Phím được tô màu là nốt gì?', big: kbHtml([4], { label: 'off' }).replace(`data-n="${n}"`, `data-n="${n}" data-hi="1"`) + `<div data-pn="${n}"></div>` }, nOpts(n, pool, mode)); };
const qEar = (pool) => () => { const n = pick(pool); return Object.assign({ t: '🔊 Nghe và chọn nốt vừa đàn', big: `<button class="btn o pnr" data-pn="${n}" data-rep="1">🔊 Nghe lại</button>` }, nOpts(n, pool, pnMode() === 'abc' ? 'abc' : 'sol')); };
const qStaff = (pool) => () => { const n = pick(pool), mode = pnMode() === 'abc' ? 'abc' : 'sol'; return Object.assign({ t: 'Nốt trên khuông nhạc là nốt gì?', big: staffSvg([n]) + `<div data-pn="${n}"></div>` }, nOpts(n, pool, mode)); };
const qName = () => { const l = pick(DIA), k = rnd(2), right = k ? SOLF[l] : l, pool = k ? Object.values(SOLF) : DIA, o = shuf([right, ...shuf(pool.filter(x => x !== right)).slice(0, 3)]);
  return { t: k ? `Nốt ${l} (chữ cái) gọi là gì?` : `Nốt ${SOLF[l]} viết bằng chữ cái nào?`, o, a: o.indexOf(right) }; };
const qDur = () => { const T = [['w', 'Nốt tròn', '4 phách'], ['h', 'Nốt trắng', '2 phách'], ['q', 'Nốt đen', '1 phách'], ['e', 'Nốt móc đơn', '½ phách']], x = pick(T), k = rnd(2), o = shuf(T.map(z => k ? z[2] : z[1]));
  return { t: k ? `${x[1]} ngân dài mấy phách?` : 'Đây là hình nốt gì?', big: staffSvg(['B4'], x[0]), o, a: o.indexOf(k ? x[2] : x[1]) }; };
const qHigh = () => { let a = pick(WHITES(4).concat(WHITES(5))), b = pick(WHITES(4).concat(WHITES(5))); while (b === a) b = pick(WHITES(4)); const hi = nFreq(b) > nFreq(a);
  return { t: '🔊 Nghe 2 nốt: nốt thứ hai cao hơn hay thấp hơn nốt thứ nhất?', big: `<button class="btn o pnr" data-seq="${a},${b}" data-rep="1">🔊 Nghe lại</button>`, o: ['Cao hơn ⬆️', 'Thấp hơn ⬇️'], a: hi ? 0 : 1 }; };
const qInt = () => { const a = rnd(5), b = a + 1 + rnd(3), n = b - a + 1, nm = ['', 'đồng âm', 'quãng 2', 'quãng 3', 'quãng 4', 'quãng 5', 'quãng 6', 'quãng 7', 'quãng 8'], right = nm[n], o = shuf([right, ...shuf(nm.slice(2).filter(x => x !== right)).slice(0, 3)]);
  return { t: `Từ ${SOLF[DIA[a]]} lên ${SOLF[DIA[b]]} là quãng mấy?`, big: staffSvg([DIA[a] + '4', DIA[b] + '4']), o, a: o.indexOf(right) }; };
const PB = {
  black: [['Phím đen trên đàn piano xếp thành từng nhóm mấy phím?', ['Nhóm 2 phím và nhóm 3 phím', 'Nhóm 4 phím', 'Từng phím rời', 'Nhóm 5 phím']], ['Phím Đô (C) nằm ở đâu?', ['Bên trái nhóm 2 phím đen', 'Bên phải nhóm 3 phím đen', 'Giữa 2 phím đen', 'Trên phím đen']], ['Phím Fa (F) nằm ở đâu?', ['Bên trái nhóm 3 phím đen', 'Bên trái nhóm 2 phím đen', 'Giữa nhóm 2 phím đen', 'Cuối đàn']], ['Đô giữa (C4) nằm ở…', ['khoảng giữa bàn phím, trước mặt người ngồi đàn', 'đầu bên trái', 'đầu bên phải', 'trên nắp đàn']], ['Một quãng tám có mấy phím trắng?', ['7 phím trắng (Đô đến Si)', '5 phím', '8 phím', '12 phím']]],
  finger: [['Ngón cái được đánh số mấy?', ['Ngón 1', 'Ngón 5', 'Ngón 3', 'Ngón 2']], ['Ngón út được đánh số mấy?', ['Ngón 5', 'Ngón 1', 'Ngón 4', 'Ngón 3']], ['Tay phải ở thế bấm Đô, ngón 3 đặt lên nốt…', ['Mi', 'Rê', 'Fa', 'Son']], ['Khi đàn, bàn tay nên…', ['cong tròn như ôm quả bóng nhỏ', 'duỗi thẳng cứng', 'nắm chặt', 'đặt phẳng trên phím']], ['Ngồi đàn đúng là…', ['lưng thẳng, khuỷu tay ngang phím đàn', 'cúi sát phím', 'ngồi lệch sang trái', 'gác chân lên ghế']], ['Gam Đô trưởng gồm các nốt…', ['Đô Rê Mi Fa Son La Si Đô', 'Đô Mi Son', 'Rê Fa La', 'chỉ phím đen']]],
  rhythm: [['Nhịp 4/4 có mấy phách trong một ô nhịp?', ['4 phách', '3 phách', '2 phách', '8 phách']], ['Nhịp 3/4 thường dùng cho điệu…', ['Valse (van-xơ)', 'Hành khúc', 'Rock', 'Rap']], ['Hai nốt móc đơn bằng mấy nốt đen?', ['1 nốt đen', '2 nốt đen', '½ nốt đen', '4 nốt đen']], ['Nốt trắng bằng mấy nốt đen?', ['2 nốt đen', '4 nốt đen', '1 nốt đen', '3 nốt đen']], ['Dấu lặng dùng để…', ['nghỉ, không đàn trong thời gian đó', 'đàn to hơn', 'đàn nhanh', 'lặp lại bài']], ['Vạch nhịp dùng để…', ['chia bản nhạc thành các ô nhịp', 'trang trí', 'đánh dấu kết thúc bài', 'ghi tên bài']]],
  sign: [['Dấu thăng (♯) làm nốt nhạc…', ['cao lên nửa cung', 'thấp xuống nửa cung', 'dài gấp đôi', 'ngắt ngay']], ['Dấu giáng (♭) làm nốt nhạc…', ['thấp xuống nửa cung', 'cao lên nửa cung', 'to hơn', 'nhỏ hơn']], ['Khóa Son (𝄞) thường dùng cho tay…', ['phải (giọng cao)', 'trái (giọng trầm)', 'cả hai chân', 'không tay nào']], ['Kí hiệu f (forte) nghĩa là…', ['đàn to, mạnh', 'đàn nhỏ, nhẹ', 'đàn nhanh', 'đàn chậm']], ['Kí hiệu p (piano) nghĩa là…', ['đàn nhỏ, nhẹ', 'đàn to', 'tạm dừng', 'lặp lại']], ['Dấu nhắc lại (‖: :‖) có nghĩa…', ['đàn lại đoạn nhạc đó một lần nữa', 'kết thúc bài', 'bỏ qua đoạn đó', 'đàn to hơn']]],
  chord: [['Hợp âm Đô trưởng (C) gồm các nốt…', ['Đô – Mi – Son', 'Đô – Rê – Mi', 'Rê – Fa – La', 'Son – Si – Rê']], ['Hợp âm Son trưởng (G) gồm…', ['Son – Si – Rê', 'Son – La – Si', 'Fa – La – Đô', 'Đô – Mi – Son']], ['Hợp âm Fa trưởng (F) gồm…', ['Fa – La – Đô', 'Fa – Son – La', 'Mi – Son – Si', 'Rê – Fa – La']], ['Hợp âm ba gồm mấy nốt?', ['3 nốt', '2 nốt', '4 nốt', '5 nốt']], ['Từ Đô lên Mi là quãng…', ['quãng 3', 'quãng 2', 'quãng 4', 'quãng 5']]]
};
SUBJ.push(
  { id: 'pn1', piano: 1, name: 'Piano 1 · Làm quen bàn phím', ic: '🎹', col: '#ec4899', units: [['#1', 'Làm quen đàn piano'],
    ['pa0', 'Tên các nốt: Đô Rê Mi Fa Son La Si', qName, '🔤'], ['pa1', 'Phím đen & tìm phím Đô, Fa', bankQ(PB.black), '⬛'], ['pa2', 'Phím tô màu là nốt gì? (Đô – Mi)', qKey(['C4', 'D4', 'E4']), '🎹'],
    ['pa3', 'Phím tô màu là nốt gì? (Đô – Si)', qKey(WHITES(4)), '🎹'], ['pa4', 'Nghe & chọn nốt (Đô Rê Mi)', qEar(['C4', 'D4', 'E4']), '👂'], ['pa5', 'Tư thế ngồi & số ngón tay', bankQ(PB.finger), '✋']] },
  { id: 'pn2', piano: 1, name: 'Piano 2 · Đọc nốt nhạc', ic: '🎼', col: '#7c3aed', units: [['#1', 'Khuông nhạc khóa Son'],
    ['pb0', 'Đọc nốt Đô – Son trên khuông', qStaff(['C4', 'D4', 'E4', 'F4', 'G4']), '🎼'], ['pb1', 'Đọc nốt Đô – Đô cao', qStaff(WHITES(4).concat(['C5'])), '🎵'], ['pb2', 'Đọc nốt cao (Rê – La quãng 5)', qStaff(['D5', 'E5', 'F5', 'G5', 'A5']), '🎶'],
    ['pb3', 'Hình nốt & trường độ', qDur, '⏱️'], ['pb4', 'Nhịp, phách, dấu lặng', bankQ(PB.rhythm), '🥁'], ['pb5', 'Kí hiệu âm nhạc', bankQ(PB.sign), '♯']] },
  { id: 'pn3', piano: 1, name: 'Piano 3 · Nghe & nhạc lí', ic: '🎻', col: '#0891b2', units: [['#1', 'Luyện tai & nhạc lí'],
    ['pc0', 'Nghe: cao hơn hay thấp hơn?', qHigh, '⬆️'], ['pc1', 'Nghe & chọn nốt (Đô – Son)', qEar(['C4', 'D4', 'E4', 'F4', 'G4']), '👂'], ['pc2', 'Nghe & chọn nốt (cả quãng tám)', qEar(WHITES(4)), '🎧'],
    ['pc3', 'Quãng giữa hai nốt', qInt, '↕️'], ['pc4', 'Hợp âm cơ bản C, F, G', bankQ(PB.chord), '🎸']] }
);
buildUnits();
Object.assign(SRC, { pn1: 'Kiến thức piano cơ bản cho trẻ (bàn phím, tên nốt, thế tay) — câu hỏi tự biên soạn.', pn2: 'Nhạc lí cơ bản: khuông nhạc khóa Son, trường độ, nhịp, kí hiệu — câu hỏi tự biên soạn.', pn3: 'Luyện tai, quãng, hợp âm ba cơ bản — câu hỏi tự biên soạn.' });
/* Tự đàn nốt khi câu hỏi hiện ra; nút Nghe lại */
new MutationObserver(() => { const b = $('#play'); if (!b) return;
  b.querySelectorAll('[data-pn]:not([data-done]),[data-seq]:not([data-done]),[data-chord]:not([data-done])').forEach(e => { e.dataset.done = 1;
    const go = () => e.dataset.chord ? pnChord(e.dataset.chord.split(',')) : e.dataset.seq ? pnSeq(e.dataset.seq.split(',').map(n => [n, 1.2]), 80) : pnPlay(e.dataset.pn); setTimeout(go, 350); if (e.dataset.rep) e.onclick = go; }); })
  .observe(document.body, { childList: true, subtree: true });
/* ---------- Bài hát (giai điệu phạm vi công cộng) ---------- */
const S_ = s => s.trim().split(/\s+/).map(t => { const [n, d] = t.split(':'); return [n, d ? +d : 1]; });
const SONGS = [
  ['twinkle', '⭐', 'Kìa ngôi sao nhỏ (Twinkle Twinkle)', 0, S_('C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2')],
  ['mary', '🐑', 'Cô bé có chú cừu non (Mary Had a Little Lamb)', 0, S_('E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 G4 G4:2 E4 D4 C4 D4 E4 E4 E4 E4 D4 D4 E4 D4 C4:4')],
  ['jacques', '🔔', 'Anh Jacques ơi (Frère Jacques)', 1, S_('C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 G4:.5 A4:.5 G4:.5 F4:.5 E4 C4 C4 G4 C4:2 C4 G4 C4:2')],
  ['ode', '🎻', 'Khúc ca vui (Ode to Joy – Beethoven)', 1, S_('E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:.5 C4:2')],
  ['bday', '🎂', 'Chúc mừng sinh nhật (Happy Birthday)', 1, S_('G4:.75 G4:.25 A4 G4 C5 B4:2 G4:.75 G4:.25 A4 G4 D5 C5:2 G4:.75 G4:.25 G5 E5 C5 B4 A4:2 F5:.75 F5:.25 E5 C5 D5 C5:2')],
  ['jingle', '🛷', 'Tiếng chuông ngân (Jingle Bells)', 1, S_('E4 E4 E4:2 E4 E4 E4:2 E4 G4 C4:1.5 D4:.5 E4:4 F4 F4 F4:1.5 F4:.5 F4 E4 E4 E4:.5 E4:.5 E4 D4 D4 E4 D4:2 G4:2')],
  ['london', '🌉', 'Cầu London (London Bridge)', 2, S_('G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4 E4 F4:2 E4 F4 G4:2 G4:1.5 A4:.5 G4 F4 E4 F4 G4:2 D4:2 G4 E4 C4:2')],
  ['scale', '🪜', 'Gam Đô trưởng lên – xuống', 0, S_('C4 D4 E4 F4 G4 A4 B4 C5:2 C5 B4 A4 G4 F4 E4 D4 C4:2')]
];
function songPlay(id) {
  const sg = SONGS.find(x => x[0] === id), L = sg[4].filter(x => x[0] !== 'R'); let i = 0, miss = 0;
  gOpen(sg[1] + ' ' + sg[2], `<div class="srow" id="sRow"></div><div class="pkwrap">${kbUser('sKb', true)}</div>
    <div class="row gap" style="justify-content:center;margin-top:10px"><button class="btn o s" id="sDemo">▶ Nghe mẫu</button><button class="btn o s" id="sRe">↺ Tập lại</button></div><p class="mu c sm">Bấm đúng phím đang nhấp nháy. Mỗi màu là một nốt.</p>`, el => {
    const row = el.querySelector('#sRow'), kb = el.querySelector('#sKb');
    const draw = () => { row.innerHTML = L.map((x, k) => `<span class="${k < i ? 'ok' : k === i ? 'cur' : ''}" style="--kc:${KEYCOL[x[0][0]]}">${nName(x[0], pnMode() === 'abc' ? 'abc' : 'sol')}</span>`).join('');
      const c = row.querySelector('.cur'); if (c) c.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
      kb.querySelectorAll('.hint').forEach(k => k.classList.remove('hint')); if (i < L.length) { const k = kb.querySelector(`[data-n="${L[i][0]}"]`); k && k.classList.add('hint'); if (kb.classList.contains('full')) kbScroll(kb, L[i][0]); } };
    kb._expect = () => i < L.length ? L[i][0] : '';
    draw();
    kbBind(kb, n => { if (i >= L.length) return; if (n === L[i][0]) { i++; draw(); if (i >= L.length) setTimeout(() => { pnLogAdd(2); gEnd('song_' + id, miss, (a, b) => a < b, `Con đàn xong bài! Bấm nhầm ${miss} lần`); }, 600); } else { miss++; kb.querySelector(`[data-n="${n}"]`).classList.add('bad'); setTimeout(() => kb.querySelectorAll('.bad').forEach(k => k.classList.remove('bad')), 300); } });
    el.querySelector('#sDemo').onclick = () => { const t0 = Date.now(), b = 60 / 100 * 1000; let t = 0; sg[4].forEach(([n, d]) => { setTimeout(() => { if (n === 'R') return; pnPlay(n); const k = kb.querySelector(`[data-n="${n}"]`); if (k) { k.classList.add('dn'); setTimeout(() => k.classList.remove('dn'), Math.min(400, d * b)); } }, t); t += d * b; }); };
    el.querySelector('#sRe').onclick = () => { i = 0; miss = 0; draw(); };
  });
}
SONGS.forEach(s => { GFN['song_' + s[0]] = () => songPlay(s[0]); });
/* ---------- Trò chơi âm nhạc ---------- */
function gSimon() {
  const pool = gLv() <= 1 ? ['C4', 'D4', 'E4', 'F4', 'G4'] : WHITES(4); let seq = [], i = 0, lock = true;
  gOpen('🧠 Nhắc lại giai điệu', `<p class="c" id="smT">Nghe rồi đàn lại đúng thứ tự!</p><div class="pkwrap">${kbHtml([4], { color: true, id: 'smKb' })}</div><button class="btn p w" id="smGo" style="margin-top:10px">▶ Bắt đầu</button>`, el => {
    const kb = el.querySelector('#smKb'), T = el.querySelector('#smT');
    const playSeq = () => { lock = true; T.textContent = `🔊 Nghe ${seq.length} nốt…`; seq.forEach((n, k) => setTimeout(() => { pnPlay(n); const e = kb.querySelector(`[data-n="${n}"]`); e.classList.add('dn'); setTimeout(() => e.classList.remove('dn'), 350); if (k === seq.length - 1) setTimeout(() => { lock = false; i = 0; T.textContent = '🎹 Đến lượt con!'; }, 500); }, 650 * k + 400)); };
    const next = () => { seq.push(pick(pool)); playSeq(); };
    el.querySelector('#smGo').onclick = e => { e.target.remove(); seq = []; next(); };
    kb._expect = () => lock ? '' : seq[i] || ''; kbBind(kb, n => { if (lock) return; if (n === seq[i]) { i++; if (i === seq.length) { lock = true; T.textContent = '✅ Đúng rồi!'; beep(true); setTimeout(next, 900); } } else { lock = true; beep(false); setTimeout(() => gEnd('simon', seq.length - 1, (a, b) => a > b, `Con nhớ được ${seq.length - 1} nốt liên tiếp`), 500); } });
  });
}
function gEarKb() {
  const pool = gLv() === 0 ? ['C4', 'E4', 'G4'] : gLv() === 1 ? ['C4', 'D4', 'E4', 'F4', 'G4'] : WHITES(4); let r = 0, ok = 0, cur = ''; const N = 8;
  gOpen('👂 Đoán nốt bằng tai', `<p class="c" id="eaT"></p><div class="row gap" style="justify-content:center;margin-bottom:8px"><button class="btn o s" id="eaR">🔊 Nghe lại</button></div><div class="pkwrap">${kbHtml([4], { color: true, id: 'eaKb' })}</div>`, el => {
    const kb = el.querySelector('#eaKb'), T = el.querySelector('#eaT');
    const nx = () => { if (r >= N) return gEnd('earkb', ok, (a, b) => a > b, `Đoán đúng ${ok}/${N} nốt`); cur = pick(pool); T.textContent = `Câu ${r + 1}/${N}: nốt vừa đàn là phím nào?`; setTimeout(() => pnPlay(cur), 400); };
    el.querySelector('#eaR').onclick = () => pnPlay(cur);
    kb._expect = () => cur; kbBind(kb, n => { if (!cur) return; const y = n === cur; if (y) ok++; T.textContent = y ? '✅ Đúng rồi!' : `❌ Đó là ${nName(cur)}`; const e = kb.querySelector(`[data-n="${cur}"]`); e.classList.add('hint'); setTimeout(() => e.classList.remove('hint'), 800); cur = ''; r++; setTimeout(nx, 1100); });
    nx();
  });
}
Object.assign(GFN, { simon: gSimon, earkb: gEarKb });
/* ---------- Nhật ký luyện đàn ---------- */
const pnKey = () => 'pnLog_' + curSid();
let pnLastTick = 0;
function pnLogAdd(min) { const L = LS.get(pnKey(), {}); L[today()] = +((+L[today()] || 0) + min).toFixed(1); LS.set(pnKey(), L); }
function pnTick() { const n = Date.now(); if (n - pnLastTick > 5000 && pnLastTick) { /* nghỉ quá 5s: không tính */ } else if (pnLastTick) { const L = LS.get(pnKey(), {}); L[today()] = +((+L[today()] || 0) + (n - pnLastTick) / 60000).toFixed(2); LS.set(pnKey(), L); } pnLastTick = n; }
function pnStats() { const L = LS.get(pnKey(), {}), d = new Date(), days = []; for (let k = 6; k >= 0; k--) { const x = new Date(d); x.setDate(d.getDate() - k); const s = `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; days.push([s, +L[s] || 0, ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][x.getDay()]]); }
  let streak = 0; for (let k = 6; k >= 0 && days[k][1] >= 1; k--) streak++; return { days, today: days[6][1], week: days.reduce((a, b) => a + b[1], 0), streak }; }
/* ---------- Giao diện tab ---------- */
function vPiano() {
  const v = $('#v'); if (!v) return; S.tab = 'piano';
  const st = statOf(curSid()), plv = LS.get('pnLv_' + curSid(), /^mn/.test(progOf(curStu()) || '') ? 'be' : 'so'), PS = SUBJ.filter(s => s.piano && (s.plv || 'so') === plv), ps = pnStats(), lv = gLv(), lbl = pnMode(), LVN = { be: 'Bé mầm non', so: 'Sơ cấp', tc: 'Trung cấp', cc: 'Cao cấp' };
  v.innerHTML = `<div class="kban" id="kban">🎹 HỌC PIANO<small>${LVN[plv]} · Đàn · Bài hát · Đọc nốt · Luyện tai</small></div>
    <div class="card"><b>🎓 Chương trình</b><div class="plv">${[['be', '🐣', 'Bé mầm non', 'Màu, cao – thấp, con vật'], ['so', '🌱', 'Sơ cấp', 'Làm quen, đọc nốt khóa Son'], ['tc', '🌿', 'Trung cấp', 'Khóa Fa, gam, quãng, hợp âm'], ['cc', '🌳', 'Cao cấp', 'Hòa âm, hợp âm 7, tác phẩm cổ điển']].map(x => `<button data-plv="${x[0]}" class="${plv === x[0] ? 'on' : ''}"><span>${x[1]}</span><b>${x[2]}</b><small>${x[3]}</small></button>`).join('')}</div></div>
    <div class="card pcard"><div class="row" style="justify-content:space-between;align-items:center"><b>🎹 Đàn piano</b><div class="seg sm">${[['sol', 'Đô Rê Mi'], ['abc', 'C D E'], ['off', 'Ẩn tên']].map(x => `<button data-lb="${x[0]}" class="${lbl === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div></div>
      <div class="pkwrap">${kbUser('mainKb', lv <= 1)}</div><p class="mu sm c" style="margin:6px 0 0">Chạm phím để đàn · trượt ngang để xem thêm phím</p></div>
    <div class="card"><b>🎵 ${plv === 'so' ? 'Tập đàn theo bài hát' : 'Bài đàn ' + LVN[plv].toLowerCase() + ' (tác phẩm cổ điển)'}</b><div class="slist" style="margin-top:8px">${SONGS.filter(s => plv === 'so' ? typeof s[3] === 'number' && s[3] <= Math.max(1, lv) : s[3] === plv).map(s => { const r = LS.get(gKey('song_' + s[0]), null);
      return `<button data-song="${s[0]}"><span class="ic">${s[1]}</span><span class="f" style="text-align:left"><b>${h(s[2])}</b><div class="mu sm">${s[4].length} nốt${r !== null ? ` · tốt nhất: nhầm ${r} lần` : ''}</div></span>▶</button>`; }).join('')}</div></div>
    <div class="card"><b>🎼 Bài học piano · ${LVN[plv]}</b><div class="sgrid" style="margin-top:8px">${PS.map(s => { const RU = realU(s), dn = RU.filter(u => (st.best[u[0]] || {}).stars >= 2).length;
      return `<button class="sj" data-sj="${s.id}" style="--c:${s.col};background:${s.col}"><span class="ic">${s.ic}</span><b>${h(s.name)}</b><small>${dn}/${RU.length} bài</small></button>`; }).join('')}</div></div>
    <div class="card"><b>🎮 Trò chơi âm nhạc</b><div class="ggrid" style="margin-top:8px">${(window.PN_GAMES || []).filter(g => g[4].includes(plv)).map(g => `<button class="gm" data-g="${g[0]}"><span class="ic">${g[1]}</span><b>${g[2]}</b><small>${g[3]}</small></button>`).join('')}</div></div>
    <div class="card"><div class="row" style="justify-content:space-between"><b>⏱ Nhật ký luyện đàn</b><span class="mu sm">${ps.streak ? '🔥 ' + ps.streak + ' ngày liền' : ''}</span></div>
      <div class="pnbars">${ps.days.map(d => `<div><i style="height:${Math.min(100, d[1] / 20 * 100)}%"></i><span>${d[2]}</span><b>${Math.round(d[1])}′</b></div>`).join('')}</div>
      <p class="sm c">Hôm nay: <b>${Math.round(ps.today)} phút</b> · 7 ngày: <b>${Math.round(ps.week)} phút</b> · Mục tiêu mỗi ngày: 15 phút ${ps.today >= 15 ? '✅' : ''}</p>
      <p class="mu sm c">App tự tính thời gian khi con đàn trên phím và tập bài hát.</p></div>`;
  kbBind($('#mainKb'));
  v.querySelectorAll('[data-lb]').forEach(b => b.onclick = () => { LS.set('pnLbl', b.dataset.lb); vPiano(); });
  v.querySelectorAll('[data-plv]').forEach(b => b.onclick = () => { LS.set('pnLv_' + curSid(), b.dataset.plv); vPiano(); });
  v.querySelectorAll('[data-song]').forEach(b => b.onclick = () => songPlay(b.dataset.song));
  v.querySelectorAll('[data-g]').forEach(b => b.onclick = () => GFN[b.dataset.g]());
  v.querySelectorAll('[data-sj]').forEach(b => b.onclick = () => subjView(b.dataset.sj));
}
