/* GD TIỂU HỌC 2.41 — 🐣 Piano cho bé mầm non (Đức Anh): màu phím, cao – thấp, to – nhỏ, nhanh – chậm, đếm tiếng đàn,
   đàn con vật, tìm phím màu, bài hát 3–5 nốt; thêm bài luyện ngón Hanon & gam nâng cao cho trung – cao cấp. */
'use strict';
const COLVN = { C: ['đỏ', '🔴'], D: ['cam', '🟠'], E: ['vàng', '🟡'], F: ['xanh lá', '🟢'], G: ['xanh nước biển nhạt', '🩵'], A: ['xanh dương', '🔵'], B: ['tím', '🟣'] };
const ANI = { C: ['🐱', 'mèo'], D: ['🐶', 'chó'], E: ['🐥', 'gà con'], F: ['🐸', 'ếch'], G: ['🐷', 'lợn'], A: ['🐮', 'bò'], B: ['🐵', 'khỉ'] };
const pnVol = (v, f) => { const o = window.PN_VEL; window.PN_VEL = v; try { f(); } finally { window.PN_VEL = o; } };
const BE3 = ['C', 'E', 'G'], BE5 = ['C', 'D', 'E', 'F', 'G'];
const qBeCol = L => () => { const l = pick(L), x = COLVN[l], o = vOpts(L.map(z => [COLVN[z][1], COLVN[z][0], z]), [x[1], x[0], l], vN());
  return { t: 'Phím đang sáng màu gì?', big: kbHtml([4], { label: 'off', color: true }).replace(`data-n="${l}4"`, `data-n="${l}4" data-hi="1"`) + `<div data-pn="${l}4"></div>`, o: o.map(z => z[0] + ' ' + z[1]), a: o.findIndex(z => z[2] === l), long: true }; };
const qBeHigh = () => { const hi = rnd(2), n = hi ? pick(['C6', 'D6', 'E5']) : pick(['C3', 'D3', 'E3']);
  return { t: '🔊 Tiếng đàn này cao hay thấp?', big: `<button class="btn o pnr" data-pn="${n}" data-rep="1">🔊 Nghe lại</button>`, o: ['🐦 Cao (chim hót)', '🐘 Thấp (voi đi)'], a: hi ? 0 : 1, long: true }; };
const qBeLoud = () => { const loud = rnd(2), n = pick(['C4', 'E4', 'G4']), go = () => pnVol(loud ? 2.4 : .25, () => pnPlay(n));
  window.__beGo = go; return { t: '🔊 Tiếng đàn to hay nhỏ?', big: `<button class="btn o pnr" onclick="__beGo()">🔊 Nghe lại</button><img src="data:," onerror="setTimeout(__beGo,350)" style="display:none">`, o: ['🦁 To (sư tử gầm)', '🐭 Nhỏ (chuột kêu)'], a: loud ? 0 : 1, long: true }; };
const qBeFast = () => { const fast = rnd(2), L = ['C4', 'D4', 'E4', 'F4', 'G4'].map(n => [n, 1]), go = () => pnSeq(L, fast ? 300 : 60);
  window.__beGo2 = go; return { t: '🔊 Bản nhạc nhanh hay chậm?', big: `<button class="btn o pnr" onclick="__beGo2()">🔊 Nghe lại</button><img src="data:," onerror="setTimeout(__beGo2,350)" style="display:none">`, o: ['🐇 Nhanh (thỏ chạy)', '🐢 Chậm (rùa bò)'], a: fast ? 0 : 1, long: true }; };
const qBeCount = () => { const k = 1 + rnd(Math.min(4, vN() + 1)), seq = Array.from({ length: k }, () => 'C4');
  const o = shuf([k, ...shuf([1, 2, 3, 4, 5].filter(z => z !== k)).slice(0, Math.max(1, vN()))]); return { t: '🔊 Đàn kêu mấy tiếng?', big: `<button class="btn o pnr" data-seq="${seq.join(',')}" data-rep="1">🔊 Nghe lại</button>`, o: o.map(z => '🔔'.repeat(z) + ' ' + z), a: o.indexOf(k), long: true }; };
const qBeAni = () => { const l = pick(BE5), o = vOpts(BE5.map(z => [ANI[z][0], ANI[z][1], z]), [ANI[l][0], ANI[l][1], l], vN());
  return { t: 'Phím đang sáng là bạn nào?', big: kbHtml([4], { label: 'off', color: true }).replace(`data-n="${l}4"`, `data-n="${l}4" data-hi="1"`) + `<div class="beani">${BE5.map(z => `<span>${ANI[z][0]}</span>`).join('')}</div><div data-pn="${l}4"></div>`, o: o.map(z => z[0] + ' ' + z[1]), a: o.findIndex(z => z[2] === l), long: true }; };
const qBeDo = () => { const L = ['C4', 'D4', 'E4'], n = pick(L), sol = { C: 'Đô', D: 'Rê', E: 'Mi' }, o = shuf(['C', 'D', 'E']).slice(0, vN());
  if (!o.includes(n[0])) o[0] = n[0];
  return { t: `🔊 Nghe nốt rồi chọn: ${sol[n[0]]} ở đâu?`, big: `<button class="btn o pnr" data-pn="${n}" data-rep="1">🔊 Nghe lại</button>`, o: o.map(l => `${COLVN[l][1]} ${sol[l]}`), a: o.indexOf(n[0]), long: true }; };
const PBE = [['Khi đàn, bé ngồi thế nào?', ['🪑 Ngồi thẳng lưng, chân để yên', '🛏️ Nằm ra ghế', '🦘 Nhảy lên ghế']], ['Bé đàn bằng gì?', ['☝️ Đầu ngón tay cong cong', '✊ Nắm đấm đập phím', '🦶 Bằng chân']], ['Trước khi đàn, bé làm gì?', ['🧼 Rửa tay sạch', '🍫 Ăn kẹo dính tay', '💦 Đổ nước lên đàn']], ['Đàn xong bé làm gì?', ['🙏 Cảm ơn cô, cất gọn bản nhạc', '😠 Đập đàn', '🏃 Chạy đi luôn']]];
SUBJ.push({ id: 'pn0', piano: 1, plv: 'be', name: 'Piano cho bé · Nghe & chơi', ic: '🐣', col: '#f472b6', units: [['#1', 'Bé làm quen với đàn (2–3 lựa chọn)'],
  ['pz0', 'Phím màu gì? (đỏ – vàng – xanh)', qBeCol(BE3), '🌈'], ['pz1', 'Phím màu gì? (5 màu)', qBeCol(BE5), '🎨'], ['pz2', 'Phím là bạn con vật nào?', qBeAni, '🐱'], ['pz3', 'Tiếng đàn cao hay thấp?', qBeHigh, '🐦'],
  ['pz4', 'Tiếng đàn to hay nhỏ?', qBeLoud, '🦁'], ['pz5', 'Nhạc nhanh hay chậm?', qBeFast, '🐇'], ['pz6', 'Đàn kêu mấy tiếng?', qBeCount, '🔢'], ['pz7', 'Nghe Đô – Rê – Mi', qBeDo, '🎵'], ['pz8', 'Bé ngồi đàn ngoan', bankQ(PBE), '🪑']] });
buildUnits();
SRC.pn0 = 'Hoạt động âm nhạc cho trẻ mầm non (cảm thụ cao – thấp, to – nhỏ, nhanh – chậm, màu sắc) — tự biên soạn.';
/* ---------- Trò chơi cho bé ---------- */
function gBeFind() {
  let r = 0, ok = 0, cur = ''; const N = 8, L = gLv() === 0 ? BE3 : BE5;
  gOpen('🌈 Tìm phím màu', `<p class="c bebig" id="bfT"></p><div class="pkwrap">${kbHtml([4], { label: 'off', color: true, id: 'bfKb' })}</div>`, el => {
    const kb = el.querySelector('#bfKb'), T = el.querySelector('#bfT');
    const nx = () => { if (r >= N) return gEnd('befind', ok, (a, b) => a > b, `Bé tìm đúng ${ok}/${N} phím`); cur = pick(L); T.innerHTML = `${COLVN[cur][1]} Bé chạm phím màu <b>${COLVN[cur][0]}</b>`; say('Bé chạm vào phím màu ' + COLVN[cur][0]); };
    kb._expect = () => cur ? cur + '4' : '';
    kbBind(kb, n => { if (!cur) return; const y = n[0] === cur && n.length === 2; beep(y); if (y) { ok++; T.innerHTML = '🎉 Giỏi quá!'; } else T.innerHTML = '🙈 Chưa đúng rồi'; cur = ''; r++; setTimeout(nx, 1100); });
    setTimeout(nx, 400);
  });
}
function gBeZoo() {
  gOpen('🐾 Đàn con vật', `<p class="c bebig" id="bzT">Chạm phím để nghe bạn con vật hát!</p><div class="bezoo" id="bzA">🎹</div><div class="pkwrap">${kbHtml([4], { label: 'off', color: true, id: 'bzKb' })}</div>
    <div class="beani wide">${['C', 'D', 'E', 'F', 'G', 'A', 'B'].map(z => `<span>${ANI[z][0]}</span>`).join('')}</div><button class="btn p w" id="bzE" style="margin-top:10px">Xong rồi ✔</button>`, el => {
    let n0 = 0; const kb = el.querySelector('#bzKb');
    kbBind(kb, n => { const a = ANI[n[0]]; if (!a) return; n0++; const z = el.querySelector('#bzA'); z.textContent = a[0]; z.classList.remove('jump'); void z.offsetWidth; z.classList.add('jump'); el.querySelector('#bzT').textContent = `Bạn ${a[1]} hát nốt ${SOLF[n[0]]}!`; });
    el.querySelector('#bzE').onclick = () => gEnd('bezoo', n0, (a, b) => a > b, `Bé đã đàn ${n0} nốt cùng các bạn con vật`);
  });
}
function gBeEcho() {
  let r = 0, ok = 0, cur = ''; const N = 6, L = ['C4', 'E4', 'G4'];
  gOpen('🦜 Vẹt con bắt chước', `<p class="c bebig" id="beT">Nghe 1 nốt rồi đàn lại giống vẹt con nhé!</p><div class="pkwrap">${kbHtml([4], { label: 'off', color: true, id: 'beKb' })}</div>`, el => {
    const kb = el.querySelector('#beKb'), T = el.querySelector('#beT');
    const nx = () => { if (r >= N) return gEnd('beecho', ok, (a, b) => a > b, `Bé bắt chước đúng ${ok}/${N} lần`); cur = pick(L); T.textContent = '🦜 Nghe nhé…'; setTimeout(() => { pnPlay(cur); const k = kb.querySelector(`[data-n="${cur}"]`); k.classList.add('hint'); setTimeout(() => { k.classList.remove('hint'); T.textContent = '🎹 Đến lượt bé!'; }, 900); }, 400); };
    kb._expect = () => cur;
    kbBind(kb, n => { if (!cur) return; const y = n === cur; beep(y); T.textContent = y ? '🎉 Giống hệt luôn!' : '🙈 Thử lại lần sau nhé'; if (y) ok++; cur = ''; r++; setTimeout(nx, 1200); });
    nx();
  });
}
Object.assign(GFN, { befind: gBeFind, bezoo: gBeZoo, beecho: gBeEcho });
['gBeFind', 'gBeZoo', 'gBeEcho'].forEach(fn => { const o = window[fn]; window[fn] = function () { const r = o.apply(this, arguments); try { const g = $('#modal .gbox'); if (g && !g.querySelector('.micB')) { g.insertAdjacentHTML('afterbegin', `<div class="micbar" style="margin-bottom:6px">${micBtn()}${landBtn()}</div>`); bindMic(g); landUi(); } } catch (e) { } return r; }; });
Object.assign(GFN, { befind: () => gBeFind(), bezoo: () => gBeZoo(), beecho: () => gBeEcho() });
PN_GAMES.unshift(['bezoo', '🐾', 'Đàn con vật', 'Mỗi phím một bạn', ['be']], ['befind', '🌈', 'Tìm phím màu', 'Nghe màu, chạm phím', ['be']], ['beecho', '🦜', 'Vẹt con bắt chước', 'Nghe 1 nốt, đàn lại', ['be']]);
PN_GAMES.push(['simon', '🧠', 'Nhắc lại giai điệu', 'Nghe và đàn lại', ['be']]);
/* ---------- Bài hát cho bé (3–5 nốt) & bài luyện ngón nâng cao ---------- */
SONGS.push(
  ['be_dore', '🎵', 'Đô – Rê – Mi lên xuống', 'be', S_('C4 D4 E4:2 E4 D4 C4:2 C4 D4 E4 D4 C4:3')],
  ['be_buns', '🥐', 'Bánh nóng giòn (Hot Cross Buns)', 'be', S_('E4 D4 C4:2 E4 D4 C4:2 C4:.5 C4:.5 C4:.5 C4:.5 D4:.5 D4:.5 D4:.5 D4:.5 E4 D4 C4:2')],
  ['be_mua', '🌧️', 'Mưa rơi tí tách (bài tập Son – Mi)', 'be', S_('G4 E4 G4 E4 G4 G4 E4:2 G4 E4 G4 E4 C4 C4 C4:2')],
  ['be_sao', '⭐', 'Kìa ngôi sao nhỏ (câu đầu)', 'be', S_('C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2')],
  ['be_chuong', '🔔', 'Chuông ngân Đô – Mi – Son', 'be', S_('C4 E4 G4:2 G4 E4 C4:2 C4 E4 G4 E4 C4:3')],
  ['be_cuu', '🐑', 'Chú cừu non (câu đầu)', 'be', S_('E4 D4 C4 D4 E4 E4 E4:2 D4 D4 D4:2 E4 E4 E4:2')],
  ['hanon1', '🏋️', 'Luyện ngón Hanon số 1 (đi lên)', 'tc', S_('C4:.5 E4:.5 F4:.5 G4:.5 A4:.5 G4:.5 F4:.5 E4:.5 D4:.5 F4:.5 G4:.5 A4:.5 B4:.5 A4:.5 G4:.5 F4:.5 E4:.5 G4:.5 A4:.5 B4:.5 C5:.5 B4:.5 A4:.5 G4:.5 F4:.5 A4:.5 B4:.5 C5:.5 D5:.5 C5:.5 B4:.5 A4:.5 G4:.5 B4:.5 C5:.5 D5:.5 E5:.5 D5:.5 C5:.5 B4:.5 C5:2')],
  ['dmaj', '🪜', 'Gam Rê trưởng & rải hợp âm Rê', 'tc', S_('D4 E4 F#4 G4 A4 B4 C#5 D5:2 D5 C#5 B4 A4 G4 F#4 E4 D4:2 D4:.5 F#4:.5 A4:.5 D5:.5 A4:.5 F#4:.5 D4:2')],
  ['chrom', '🐍', 'Gam nửa cung (Đô → Đô)', 'cc', S_('C4:.5 C#4:.5 D4:.5 D#4:.5 E4:.5 F4:.5 F#4:.5 G4:.5 G#4:.5 A4:.5 A#4:.5 B4:.5 C5:2 C5:.5 B4:.5 A#4:.5 A4:.5 G#4:.5 G4:.5 F#4:.5 F4:.5 E4:.5 D#4:.5 D4:.5 C#4:.5 C4:2')],
  ['hanon2', '🏋️', 'Luyện ngón Hanon số 1 (đi xuống)', 'cc', S_('G5:.5 E5:.5 D5:.5 C5:.5 B4:.5 C5:.5 D5:.5 E5:.5 F5:.5 D5:.5 C5:.5 B4:.5 A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 B4:.5 A4:.5 G4:.5 A4:.5 B4:.5 C5:.5 D5:.5 B4:.5 A4:.5 G4:.5 F4:.5 G4:.5 A4:.5 B4:.5 C5:2')],
  ['amarp', '🌙', 'Rải hợp âm La thứ – Rê thứ – Mi trưởng', 'cc', S_('A4:.5 C5:.5 E5:.5 A5:.5 E5:.5 C5:.5 A4 D4:.5 F4:.5 A4:.5 D5:.5 A4:.5 F4:.5 D4 E4:.5 G#4:.5 B4:.5 E5:.5 B4:.5 G#4:.5 E4 A4:.5 C5:.5 E5:.5 A5:2')]
);
SONGS.slice(-11).forEach(s => { GFN['song_' + s[0]] = () => songPlay(s[0]); });
