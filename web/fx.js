/* GD TIỂU HỌC 2.32 — Dòng đếm thời gian + đồng hồ cát chảy khi làm bài; bài kiểm tra/đề thi có giới hạn giờ;
   hoàn thành: sao bay lên + tiếng reo "Dê ê ê!" và lời khen. */
'use strict';
const HG_SVG = `<svg class="hgs" viewBox="0 0 24 32" width="26" height="34" aria-hidden="true"><defs><clipPath id="hgT"><polygon points="4,4 20,4 12,15.5"/></clipPath><clipPath id="hgB"><polygon points="12,16.5 20,28 4,28"/></clipPath></defs>
  <rect x="2" y="1" width="20" height="3" rx="1.5" fill="#b45309"/><rect x="2" y="28" width="20" height="3" rx="1.5" fill="#b45309"/>
  <path d="M4 4 Q4 11 11 16 Q4 21 4 28 M20 4 Q20 11 13 16 Q20 21 20 28" stroke="#0ea5e9" stroke-width="1.6" fill="#e0f2fe88"/>
  <g clip-path="url(#hgT)"><rect class="sT" x="0" y="4" width="24" height="12" fill="#f59e0b"/></g>
  <g clip-path="url(#hgB)"><rect class="sB" x="0" y="16" width="24" height="12" fill="#f59e0b"/></g>
  <line class="sS" x1="12" y1="15" x2="12" y2="28" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="1.5 2"/></svg>`;
const EXAM_RE = /ki[ểe]m tra|đề |đề ôn|thi |test|ôn thi/i;
let __examClick = 0;
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#p3c')) __examClick = Date.now(); }, true);
const _playFX = play;
play = function () {
  const r = _playFX.apply(this, arguments);
  if (P) { const nm = (P.u.name || '') + ' ' + ((P.u.s && P.u.s.name) || '');
    P.exam = EXAM_RE.test(nm) || Date.now() - __examClick < 2500 || !!P.assignId;
    const p = progOf(curStu()), per = /^mn/.test(p) ? 60 : p === '1' || p === '2' ? 45 : 40;
    P.limit = P.qs.length * per; P.goal = P.qs.length * (per - 15); P.timeUp = false; tmrTick(); }
  return r;
};
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function tmrTick() {
  if (!P || !P.t0) return; const box = $('#play'); if (!box || box.style.display === 'none') return;
  const top = box.querySelector('.ptop'); if (!top || box.querySelector('.pend')) return;
  let t = $('#tmrBox'); if (!t) { top.insertAdjacentHTML('afterend', `<div id="tmrBox" class="tbox ${P.exam ? 'ex' : ''}">${HG_SVG}<div class="tl"><i></i></div><b id="tmrT">0:00</b><small>${P.exam ? 'Thời gian làm bài' : 'Đã học'}</small></div>`); t = $('#tmrBox'); }
  const el = Math.floor((Date.now() - P.t0) / 1000);
  if (P.exam) { const left = Math.max(0, P.limit - el), k = left / P.limit;
    t.querySelector('#tmrT').textContent = '⏱ ' + mmss(left); t.querySelector('.tl i').style.width = (k * 100) + '%';
    t.classList.toggle('warn', left <= 30 && left > 0);
    if (!left && !P.timeUp) { P.timeUp = true; toast('⏰ Hết giờ làm bài!', 'er'); say('Hết giờ rồi con ơi!'); setTimeout(() => { if (P && !$('#play .pend')) finish(); }, 900); }
  } else { t.querySelector('#tmrT').textContent = mmss(el); t.querySelector('.tl i').style.width = Math.min(100, el / P.goal * 100) + '%'; t.classList.toggle('over', el > P.goal); }
}
setInterval(() => { try { tmrTick(); } catch (e) { } }, 1000);
new MutationObserver(() => { try { tmrTick(); } catch (e) { } }).observe(document.body, { childList: true, subtree: false });
/* Hoàn thành: sao bay lên + "Dê ê ê!" */
const PRAISE = [['Cố lên nào!', 'Lần sau con sẽ làm tốt hơn!'], ['Dê! Khá lắm!', 'Con làm tốt lắm!'], ['Dê ê ê! Giỏi quá!', 'Con giỏi quá đi!'], ['Dê ê ê! Xuất sắc!', 'Tuyệt vời! Con là siêu sao!']];
const _finishFX = finish;
finish = function () {
  if (!P) return;
  const secs = Math.round((Date.now() - P.t0) / 1000), pct = P.ok / P.qs.length, stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .5 ? 1 : 0, exam = P.exam, onTime = !P.timeUp;
  const _sayF = say; say = (t, l) => _sayF((stars ? PRAISE[stars][0].replace(/!.*/, '') + '! ' : '') + t, l);
  try { _finishFX.apply(this, arguments); } finally { say = _sayF; }
  const end = $('#play .pend'); if (!end) return;
  end.insertAdjacentHTML('afterbegin', `<div class="yeah ${stars ? '' : 'soft'}">${PRAISE[stars][0]}${stars ? ' 🎉' : ' 💪'}</div>`);
  end.querySelector('h2') && (end.querySelector('h2').textContent = PRAISE[stars][1]);
  end.querySelector('p') && end.querySelector('p').insertAdjacentHTML('beforeend', `<br><span class="tdone">${HG_SVG.replace('class="hgs"', 'class="hgs still"')} ${exam ? (onTime ? `Hoàn thành trong ${mmss(secs)} / ${mmss(P ? P.limit : secs)}` : 'Hết giờ') : `Thời gian: ${mmss(secs)}`}</span>`);
  const box = $('#play'), n = 6 + stars * 6;
  for (let i = 0; i < n; i++) { const s = document.createElement('i'); s.className = 'flystar'; s.textContent = i % 4 ? '⭐' : pick(['🌟', '✨', '💫']);
    s.style.left = (8 + Math.random() * 84) + '%'; s.style.animationDelay = (Math.random() * 1.2) + 's'; s.style.fontSize = (22 + rnd(22)) + 'px'; box.appendChild(s); setTimeout(() => s.remove(), 3600); }
};
