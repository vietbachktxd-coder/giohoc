/* GD TIỂU HỌC 2.49 — Nâng cấp Piano theo các ứng dụng học đàn trực tuyến (Flowkey, Simply Piano, Skoove, Yousician, Piano Maestro):
   1) Trình tập bài mới: Chờ nốt (Wait mode) + Nốt rơi theo nhịp, chỉnh tốc độ 50/75/100%, lặp đoạn, máy đếm nhịp, bản nhạc chạy theo, chấm sao
   2) Máy đếm nhịp (metronome) có gõ nhịp để đo tốc độ   3) Trò chơi Gõ tiết tấu   4) Đọc nốt nhanh 60 giây   5) Mục tiêu luyện đàn mỗi ngày tự chọn */
'use strict';
const PP = {
  ac: () => { PN_AC = PN_AC || new (window.AudioContext || window.webkitAudioContext)(); if (PN_AC.state === 'suspended') PN_AC.resume(); return PN_AC; },
  click: (hi, when) => { try { const ac = PP.ac(), t = when || ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'square'; o.frequency.value = hi ? 1760 : 1100; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(hi ? .35 : .2, t + .002); g.gain.exponentialRampToValueAtTime(.0001, t + .05); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .06); } catch (e) { } },
  starK: id => 'pnStar_' + curSid() + '_' + id,
  stars: acc => acc >= .95 ? 3 : acc >= .8 ? 2 : acc >= .6 ? 1 : 0,
  kind: d => d >= 4 ? 'w' : d >= 2 ? 'h' : d >= 1 ? 'q' : 'e',
  mode: () => pnMode() === 'abc' ? 'abc' : 'sol',
  addMic: g => { try { if (typeof micBtn === 'function' && !g.querySelector('.micB')) { g.insertAdjacentHTML('afterbegin', `<div class="micbar" style="margin-bottom:6px">${micBtn()}<b id="micN" class="micn"></b>${typeof landBtn === 'function' ? landBtn() : ''}</div>`); bindMic(g); if (typeof landUi === 'function') landUi(); } } catch (e) { } }
};
/* ---------- 1) Trình tập bài hát mới ---------- */
function songPro(id) {
  const sg = SONGS.find(x => x[0] === id); if (!sg) return;
  const ALL = []; let beat = 0; sg[4].forEach(([n, d]) => { if (n !== 'R') ALL.push({ n, d, b: beat }); beat += d; });
  const SEGN = 8, segs = []; for (let k = 0; k < ALL.length; k += SEGN) segs.push([k, Math.min(ALL.length, k + SEGN)]);
  const ST = { mode: LS.get('pnSM', 'wait'), sp: LS.get('pnSp', 1), seg: -1, loop: false, met: LS.get('pnMet', false), run: false };
  const box = () => $('#modal .gbox');
  gOpen(sg[1] + ' ' + sg[2], `<div class="pptop">
      <div class="seg sm" id="ppM"><button data-m="wait">🎯 Chờ nốt</button><button data-m="fall">🌧 Nốt rơi theo nhịp</button></div>
      <div class="seg sm" id="ppS"><button data-s=".5">🐢 50%</button><button data-s=".75">75%</button><button data-s="1">🐇 100%</button></div>
      <select id="ppSeg" class="ppsel"><option value="-1">Cả bài (${ALL.length} nốt)</option>${segs.map((s, k) => `<option value="${k}">Đoạn ${k + 1} (nốt ${s[0] + 1}–${s[1]})</option>`).join('')}</select>
      <label class="ppchk"><input type="checkbox" id="ppL"> 🔁 Lặp đoạn</label><label class="ppchk"><input type="checkbox" id="ppMet"> 🥁 Đếm nhịp</label></div>
    <div id="ppStaff" class="ppstaff"></div><div class="srow" id="sRow"></div>
    <div class="pkwrap ppwrap"><div class="pfall" id="ppFall"><i class="pline"></i></div>${kbUser('sKb', true)}</div>
    <div class="row gap" style="justify-content:center;margin-top:10px;flex-wrap:wrap"><button class="btn p s" id="ppGo">▶ Bắt đầu</button><button class="btn o s" id="sDemo">🔊 Nghe mẫu</button><button class="btn o s" id="sRe">↺ Tập lại</button></div>
    <p class="mu c sm" id="ppTip"></p><div id="ppRes" class="c"></div>`, el => {
    const kb = el.querySelector('#sKb'), row = el.querySelector('#sRow'), fall = el.querySelector('#ppFall'), staff = el.querySelector('#ppStaff');
    let L = ALL, i = 0, miss = 0, hits = 0, raf = 0, t0 = 0, pauseAt = 0, waitHold = 0, judged = [], metNext = 0, done = false;
    const bpm = () => 90 * ST.sp, spb = () => 60 / bpm();
    const range = () => ST.seg < 0 ? [0, ALL.length] : segs[ST.seg];
    const setUi = () => { el.querySelectorAll('#ppM [data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === ST.mode)); el.querySelectorAll('#ppS [data-s]').forEach(b => b.classList.toggle('on', +b.dataset.s === ST.sp));
      el.querySelector('#ppL').checked = ST.loop; el.querySelector('#ppMet').checked = ST.met; el.querySelector('#ppSeg').value = ST.seg;
      el.querySelector('#ppTip').textContent = ST.mode === 'wait' ? 'Chế độ Chờ nốt: bản nhạc chỉ chạy tiếp khi con bấm đúng phím đang sáng. Không vội!' : 'Nốt rơi theo nhịp: bấm phím đúng lúc thanh màu chạm vạch đỏ. Chọn 50% để tập chậm.';
      fall.style.display = ST.mode === 'fall' ? '' : 'none'; };
    const keyX = n => { const k = kb.querySelector(`[data-n="${n}"]`); if (!k) return null; const r = k.getBoundingClientRect(), r0 = kb.getBoundingClientRect(); return [r.left - r0.left, r.width, k.classList.contains('pb')]; };
    const drawStaff = () => { const [a, b] = range(), w0 = Math.max(a, Math.min(i, b - 1)), st = a + Math.floor((w0 - a) / SEGN) * SEGN, W = ALL.slice(st, Math.min(b, st + SEGN));
      let s = staffSvg(W.map(x => x.n), 'q'); W.forEach((x, k) => { if (x.d !== 1) { /* trường độ */ } }); const ci = i - st;
      if (ci >= 0 && ci < W.length) s = s.replace(/(<svg[^>]*>)/, `$1<rect x="${66 + ci * 46 - 16}" y="2" width="32" height="116" rx="8" fill="#fde68a" opacity=".85"/>`);
      staff.innerHTML = s; };
    const drawRow = () => { const [a, b] = range(); row.innerHTML = ALL.slice(a, b).map((x, k) => `<span class="${a + k < i ? 'ok' : a + k === i ? 'cur' : ''}" style="--kc:${KEYCOL[x.n[0]]}">${nName(x.n, PP.mode())}</span>`).join('');
      const c = row.querySelector('.cur'); if (c) c.scrollIntoView({ block: 'nearest', inline: 'center' });
      kb.querySelectorAll('.hint').forEach(k => k.classList.remove('hint')); if (i < b && ST.mode === 'wait') { const k = kb.querySelector(`[data-n="${ALL[i].n}"]`); k && k.classList.add('hint'); if (kb.classList.contains('full')) kbScroll(kb, ALL[i].n); }
      drawStaff(); };
    const stop = () => { ST.run = false; cancelAnimationFrame(raf); const g = el.querySelector('#ppGo'); if (g) g.textContent = '▶ Bắt đầu'; };
    const finish = () => { stop(); const [a, b] = range(), n = b - a, acc = ST.mode === 'wait' ? n / (n + miss) : hits / n, s = PP.stars(acc), k = PP.starK(id) + (ST.seg < 0 ? '' : '_' + ST.seg), best = LS.get(k, 0);
      if (s > best) LS.set(k, s); pnLogAdd(Math.max(1, Math.round(n * spb() / 60 * 1.5)));
      if (ST.loop && ST.seg >= 0 && s < 3) { el.querySelector('#ppRes').innerHTML = `<b>${'⭐'.repeat(s) || '💪'} ${Math.round(acc * 100)}%</b> · lặp lại đoạn này…`; return setTimeout(() => { reset(); start(); }, 1400); }
      done = true; el.querySelector('#ppRes').innerHTML = `<div class="ppres"><div style="font-size:40px">${s ? '⭐'.repeat(s) : '💪'}</div><b>${Math.round(acc * 100)}% chính xác</b> · ${ST.mode === 'wait' ? `bấm nhầm ${miss} lần` : `đúng nhịp ${hits}/${n} nốt`} · tốc độ ${ST.sp * 100}%${s > best ? '<br>🏆 Kỷ lục mới!' : ''}</div>`;
      say(s === 3 ? 'Tuyệt vời! Ba sao!' : s ? `Con được ${s} sao. Cố lên nhé!` : 'Tập thêm chút nữa nhé!'); beep(true);
      if (ST.seg < 0) gEnd('song_' + id, miss, (x, y) => x < y, `Con đàn xong bài! ${s ? '⭐'.repeat(s) : ''} ${Math.round(acc * 100)}% chính xác`); };
    const reset = () => { stop(); const [a] = range(); i = a; miss = 0; hits = 0; judged = []; done = false; el.querySelector('#ppRes').innerHTML = ''; fall.querySelectorAll('b').forEach(x => x.remove()); drawRow(); };
    /* Nốt rơi */
    const PXB = 70; const layout = () => { fall.style.width = kb.offsetWidth + 'px'; fall.style.marginLeft = kb.offsetLeft + 'px'; };
    const buildBars = () => { fall.querySelectorAll('b').forEach(x => x.remove()); const [a, b] = range();
      for (let k = a; k < b; k++) { const x = ALL[k], p = keyX(x.n); if (!p) continue; const e = document.createElement('b'); e.dataset.k = k; e.style.cssText = `left:${p[0] + (p[2] ? 0 : 4)}px;width:${p[1] - (p[2] ? 0 : 8)}px;height:${Math.max(18, x.d * PXB - 6)}px;--kc:${KEYCOL[x.n[0]]}`; e.textContent = nName(x.n, PP.mode()); fall.appendChild(e); } };
    const nowBeat = () => (PP.ac().currentTime - t0) / spb();
    const loop = () => { if (!ST.run) return; const [a, b] = range(), H = fall.clientHeight, base = ALL[a].b; let nb = nowBeat();
      if (ST.mode === 'fall') {
        /* chờ ở nốt chưa bấm nếu trễ quá 1 phách (nhẹ nhàng cho trẻ) */
        if (i < b && nb - (ALL[i].b - base) > 1) { judged[i] = 'miss'; const bb = fall.querySelector(`b[data-k="${i}"]`); if (bb) bb.classList.add('miss'); i++; drawRow(); }
        fall.querySelectorAll('b').forEach(e => { const k = +e.dataset.k, x = ALL[k], y = H - ((x.b - base) - nb) * PXB - e.offsetHeight; e.style.transform = `translateY(${y}px)`; });
        if (ST.met) { while (metNext <= nb + .1) { PP.click(Math.round(metNext) % 4 === 0, t0 + (metNext + base * 0) * spb()); metNext++; } }
        if (i >= b) return finish();
      }
      raf = requestAnimationFrame(loop); };
    const start = () => { const [a, b] = range(); if (done || i >= b) reset(); ST.run = true; el.querySelector('#ppGo').textContent = '⏸ Dừng';
      if (ST.mode === 'fall') { layout(); buildBars(); const lead = 3; t0 = PP.ac().currentTime + lead * spb(); metNext = -lead; if (!ST.met) for (let k = -lead; k < 0; k++) PP.click(k === -lead, t0 + k * spb()); loop(); } else drawRow(); };
    const judge = n => { const [a, b] = range(); if (i >= b) return;
      if (ST.mode === 'wait') { if (!ST.run) { ST.run = true; el.querySelector('#ppGo').textContent = '⏸ Dừng'; }
        if (n === ALL[i].n) { i++; drawRow(); if (ST.met) PP.click(false); if (i >= b) finish(); } else { miss++; const k = kb.querySelector(`[data-n="${n}"]`); k && k.classList.add('bad'); setTimeout(() => kb.querySelectorAll('.bad').forEach(x => x.classList.remove('bad')), 300); } return; }
      if (!ST.run) return; const base = ALL[a].b, nb = nowBeat();
      for (let k = i; k < Math.min(b, i + 3); k++) { const dt = nb - (ALL[k].b - base); if (ALL[k].n === n && Math.abs(dt) <= .45) { for (let j = i; j < k; j++) { judged[j] = 'miss'; const e = fall.querySelector(`b[data-k="${j}"]`); e && e.classList.add('miss'); }
        judged[k] = 'hit'; hits++; const e = fall.querySelector(`b[data-k="${k}"]`); if (e) e.classList.add(Math.abs(dt) <= .2 ? 'hit' : 'ok'); i = k + 1; drawRow(); return; } }
      miss++; const kk = kb.querySelector(`[data-n="${n}"]`); kk && kk.classList.add('bad'); setTimeout(() => kb.querySelectorAll('.bad').forEach(x => x.classList.remove('bad')), 250); };
    kb._expect = () => { const [, b] = range(); return i < b ? ALL[i].n : ''; };
    kbBind(kb, n => judge(n));
    el.querySelectorAll('#ppM [data-m]').forEach(x => x.onclick = () => { ST.mode = x.dataset.m; LS.set('pnSM', ST.mode); setUi(); reset(); });
    el.querySelectorAll('#ppS [data-s]').forEach(x => x.onclick = () => { ST.sp = +x.dataset.s; LS.set('pnSp', ST.sp); setUi(); reset(); });
    el.querySelector('#ppSeg').onchange = e => { ST.seg = +e.target.value; reset(); };
    el.querySelector('#ppL').onchange = e => { ST.loop = e.target.checked; };
    el.querySelector('#ppMet').onchange = e => { ST.met = e.target.checked; LS.set('pnMet', ST.met); };
    el.querySelector('#ppGo').onclick = () => ST.run ? stop() : start();
    el.querySelector('#sRe').onclick = () => reset();
    el.querySelector('#sDemo').onclick = () => { const [a, b] = range(), s = spb() * 1000, base = ALL[a].b; for (let k = a; k < b; k++) { const x = ALL[k]; setTimeout(() => { if (!document.body.contains(kb)) return; pnPlay(x.n, Math.max(.5, x.d * s / 1000 + .3)); const kk = kb.querySelector(`[data-n="${x.n}"]`); if (kk) { kk.classList.add('dn'); setTimeout(() => kk.classList.remove('dn'), Math.min(400, x.d * s)); } }, (x.b - base) * s); } };
    new MutationObserver((m, o) => { if (!document.body.contains(kb)) { stop(); o.disconnect(); } }).observe(document.body, { childList: true, subtree: true });
    setUi(); reset();
  });
  const g = box(); if (g) PP.addMic(g);
}
songPlay = songPro; SONGS.forEach(s => { GFN['song_' + s[0]] = () => songPro(s[0]); });
/* ---------- 2) Máy đếm nhịp ---------- */
const MET = { on: false, bpm: LS.get('metBpm', 80), beats: LS.get('metBeats', 4), n: 0, next: 0, tm: 0, taps: [] };
function metTick() { const ac = PP.ac(); while (MET.next < ac.currentTime + .12) { const k = MET.n % MET.beats, when = MET.next; PP.click(k === 0, when); setTimeout(() => { document.querySelectorAll('#metDots i').forEach((d, j) => d.classList.toggle('on', j === k)); }, Math.max(0, (when - ac.currentTime) * 1000)); MET.n++; MET.next += 60 / MET.bpm; } }
function metToggle() { MET.on = !MET.on; clearInterval(MET.tm); if (MET.on) { const ac = PP.ac(); MET.n = 0; MET.next = ac.currentTime + .05; MET.tm = setInterval(metTick, 25); } metUi(); }
function metUi() { const c = $('#metCard'); if (!c) return; c.querySelector('#metB').textContent = MET.bpm; c.querySelector('#metGo').textContent = MET.on ? '⏹ Dừng' : '▶ Bật'; c.querySelector('#metR').value = MET.bpm;
  c.querySelector('#metDots').innerHTML = Array.from({ length: MET.beats }, () => '<i></i>').join(''); c.querySelectorAll('[data-mb]').forEach(b => b.classList.toggle('on', +b.dataset.mb === MET.beats));
  c.querySelector('#metNm').textContent = MET.bpm < 60 ? 'Largo – rất chậm' : MET.bpm < 76 ? 'Adagio – chậm' : MET.bpm < 108 ? 'Andante/Moderato – vừa' : MET.bpm < 156 ? 'Allegro – nhanh' : 'Presto – rất nhanh'; }
const metHtml = () => `<div class="card" id="metCard"><div class="row" style="justify-content:space-between;align-items:center"><b>🥁 Máy đếm nhịp</b><span class="mu sm" id="metNm"></span></div>
  <div class="metm"><button class="btn o s" data-md="-5">−5</button><div class="metbpm"><b id="metB">${MET.bpm}</b><small>nhịp/phút</small></div><button class="btn o s" data-md="5">+5</button></div>
  <input type="range" id="metR" min="40" max="200" value="${MET.bpm}" style="width:100%"><div id="metDots" class="metdots"></div>
  <div class="row gap" style="justify-content:center;flex-wrap:wrap"><div class="seg sm">${[2, 3, 4, 6].map(x => `<button data-mb="${x}">${x}/4</button>`).join('')}</div><button class="btn o s" id="metTap">👆 Gõ để đo nhịp</button><button class="btn p s" id="metGo">▶ Bật</button></div></div>`;
function metBind() { const c = $('#metCard'); if (!c) return; metUi();
  c.querySelector('#metGo').onclick = metToggle; c.querySelectorAll('[data-md]').forEach(b => b.onclick = () => { MET.bpm = Math.max(40, Math.min(200, MET.bpm + +b.dataset.md)); LS.set('metBpm', MET.bpm); metUi(); });
  c.querySelector('#metR').oninput = e => { MET.bpm = +e.target.value; LS.set('metBpm', MET.bpm); metUi(); };
  c.querySelectorAll('[data-mb]').forEach(b => b.onclick = () => { MET.beats = +b.dataset.mb; LS.set('metBeats', MET.beats); MET.n = 0; metUi(); });
  c.querySelector('#metTap').onclick = () => { const t = Date.now(); MET.taps = MET.taps.filter(x => t - x < 3000).concat(t); PP.click(true); if (MET.taps.length >= 3) { const d = (MET.taps[MET.taps.length - 1] - MET.taps[0]) / (MET.taps.length - 1); MET.bpm = Math.max(40, Math.min(200, Math.round(60000 / d))); LS.set('metBpm', MET.bpm); metUi(); } }; }
/* ---------- 3) Gõ tiết tấu ---------- */
const RHY = { be: [[1, 1, 1, 1], [2, 2], [1, 1, 2]], so: [[1, 1, 1, 1], [1, 1, 2], [2, 1, 1], [.5, .5, 1, 1, 1], [1, .5, .5, 2]], tc: [[.5, .5, 1, .5, .5, 1], [1.5, .5, 1, 1], [1, .5, .5, .5, .5, 1], [.5, .5, .5, .5, 2]], cc: [[.75, .25, 1, .5, .5, 1], [1.5, .5, .5, .5, 1], [.5, 1, .5, 1, 1], [.25, .25, .5, 1, .5, .5, 1]] };
const rSym = d => d >= 2 ? '𝅗𝅥' : d >= 1.5 ? '♩.' : d >= 1 ? '♩' : d >= .75 ? '♪.' : d >= .5 ? '♪' : '𝅘𝅥𝅯';
function gRhythm() {
  const lv = LS.get('pnLv_' + curSid(), 'so'), pat = pick(RHY[lv] || RHY.so), bpm = lv === 'be' ? 70 : 80, spb = 60 / bpm; let taps = [], t0 = 0, phase = 'idle', round = 0, score = 0;
  gOpen('🥁 Gõ tiết tấu', `<div class="c"><div class="rhy" id="rP">${pat.map(d => `<span>${rSym(d)}</span>`).join('')}</div><p class="mu sm">Nghe mẫu, sau 4 tiếng đếm thì gõ trống theo đúng tiết tấu.</p>
    <button class="rdrum" id="rD">🥁</button><div id="rM" class="c" style="min-height:48px;font-size:18px"></div>
    <div class="row gap" style="justify-content:center"><button class="btn o s" id="rL">🔊 Nghe mẫu</button><button class="btn p s" id="rG">▶ Gõ theo</button></div></div>`, el => {
    const msg = t => el.querySelector('#rM').innerHTML = t, ac = PP.ac();
    const playPat = when => { let t = when; pat.forEach(d => { const tt = t; setTimeout(() => pnPlay('C5', .3), Math.max(0, (tt - ac.currentTime) * 1000)); t += d * spb; }); return t; };
    el.querySelector('#rL').onclick = () => { const w = ac.currentTime + .1; for (let k = 0; k < 4; k++) PP.click(k === 0, w + k * spb); playPat(w + 4 * spb); msg('🔊 Nghe nhé…'); };
    el.querySelector('#rG').onclick = () => { const w = ac.currentTime + .1; for (let k = 0; k < 4; k++) PP.click(k === 0, w + k * spb); t0 = w + 4 * spb; taps = []; phase = 'go'; msg('1 – 2 – 3 – 4… Gõ!');
      const total = pat.reduce((a, b) => a + b, 0); setTimeout(() => { if (phase !== 'go') return; phase = 'idle'; grade(); }, (4 + total + 1) * spb * 1000 + 200); };
    const grade = () => { const on = []; let b = 0; pat.forEach(d => { on.push(b * spb); b += d; });
      let ok = 0; on.forEach(o => { const k = taps.findIndex(t => Math.abs(t - o) < Math.max(.12, spb * .28)); if (k >= 0) { ok++; taps.splice(k, 1); } });
      const acc = Math.max(0, (ok - taps.length * .5) / on.length), st = PP.stars(acc); round++; score += st;
      msg(`${st ? '⭐'.repeat(st) : '💪'} Đúng ${ok}/${on.length} tiếng gõ${taps.length ? ` · thừa ${taps.length}` : ''}`); say(st === 3 ? 'Đúng nhịp tuyệt vời!' : st ? 'Khá lắm!' : 'Thử lại nhé!');
      if (round >= 3) setTimeout(() => { pnLogAdd(2); gEnd('rhythm', score, (a, b) => a > b, `Hoàn thành 3 lượt: ${score}/9 sao`); }, 1200);
      else setTimeout(() => { const np = pick(RHY[lv] || RHY.so); pat.length = 0; np.forEach(x => pat.push(x)); el.querySelector('#rP').innerHTML = pat.map(d => `<span>${rSym(d)}</span>`).join(''); msg(`Lượt ${round + 1}/3 – bấm Nghe mẫu rồi Gõ theo`); }, 1500); };
    el.querySelector('#rD').addEventListener('pointerdown', e => { e.preventDefault(); pnPlay('C3', .25); const d = el.querySelector('#rD'); d.classList.add('hit'); setTimeout(() => d.classList.remove('hit'), 120); if (phase === 'go') taps.push(ac.currentTime - t0); });
  });
}
/* ---------- 4) Đọc nốt nhanh 60 giây ---------- */
function gRush() {
  const lv = LS.get('pnLv_' + curSid(), 'so'), T = WHITES(4).concat(['C5']), POOL = lv === 'cc' ? [['G', WHITES(4).concat(WHITES(5), ['C6', 'A3', 'B3'])], ['F', WHITES(3).concat(['C4', 'A2', 'B2'])]] : lv === 'tc' ? [['G', WHITES(4).concat(WHITES(5).slice(0, 5))], ['F', WHITES(3).concat(['C4'])]] : [['G', T]];
  const octs = lv === 'so' || lv === 'be' ? [4] : lv === 'tc' ? [3, 4, 5] : [2, 3, 4, 5];
  let sc = 0, bad = 0, cur = null, end = 0, tm = 0;
  gOpen('⚡ Đọc nốt nhanh 60 giây', `<div class="row" style="justify-content:space-between"><b>⏱ <span id="ruT">60</span> giây</b><b>✅ <span id="ruS">0</span></b></div><div id="ruQ" class="c" style="min-height:130px"></div>
    <div class="pkwrap">${kbHtml(octs, { color: true, id: 'ruKb', topC: true, label: 'off' })}</div><p class="mu c sm">Nhìn nốt trên khuông, bấm đúng phím (tên phím đã ẩn). Đàn thật cũng được – bật 🎤.</p><div id="ruR" class="c"></div>`, el => {
    const kb = el.querySelector('#ruKb');
    const nextQ = () => { const [clef, pool] = pick(POOL); let n; do { n = pick(pool); } while (cur && n === cur.n && pool.length > 1); cur = { n, clef }; el.querySelector('#ruQ').innerHTML = staffSvg([n], 'q', clef) + `<div class="mu sm">${clef === 'F' ? 'Khóa Fa' : 'Khóa Son'}</div>`; };
    const stopG = () => { clearInterval(tm); const k = 'pnRush_' + curSid() + '_' + lv, best = LS.get(k, 0); if (sc > best) LS.set(k, sc); pnLogAdd(1);
      el.querySelector('#ruQ').innerHTML = `<div style="font-size:56px">${sc > best ? '🏆' : '🎼'}</div><h3>Đọc đúng ${sc} nốt${bad ? ` · nhầm ${bad}` : ''}</h3><p>Kỷ lục: ${Math.max(best, sc)} nốt</p><button class="btn p" id="ruA">↻ Chơi lại</button>`; el.querySelector('#ruA').onclick = gRush; cur = null; say(`Con đọc đúng ${sc} nốt`); };
    kb._expect = () => cur ? cur.n : '';
    kbBind(kb, n => { if (!cur) return; if (n === cur.n) { sc++; el.querySelector('#ruS').textContent = sc; nextQ(); } else { bad++; const k = kb.querySelector(`[data-n="${n}"]`); k && k.classList.add('bad'); setTimeout(() => kb.querySelectorAll('.bad').forEach(x => x.classList.remove('bad')), 250); } });
    end = Date.now() + 60000; nextQ(); tm = setInterval(() => { if (!document.body.contains(kb)) return clearInterval(tm); const l = Math.max(0, Math.ceil((end - Date.now()) / 1000)); el.querySelector('#ruT').textContent = l; if (l <= 0) stopG(); }, 250);
  });
  const g = $('#modal .gbox'); if (g) PP.addMic(g);
}
window.PN_GAMES.push(['rhythm', '🥁', 'Gõ tiết tấu', 'Nghe rồi gõ đúng nhịp', ['be', 'so', 'tc', 'cc']], ['rush', '⚡', 'Đọc nốt nhanh 60 giây', 'Nhìn khuông, bấm phím', ['so', 'tc', 'cc']]);
Object.assign(GFN, { rhythm: gRhythm, rush: gRush });
/* ---------- 5) Gắn vào tab Piano: máy đếm nhịp, sao bài hát, mục tiêu tự chọn ---------- */
{ const _vp = vPiano;
  vPiano = function () { _vp.apply(this, arguments); const v = $('#v'); if (!v || S.tab !== 'piano') return;
    const pc = v.querySelector('.pcard'); if (pc && !$('#metCard')) { pc.insertAdjacentHTML('afterend', metHtml()); metBind(); }
    v.querySelectorAll('[data-song]').forEach(b => { const s = LS.get(PP.starK(b.dataset.song), 0), d = b.querySelector('.mu'); if (d && s) d.insertAdjacentHTML('beforeend', ' · ' + '⭐'.repeat(s)); });
    const gl = LS.get('pnGoal_' + curSid(), 15), ps = pnStats(), p = [...v.querySelectorAll('.card p.sm.c')].find(x => /Mục tiêu mỗi ngày/.test(x.textContent));
    if (p) { p.innerHTML = `Hôm nay: <b>${Math.round(ps.today)} phút</b> · 7 ngày: <b>${Math.round(ps.week)} phút</b> · Mục tiêu: <select id="pnGl" class="ppsel">${[5, 10, 15, 20, 30, 45].map(x => `<option ${x === gl ? 'selected' : ''}>${x}</option>`).join('')}</select> phút/ngày ${ps.today >= gl ? '✅' : `· còn ${Math.max(0, Math.ceil(gl - ps.today))} phút`}`;
      const s = $('#pnGl'); s.onchange = () => { LS.set('pnGoal_' + curSid(), +s.value); vPiano(); }; }
  };
}
document.addEventListener('visibilitychange', () => { if (document.hidden && MET.on) metToggle(); });
