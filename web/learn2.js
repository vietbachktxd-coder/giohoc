/* GIỜ HỌC — 🎓 HỌC LỚP 1 theo Chương trình GDPT 2018 (bám sát SGK Kết nối tri thức)
   Mô hình minh họa: khung 10 ô, que tính, tia số, thước cm, hình khối 3D, vị trí, lịch tuần, đặt tính.
   Bản đồ bài học, chú cú dẫn đường, tập viết bằng ngón tay, đọc hiểu theo 8 chủ điểm. */
'use strict';

/* ============ MÔ HÌNH MINH HỌA (SVG / HTML) ============ */
const ILL = {
  row: (e, n, cls) => `<div class="irow ${cls || ''}">${Array.from({ length: n }, () => `<span>${e}</span>`).join('')}</div>`,
  frame: (n, c) => `<svg viewBox="0 0 210 90" class="ill"><rect x="2" y="2" width="206" height="86" rx="8" fill="#fff" stroke="#0f766e" stroke-width="3"/>${[...Array(10)].map((_, i) => { const x = 10 + (i % 5) * 40, y = 8 + Math.floor(i / 5) * 40;
    return `<rect x="${x}" y="${y}" width="36" height="36" rx="5" fill="#f0fdfa" stroke="#99f6e4"/>${i < n ? `<circle cx="${x + 18}" cy="${y + 18}" r="13" fill="${c || '#ef4444'}"/>` : ''}`; }).join('')}</svg>`,
  sticks: n => { const t = Math.floor(n / 10), u = n % 10; let s = '', x = 6;
    for (let i = 0; i < t; i++) { for (let k = 0; k < 10; k++) s += `<rect x="${x + k * 3.2}" y="6" width="2.4" height="74" rx="1" fill="#f59e0b"/>`; s += `<rect x="${x - 2}" y="38" width="36" height="7" rx="3" fill="#dc2626"/>`; x += 44; }
    for (let k = 0; k < u; k++) { s += `<rect x="${x}" y="6" width="5" height="74" rx="2" fill="#f59e0b"/>`; x += 10; }
    return `<svg viewBox="0 0 ${Math.max(x + 6, 120)} 86" class="ill wide">${s}</svg>`; },
  line: (lo, hi, step, miss) => { const n = (hi - lo) / step, W = 300; let s = `<line x1="10" y1="40" x2="${W - 6}" y2="40" stroke="#0f172a" stroke-width="3"/><polygon points="${W - 6},34 ${W + 4},40 ${W - 6},46"/>`;
    for (let i = 0; i <= n; i++) { const x = 14 + i * (W - 34) / n, v = lo + i * step; s += `<line x1="${x}" y1="32" x2="${x}" y2="48" stroke="#0f172a" stroke-width="2"/>` + (v === miss ? `<rect x="${x - 13}" y="52" width="26" height="24" rx="6" fill="#fde68a" stroke="#f59e0b"/><text x="${x}" y="70" text-anchor="middle" font-size="16" font-weight="800">?</text>` : `<text x="${x}" y="70" text-anchor="middle" font-size="${n > 10 ? 11 : 15}" font-weight="700">${v}</text>`); }
    return `<svg viewBox="0 0 ${W + 10} 82" class="ill wide">${s}</svg>`; },
  ruler: (len, what) => { let s = `<rect x="10" y="58" width="290" height="38" rx="4" fill="#fde68a" stroke="#ca8a04"/>`;
    for (let i = 0; i <= 12; i++) { const x = 16 + i * 23; s += `<line x1="${x}" y1="58" x2="${x}" y2="${i % 5 === 0 ? 76 : 70}" stroke="#713f12" stroke-width="2"/><text x="${x}" y="91" text-anchor="middle" font-size="10">${i}</text>`; }
    const w = len * 23;
    s += what === 'key' ? `<rect x="16" y="22" width="${w - 14}" height="18" rx="9" fill="#60a5fa"/><circle cx="${16 + w - 10}" cy="31" r="12" fill="#2563eb"/>`
      : `<rect x="16" y="20" width="${w - 22}" height="22" fill="#facc15" stroke="#a16207"/><rect x="16" y="20" width="10" height="22" fill="#f472b6"/><polygon points="${16 + w - 22},20 ${16 + w},31 ${16 + w - 22},42" fill="#fde68a" stroke="#a16207"/><polygon points="${16 + w - 6},28 ${16 + w},31 ${16 + w - 6},34" fill="#0f172a"/>`;
    return `<svg viewBox="0 0 310 100" class="ill wide">${s}</svg>`; },
  cube: c => `<svg viewBox="0 0 100 100" class="ill sm3"><polygon points="20,35 55,35 55,85 20,85" fill="${c}"/><polygon points="20,35 40,18 75,18 55,35" fill="${c}" style="filter:brightness(1.25)"/><polygon points="55,35 75,18 75,68 55,85" fill="${c}" style="filter:brightness(.8)"/></svg>`,
  box: c => `<svg viewBox="0 0 120 100" class="ill sm3"><polygon points="10,40 80,40 80,82 10,82" fill="${c}"/><polygon points="10,40 30,24 100,24 80,40" fill="${c}" style="filter:brightness(1.25)"/><polygon points="80,40 100,24 100,66 80,82" fill="${c}" style="filter:brightness(.8)"/></svg>`,
  ball: c => `<svg viewBox="0 0 100 100" class="ill sm3"><circle cx="50" cy="52" r="34" fill="${c}"/><ellipse cx="38" cy="38" rx="10" ry="7" fill="#fff8"/></svg>`,
  cyl: c => `<svg viewBox="0 0 100 100" class="ill sm3"><rect x="25" y="25" width="50" height="55" fill="${c}"/><ellipse cx="50" cy="80" rx="25" ry="9" fill="${c}"/><ellipse cx="50" cy="25" rx="25" ry="9" fill="${c}" style="filter:brightness(1.25)"/></svg>`,
  shape: (k, c) => `<svg viewBox="0 0 100 100" class="ill sm3"><g fill="${c}">${{ tron: '<circle cx="50" cy="50" r="38"/>', vuong: '<rect x="14" y="14" width="72" height="72" rx="3"/>', tg: '<polygon points="50,10 92,86 8,86"/>', cn: '<rect x="4" y="27" width="92" height="46" rx="3"/>' }[k]}</g></svg>`,
  week: (k, mark) => `<div class="wkday">${['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'].map((d, i) => `<span class="${i === k ? 'on' : ''} ${i === mark ? 'q' : ''}">${i === mark ? '?' : d}</span>`).join('')}</div>`,
  col: (a, op, b) => `<div class="dtinh"><div>${a}</div><div><i>${op}</i>${b}</div><div class="ln"></div><div>?</div></div>`
};
const COL = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#ec4899', '#14b8a6'];
const ES = ['🍎', '🍊', '⭐', '🐟', '🌸', '🎈', '🐝', '🍌', '🚗', '🐤', '🍓', '🦋', '🐞', '🧁', '⚽'];
const CHU = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
function docSo(n) { if (n <= 10) return CHU[n]; const c = Math.floor(n / 10), u = n % 10; return (c === 1 ? 'mười' : CHU[c] + ' mươi') + (u === 0 ? '' : ' ' + (u === 1 && c > 1 ? 'mốt' : u === 5 ? 'lăm' : u === 4 && c > 1 ? 'tư' : CHU[u])); }

/* ============ TOÁN — 10 chủ đề ============ */
const T = {
  nhieuit: () => { const e1 = pick(ES), e2 = pick(ES.filter(x => x !== e1)), a = 2 + rnd(7); let b = 2 + rnd(7); if (rnd(4) === 0) b = a;
    const r = a > b ? 0 : a < b ? 1 : 2, o = [`Hàng ${e1} nhiều hơn`, `Hàng ${e2} nhiều hơn`, 'Hai hàng bằng nhau'];
    return { t: 'Hàng nào nhiều hơn?', big: ILL.row(e1, a) + ILL.row(e2, b), o, a: r, long: true, sayAns: true }; },
  dem: () => { const n = rnd(11), m = pick(['frame', 'row', 'row']), e = pick(ES); return Object.assign({ t: 'Có bao nhiêu?', big: m === 'frame' ? ILL.frame(n, pick(COL)) : n ? ILL.row(e, n, 'wrap') : '<div class="irow">∅</div>' }, numOpts(n, 0, 10)); },
  docso: () => { const n = rnd(11); return pick([Object.assign({ t: 'Số nào?', say: CHU[n], big: `<span class="wd">${CHU[n]}</span>` }, numOpts(n, 0, 10)), (() => { const o = opts4(n, [...Array(11).keys()]); return { t: `Số ${n} đọc là gì?`, big: `<span class="lt">${n}</span>`, o: o.map(z => CHU[z]), a: o.indexOf(n), sayAns: true }; })()]); },
  sosanh: () => { const a = rnd(11), b = rnd(3) ? rnd(11) : a, r = a > b ? '>' : a < b ? '<' : '=', o = ['>', '<', '='], e = pick(ES);
    return { t: 'Điền dấu >, <, =', big: `<div class="cmp"><div>${ILL.row(e, a, 'wrap s')}<b>${a}</b></div><span class="lt">?</span><div>${ILL.row(e, b, 'wrap s')}<b>${b}</b></div></div>`, o: o.map(x => `<span class="lt">${x}</span>`), a: o.indexOf(r) }; },
  tach: () => { const n = 3 + rnd(8), a = 1 + rnd(n - 1), b = n - a, c1 = pick(COL), c2 = pick(COL.filter(x => x !== c1));
    const dots = `<div class="irow">${'<span class="dot" style="background:C1"></span>'.repeat(a).replace(/C1/g, c1)}${'<span class="dot" style="background:C2"></span>'.repeat(b).replace(/C2/g, c2)}</div>`;
    return Object.assign({ t: `${n} gồm ${a} và mấy?`, say: `${n} gồm ${a} và mấy?`, big: dots + `<div class="tachbox"><b>${n}</b><div><span>${a}</span><span>?</span></div></div>` }, numOpts(b, 0, 10)); },
  hinh: () => { const K = [['tron', 'Hình tròn'], ['vuong', 'Hình vuông'], ['tg', 'Hình tam giác'], ['cn', 'Hình chữ nhật']], x = pick(K), c = pick(COL);
    return pick([{ t: 'Đây là hình gì?', big: ILL.shape(x[0], c), o: shuf(K).map(z => z[1]), get a() { return this.o.indexOf(x[1]); }, sayAns: true },
      (() => { const o = shuf(K); return { t: `Chọn ${x[1].toLowerCase()}`, say: 'Chọn ' + x[1], o: o.map(z => ILL.shape(z[0], pick(COL))), a: o.indexOf(x) }; })()]); },
  demhinh: () => { const K = ['tron', 'vuong', 'tg', 'cn'], N = { tron: 'hình tròn', vuong: 'hình vuông', tg: 'hình tam giác', cn: 'hình chữ nhật' }, ask = pick(K), L = [];
    const n = 1 + rnd(5); for (let i = 0; i < n; i++) L.push(ask); while (L.length < 9) L.push(pick(K.filter(k => k !== ask)));
    return Object.assign({ t: `Có mấy ${N[ask]}?`, say: `Có mấy ${N[ask]}?`, big: `<div class="sgridI">${shuf(L).map(k => ILL.shape(k, pick(COL))).join('')}</div>` }, numOpts(n, 0, 9)); },
  cong: () => { const a = rnd(8), b = rnd(11 - a), e = pick(ES);
    return Object.assign({ t: 'Tính', big: `<div class="eqn">${a ? ILL.row(e, a, 'wrap s') : ''}<b>+</b>${b ? ILL.row(e, b, 'wrap s') : ''}</div><span class="lt">${a} + ${b} = ?</span>`, say: `${a} cộng ${b} bằng mấy?` }, numOpts(a + b, 0, 10)); },
  tru: () => { const a = 1 + rnd(10), b = rnd(a + 1), e = pick(ES);
    return Object.assign({ t: 'Tính', big: `<div class="irow wrap s">${Array.from({ length: a }, (_, i) => `<span class="${i >= a - b ? 'gone' : ''}">${e}</span>`).join('')}</div><span class="lt">${a} − ${b} = ?</span>`, say: `${a} trừ ${b} bằng mấy?` }, numOpts(a - b, 0, 10)); },
  bang10: () => { const p = rnd(2), a = rnd(11), b = p ? rnd(11 - a) : rnd(a + 1); const blank = rnd(3);
    const r = p ? a + b : a - b, show = [a, p ? '+' : '−', b, '=', r]; const ans = [a, b, r][blank]; show[[0, 2, 4][blank]] = '?';
    return Object.assign({ t: 'Số nào thích hợp?', big: `<span class="lt">${show.join(' ')}</span>` }, numOpts(ans, 0, 10)); },
  theotranh: () => { const p = rnd(2), a = 1 + rnd(6), b = 1 + rnd(p ? 9 - a : a - 1 || 1), e = pick(ES), right = p ? `${a} + ${b} = ${a + b}` : `${a} − ${b} = ${a - b}`;
    const W = new Set([right]); while (W.size < 4) { const x = 1 + rnd(9), y = 1 + rnd(5); W.add(rnd(2) ? `${x} + ${y} = ${x + y}` : x > y ? `${x} − ${y} = ${x - y}` : `${y} + ${x} = ${x + y}`); }
    const o = shuf([...W]); const pic = p ? `<div class="eqn">${ILL.row(e, a, 'wrap s')}<b>và</b>${ILL.row(e, b, 'wrap s')}</div>` : `<div class="irow wrap s">${Array.from({ length: a }, (_, i) => `<span class="${i >= a - b ? 'gone' : ''}">${e}</span>`).join('')}</div>`;
    return { t: 'Chọn phép tính đúng với tranh', big: pic, o, a: o.indexOf(right) }; },
  khoi: () => { const K = [['Khối lập phương', ILL.cube], ['Khối hộp chữ nhật', ILL.box], ['Quả bóng (khối cầu)', ILL.ball], ['Lon (khối trụ)', ILL.cyl]], x = pick(K.slice(0, 2)), c = pick(COL);
    return pick([(() => { const o = shuf(K); return { t: `Chọn ${x[0].toLowerCase()}`, say: 'Chọn ' + x[0], o: o.map(z => z[1](pick(COL))), a: o.indexOf(x) }; })(),
      (() => { const o = shuf(K.slice(0, 2).concat([['Hình vuông', null], ['Hình chữ nhật', null]])); return { t: 'Đây là khối gì?', big: x[1](c), o: o.map(z => z[0]), a: o.findIndex(z => z[0] === x[0]), sayAns: true }; })()]); },
  vitri: () => { const obj = pick(['🎁', '🪑', '🏠', '🚌', '📦']), who = pick(['🐱', '🐶', '🐤', '⚽', '🐰']), P2 = [['ở trên', 1], ['ở dưới', 7], ['bên trái', 3], ['bên phải', 5]], x = pick(P2);
    if (rnd(4) === 0) { const t3 = shuf(['🐱', '🐶', '🐰']); const o = shuf(t3); return { t: 'Con vật nào ở giữa?', big: `<div class="irow">${t3.map(z => `<span>${z}</span>`).join('')}</div>`, o, a: o.indexOf(t3[1]) }; }
    const g = [...Array(9)].map((_, i) => `<span>${i === 4 ? obj : i === x[1] ? who : ''}</span>`).join('');
    const o = shuf(P2); return { t: `${who} ở đâu so với ${obj}?`, big: `<div class="pos">${g}</div>`, o: o.map(z => z[0]), a: o.indexOf(x), sayAns: true }; },
  chuc: () => { const n = 11 + rnd(89); return pick([Object.assign({ t: 'Có bao nhiêu que tính?', big: ILL.sticks(n) }, numOpts(n, 10, 99)),
    Object.assign({ t: `Số ${n} gồm mấy chục và mấy đơn vị?`, big: `<span class="lt">${n}</span>` }, (() => { const r = `${Math.floor(n / 10)} chục, ${n % 10} đơn vị`, W = new Set([r]); while (W.size < 4) W.add(`${1 + rnd(9)} chục, ${rnd(10)} đơn vị`); const o = shuf([...W]); return { o, a: o.indexOf(r), long: true }; })())]); },
  doc100: () => { const n = 11 + rnd(89); return pick([Object.assign({ t: 'Viết số', say: docSo(n), big: `<span class="wd">${docSo(n)}</span>` }, numOpts(n, 10, 99)),
    (() => { const o = opts4(n, [...Array(89)].map((_, i) => i + 11).filter(v => Math.abs(v - n) < 12 || v % 10 === n % 10)); return { t: `Số ${n} đọc là gì?`, big: `<span class="lt">${n}</span>`, o: o.map(docSo), a: o.indexOf(n), sayAns: true }; })()]); },
  ss100: () => { const a = 10 + rnd(90), b = rnd(3) ? 10 + rnd(90) : a, r = a > b ? '>' : a < b ? '<' : '=', o = ['>', '<', '='];
    return { t: 'Điền dấu >, <, =', big: `<span class="lt">${a} ? ${b}</span>`, o: o.map(x => `<span class="lt">${x}</span>`), a: o.indexOf(r) }; },
  tiaso: () => { if (rnd(2)) { const m = rnd(11); return Object.assign({ t: 'Số nào còn thiếu trên tia số?', big: ILL.line(0, 10, 1, m) }, numOpts(m, 0, 10)); }
    const m = 10 * rnd(11); return Object.assign({ t: 'Số tròn chục nào còn thiếu?', big: ILL.line(0, 100, 10, m) }, (() => { const o = opts4(m, [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]); return { o: o.map(String), a: o.indexOf(m) }; })()); },
  daingan: () => { const a = 3 + rnd(9); let b = 3 + rnd(9); while (b === a) b = 3 + rnd(9); const dai = rnd(2);
    const pen = (l, c, lb) => `<div class="pen"><b>${lb}</b><svg viewBox="0 0 300 30" class="ill wide"><rect x="4" y="5" width="${l * 22}" height="20" fill="${c}"/><polygon points="${4 + l * 22},5 ${18 + l * 22},15 ${4 + l * 22},25" fill="#fde68a"/></svg></div>`;
    const r = dai ? (a > b ? 0 : 1) : (a < b ? 0 : 1); return { t: `Bút chì nào ${dai ? 'dài' : 'ngắn'} hơn?`, say: `Bút chì nào ${dai ? 'dài' : 'ngắn'} hơn?`, big: pen(a, '#3b82f6', 'A') + pen(b, '#ef4444', 'B'), o: ['Bút chì A', 'Bút chì B'], a: r }; },
  docm: () => { const n = 2 + rnd(11), w = pick(['pen', 'key']); return Object.assign({ t: `${w === 'pen' ? 'Bút chì' : 'Chìa khóa'} dài mấy xăng-ti-mét?`, say: `${w === 'pen' ? 'Bút chì' : 'Chìa khóa'} dài mấy xăng ti mét?`, big: ILL.ruler(n, w) },
    (() => { const r = numOpts(n, 1, 12); r.o = r.o.map(x => x + ' cm'); return r; })()); },
  c100a: () => { const a = 10 + rnd(80), b = 1 + rnd(9 - a % 10 || 1); const bb = Math.min(b, 9 - a % 10); return Object.assign({ t: 'Tính', big: `<span class="lt">${a} + ${bb} = ?</span>` }, numOpts(a + bb, 0, 99)); },
  c100b: () => { const a = 11 + rnd(88), u = a % 10, b = rnd(u + 1); return Object.assign({ t: 'Tính', big: `<span class="lt">${a} − ${b} = ?</span>` }, numOpts(a - b, 0, 99)); },
  c100c: () => { const p = rnd(2); let a, b; if (p) { const t1 = 1 + rnd(8), t2 = 1 + rnd(9 - t1), u1 = rnd(10), u2 = rnd(10 - u1); a = t1 * 10 + u1; b = t2 * 10 + u2; } else { const t1 = 2 + rnd(8), t2 = 1 + rnd(t1 - 1), u1 = rnd(10), u2 = rnd(u1 + 1); a = t1 * 10 + u1; b = t2 * 10 + u2; }
    return Object.assign({ t: 'Đặt tính rồi tính', big: ILL.col(a, p ? '+' : '−', b) }, numOpts(p ? a + b : a - b, 0, 99)); },
  loivan: () => { const L = [['Tổ Một có {a} bạn, tổ Hai có {b} bạn. Cả hai tổ có bao nhiêu bạn?', '+', '👧👦'], ['Mẹ mua {a} quả trứng, đã ăn {b} quả. Còn lại bao nhiêu quả trứng?', '-', '🥚'], ['Vườn có {a} cây cam và {b} cây bưởi. Vườn có tất cả bao nhiêu cây?', '+', '🌳'], ['Lớp em có {a} quyển truyện, cho thư viện mượn {b} quyển. Còn lại mấy quyển?', '-', '📚'], ['Bến xe có {a} ô tô, thêm {b} ô tô vào bến. Bến có tất cả mấy ô tô?', '+', '🚌']];
    const x = pick(L), big = rnd(2); let a, b;
    if (x[1] === '+') { if (big) { a = 10 * (1 + rnd(5)) + rnd(10); b = 10 * rnd(4) + rnd(10 - a % 10); if (!b) b = 10; } else { a = 1 + rnd(8); b = 1 + rnd(9 - a); } }
    else { if (big) { a = 10 * (2 + rnd(7)) + rnd(10); b = 10 * rnd(Math.floor(a / 10)) + rnd(a % 10 + 1); if (!b) b = 10; } else { a = 3 + rnd(8); b = 1 + rnd(a - 1); } }
    const txt = x[0].replace('{a}', a).replace('{b}', b); return Object.assign({ t: txt, say: txt, big: `<span style="font-size:56px">${x[2]}</span>`, long: true }, numOpts(x[1] === '+' ? a + b : a - b, 0, 99)); },
  gio: toan.gio,
  thu: () => { const k = rnd(7), sau = rnd(2), m = (k + (sau ? 1 : 6)) % 7, D = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật']; const o = opts4(m, [0, 1, 2, 3, 4, 5, 6]);
    return { t: `Hôm nay là ${D[k]}. ${sau ? 'Ngày mai' : 'Hôm qua'} là thứ mấy?`, say: `Hôm nay là ${D[k]}. ${sau ? 'Ngày mai' : 'Hôm qua'} là thứ mấy?`, big: ILL.week(k, -1), o: o.map(i => D[i]), a: o.indexOf(m), sayAns: true }; }
};
const mix = (...g) => () => pick(g)();
const traceN = () => { const n = rnd(10); return { trace: String(n), t: `Tô số ${n}`, say: 'Tô số ' + CHU[n] }; };

/* ============ TIẾNG VIỆT — Học vần + 8 chủ điểm ============ */
const GHEP = [['ch', 'chó', '🐕'], ['gh', 'ghế', '🪑'], ['gi', 'giỏ', '🧺'], ['kh', 'khỉ', '🐒'], ['ng', 'ngựa', '🐴'], ['ngh', 'nghé', '🐃'], ['nh', 'nhà', '🏠'], ['ph', 'phở', '🍜'], ['qu', 'quạt', '🪭'], ['th', 'thỏ', '🐰'], ['tr', 'tre', '🎋'], ['gi', 'giày', '👟']];
const VANK = [['uya', 'đêm khuya', '🌙'], ['uây', 'khuấy bột', '🥣'], ['oong', 'cái xoong', '🍲'], ['oăn', 'tóc xoăn', '👩‍🦱'], ['uyên', 'thuyền', '⛵'], ['oai', 'điện thoại', '📱'], ['oay', 'xoáy nước', '🌀'], ['uân', 'mùa xuân', '🌸'], ['uât', 'nghệ thuật', '🎨'], ['oach', 'kế hoạch', '📋'], ['uơ', 'huơ vòi', '🐘'], ['uynh', 'phụ huynh', '👨‍👩‍👧']];
const tvGhep = () => { const x = pick(GHEP), o = opts4(x, GHEP, z => z[0]);
  return pick([{ t: `“${x[1]}” bắt đầu bằng chữ ghép nào?`, say: x[1], big: x[2], o: o.map(z => `<span class="lt">${z[0]}</span>`), a: o.indexOf(x) }, { t: `Hình nào có chữ “${x[0]}”?`, say: x[1], big: `<span class="lt">${x[0]}</span>`, o: o.map(z => z[2]), a: o.indexOf(x) }]); };
const tvVanK = () => { const x = pick(VANK), o = opts4(x, VANK, z => z[0]); return { t: `“${x[1]}” có vần gì?`, say: x[1], big: x[2], o: o.map(z => `<span class="lt">${z[0]}</span>`), a: o.indexOf(x) }; };
const traceL = g => () => { const L = LET.slice(g[0], g[1]), x = pick(L); return { trace: x[0], t: `Tô chữ ${x[0]}`, say: 'Tô chữ ' + x[1] }; };
const BAI = [
  ['Tôi và các bạn', 'Bạn mới', '👧🧒', 'Lớp em có bạn mới tên là Hà. Hà nhút nhát nên ít nói. Giờ ra chơi, Nam rủ Hà chơi nhảy dây. Hà cười thật tươi. Từ đó, Hà và Nam là đôi bạn thân.',
    [['Bạn mới tên là gì?', ['Hà', 'Nam', 'Lan', 'Minh'], 0], ['Lúc mới đến, Hà thế nào?', ['😶 Nhút nhát, ít nói', '😆 Nói nhiều', '😠 Hay cáu', '😴 Buồn ngủ'], 0], ['Nam rủ Hà chơi gì?', ['🪢 Nhảy dây', '⚽ Đá bóng', '🎨 Vẽ tranh', '📚 Đọc sách'], 0], ['Cuối cùng, Hà và Nam là…', ['🤝 Đôi bạn thân', 'Anh em', 'Hàng xóm', 'Người lạ'], 0]]],
  ['Mái ấm gia đình', 'Bữa cơm tối', '🍚👨‍👩‍👧', 'Tối nào, cả nhà em cũng quây quần bên mâm cơm. Bố kể chuyện vui. Mẹ gắp thức ăn cho bà. Em và anh dọn bát đũa. Bữa cơm thật ấm áp.',
    [['Cả nhà quây quần bên đâu?', ['🍚 Mâm cơm', '📺 Ti vi', '🚗 Ô tô', '🛏️ Giường'], 0], ['Mẹ gắp thức ăn cho ai?', ['👵 Bà', '👦 Anh', '👨 Bố', '🐱 Mèo'], 0], ['Em và anh làm gì?', ['🥢 Dọn bát đũa', '📺 Xem ti vi', '🎮 Chơi game', '😴 Đi ngủ'], 0], ['Bữa cơm thế nào?', ['🥰 Ấm áp', '😢 Buồn', '😠 Ồn ào', '🥶 Lạnh lẽo'], 0]]],
  ['Mái trường mến yêu', 'Cô giáo của em', '👩‍🏫🏫', 'Cô giáo em có giọng nói dịu dàng. Cô dạy em đọc, dạy em viết. Khi em ngã, cô đỡ em dậy và xoa đầu em. Em rất yêu cô.',
    [['Giọng nói của cô thế nào?', ['🎶 Dịu dàng', '📢 To và gắt', '🤐 Rất nhỏ', '🎤 Hay hát'], 0], ['Cô dạy em những gì?', ['📖 Đọc và viết', '🍳 Nấu ăn', '🚴 Đi xe', '🏊 Bơi'], 0], ['Khi em ngã, cô làm gì?', ['🤗 Đỡ em dậy', '😂 Cười', '🚶 Đi qua', '📞 Gọi điện'], 0]]],
  ['Điều em cần biết', 'Đi đường an toàn', '🚦🚸', 'Khi qua đường, em nắm tay bố mẹ. Đèn đỏ thì dừng lại, đèn xanh mới được đi. Ngồi sau xe máy, em luôn đội mũ bảo hiểm.',
    [['Khi qua đường, em làm gì?', ['🤝 Nắm tay bố mẹ', '🏃 Chạy thật nhanh', '📱 Xem điện thoại', '🙈 Nhắm mắt'], 0], ['Đèn nào thì phải dừng lại?', ['🔴 Đèn đỏ', '🟢 Đèn xanh', '⚪ Đèn trắng', '🔵 Đèn xanh dương'], 0], ['Ngồi sau xe máy, em phải…', ['⛑️ Đội mũ bảo hiểm', '🧍 Đứng lên', '🙌 Giơ tay', '🎈 Cầm bóng bay'], 0]]],
  ['Bài học từ cuộc sống', 'Kiến và chim bồ câu', '🐜🕊️', 'Kiến khát nước, bò xuống suối thì bị trượt chân. Bồ câu thả cho kiến một chiếc lá. Kiến bám vào lá và lên được bờ. Hôm sau, kiến cắn chân người thợ săn để cứu bồ câu.',
    [['Vì sao kiến bị rơi xuống suối?', ['💧 Trượt chân khi uống nước', '🌧️ Trời mưa', '🐦 Chim đẩy', '🏊 Đi bơi'], 0], ['Bồ câu cứu kiến bằng gì?', ['🍃 Chiếc lá', '🪵 Cành cây', '🧵 Sợi dây', '🪨 Hòn đá'], 0], ['Kiến đã làm gì để cứu bồ câu?', ['🦵 Cắn chân thợ săn', '📢 Kêu to', '🏃 Chạy đi', '😴 Đi ngủ'], 0], ['Câu chuyện khuyên em điều gì?', ['🤝 Giúp đỡ lẫn nhau', '🏃 Chạy nhanh', '💧 Uống nhiều nước', '🌳 Trồng cây'], 0]]],
  ['Thiên nhiên kì thú', 'Mùa xuân', '🌸🐦', 'Mùa xuân đến, cây cối đâm chồi nảy lộc. Hoa đào, hoa mai nở rộ. Chim én bay về ríu rít. Ai cũng vui tươi.',
    [['Bài nói về mùa nào?', ['🌸 Mùa xuân', '☀️ Mùa hè', '🍂 Mùa thu', '❄️ Mùa đông'], 0], ['Hoa nào nở rộ?', ['🌸 Hoa đào, hoa mai', '🌻 Hoa hướng dương', '🌹 Hoa hồng', '🪷 Hoa sen'], 0], ['Loài chim nào bay về?', ['🐦 Chim én', '🦆 Con vịt', '🦉 Cú mèo', '🐧 Chim cánh cụt'], 0]]],
  ['Thế giới trong mắt em', 'Cầu vồng', '🌈☔', 'Sau cơn mưa, trên bầu trời hiện ra cầu vồng. Cầu vồng có bảy màu rực rỡ. Bé reo lên: “Đẹp quá!”. Mẹ bảo cầu vồng xuất hiện khi có nắng sau mưa.',
    [['Cầu vồng hiện ra khi nào?', ['🌦️ Sau cơn mưa có nắng', '🌙 Ban đêm', '❄️ Khi có tuyết', '🌫️ Khi có sương mù'], 0], ['Cầu vồng có mấy màu?', ['7 màu', '3 màu', '5 màu', '10 màu'], 0], ['Bé reo lên thế nào?', ['“Đẹp quá!”', '“Sợ quá!”', '“Mưa rồi!”', '“Đi ngủ thôi!”'], 0]]],
  ['Đất nước và con người', 'Lá cờ Tổ quốc', '🇻🇳🏫', 'Sáng thứ Hai, trường em chào cờ. Lá cờ đỏ sao vàng tung bay trước gió. Chúng em đứng nghiêm, hát Quốc ca. Em yêu Tổ quốc Việt Nam.',
    [['Trường em chào cờ vào lúc nào?', ['📅 Sáng thứ Hai', 'Chiều thứ Sáu', 'Tối Chủ nhật', 'Trưa thứ Tư'], 0], ['Lá cờ Tổ quốc có màu gì?', ['🇻🇳 Đỏ, sao vàng', 'Xanh, sao trắng', 'Vàng, sao đỏ', 'Trắng, sao xanh'], 0], ['Khi chào cờ, các em làm gì?', ['🧍 Đứng nghiêm, hát Quốc ca', '🗣️ Nói chuyện', '🏃 Chạy nhảy', '🍬 Ăn kẹo'], 0]]]
];
const baiQ = i => { const b = BAI[i]; let bag = [];
  return () => { if (!bag.length) bag = shuf(b[4].slice()).concat([null, null]);
    const x = bag.pop(); if (x) { const o = shuf(x[1].map((t, k) => [t, k])); return { t: x[0], say: x[0], read: b, o: o.map(z => z[0]), a: o.findIndex(z => z[1] === x[2]), long: true }; }
    const words = b[3].replace(/[.,!:“”]/g, '').split(/\s+/).filter(w => w.length > 1), w = pick(words), fake = shuf([...new Set(LET.map(z => z[2]).concat(VAN.map(z => z[1])))]).filter(z => !b[3].includes(z)).slice(0, 3), o = shuf([w].concat(fake));
    return { t: 'Tiếng nào có trong bài đọc?', read: b, o, a: o.indexOf(w), sayAns: true }; }; };

/* ============ TỰ NHIÊN & XÃ HỘI: bổ sung câu hỏi ============ */
Object.entries({
  'Gia đình': [['Nhà em có những phòng nào?', ['🛏️ Phòng ngủ, phòng khách, bếp', '🏫 Lớp học', '🏥 Phòng khám', '🛒 Quầy hàng'], 0], ['Khi bị bỏng, em cần làm gì ngay?', ['🚿 Xả nước mát, gọi người lớn', '🧈 Bôi mỡ', '🙈 Giấu đi', '🏃 Chạy ra ngoài'], 0]],
  'Trường học': [['Ở thư viện, em cần…', ['🤫 Giữ trật tự', '📢 Nói to', '🏃 Chạy nhảy', '🍔 Ăn uống'], 0], ['Đồ dùng nào để kẻ đường thẳng?', ['📏 Thước kẻ', '🧽 Bọt biển', '🎒 Cặp', '🖍️ Bút sáp'], 0]],
  'Cộng đồng': [['Ai giữ gìn trật tự, an ninh?', ['👮 Chú công an', '👩‍🍳 Đầu bếp', '👨‍🎨 Họa sĩ', '🧑‍🌾 Nông dân'], 0], ['Ở chợ, người ta làm gì?', ['🛒 Mua và bán hàng', '📚 Học bài', '😴 Ngủ', '🏥 Khám bệnh'], 0]],
  'Thực vật & động vật': [['Con vật nào được nuôi để trông nhà?', ['🐶 Con chó', '🐟 Con cá', '🐝 Con ong', '🦋 Con bướm'], 0], ['Bộ phận nào của cây giúp cây hút nước?', ['🌱 Rễ', '🌸 Hoa', '🍎 Quả', '🍃 Lá'], 0]],
  'Con người & sức khỏe': [['Tai giúp em làm gì?', ['👂 Nghe', '👀 Nhìn', '👃 Ngửi', '👅 Nếm'], 0], ['Ăn uống thế nào cho khỏe?', ['🥗 Ăn đủ chất, uống đủ nước', '🍬 Ăn nhiều kẹo', '🥤 Uống nước ngọt thay nước lọc', '⏭️ Bỏ bữa sáng'], 0]],
  'Trái đất & bầu trời': [['Mặt trời mọc ở hướng nào?', ['🌅 Phía đông', 'Phía tây', 'Phía bắc', 'Phía nam'], 0], ['Khi có giông sét, em nên…', ['🏠 Vào nhà trú', '🌳 Đứng dưới gốc cây', '🏊 Đi bơi', '🪁 Thả diều'], 0]]
}).forEach(([k, v]) => XH[k].push(...v));
const XHIC = { 'Gia đình': '🏠', 'Trường học': '🏫', 'Cộng đồng': '🏘️', 'Thực vật & động vật': '🌿', 'Con người & sức khỏe': '💪', 'Trái đất & bầu trời': '🌏' };
EN.greet = [['hello', 'xin chào', '👋'], ['goodbye', 'tạm biệt', '🙋'], ['thank you', 'cảm ơn', '🙏'], ['sorry', 'xin lỗi', '🙇'], ['good morning', 'chào buổi sáng', '🌅'], ['good night', 'chúc ngủ ngon', '🌙']]; ENT.greet = 'Chào hỏi';

/* ============ CHƯƠNG TRÌNH (chương: id bắt đầu bằng #) ============ */
SUBJ = [
  { id: 'tv', name: 'Tiếng Việt', ic: '🔤', col: '#e11d48', units: [
    ['#1', 'Học vần · Âm và chữ'], ['tv1', 'Âm a → g', tvLet([0, 10]), '🅰️'], ['tv2', 'Âm h → p', tvLet([10, 20]), '🔡'], ['tv3', 'Âm q → y', tvLet([20, 29]), '🔠'], ['tvg', 'Chữ ghép: ch, gh, nh, ng…', tvGhep, '🐕'], ['tv4', 'Dấu thanh', tvTone, '〽️'],
    ['tvw1', 'Tập viết chữ a → g', traceL([0, 10]), '✍️'], ['tvw2', 'Tập viết chữ h → y', traceL([10, 29]), '✍️'],
    ['#2', 'Học vần · Vần'], ['tv5', 'Vần an, am, ong…', tvVan([0, 12]), '🍊'], ['tv6', 'Vần oa, ua, ao…', tvVan([12, 24]), '🦀'], ['tv7', 'Vần ai, ay, iêu…', tvVan([24, 36]), '🪁'], ['tvk', 'Vần khó: uya, oong, uyên…', tvVanK, '⛵'],
    ['tv8', 'Đọc từ có hình', tvWord, '🖼️'], ['tv9', 'Đọc câu ngắn', tvCau, '📝'],
    ['#3', 'Luyện tập tổng hợp · 8 chủ điểm'], ...BAI.map((b, i) => ['tvb' + (i + 1), b[0] + ': ' + b[1], baiQ(i), b[2].slice(0, 2)])] },
  { id: 'toan', name: 'Toán', ic: '🔢', col: '#2563eb', units: [
    ['#1', 'Chủ đề 1 · Các số từ 0 đến 10'], ['t11', 'Nhiều hơn, ít hơn, bằng nhau', T.nhieuit, '⚖️'], ['t12', 'Đếm số đến 10', T.dem, '🔟'], ['t13', 'Đọc, viết số 0–10', T.docso, '🔢'], ['t14', 'So sánh: lớn hơn, bé hơn, bằng nhau', T.sosanh, '🐊'], ['t15', 'Mấy và mấy (tách, gộp số)', T.tach, '🧩'], ['t16', 'Tập viết số', traceN, '✍️'],
    ['#2', 'Chủ đề 2 · Làm quen với một số hình phẳng'], ['t21', 'Hình vuông, tròn, tam giác, chữ nhật', T.hinh, '🔺'], ['t22', 'Đếm hình', T.demhinh, '🟦'],
    ['#3', 'Chủ đề 3 · Phép cộng, trừ trong phạm vi 10'], ['t31', 'Phép cộng trong phạm vi 10', T.cong, '➕'], ['t32', 'Phép trừ trong phạm vi 10', T.tru, '➖'], ['t33', 'Bảng cộng, bảng trừ', T.bang10, '🧮'], ['t34', 'Viết phép tính theo tranh', T.theotranh, '🖼️'],
    ['#4', 'Chủ đề 4 · Hình khối, vị trí và định hướng'], ['t41', 'Khối lập phương, khối hộp chữ nhật', T.khoi, '🧊'], ['t42', 'Trên – dưới, phải – trái, ở giữa', T.vitri, '🧭'],
    ['#5', 'Chủ đề 5 · Ôn tập học kì 1'], ['t51', 'Ôn tập học kì 1', mix(T.dem, T.sosanh, T.tach, T.cong, T.tru, T.hinh, T.khoi, T.vitri), '🏁'],
    ['#6', 'Chủ đề 6 · Các số đến 100'], ['t61', 'Chục và đơn vị (que tính)', T.chuc, '🥢'], ['t62', 'Đọc, viết số có hai chữ số', T.doc100, '💯'], ['t63', 'So sánh số có hai chữ số', T.ss100, '⚖️'], ['t64', 'Tia số, số tròn chục', T.tiaso, '📏'],
    ['#7', 'Chủ đề 7 · Độ dài và đo độ dài'], ['t71', 'Dài hơn, ngắn hơn', T.daingan, '✏️'], ['t72', 'Đo độ dài: xăng-ti-mét', T.docm, '📐'],
    ['#8', 'Chủ đề 8 · Cộng, trừ (không nhớ) trong phạm vi 100'], ['t81', 'Phép cộng dạng 14 + 3', T.c100a, '➕'], ['t82', 'Phép trừ dạng 17 − 3', T.c100b, '➖'], ['t83', 'Đặt tính: cộng, trừ số có hai chữ số', T.c100c, '🧮'], ['t84', 'Giải bài toán có lời văn', T.loivan, '📖'],
    ['#9', 'Chủ đề 9 · Thời gian, giờ và lịch'], ['t91', 'Xem giờ đúng', T.gio, '🕐'], ['t92', 'Các ngày trong tuần', T.thu, '📅'],
    ['#10', 'Chủ đề 10 · Ôn tập cuối năm'], ['t10', 'Ôn tập cuối năm', mix(T.chuc, T.ss100, T.c100c, T.docm, T.gio, T.thu, T.loivan, T.bang10), '🏆']] },
  { id: 'ta', name: 'Tiếng Anh', ic: '🅰️', col: '#7c3aed', units: [['#1', 'Starter · Làm quen'], ['ta0', 'ABC', enABC, '🔤'], ['tag', 'Chào hỏi', enQ('greet'), '👋'], ['#2', 'Chủ đề từ vựng'], ...Object.keys(EN).filter(k => k !== 'greet').map((k, i) => ['ta' + (i + 1), ENT[k], enQ(k), EN[k][0][2]])] },
  { id: 'xh', name: 'Tự nhiên & Xã hội', ic: '🌳', col: '#16a34a', units: [['#1', '6 chủ đề theo chương trình'], ...Object.keys(XH).map((k, i) => ['xh' + (i + 1), k, xhQ(k), XHIC[k]])] }
];
buildUnits();

/* ============ BẢN ĐỒ BÀI HỌC ============ */
subjView = function (id) {
  const sj = SUBJ.find(s => s.id === id), st = statOf(curSid()), RU = realU(sj), cur = (RU.find(u => !((st.best[u[0]] || {}).stars >= 2)) || [])[0];
  let k = 0, html = '';
  sj.units.forEach(u => {
    if (u[0].startsWith('#')) { html += `<div class="chap" style="background:${sj.col}">${h(u[1])}</div>`; k = 0; return; }
    const b = st.best[u[0]], s = b ? b.stars : 0, off = [0, 38, 58, 38, 0, -38, -58, -38][k++ % 8];
    html += `<div class="node ${u[0] === cur ? 'cur' : ''} ${s >= 2 ? 'done' : ''}" style="--x:${off}px;--c:${sj.col}" data-u="${u[0]}"><button>${u[3] || '⭐'}</button><div class="nlb"><b>${h(u[1])}</b><span class="stars">${'★'.repeat(s)}<i>${'★'.repeat(3 - s)}</i></span></div></div>`;
  });
  modal(`${head(sj.ic + ' ' + sj.name)}<div class="map" style="--c:${sj.col}">${html}</div>`, el => {
    el.querySelectorAll('[data-u]').forEach(d => d.onclick = () => { closeModal(); play(d.dataset.u); });
    const c = el.querySelector('.node.cur'); if (c) setTimeout(() => c.scrollIntoView({ block: 'center', behavior: 'smooth' }), 120);
  });
  $('#modal .sh').classList.add('tall');
};

/* ============ MÀN HÌNH LÀM BÀI: cú dẫn đường, đọc bài, tập viết ============ */
const OWL = `<svg viewBox="0 0 100 100" class="owl"><ellipse cx="50" cy="60" rx="34" ry="36" fill="#a16207"/><ellipse cx="50" cy="68" rx="22" ry="24" fill="#fde68a"/><circle cx="36" cy="44" r="14" fill="#fff"/><circle cx="64" cy="44" r="14" fill="#fff"/><circle class="eye" cx="38" cy="45" r="6"/><circle class="eye" cx="62" cy="45" r="6"/><polygon points="50,52 44,58 56,58" fill="#f97316"/><polygon points="22,22 30,36 36,28" fill="#a16207"/><polygon points="78,22 70,36 64,28" fill="#a16207"/></svg>`;
function owlSay(txt, mood) { const b = $('#owlb'); if (!b) return; b.textContent = txt; const w = $('#owlw'); w.className = 'owlw ' + (mood || ''); void w.offsetWidth; w.classList.add('go'); }
showQ = function () {
  const q = P.qs[P.i], box = $('#play'); box.style.setProperty('--sc', P.u.s.col);
  const readCard = q.read && (P.i === 0 || !P.readShown) ? `<div class="readc"><div class="rt">${q.read[2]} <b>${h(q.read[1])}</b></div><p>${h(q.read[3]).split(' ').map(w => `<span>${w}</span>`).join(' ')}</p><button class="btn s o" id="pRead">🔊 Nghe đọc bài</button></div>` : q.read ? `<button class="btn s o" id="pReadAgain" style="margin:0 auto">📖 Xem lại bài đọc</button>` : '';
  box.innerHTML = `<div class="ptop"><button class="btn s o" id="pX">✕</button><div class="pbar f"><i style="width:${P.i / P.qs.length * 100}%;background:${P.u.s.col}"></i></div><b>${P.i + 1}/${P.qs.length}</b></div>
    <div class="pq">${readCard}<div class="pt">${h(q.t)}</div>${q.big ? `<div class="pbig">${q.big}</div>` : ''}${q.say && !q.trace ? `<button class="spk" id="pS">🔊</button>` : ''}
    ${q.trace ? `<div class="trw"><canvas id="trc" width="300" height="300"></canvas></div><div class="row gap"><button class="btn o" id="trX">↺ Xóa</button><button class="btn p" id="trOk">✔ Xong</button></div>` : ''}</div>
    ${q.trace ? '' : `<div class="popts ${q.long || q.o.some(x => String(x).replace(/<[^>]+>/g, '').length > 14) ? 'long' : ''}">${q.o.map((x, i) => `<button data-o="${i}">${x}</button>`).join('')}</div>`}
    <div class="owlw" id="owlw">${OWL}<div class="owlb" id="owlb">${P.i === 0 ? 'Cố lên nào! 💪' : pick(['Câu tiếp theo nhé!', 'Con làm tốt lắm!', 'Tập trung nào!'])}</div></div>`;
  $('#pX').onclick = endPlay;
  const sp = $('#pS'); if (sp) sp.onclick = () => say(q.say, q.lang);
  const rd = $('#pRead'); if (rd) { P.readShown = true; rd.onclick = () => karaoke(q.read[3]); setTimeout(() => karaoke(q.read[3]), 300); }
  else if (q.say) setTimeout(() => say(q.say, q.lang), 250);
  const ra = $('#pReadAgain'); if (ra) ra.onclick = () => modal(`${head(q.read[2] + ' ' + h(q.read[1]))}<p style="font-size:20px;line-height:1.7">${h(q.read[3])}</p><button class="btn p w" id="rr">🔊 Nghe đọc</button>`, el => el.querySelector('#rr').onclick = () => say(q.read[3]));
  P.tries = 0;
  if (q.trace) return traceInit(q);
  box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const ok = +b.dataset.o === q.a, first = !P.tries; answer(+b.dataset.o, b); owlSay(ok ? pick(['Đúng rồi! 🎉', 'Giỏi quá! ⭐', 'Tuyệt vời! 👏']) : P.tries >= 2 ? 'Đáp án đúng có viền xanh nhé 👀' : 'Thử lại nhé! 🤔', ok ? 'happy' : 'sad'); });
};
function karaoke(text) {
  say(text); const sp = [...document.querySelectorAll('.readc p span')]; if (!sp.length) return;
  const per = 380; sp.forEach((s, i) => setTimeout(() => { sp.forEach(z => z.classList.remove('on')); s.classList.add('on'); if (i === sp.length - 1) setTimeout(() => s.classList.remove('on'), per); }, i * per));
}
function traceInit(q) {
  const cv = $('#trc'), g = cv.getContext('2d'), W = 300, ink = document.createElement('canvas'); ink.width = ink.height = W; const gi = ink.getContext('2d');
  const font = `bold ${q.trace.length > 1 ? 150 : 230}px "Segoe UI", system-ui, sans-serif`;
  const mask = document.createElement('canvas'); mask.width = mask.height = W; const gm = mask.getContext('2d');
  gm.font = font; gm.textAlign = 'center'; gm.textBaseline = 'middle'; gm.fillText(q.trace, W / 2, W / 2 + 10);
  const draw = () => { g.clearRect(0, 0, W, W); g.fillStyle = '#fff'; g.fillRect(0, 0, W, W);
    g.strokeStyle = '#e2e8f0'; g.lineWidth = 1; [75, 150, 225].forEach(y => { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); });
    g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fce7f3'; g.fillText(q.trace, W / 2, W / 2 + 10);
    g.setLineDash([6, 6]); g.lineWidth = 3; g.strokeStyle = '#f472b6'; g.strokeText(q.trace, W / 2, W / 2 + 10); g.setLineDash([]); g.drawImage(ink, 0, 0); };
  draw(); let down = false, last = null;
  const pt = e => { const r = cv.getBoundingClientRect(), t = e.touches ? e.touches[0] : e; return [(t.clientX - r.left) * W / r.width, (t.clientY - r.top) * W / r.height]; };
  const mv = e => { if (!down) return; e.preventDefault(); const p = pt(e); gi.strokeStyle = P.u.s.col; gi.lineWidth = 22; gi.lineCap = gi.lineJoin = 'round'; gi.beginPath(); gi.moveTo(...(last || p)); gi.lineTo(...p); gi.stroke(); last = p; draw(); };
  cv.addEventListener('pointerdown', e => { down = true; last = pt(e); cv.setPointerCapture(e.pointerId); mv(e); });
  cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', () => { down = false; last = null; });
  $('#trX').onclick = () => { gi.clearRect(0, 0, W, W); draw(); };
  $('#trOk').onclick = () => {
    const m = gm.getImageData(0, 0, W, W).data, d = gi.getImageData(0, 0, W, W).data; let tot = 0, cov = 0, ink2 = 0, out = 0;
    for (let i = 3; i < m.length; i += 16) { const inM = m[i] > 0, inD = d[i] > 0; if (inM) { tot++; if (inD) cov++; } if (inD) { ink2++; if (!inM) out++; } }
    const c = cov / Math.max(1, tot), o = out / Math.max(1, ink2);
    if (c >= .5 && o <= .55) { if (!P.tries) P.ok++; beep(true); owlSay(pick(['Con viết đẹp lắm! ✨', 'Chữ thật đẹp! 🌟']), 'happy'); setTimeout(() => { P.i++; P.i < P.qs.length ? showQ() : finish(); }, 800); }
    else { P.tries++; if (P.tries === 1) P.wrong.push(P.i); beep(false); owlSay(c < .5 ? 'Tô kín theo nét chữ hồng nhé ✏️' : 'Cẩn thận, tô trong nét chữ nhé 🙂', 'sad'); if (P.tries >= 3) { P.i++; setTimeout(() => P.i < P.qs.length ? showQ() : finish(), 700); } }
  };
}

/* ============ GIỌNG ĐỌC CÔ GIÁO (ưu tiên giọng nữ miền Bắc) ============ */
const NORTH = /linh|hoaimy|hoài my|hoai my|google tiếng việt|google vietnamese|vi-vn-x-vif|vi-vn-x-gft|vi-vn-language/i, MALE = /namminh|nam minh|\ban\b|male|vi-vn-x-vic|vi-vn-x-vid/i;
function webVoice(lang) {
  const all = (window.speechSynthesis && speechSynthesis.getVoices()) || [], key = lang === 'en' ? 'voiceEn' : 'voiceVi';
  const L = all.filter(v => v.lang.replace('_', '-').toLowerCase().startsWith(lang === 'en' ? 'en-us' : 'vi'));
  return L.find(v => v.name === LS.get(key, '')) || (lang === 'en' ? L[0] : L.find(v => NORTH.test(v.name) && !MALE.test(v.name)) || L.find(v => !MALE.test(v.name)) || L[0]);
}
say = function (text, lang) {
  if (!text || LS.get('mute', false)) return;
  const plain = String(text).replace(/<[^>]+>/g, '').replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/−/g, ' trừ ').replace(/\+/g, ' cộng ').trim();
  if (NATIVE && Native.speak) { try { Native.speak(plain, lang || 'vi'); return; } catch (e) { } }
  try { const v = webVoice(lang); speechSynthesis.cancel();
    plain.split(/(?<=[.!?:;,…])\s+|\n+/).filter(Boolean).forEach(p => { const u = new SpeechSynthesisUtterance(p); u.lang = lang === 'en' ? 'en-US' : 'vi-VN'; if (v) u.voice = v;
      u.rate = LS.get('tRate', .75); u.pitch = LS.get('tPitch', 1.08); speechSynthesis.speak(u); }); } catch (e) { }
};
async function voiceForm() {
  let V = [];
  if (NATIVE && Native.voices) { Native.speak(' ', 'vi'); await new Promise(r => setTimeout(r, 900)); try { V = JSON.parse(Native.voices()).map(v => ({ name: v.name, lang: v.lang, tag: v.net ? 'cần mạng' : 'ngoại tuyến' })); } catch (e) { } }
  else { if (!speechSynthesis.getVoices().length) await new Promise(r => setTimeout(r, 700)); V = speechSynthesis.getVoices().filter(v => /^(vi|en-us)/i.test(v.lang.replace('_', '-'))).map(v => ({ name: v.name, lang: v.lang.slice(0, 2).toLowerCase(), tag: v.localService ? 'ngoại tuyến' : 'cần mạng' })); }
  const cur = { vi: LS.get('voiceVi', ''), en: LS.get('voiceEn', '') }, rate = LS.get('tRate', .75), pitch = LS.get('tPitch', 1.08);
  const vi = V.filter(v => v.lang === 'vi').sort((a, b) => (NORTH.test(b.name) && !MALE.test(b.name)) - (NORTH.test(a.name) && !MALE.test(a.name)));
  const row = v => `<div data-vn="${h(v.name)}" data-vl="${v.lang}" class="${cur[v.lang] === v.name ? 'sel' : ''}"><span class="f"><b>${h(v.name)}</b><div class="mu">${v.lang === 'vi' ? (NORTH.test(v.name) && !MALE.test(v.name) ? '⭐ Gợi ý: giọng nữ miền Bắc · ' : '') : 'Tiếng Anh · '}${v.tag}</div></span><button class="btn s o" data-try="${h(v.name)}">▶</button></div>`;
  modal(`${head('🔊 Giọng đọc cô giáo')}<p class="mu sm">Chọn giọng <b>nữ miền Bắc</b> để đọc bài giống cô giáo. Bấm ▶ để nghe thử, bấm vào tên để chọn.</p>
    <label>Tiếng Việt</label><div class="list-a vlist">${vi.map(row).join('') || '<div class="warn">Máy chưa có giọng tiếng Việt.</div>'}</div>
    <label>Tiếng Anh</label><div class="list-a vlist">${V.filter(v => v.lang === 'en').slice(0, 8).map(row).join('') || '<div class="mu sm">Dùng giọng mặc định</div>'}</div>
    <div class="g2"><div><label>Tốc độ đọc</label><input type="range" id="rt" min="0.5" max="1.1" step="0.05" value="${rate}"></div><div><label>Cao độ giọng</label><input type="range" id="pt" min="0.8" max="1.4" step="0.05" value="${pitch}"></div></div>
    ${NATIVE ? '<button class="btn o w" id="tsset" style="margin-top:10px">⚙ Tải thêm giọng đọc (Cài đặt điện thoại)</button><p class="mu sm">Trong Cài đặt: chọn <b>Dịch vụ lời nói của Google</b> → Cài đặt dữ liệu giọng nói → <b>Tiếng Việt</b> → chọn giọng nữ.</p>' : IOS ? '<p class="mu sm">iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt → tải giọng <b>Linh (nâng cao)</b>.</p>' : ''}
    <button class="btn p w" id="sv" style="margin-top:10px">Lưu</button>`, el => {
    const test = (name, lang) => { const r = +val(el, 'rt'), p = +val(el, 'pt'); if (NATIVE && Native.setVoice) Native.setVoice(lang, name, r, p); LS.set(lang === 'en' ? 'voiceEn' : 'voiceVi', name); LS.set('tRate', r); LS.set('tPitch', p); say(lang === 'en' ? 'Hello! Let us learn English together.' : 'Chào con! Hôm nay cô trò mình cùng học bài mới nhé.', lang); };
    el.querySelectorAll('[data-try]').forEach(b => b.onclick = e => { e.stopPropagation(); const d = b.closest('[data-vn]'); test(d.dataset.vn, d.dataset.vl); });
    el.querySelectorAll('[data-vn]').forEach(d => d.onclick = () => { el.querySelectorAll(`[data-vl="${d.dataset.vl}"]`).forEach(z => z.classList.toggle('sel', z === d)); test(d.dataset.vn, d.dataset.vl); });
    const ts = el.querySelector('#tsset'); if (ts) ts.onclick = () => Native.ttsSettings();
    el.querySelector('#sv').onclick = () => { const r = +val(el, 'rt'), p = +val(el, 'pt'); LS.set('tRate', r); LS.set('tPitch', p);
      ['vi', 'en'].forEach(l => { const s = el.querySelector(`.sel[data-vl="${l}"]`); if (NATIVE && Native.setVoice) Native.setVoice(l, s ? s.dataset.vn : LS.get(l === 'en' ? 'voiceEn' : 'voiceVi', ''), r, p); }); closeModal(); toast('Đã lưu giọng đọc', 'ok'); };
  });
}

/* ============ TAB HỌC: bố trí gọn, "Học tiếp" 1 chạm ============ */
function nextUnit(sid) {
  const st = statOf(sid); let best = null;
  SUBJ.forEach(sj => { const RU = realU(sj), done = RU.filter(u => (st.best[u[0]] || {}).stars >= 2).length, nx = RU.find(u => !((st.best[u[0]] || {}).stars >= 2));
    if (nx && (!best || done / RU.length < best.p)) best = { u: nx, sj, p: done / RU.length }; });
  return best;
}
vLearn = function () {
  const sid = curSid(), st = statOf(sid), L = stuL(), ph = S.me.role !== 'hs', lm = lim(sid), mins = Math.round(st.todaySecs / 60), nx = nextUnit(sid), nb = BADGES.filter(b => b[2](st)).length;
  const asg = (S.data.assign || []).filter(a => HT.list(a.studentIds).includes(sid)).map(a => ({ a, done: HT.list(a.units).filter(u => rowsOf(sid).some(x => x.unit === u && x.assignId === a.id)).length, n: HT.list(a.units).length })).filter(x => x.done < x.n);
  let html = L.length > 1 ? `<div class="tabs">${L.map(s => `<button data-ls="${s.id}" class="${s.id === sid ? 'on' : ''}">🧒 ${h(s.name)}</button>`).join('')}</div>` : '';
  html += `<div class="card lhero"><div class="row">${OWL.replace('class="owl"', 'class="owl" style="width:58px;height:58px"')}<div class="f"><b style="font-size:19px">Chào ${h(SN(sid))}!</b><div class="sm">⭐ ${st.stars} · 🔥 ${st.streak} ngày · ⏱ ${mins}${lm.max ? '/' + lm.max : ''} phút</div></div><button class="btn s o" id="vce" title="Giọng đọc">🔊</button></div>
    ${lm.max ? `<div class="pbar"><i style="width:${Math.min(100, mins / lm.max * 100)}%"></i></div>` : ''}
    ${nx ? `<button class="btn big w go" id="goNext" style="margin-top:10px">▶ Học tiếp: ${nx.sj.ic} ${h(nx.u[1])}</button>` : '<div class="b c" style="margin-top:8px">🎉 Con đã hoàn thành tất cả bài học!</div>'}</div>`;
  if (asg.length) html += `<div class="card"><h3>📌 Bài được giao</h3>${asg.map(x => `<div class="item" data-as="${x.a.id}" style="cursor:pointer"><div class="f"><b>${h(x.a.title)}</b><div class="mu">${x.done}/${x.n} bài${x.a.due ? ' · hạn ' + dmy(x.a.due) : ''}</div></div><button class="btn ok s">Làm</button></div>`).join('')}</div>`;
  html += `<div class="sgrid">${SUBJ.map(sj => { const RU = realU(sj), done = RU.filter(u => (st.best[u[0]] || {}).stars >= 2).length;
    return `<button class="sj" data-sj="${sj.id}" style="--c:${sj.col}"><span class="ic">${sj.ic}</span><b>${sj.name}</b><span class="sm">${done}/${RU.length} bài</span><i style="width:${done / RU.length * 100}%"></i></button>`; }).join('')}</div>`;
  if (st.weak.length) html += `<button class="btn o w" id="review" style="margin-bottom:12px">🔁 Ôn lại ${st.weak.length} bài chưa tốt</button>`;
  html += `<details class="card"><summary class="b">🏅 Huy hiệu ${nb}/${BADGES.length}</summary><div class="badges" style="margin-top:10px">${BADGES.map(b => `<span class="${b[2](st) ? 'got' : ''}">${b[0]}<small>${b[1]}</small></span>`).join('')}</div></details>`;
  if (ph) html += `<div class="row wrap gap" style="margin-bottom:12px"><button class="btn o f s" id="lTrack">📊 Theo dõi</button><button class="btn o f s" id="lAsg">📌 Giao bài</button>${S.me.role === 'ph' ? '<button class="btn o f s" id="lLim">⏱ Giới hạn</button>' : ''}</div>`;
  $('#v').innerHTML = html;
  document.querySelectorAll('#v [data-ls]').forEach(b => b.onclick = () => { LSID = b.dataset.ls; LS.set('learnSid', LSID); vLearn(); });
  document.querySelectorAll('#v [data-sj]').forEach(b => b.onclick = () => subjView(b.dataset.sj));
  document.querySelectorAll('#v [data-as]').forEach(b => b.onclick = () => { const x = asg.find(z => z.a.id === b.dataset.as); const left = HT.list(x.a.units).filter(u => !rowsOf(sid).some(r => r.unit === u && r.assignId === x.a.id)); play(left[0], x.a.id); });
  const on = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
  on('goNext', () => play(nx.u[0])); on('review', () => play(pick(st.weak))); on('lTrack', track); on('lAsg', asgList); on('lLim', limForm); on('vce', voiceForm);
  learnSync();
};
