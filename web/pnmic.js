/* GD TIỂU HỌC 2.39 — 🎤 Nghe đàn piano thật (Kawai) qua micro điện thoại: nhận nốt (thuật toán YIN), chấm bài tập đàn, trò chơi,
   tự ghi phút luyện đàn. Bàn phím 88 phím như đàn thật (A0 – C8, đánh dấu Đô giữa). */
'use strict';
const PC = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const midiName = m => PC[m % 12] + (Math.floor(m / 12) - 1);
const pcOf = n => PC.indexOf(n.replace(/\d+$/, ''));
const Mic = { on: false, st: null, ac: null, an: null, buf: null, raf: 0, mute: 0, last: -1, cand: -1, candN: 0, lastT: 0, floor: 1, prevRms: 0 };
/* Không nghe chính tiếng app phát ra */
const _pnPlayMic = pnPlay;
pnPlay = function (n, d) { Mic.mute = Math.max(Mic.mute, Date.now() + Math.min(2200, (d || 1.6) * 900)); return _pnPlayMic.apply(this, arguments); };
function yin(x, sr) {
  const W = 1024, maxT = Math.min(900, Math.floor(sr / 50)), d = new Float32Array(maxT);
  for (let t = 1; t < maxT; t++) { let s = 0; for (let j = 0; j < W; j++) { const v = x[j] - x[j + t]; s += v * v; } d[t] = s; }
  let run = 0; d[0] = 1; for (let t = 1; t < maxT; t++) { run += d[t]; d[t] = run ? d[t] * t / run : 1; }
  let T = -1; for (let t = 20; t < maxT; t++) { if (d[t] < .13) { while (t + 1 < maxT && d[t + 1] < d[t]) t++; T = t; break; } }
  if (T < 0) return -1;
  const a = d[T - 1], b = d[T], c = d[T + 1] !== undefined ? d[T + 1] : b, den = a + c - 2 * b, sh = den ? (a - c) / (2 * den) : 0;
  return sr / (T + sh);
}
function micLoop() {
  if (!Mic.on) return; Mic.raf = requestAnimationFrame(micLoop);
  const now = Date.now(); if (now - (Mic.tk || 0) < 45) return; Mic.tk = now;
  Mic.an.getFloatTimeDomainData(Mic.buf); let r = 0; for (let i = 0; i < Mic.buf.length; i++) r += Mic.buf[i] * Mic.buf[i]; const rms = Math.sqrt(r / Mic.buf.length);
  Mic.floor = Math.min(Mic.floor, rms) * .995 + rms * .005;
  if (rms > Mic.prevRms * 1.5 && rms > .02) { Mic.attT = now; Mic.candN = 0; } Mic.prevRms = rms * .6 + Mic.prevRms * .4; const attack = Mic.attT > Mic.lastT && now - Mic.attT < 250;
  if (now < Mic.mute || rms < Math.max(.012, Mic.floor * 3)) { Mic.cand = -1; Mic.candN = 0; if (rms < .01) Mic.last = -1; return; }
  const f = yin(Mic.buf, Mic.ac.sampleRate); if (f < 25 || f > 4300) return;
  const m = Math.round(12 * Math.log2(f / 440) + 69); if (m < 21 || m > 108) return;
  if (m === Mic.cand) Mic.candN++; else { Mic.cand = m; Mic.candN = 1; }
  if (Mic.candN === 2 && (m !== Mic.last || attack) && now - Mic.lastT > 140) { Mic.last = m; Mic.lastT = now; micNote(midiName(m)); }
}
async function micStart() {
  try {
    Mic.st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    Mic.ac = Mic.ac || new (window.AudioContext || window.webkitAudioContext)(); if (Mic.ac.state === 'suspended') await Mic.ac.resume();
    const src = Mic.ac.createMediaStreamSource(Mic.st); Mic.an = Mic.ac.createAnalyser(); Mic.an.fftSize = 2048; src.connect(Mic.an); Mic.buf = new Float32Array(2048);
    Mic.on = true; Mic.floor = .01; LS.set('pnMic', 1); micLoop(); micUi(); toast('🎤 Đang nghe đàn thật — đặt điện thoại gần đàn', 'ok'); return true;
  } catch (e) { Mic.on = false; LS.set('pnMic', 0); micUi(); toast(NATIVE ? 'Chưa dùng được micro. Cài bản app mới (bấm Cập nhật) rồi cho phép quyền Micro.' : 'Chưa dùng được micro: hãy cho phép quyền micro trên trình duyệt.', 'er'); return false; }
}
function micStop() { Mic.on = false; cancelAnimationFrame(Mic.raf); try { Mic.st.getTracks().forEach(t => t.stop()); } catch (e) { } Mic.st = null; LS.set('pnMic', 0); micUi(); }
const micToggle = () => Mic.on ? micStop() : micStart();
function micUi() { document.querySelectorAll('.micB').forEach(b => { b.classList.toggle('on', Mic.on); b.innerHTML = Mic.on ? '🎤 Đang nghe đàn thật' : '🎤 Nghe đàn thật'; }); }
function micNote(n) {
  const root = $('#modal .pkb') || $('#mainKb'); pnTick();
  let use = n; if (root && root._expect) { const e = root._expect(); if (e && pcOf(e) === pcOf(n)) use = e; }
  let k = root && root.querySelector(`[data-n="${use}"]`);
  if (!k && root) k = [...root.querySelectorAll('[data-n]')].find(x => pcOf(x.dataset.n) === pcOf(use)), use = k ? k.dataset.n : use;
  const b = $('#micN'); if (b) { b.textContent = `${nName(n, pnMode() === 'abc' ? 'abc' : 'sol')} (${n})`; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  if (!root) return; if (k) { k.classList.add('dn'); setTimeout(() => k.classList.remove('dn'), 220); if (root.classList.contains('full') && !$('#modal .pkb')) kbScroll(root, use); }
  if (root._on) root._on(use, k);
}
const micBtn = () => `<button class="btn o s micB ${Mic.on ? 'on' : ''}">${Mic.on ? '🎤 Đang nghe đàn thật' : '🎤 Nghe đàn thật'}</button>`;
const bindMic = el => el.querySelectorAll('.micB').forEach(b => b.onclick = micToggle);
/* Thêm nút micro + chọn bàn phím vào tab Piano */
const _vPianoMic = vPiano;
vPiano = function () {
  _vPianoMic.apply(this, arguments);
  const c = $('#v .pcard'); if (!c) return; const full = LS.get('pnKb', '2') === '88';
  c.querySelector('.pkwrap').insertAdjacentHTML('beforebegin', `<div class="micbar"><div class="seg">${[['2', '2 quãng tám'], ['88', '88 phím như đàn thật']].map(x => `<button data-kb="${x[0]}" class="${(full ? '88' : '2') === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>${micBtn()}</div>
    <div class="micnote">${Mic.on ? '🎤 Đánh trên đàn Kawai, app sẽ hiện nốt: <b id="micN">…</b>' : '<span class="mu sm">Bấm “🎤 Nghe đàn thật”, đặt điện thoại trên giá nhạc rồi đánh đàn: app nhận nốt, chấm bài và tính giờ luyện.</span>'}</div>`);
  c.querySelectorAll('[data-kb]').forEach(b => b.onclick = () => { LS.set('pnKb', b.dataset.kb); vPiano(); });
  bindMic(c); if (full) setTimeout(() => kbScroll($('#mainKb'), 'C4'), 30);
};
const _micUiV = micUi; micUi = function () { _micUiV(); if (S.tab === 'piano' && $('#v .pcard') && !$('#modal .pkb')) { const sc = $('#v').scrollTop; vPiano(); $('#v').scrollTop = sc; } };
['songPlay', 'gSimon', 'gEarKb'].forEach(fn => { const o = window[fn]; window[fn] = function () { const r = o.apply(this, arguments);
  try { const g = $('#modal .gbox'); if (g && !g.querySelector('.micB')) { g.insertAdjacentHTML('afterbegin', `<div class="micbar" style="margin-bottom:6px">${micBtn()}<b id="micN" class="micn"></b></div>`); bindMic(g); const kb = g.querySelector('.pkb'); if (kb && kb.classList.contains('full')) setTimeout(() => kbScroll(kb, kb._expect ? kb._expect() || 'C4' : 'C4'), 40); } } catch (e) { } return r; }; });
Object.assign(GFN, { simon: gSimon, earkb: gEarKb }); SONGS.forEach(s => { GFN['song_' + s[0]] = () => songPlay(s[0]); });
/* Tắt micro khi rời tab Piano hoặc app chạy nền */
const _renderMic = render; render = function () { if (Mic.on && S.tab !== 'piano' && !$('#modal .pkb')) micStop(); return _renderMic.apply(this, arguments); };
document.addEventListener('visibilitychange', () => { if (document.hidden && Mic.on) micStop(); });
/* 2.40 — Xoay ngang màn hình khi đánh đàn */
const isLand = () => matchMedia('(orientation: landscape)').matches;
let pnLandOn = false;
async function pnLand(on) {
  pnLandOn = on;
  try { if (window.Native && Native.orient) Native.orient(on ? 'land' : 'auto');
    else if (on) { await document.documentElement.requestFullscreen(); await screen.orientation.lock('landscape'); }
    else { try { screen.orientation.unlock(); } catch (e) { } if (document.fullscreenElement) await document.exitFullscreen(); } } catch (e) { if (on && !isLand()) toast('Hãy xoay ngang điện thoại (bật Tự động xoay)', 'er'); }
  document.body.classList.toggle('pland', on); landUi();
}
const landBtn = () => `<button class="btn o s landB">${pnLandOn ? '📱 Xoay dọc' : '🔄 Xoay ngang'}</button>`;
function landUi() { document.querySelectorAll('.landB').forEach(b => { b.textContent = pnLandOn ? '📱 Xoay dọc' : '🔄 Xoay ngang'; b.onclick = () => pnLand(!pnLandOn); }); }
const _vPianoLand = vPiano;
vPiano = function () { _vPianoLand.apply(this, arguments); const m = $('#v .pcard .micbar'); if (m && !m.querySelector('.landB')) { m.insertAdjacentHTML('beforeend', landBtn()); landUi(); } };
['songPlay', 'gSimon', 'gEarKb'].forEach(fn => { const o = window[fn]; window[fn] = function () { const r = o.apply(this, arguments); try { const m = $('#modal .gbox .micbar'); if (m && !m.querySelector('.landB')) { m.insertAdjacentHTML('beforeend', landBtn()); landUi(); } } catch (e) { } return r; }; });
Object.assign(GFN, { simon: gSimon, earkb: gEarKb });
const _renderLand = render; render = function () { if (pnLandOn && S.tab !== 'piano') pnLand(false); return _renderLand.apply(this, arguments); };
