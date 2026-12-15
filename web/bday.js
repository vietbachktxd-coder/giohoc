/* GD TIỂU HỌC 2.33 — Sinh nhật học sinh: ngày sinh trong hồ sơ, đếm ngược + kế hoạch chuẩn bị,
   đúng ngày: thiệp lớn trên trang chủ, bóng bay, pháo giấy, bánh kem thổi nến, nhạc chúc mừng. */
'use strict';
const BD_CSS = `
.bd-card{position:relative;overflow:hidden;border:0!important;color:#fff;background:linear-gradient(120deg,#ff4d8d,#ff8a3d 40%,#ffcd3c 70%,#7c5cff);background-size:300% 300%;animation:bdGrad 8s ease infinite;box-shadow:0 10px 30px #ff4d8d55!important}
@keyframes bdGrad{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}
.bd-card .bd-t{font-size:23px;font-weight:900;line-height:1.2;text-shadow:0 2px 6px #0004;letter-spacing:.2px}
.bd-card .bd-s{font-size:14px;opacity:.95;margin-top:4px}
.bd-card .bd-age{position:absolute;right:12px;top:6px;font-size:58px;font-weight:900;color:#fff;opacity:.28;line-height:1}
.bd-card .btn{background:#fff!important;color:#e11d74!important;border:0!important;font-weight:800;box-shadow:0 3px 10px #0003}
.bd-bal{position:absolute;bottom:-60px;font-size:30px;animation:bdUp linear infinite;pointer-events:none;opacity:.9}
@keyframes bdUp{0%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-120px) rotate(6deg)}100%{transform:translateY(-260px) rotate(-6deg);opacity:0}}
.bd-flag{display:flex;justify-content:space-between;margin:-6px -6px 8px;font-size:16px;letter-spacing:-2px}
.bd-up{background:linear-gradient(135deg,#fff7fb,#fff3e0)!important;border:2px dashed #ff8ab8!important}
:root[data-theme=dark] .bd-up{background:#2a1622!important}
.bd-up .bd-h{font-weight:800;color:#e11d74;font-size:16px}
.bd-days{min-width:62px;text-align:center;border-radius:14px;background:linear-gradient(160deg,#ff4d8d,#ff8a3d);color:#fff;padding:6px 4px;box-shadow:0 4px 12px #ff4d8d44}
.bd-days b{display:block;font-size:24px;line-height:1}.bd-days span{font-size:11px}
.bd-bar{height:8px;border-radius:9px;background:#ffe0ee;overflow:hidden;margin:8px 0 6px}.bd-bar i{display:block;height:100%;background:linear-gradient(90deg,#ff4d8d,#ffcd3c);border-radius:9px;transition:width .4s}
.bd-ck{display:flex;flex-wrap:wrap;gap:6px}.bd-ck button{border:1px solid #ffc2da;background:#fff;border-radius:99px;padding:5px 10px;font-size:13px;color:#9d174d}
.bd-ck button.on{background:#16a34a;border-color:#16a34a;color:#fff;text-decoration:line-through}
.bd-list{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px}.bd-list div{flex:none;border-radius:12px;background:#fff0f6;border:1px solid #ffd0e3;padding:6px 10px;font-size:13px;color:#9d174d}
:root[data-theme=dark] .bd-list div{background:#2a1622;color:#ffb3d1}
#bdOv{position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 40%,#ff8ab8ee,#7c3aedee);overflow:hidden}
#bdOv .bx{position:relative;text-align:center;color:#fff;padding:20px;max-width:420px}
#bdOv h2{font-size:30px;margin:6px 0;font-weight:900;text-shadow:0 3px 10px #0005;line-height:1.2}
#bdOv p{font-size:16px;margin:6px 0 14px;opacity:.95}
.bd-cake{font-size:96px;line-height:1;cursor:pointer;position:relative;display:inline-block;animation:bdBob 1.6s ease-in-out infinite}
@keyframes bdBob{50%{transform:translateY(-8px) scale(1.04)}}
.bd-cand{position:absolute;left:50%;top:-30px;transform:translateX(-50%);font-size:26px;white-space:nowrap;letter-spacing:-4px}
.bd-cand.out{filter:grayscale(1);opacity:.4}
.bd-cf{position:fixed;top:-20px;width:9px;height:14px;border-radius:2px;z-index:100;pointer-events:none;animation:bdFall linear forwards}
@keyframes bdFall{to{transform:translateY(110vh) rotate(720deg)}}
`;
(function () { const st = document.createElement('style'); st.textContent = BD_CSS; document.head.appendChild(st); })();

const BD_PLAN = [['banh', '🎂 Đặt bánh kem'], ['qua', '🎁 Chuẩn bị quà'], ['moi', '💌 Mời ông bà, bạn bè'], ['trangtri', '🎈 Bóng bay, trang trí'], ['an', '🍗 Thực đơn tiệc'], ['anh', '📸 Chụp ảnh kỷ niệm'], ['thiep', '✍️ Viết thiệp chúc'], ['lop', '🧁 Bánh kẹo chia lớp']];
const bdDob = s => { const d = cfgOf(s).dob; return /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? d : ''; };
function bdNext(dob, age) {
  const t = new Date(); t.setHours(0, 0, 0, 0); let [y, m, d] = dob.split('-').map(Number);
  /* Năm sinh nhập nhầm (năm nay hoặc sau này, do ô chọn ngày mặc định năm hiện tại): suy ra năm sinh từ tuổi trong hồ sơ */
  if (y >= t.getFullYear() - 1 && age > 0) y = t.getFullYear() - age;
  let n = new Date(t.getFullYear(), m - 1, d); if (n < t) n = new Date(t.getFullYear() + 1, m - 1, d);
  return { days: Math.round((n - t) / 864e5), age: n.getFullYear() - y, date: n, y: n.getFullYear() };
}
function bdStudents() {
  const L = (S.data && (S.data.allStudents || S.data.students) || []).filter(s => isT(s.active) && (S.me.role !== 'hs' || !S.me.studentId || s.id === S.me.studentId));
  return L.map(s => { const dob = bdDob(s); return dob ? Object.assign({ s, dob }, bdNext(dob, +cfgOf(s).age || 0)) : { s, dob: '' }; });
}
const bdKey = x => 'bdplan_' + x.s.id + '_' + x.y;
const bdFirst = n => String(n || '').trim().split(/\s+/).slice(-2).join(' ');

function bdConfetti(n) {
  const col = ['#ff4d8d', '#ffcd3c', '#7c5cff', '#22c55e', '#38bdf8', '#ff8a3d'];
  for (let i = 0; i < (n || 90); i++) {
    const c = document.createElement('i'); c.className = 'bd-cf';
    c.style.cssText = `left:${Math.random() * 100}vw;background:${col[i % col.length]};animation-duration:${2.2 + Math.random() * 2.6}s;animation-delay:${Math.random() * .8}s;transform:rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(c); setTimeout(() => c.remove(), 6000);
  }
}
let BD_AC = null;
function bdSong() {   // giai điệu "Happy Birthday to You" (phạm vi công cộng)
  try {
    BD_AC = BD_AC || new (window.AudioContext || window.webkitAudioContext)(); const ac = BD_AC; let t = ac.currentTime + .05;
    const N = { G4: 392, A4: 440, B4: 494, C5: 523, D5: 587, E5: 659, F5: 698, G5: 784 };
    const M = [['G4', .3], ['G4', .15], ['A4', .45], ['G4', .45], ['C5', .45], ['B4', .9], ['G4', .3], ['G4', .15], ['A4', .45], ['G4', .45], ['D5', .45], ['C5', .9],
      ['G4', .3], ['G4', .15], ['G5', .45], ['E5', .45], ['C5', .45], ['B4', .45], ['A4', .9], ['F5', .3], ['F5', .15], ['E5', .45], ['C5', .45], ['D5', .45], ['C5', 1.1]];
    M.forEach(([k, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = N[k];
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + d * .95);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); t += d; });
  } catch (e) { }
}
function bdSay(txt) { try { if (typeof say === 'function') return say(txt); const u = new SpeechSynthesisUtterance(txt); u.lang = 'vi-VN'; speechSynthesis.speak(u); } catch (e) { } }

function bdParty(x) {
  if ($('#bdOv')) return;
  const nm = bdFirst(x.s.name), ov = document.createElement('div'); ov.id = 'bdOv';
  const bal = Array.from({ length: 12 }, (_, i) => `<span class="bd-bal" style="left:${(i * 8.5 + Math.random() * 4) | 0}%;animation-duration:${5 + Math.random() * 4}s;animation-delay:${Math.random() * 3}s;font-size:${26 + Math.random() * 20 | 0}px">${['🎈', '🎈', '🎉', '⭐', '🎈', '💖'][i % 6]}</span>`).join('');
  ov.innerHTML = `${bal}<div class="bx"><div style="font-size:15px;letter-spacing:3px;font-weight:700">🎊 HAPPY BIRTHDAY 🎊</div>
    <h2>Chúc mừng sinh nhật<br>${h(nm)}!</h2><p>${x.age > 0 ? `Tròn <b style="font-size:22px">${x.age}</b> tuổi rồi! ` : ''}Chúc con luôn khỏe mạnh, chăm ngoan, học giỏi và thật nhiều niềm vui 💕</p>
    <div class="bd-cake" id="bdCake"><span class="bd-cand" id="bdCand">${'🕯️'.repeat(Math.min(x.age, 10))}</span>🎂</div>
    <p class="sm" id="bdTip" style="margin-top:10px">👆 Chạm vào bánh để thổi nến!</p>
    <button class="btn" id="bdX" style="background:#fff;color:#7c3aed;border:0;font-weight:800;padding:10px 26px;border-radius:99px">Cảm ơn ạ! 🥰</button></div>`;
  document.body.appendChild(ov); bdConfetti(120); bdSong();
  setTimeout(() => bdSay(`Chúc mừng sinh nhật ${nm}! Chúc con ${x.age > 0 ? 'tròn ' + x.age + ' tuổi ' : ''}luôn khỏe mạnh, học giỏi và thật vui!`), 9500);
  ov.querySelector('#bdCake').onclick = () => { const c = ov.querySelector('#bdCand'); if (c.classList.contains('out')) return; c.classList.add('out'); ov.querySelector('#bdTip').textContent = '🎉 Giỏi quá! Điều ước sẽ thành hiện thực!'; bdConfetti(140); if (typeof beep === 'function') beep(true); };
  ov.querySelector('#bdX').onclick = () => ov.remove();
}

function bdCards() {
  if (S.tab !== 'home' || !S.data || !$('#v') || $('#bdBox')) return;
  const all = bdStudents(), has = all.filter(x => x.dob).sort((a, b) => a.days - b.days);
  const box = document.createElement('div'); box.id = 'bdBox'; let html = '';
  has.filter(x => x.days === 0).forEach(x => {
    const bal = Array.from({ length: 7 }, (_, i) => `<span class="bd-bal" style="left:${i * 14 + 3}%;animation-duration:${6 + i % 3}s;animation-delay:${i * .7}s">${i % 2 ? '🎈' : '🎉'}</span>`).join('');
    html += `<div class="card bd-card">${bal}<div class="bd-flag">${'🔺🔻'.repeat(9)}</div><div class="bd-age">${x.age}</div>
      <div class="bd-t">🎂 Chúc mừng sinh nhật<br>${h(bdFirst(x.s.name))}!</div><div class="bd-s">Hôm nay con tròn <b>${x.age} tuổi</b> · ${dmy(x.dob)}<br>Chúc con mạnh khỏe, chăm ngoan, học giỏi! 💖</div>
      <div class="row" style="margin-top:10px;position:relative"><button class="btn" data-bdp="${x.s.id}">🎉 Mở tiệc sinh nhật</button></div></div>`;
  });
  has.filter(x => x.days > 0 && x.days <= 7).forEach(x => {
    let p = {}; try { p = JSON.parse(LS.get(bdKey(x), '{}')) || {}; } catch (e) { }
    const done = BD_PLAN.filter(k => p[k[0]]).length, pct = Math.round(done / BD_PLAN.length * 100);
    html += `<div class="card bd-up"><div class="row"><div class="bd-days"><b>${x.days}</b><span>ngày nữa</span></div><div class="f">
      <div class="bd-h">🎈 Sắp sinh nhật ${h(bdFirst(x.s.name))}</div><div class="sm mu">${WD[x.date.getDay() || 7]} ${p2(x.date.getDate())}/${p2(x.date.getMonth() + 1)}/${x.y} · tròn <b>${x.age}</b> tuổi</div></div></div>
      ${S.me.role === 'ph' ? `<div class="bd-bar"><i style="width:${pct}%"></i></div><div class="sm mu" style="margin-bottom:6px">Kế hoạch chuẩn bị: ${done}/${BD_PLAN.length} việc</div>
      <div class="bd-ck" data-bdk="${bdKey(x)}">${BD_PLAN.map(k => `<button data-k="${k[0]}" class="${p[k[0]] ? 'on' : ''}">${k[1]}</button>`).join('')}</div>` : `<div class="sm" style="margin-top:6px">Con háo hức chờ ngày sinh nhật nhé! 🥳</div>`}</div>`;
  });
  const later = has.filter(x => x.days > 7);
  if (later.length && S.me.role !== 'gv') html += `<div class="card"><div class="b sm" style="margin-bottom:6px">🎂 Sinh nhật các con</div><div class="bd-list">${later.map(x => `<div>🎁 <b>${h(bdFirst(x.s.name))}</b> · ${x.dob.slice(8)}/${x.dob.slice(5, 7)} · còn ${x.days} ngày</div>`).join('')}</div></div>`;
  const miss = all.filter(x => !x.dob);
  if (miss.length && S.me.role === 'ph' && LS.get('bdHide', '') !== today()) html += `<div class="card bd-up"><div class="row"><span style="font-size:26px">🎂</span><div class="f sm">Thêm <b>ngày sinh</b> cho ${miss.map(x => h(bdFirst(x.s.name))).join(', ')} để trang chủ nhắc và tổ chức chúc mừng sinh nhật.</div></div>
    <div class="row" style="margin-top:8px">${miss.map(x => `<button class="btn s p" data-bde="${x.s.id}">＋ ${h(bdFirst(x.s.name))}</button>`).join('')}<button class="btn s o" id="bdHide">Để sau</button></div></div>`;
  if (!html) return;
  box.innerHTML = html; const v = $('#v'); if (!v) return;
  const first = v.querySelector('.card'); v.insertBefore(box, has.some(x => x.days === 0) || !first ? v.firstChild : first.nextSibling);
  box.querySelectorAll('[data-bdp]').forEach(b => b.onclick = () => bdParty(has.find(x => x.s.id === b.dataset.bdp)));
  box.querySelectorAll('[data-bde]').forEach(b => b.onclick = () => studentForm(S.data.students.find(s => s.id === b.dataset.bde)));
  box.querySelectorAll('.bd-ck').forEach(ck => ck.querySelectorAll('button').forEach(b => b.onclick = () => {
    let p = {}; try { p = JSON.parse(LS.get(ck.dataset.bdk, '{}')) || {}; } catch (e) { }
    p[b.dataset.k] = !p[b.dataset.k]; LS.set(ck.dataset.bdk, JSON.stringify(p)); b.classList.toggle('on', !!p[b.dataset.k]);
    const done = BD_PLAN.filter(k => p[k[0]]).length, card = ck.closest('.card'); card.querySelector('.bd-bar i').style.width = Math.round(done / BD_PLAN.length * 100) + '%';
    card.querySelector('.bd-bar').nextElementSibling.textContent = `Kế hoạch chuẩn bị: ${done}/${BD_PLAN.length} việc`; if (done === BD_PLAN.length) { bdConfetti(60); toast('Đã chuẩn bị xong! 🎉', 'ok'); }
  }));
  const hd = box.querySelector('#bdHide'); if (hd) hd.onclick = () => { LS.set('bdHide', today()); hd.closest('.card').remove(); };
  const td = has.find(x => x.days === 0); if (td && LS.get('bdParty_' + td.s.id, '') !== today()) { LS.set('bdParty_' + td.s.id, today()); setTimeout(() => bdParty(td), 600); }
}
const _vTkbBD = vTkb;
vTkb = function () { const r = _vTkbBD.apply(this, arguments); try { bdCards(); } catch (e) { console.warn(e); } return r; };

/* 2.34 — Chúc mừng ở mọi màn hình: tự mở tiệc sinh nhật 1 lần/ngày khi mở app; dải chúc mừng ở tab Bài học, Tiếng Anh, Trò chơi, Truyện */
function bdEverywhere() {
  if (!S.data || !S.me) return;
  const td = bdStudents().filter(x => x.dob && x.days === 0);
  if (!td.length) return;
  if (S.tab === 'home') { try { bdCards(); } catch (e) { } }
  else if (['learn', 'eng', 'game', 'story', 'more'].includes(S.tab) && $('#v') && !$('#bdBan')) {
    $('#v').insertAdjacentHTML('afterbegin', `<div class="card bd-card" id="bdBan" style="padding:12px 14px;min-height:0"><div class="bd-t" style="font-size:22px">🎂 Chúc mừng sinh nhật ${td.map(x => h(bdFirst(x.s.name)) + (x.age > 0 ? ` (${x.age} tuổi)` : '')).join(', ')}!</div><div class="row" style="margin-top:8px;position:relative"><button class="btn" id="bdBanB">🎉 Mở tiệc sinh nhật</button></div></div>`);
    $('#bdBanB').onclick = () => bdParty(td[0]);
  }
  const x = td.find(z => LS.get('bdParty_' + z.s.id, '') !== today());
  if (x && !$('#bdOv') && !$('#play[style*="flex"]')) { LS.set('bdParty_' + x.s.id, today()); setTimeout(() => bdParty(x), 700); }
}
const _renderBD = render;
render = function () { const r = _renderBD.apply(this, arguments); try { bdEverywhere(); } catch (e) { } return r; };
