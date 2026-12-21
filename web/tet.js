/* GD TIỂU HỌC 2.36 — Đếm ngược Tết Dương lịch và Tết Nguyên Đán (âm lịch) trên trang chủ, giao diện áp phích Tết. */
'use strict';
const TET_AM = { 2027: '2027-02-06', 2028: '2028-01-26', 2029: '2029-02-13', 2030: '2030-02-03', 2031: '2031-01-23', 2032: '2032-02-11', 2033: '2033-01-31', 2034: '2034-02-19', 2035: '2035-02-08', 2036: '2036-01-28' };
const CAN = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'], CHI = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'];
const canChi = y => CAN[y % 10] + ' ' + CHI[y % 12];
(function () { const st = document.createElement('style'); st.textContent = `
.tetc .hc{padding-bottom:10px}.tetc .hc.on{border-color:#ef4444;box-shadow:0 3px 0 #ef4444,0 0 0 3px #fde68a}
.tetc .tcn{font:800 34px/1 "Baloo 2",sans-serif;color:#c81e1e;margin:4px 0 0}.tetc .tu{font:700 12px "Baloo 2",sans-serif;color:#7c2d12}
.tetc .tk{display:inline-flex;gap:4px;margin-top:6px}.tetc .tk span{background:#b91c1c;color:#ffe08a;border-radius:7px;padding:2px 5px;font:800 13px "Baloo 2",sans-serif;min-width:26px}
.tetc .hd{font-size:20px!important}.tetc .hny{font:800 22px "Baloo 2",sans-serif;color:#c81e1e;margin:6px 0}
`; document.head.appendChild(st); })();
function tetList() {
  const t = today(), y = +t.slice(0, 4), L = [];
  [y, y + 1].forEach(Y => { const d = Y + '-01-01'; if (d >= t || d === t) L.push({ k: 'dl', d, t: 'TẾT DƯƠNG LỊCH', s: 'Năm mới ' + Y, n: HWD[hD(d).getDay()] }); });
  [y, y + 1].forEach(Y => { const d = TET_AM[Y]; if (d && d >= hAdd(t, -2)) L.push({ k: 'al', d, t: 'TẾT NGUYÊN ĐÁN', s: 'Xuân ' + canChi(Y) + ' ' + Y, n: 'Mùng 1 tháng Giêng' }); });
  const dl = L.find(x => x.k === 'dl'), al = L.find(x => x.k === 'al'); return [dl, al].filter(Boolean);
}
function tetCard() {
  const t = today(), L = tetList().filter(x => hDays(t, x.d) <= 60 && hDays(t, x.d) >= -2); if (!L.length) return '';
  const near = L.slice().sort((a, b) => a.d < b.d ? -1 : 1)[0], alY = L.find(x => x.k === 'al');
  const box = x => { const n = hDays(t, x.d), on = x === near;
    const body = n > 0 ? `<div class="tcn">${n}</div><div class="tu">NGÀY NỮA</div>${on ? '<div class="tk" data-tk="' + x.d + '"></div>' : ''}`
      : n === 0 ? `<div class="hny">🎆 HÔM NAY!</div>` : `<div class="hny">🧧 Mùng ${1 - n}</div>`;
    return `<div class="hc ${on ? 'on' : ''}"><i></i><b>${x.t}</b><div class="hd">${dmy(x.d)}</div><div class="hn">${h(x.n)}</div>${body}<div class="hn" style="margin-top:4px">${h(x.s)}</div></div>`; };
  const nn = hDays(t, near.d), msg = nn > 0 ? `Còn <b>${nn}</b> ngày nữa là đến ${near.k === 'al' ? 'Tết Nguyên Đán 🧧' : 'Tết Dương lịch 🎉'}`
    : near.k === 'al' ? '🧧 Chúc mừng năm mới! An khang thịnh vượng, vạn sự như ý!' : '🎉 Chúc mừng năm mới! Chúc con học giỏi, chăm ngoan!';
  return `<div class="card hol tet tetc" id="tetC"><span class="hl hl1">🏮</span><span class="hl hl2">🏮</span><span class="hm hm1">🌼</span><span class="hm hm2">🌸</span>
    <div class="ht">ĐẾM NGƯỢC ĐẾN TẾT${alY ? '<br>' + h(alY.s.toUpperCase()) : ''}</div><div class="hg" style="${L.length < 2 ? 'grid-template-columns:1fr' : ''}">${L.map(box).join('')}</div>
    <div class="hcd">${msg}</div></div>`;
}
let __tetT = 0;
function tetTick() { const e = $('#tetC [data-tk]'); if (!e) { clearInterval(__tetT); __tetT = 0; return; }
  const ms = hD(e.dataset.tk) - Date.now(); if (ms <= 0) return; const s = Math.floor(ms / 1e3) % 86400, p = n => String(n).padStart(2, '0');
  e.innerHTML = `<span>${p(Math.floor(s / 3600))}</span>:<span>${p(Math.floor(s / 60) % 60)}</span>:<span>${p(s % 60)}</span>`; }
function tetDecor() {
  if (!S.data || S.tab !== 'home' || $('#tetC')) return; const v = $('#v'); if (!v) return;
  const html = tetCard(); if (!html) return;
  const a = $('#v .hol:last-of-type') || $('#exC') || $('#rwB') || $('#kban'); if (a) a.insertAdjacentHTML('afterend', html); else v.insertAdjacentHTML('afterbegin', html);
  tetTick(); if (!__tetT) __tetT = setInterval(tetTick, 1000);
}
const _renderTet = render;
render = function () { const r = _renderTet.apply(this, arguments); try { tetDecor(); } catch (e) { console.warn(e); } return r; };
