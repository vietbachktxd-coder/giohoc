/* GIỜ HỌC — 🎓 HỌC LỚP 1: Tiếng Việt, Toán, Tiếng Anh, Tự nhiên & Xã hội
   Bài tập sinh ngẫu nhiên, đọc to bằng giọng nói, sao – huy hiệu, giới hạn giờ học, giao bài, theo dõi tiến độ. */
'use strict';
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const opts4 = (right, pool, key) => { key = key || (x => JSON.stringify(x)); const o = [right], seen = new Set([key(right)]); for (const x of shuf(pool)) { if (o.length >= 4) break; if (!seen.has(key(x))) { seen.add(key(x)); o.push(x); } } return shuf(o); };

/* ============ NỘI DUNG ============ */
const LET = [['a', 'a', 'áo', '👕'], ['ă', 'á', 'ăn cơm', '🍚'], ['â', 'ớ', 'ấm', '🫖'], ['b', 'bờ', 'bò', '🐄'], ['c', 'cờ', 'cá', '🐟'], ['d', 'dờ', 'dê', '🐐'], ['đ', 'đờ', 'đèn', '💡'], ['e', 'e', 'em bé', '👶'], ['ê', 'ê', 'ếch', '🐸'], ['g', 'gờ', 'gà', '🐔'],
  ['h', 'hờ', 'hoa', '🌸'], ['i', 'i', 'in', '🖨️'], ['k', 'ca', 'kéo', '✂️'], ['l', 'lờ', 'lá', '🍃'], ['m', 'mờ', 'mèo', '🐱'], ['n', 'nờ', 'nơ', '🎀'], ['o', 'o', 'ong', '🐝'], ['ô', 'ô', 'ô dù', '☂️'], ['ơ', 'ơ', 'ớt', '🌶️'], ['p', 'pờ', 'pin', '🔋'],
  ['q', 'quờ', 'quả táo', '🍎'], ['r', 'rờ', 'rùa', '🐢'], ['s', 'sờ', 'sao', '⭐'], ['t', 'tờ', 'tàu', '🚂'], ['u', 'u', 'ủng', '👢'], ['ư', 'ư', 'ước mơ', '✨'], ['v', 'vờ', 'voi', '🐘'], ['x', 'xờ', 'xe', '🚗'], ['y', 'i dài', 'y tá', '👩‍⚕️']];
const TONES = [['ngang', 'không dấu'], ['huyền', 'dấu huyền'], ['sắc', 'dấu sắc'], ['hỏi', 'dấu hỏi'], ['ngã', 'dấu ngã'], ['nặng', 'dấu nặng']];
const TV = { a: 'aàáảãạ', e: 'eèéẻẽẹ', o: 'oòóỏõọ', i: 'iìíỉĩị', u: 'uùúủũụ', 'ơ': 'ơờớởỡợ', 'ô': 'ôồốổỗộ' };
const TB = [['b', 'a'], ['c', 'a'], ['l', 'a'], ['m', 'a'], ['n', 'a'], ['t', 'a'], ['b', 'e'], ['m', 'e'], ['c', 'o'], ['b', 'o'], ['t', 'o'], ['b', 'i'], ['c', 'u'], ['m', 'ơ'], ['c', 'ô']];
const VAN = [['an', 'bàn tay', '✋'], ['ăn', 'khăn', '🧣'], ['âm', 'nấm', '🍄'], ['am', 'cam', '🍊'], ['em', 'kem', '🍦'], ['im', 'chim', '🐦'], ['um', 'chùm nho', '🍇'], ['ong', 'con ong', '🐝'], ['ông', 'ông', '👴'], ['ưng', 'trứng', '🥚'],
  ['anh', 'chanh', '🍋'], ['inh', 'kính', '👓'], ['ach', 'sách', '📕'], ['ich', 'lịch', '📅'], ['oa', 'hoa', '🌸'], ['uy', 'tàu thủy', '🚢'], ['ua', 'cua', '🦀'], ['ưa', 'dưa hấu', '🍉'], ['ao', 'sao', '⭐'], ['eo', 'mèo', '🐱'],
  ['au', 'rau', '🥬'], ['âu', 'gấu', '🐻'], ['oi', 'voi', '🐘'], ['ơi', 'bơi', '🏊'], ['ai', 'tai', '👂'], ['ay', 'máy bay', '✈️'], ['ây', 'cây', '🌳'], ['ui', 'núi', '⛰️'], ['uôi', 'chuối', '🍌'], ['iêu', 'diều', '🪁'],
  ['ươu', 'hươu', '🦌'], ['ương', 'giường', '🛏️'], ['en', 'đèn', '💡'], ['ep', 'dép', '🩴'], ['ăp', 'cặp', '🎒'], ['ôp', 'hộp', '📦']];
const CAU = [['Bò ăn cỏ.', '🐄'], ['Mẹ đi chợ.', '🛒'], ['Bé tưới cây.', '🪴'], ['Gà mẹ dẫn đàn gà con.', '🐔'], ['Bố đọc báo.', '📰'], ['Mèo bắt chuột.', '🐭'], ['Bé chơi bóng.', '⚽'], ['Trời mưa to.', '🌧️'],
  ['Cá bơi dưới nước.', '🐟'], ['Ông trồng hoa.', '🌸'], ['Chim hót trên cành.', '🐦'], ['Bé đánh răng.', '🪥'], ['Bé đi học.', '🏫'], ['Mặt trời mọc.', '🌅'], ['Bé ngủ ngon.', '😴'], ['Xe chạy trên đường.', '🚗']];
const EN = {
  colors: [['red', 'đỏ', '🔴'], ['blue', 'xanh dương', '🔵'], ['green', 'xanh lá', '🟢'], ['yellow', 'vàng', '🟡'], ['orange', 'cam', '🟠'], ['purple', 'tím', '🟣'], ['black', 'đen', '⚫'], ['white', 'trắng', '⚪'], ['brown', 'nâu', '🟤'], ['pink', 'hồng', '🌸']],
  numbers: [['one', 'một', '1'], ['two', 'hai', '2'], ['three', 'ba', '3'], ['four', 'bốn', '4'], ['five', 'năm', '5'], ['six', 'sáu', '6'], ['seven', 'bảy', '7'], ['eight', 'tám', '8'], ['nine', 'chín', '9'], ['ten', 'mười', '10']],
  animals: [['cat', 'con mèo', '🐱'], ['dog', 'con chó', '🐶'], ['bird', 'con chim', '🐦'], ['fish', 'con cá', '🐟'], ['duck', 'con vịt', '🦆'], ['cow', 'con bò', '🐄'], ['pig', 'con lợn', '🐷'], ['chicken', 'con gà', '🐔'], ['elephant', 'con voi', '🐘'], ['monkey', 'con khỉ', '🐒'], ['tiger', 'con hổ', '🐯'], ['rabbit', 'con thỏ', '🐰']],
  fruits: [['apple', 'quả táo', '🍎'], ['banana', 'quả chuối', '🍌'], ['orange', 'quả cam', '🍊'], ['grapes', 'quả nho', '🍇'], ['mango', 'quả xoài', '🥭'], ['watermelon', 'dưa hấu', '🍉'], ['strawberry', 'dâu tây', '🍓'], ['pineapple', 'quả dứa', '🍍']],
  family: [['father', 'bố', '👨'], ['mother', 'mẹ', '👩'], ['brother', 'anh / em trai', '👦'], ['sister', 'chị / em gái', '👧'], ['baby', 'em bé', '👶'], ['grandfather', 'ông', '👴'], ['grandmother', 'bà', '👵']],
  school: [['book', 'quyển sách', '📕'], ['pen', 'bút mực', '🖊️'], ['pencil', 'bút chì', '✏️'], ['ruler', 'thước kẻ', '📏'], ['bag', 'cặp sách', '🎒'], ['chair', 'cái ghế', '🪑'], ['teacher', 'cô giáo', '👩‍🏫'], ['school', 'trường học', '🏫']],
  body: [['eye', 'mắt', '👁️'], ['ear', 'tai', '👂'], ['nose', 'mũi', '👃'], ['mouth', 'miệng', '👄'], ['hand', 'bàn tay', '✋'], ['foot', 'bàn chân', '🦶'], ['tooth', 'răng', '🦷'], ['leg', 'chân', '🦵']]
};
const ENT = { colors: 'Màu sắc', numbers: 'Số đếm', animals: 'Con vật', fruits: 'Hoa quả', family: 'Gia đình', school: 'Đồ dùng học tập', body: 'Cơ thể' };
const XH = {
  'Gia đình': [['Ai sinh ra bố của em?', ['👴 Ông bà nội', '👨‍🏫 Thầy giáo', '👮 Chú công an', '👶 Em bé'], 0], ['Khi bố mẹ đi làm về mệt, em nên làm gì?', ['🥤 Rót nước mời bố mẹ', '📺 Bật ti vi thật to', '😭 Đòi đi chơi', '🙈 Trốn đi'], 0],
    ['Việc nào em có thể giúp mẹ?', ['🧺 Gấp quần áo', '🔥 Bật bếp ga', '🔌 Sửa điện', '🚗 Lái xe'], 0], ['Nhà em là nơi để…', ['🏠 Cả gia đình sum họp', '🛒 Mua bán', '🏥 Khám bệnh', '🏫 Học bài với cô'], 0], ['Đồ vật nào nguy hiểm, em không được chơi?', ['🔪 Dao', '🧸 Gấu bông', '📕 Sách', '⚽ Quả bóng'], 0]],
  'Trường học': [['Ở trường, ai dạy em học?', ['👩‍🏫 Thầy cô giáo', '👨‍🍳 Đầu bếp', '👨‍🌾 Bác nông dân', '👨‍🚒 Lính cứu hỏa'], 0], ['Khi muốn phát biểu trong lớp, em làm gì?', ['🙋 Giơ tay', '📢 Nói to ngay', '🚶 Đi ra ngoài', '😴 Ngủ'], 0],
    ['Phòng nào ở trường có nhiều sách để đọc?', ['📚 Thư viện', '🍽️ Nhà ăn', '🚻 Nhà vệ sinh', '🏃 Sân chơi'], 0], ['Giờ ra chơi, em nên chơi trò gì?', ['🪢 Nhảy dây', '🧗 Trèo cây cao', '👊 Đánh nhau', '🔥 Nghịch lửa'], 0], ['Rác sau khi ăn, em bỏ vào đâu?', ['🗑️ Thùng rác', '🌳 Gốc cây', '🪟 Ngăn bàn', '🚽 Sân trường'], 0]],
  'Cộng đồng': [['Ai giúp chữa bệnh cho mọi người?', ['👩‍⚕️ Bác sĩ', '👨‍🌾 Nông dân', '👷 Thợ xây', '🧑‍🍳 Đầu bếp'], 0], ['Đèn giao thông màu nào thì phải DỪNG lại?', ['🔴 Đỏ', '🟢 Xanh', '🟡 Vàng', '🔵 Xanh dương'], 0],
    ['Khi đi xe máy, em phải đội gì?', ['⛑️ Mũ bảo hiểm', '🧢 Mũ lưỡi trai', '👒 Nón lá', '🎩 Mũ ảo thuật'], 0], ['Ai trồng lúa làm ra gạo?', ['👨‍🌾 Bác nông dân', '👮 Công an', '💇 Thợ cắt tóc', '✈️ Phi công'], 0], ['Gặp người lạ cho kẹo rủ đi chơi, em làm gì?', ['🙅 Từ chối và báo bố mẹ', '😋 Nhận kẹo', '🚶 Đi theo', '🤫 Giữ bí mật'], 0]],
  'Thực vật & động vật': [['Cây cần gì để sống?', ['💧 Nước và ánh sáng', '🍬 Kẹo', '📺 Ti vi', '🎵 Âm nhạc'], 0], ['Con vật nào sống dưới nước?', ['🐟 Cá', '🐔 Gà', '🐄 Bò', '🐦 Chim'], 0],
    ['Con vật nào cho ta sữa?', ['🐄 Bò', '🐟 Cá', '🐝 Ong', '🐸 Ếch'], 0], ['Bộ phận nào của cây nằm dưới đất?', ['🌱 Rễ', '🌸 Hoa', '🍃 Lá', '🍎 Quả'], 0], ['Con vật nào biết bay?', ['🐦 Chim', '🐶 Chó', '🐢 Rùa', '🐟 Cá'], 0], ['Con ong làm ra gì?', ['🍯 Mật ong', '🥛 Sữa', '🥚 Trứng', '🧶 Len'], 0]],
  'Con người & sức khỏe': [['Em dùng bộ phận nào để nhìn?', ['👁️ Mắt', '👂 Tai', '👃 Mũi', '✋ Tay'], 0], ['Trước khi ăn, em phải làm gì?', ['🧼 Rửa tay', '📺 Xem ti vi', '🏃 Chạy nhảy', '😴 Đi ngủ'], 0],
    ['Mỗi ngày em đánh răng mấy lần?', ['🪥 Ít nhất 2 lần', 'Không cần', '1 lần mỗi tuần', 'Khi nào thích'], 0], ['Thức ăn nào tốt cho sức khỏe?', ['🥦 Rau xanh', '🍭 Kẹo mút', '🥤 Nước ngọt', '🍟 Đồ chiên'], 0], ['Ngồi học thế nào là đúng?', ['🧍 Lưng thẳng, mắt cách vở 25–30 cm', '🛌 Nằm học', '🙇 Cúi sát vở', '📺 Vừa học vừa xem ti vi'], 0]],
  'Trái đất & bầu trời': [['Ban ngày, trên trời có gì chiếu sáng?', ['☀️ Mặt trời', '🌙 Mặt trăng', '⭐ Ngôi sao', '💡 Bóng đèn'], 0], ['Trời sắp mưa thường có…', ['☁️ Mây đen', '🌈 Cầu vồng', '☀️ Nắng to', '⭐ Nhiều sao'], 0],
    ['Trời nắng to, em ra ngoài nên…', ['🧢 Đội mũ', '🧥 Mặc áo len', '🧣 Quàng khăn', '🥾 Đi ủng'], 0], ['Ban đêm, trên trời có…', ['🌙 Trăng và sao', '☀️ Mặt trời', '🌈 Cầu vồng', '🌤️ Nắng'], 0], ['Trời rét, em mặc gì?', ['🧥 Áo ấm', '🩳 Quần đùi', '👙 Đồ bơi', '🩴 Dép lê'], 0]]
};

/* ============ CÂU HỎI ============ */
/* q = { t: đề bài, say: đọc to, lang, big: hình/chữ lớn (HTML), o: [đáp án HTML], a: chỉ số đúng, ex: giải thích } */
const tvLet = g => () => { const L = LET.slice(g[0], g[1]); const x = pick(L);
  return pick([() => { const o = opts4(x, LET, z => z[0]); return { t: 'Nghe và chọn đúng chữ', say: x[1], o: o.map(z => `<span class="lt">${z[0]}</span>`), a: o.indexOf(x) }; },
    () => { const o = opts4(x, LET, z => z[0]); return { t: `Từ “${x[2]}” bắt đầu bằng chữ nào?`, say: x[2], big: x[3], o: o.map(z => `<span class="lt">${z[0]}</span>`), a: o.indexOf(x) }; },
    () => { const o = opts4(x, LET, z => z[0]); return { t: `Hình nào bắt đầu bằng chữ “${x[0]}”?`, say: x[1], big: `<span class="lt">${x[0]}</span>`, o: o.map(z => z[3]), a: o.indexOf(x) }; }])(); };
const tvTone = () => { const [c, v] = pick(TB), k = rnd(6), w = c + TV[v][k];
  return pick([() => { const o = shuf([0, 1, 2, 3, 4, 5]).filter(i => i !== k).slice(0, 3).concat(k); const oo = shuf(o); return { t: 'Nghe và chọn tiếng đúng', say: w, o: oo.map(i => `<span class="lt">${c + TV[v][i]}</span>`), a: oo.indexOf(k) }; },
    () => { const oo = shuf([0, 1, 2, 3, 4, 5]).filter(i => i !== k).slice(0, 3).concat(k); const o = shuf(oo); return { t: `Tiếng “${w}” có dấu gì?`, say: w, big: `<span class="lt">${w}</span>`, o: o.map(i => TONES[i][1]), a: o.indexOf(k) }; }])(); };
const tvVan = g => () => { const L = VAN.slice(g[0], g[1]), x = pick(L);
  return pick([() => { const o = opts4(x, VAN, z => z[0]); return { t: `“${x[1]}” có vần gì?`, say: x[1], big: x[2], o: o.map(z => `<span class="lt">${z[0]}</span>`), a: o.indexOf(x) }; },
    () => { const o = opts4(x, L.concat(VAN), z => z[0]); return { t: `Hình nào có vần “${x[0]}”?`, say: 'vần ' + x[0], big: `<span class="lt">${x[0]}</span>`, o: o.map(z => z[2]), a: o.indexOf(x) }; }])(); };
const tvWord = () => { const W = LET.map(z => [z[2], z[3]]).concat(VAN.map(z => [z[1], z[2]])), x = pick(W), o = opts4(x, W, z => z[1]);
  return pick([{ t: 'Đây là gì? Chọn từ đúng', big: x[1], o: o.map(z => z[0]), a: o.indexOf(x), sayAns: true }, { t: `Đọc từ: “${x[0]}”. Chọn hình đúng`, say: x[0], big: `<span class="wd">${x[0]}</span>`, o: o.map(z => z[1]), a: o.indexOf(x) }]); };
const tvCau = () => { const x = pick(CAU), o = opts4(x, CAU, z => z[0]);
  return pick([{ t: 'Câu nào đúng với hình?', big: x[1], o: o.map(z => z[0]), a: o.indexOf(x), sayAns: true }, { t: `Đọc câu: “${x[0]}” — chọn hình đúng`, say: x[0], o: o.map(z => z[1]), a: o.indexOf(x) }]); };

const numOpts = (r, lo, hi) => { const s = new Set([r]); let k = 0; while (s.size < 4 && k++ < 50) { const v = r + pick([-3, -2, -1, 1, 2, 3, 10, -10]); if (v >= lo && v <= hi) s.add(v); } while (s.size < 4) s.add(s.size + 100); const o = shuf([...s]); return { o: o.map(String), a: o.indexOf(r) }; };
const EMO = ['🍎', '⭐', '🐟', '🌸', '🎈', '🐝', '🍌', '🚗', '🐤', '🍓'];
const toan = {
  dem: () => { const n = 1 + rnd(10), e = pick(EMO); return Object.assign({ t: 'Có bao nhiêu?', big: `<div class="cnt">${e.repeat(n)}</div>` }, numOpts(n, 0, 10)); },
  lienke: () => { const n = 1 + rnd(18), sau = rnd(2); return Object.assign({ t: `Số liền ${sau ? 'sau' : 'trước'} số ${n} là số mấy?`, big: `<span class="lt">${sau ? n + ' → ?' : '? → ' + n}</span>`, say: `Số liền ${sau ? 'sau' : 'trước'} số ${n} là số mấy?` }, numOpts(sau ? n + 1 : n - 1, 0, 20)); },
  sosanh: () => { const lim = pick([10, 20, 100]), a = rnd(lim + 1), b = rnd(3) ? rnd(lim + 1) : a, r = a > b ? '>' : a < b ? '<' : '='; const o = ['>', '<', '='];
    return { t: 'Chọn dấu đúng', big: `<span class="lt">${a} ? ${b}</span>`, o: o.map(x => `<span class="lt">${x}</span>`), a: o.indexOf(r) }; },
  cong10: () => { const a = rnd(11), b = rnd(11 - a); return Object.assign({ t: 'Tính', big: `<span class="lt">${a} + ${b} = ?</span>`, say: `${a} cộng ${b} bằng mấy?` }, numOpts(a + b, 0, 10)); },
  tru10: () => { const a = rnd(11), b = rnd(a + 1); return Object.assign({ t: 'Tính', big: `<span class="lt">${a} − ${b} = ?</span>`, say: `${a} trừ ${b} bằng mấy?` }, numOpts(a - b, 0, 10)); },
  pv20: () => { const p = rnd(2), a = 10 + rnd(10), b = rnd(p ? 20 - a : a - 9); return Object.assign({ t: 'Tính', big: `<span class="lt">${a} ${p ? '+' : '−'} ${b} = ?</span>` }, numOpts(p ? a + b : a - b, 0, 20)); },
  pv100: () => { const p = rnd(2); let a, b; if (p) { const t1 = 1 + rnd(8), t2 = rnd(9 - t1) + (rnd(2) ? 0 : 0), u1 = rnd(10), u2 = rnd(10 - u1); a = t1 * 10 + u1; b = t2 * 10 + u2; } else { const t1 = 1 + rnd(9), t2 = rnd(t1 + 1), u1 = rnd(10), u2 = rnd(u1 + 1); a = t1 * 10 + u1; b = t2 * 10 + u2; }
    return Object.assign({ t: 'Tính (không nhớ)', big: `<span class="lt">${a} ${p ? '+' : '−'} ${b} = ?</span>` }, numOpts(p ? a + b : a - b, 0, 99)); },
  hinh: () => { const S = [['hình tròn', '<circle cx="50" cy="50" r="38"/>'], ['hình vuông', '<rect x="14" y="14" width="72" height="72"/>'], ['hình tam giác', '<polygon points="50,10 90,88 10,88"/>'], ['hình chữ nhật', '<rect x="6" y="26" width="88" height="50"/>']];
    const x = pick(S), col = pick(['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7']), o = shuf(S);
    return { t: 'Đây là hình gì?', big: `<svg viewBox="0 0 100 100" class="shp"><g fill="${col}">${x[1]}</g></svg>`, o: o.map(z => z[0]), a: o.indexOf(x), sayAns: true }; },
  gio: () => { const h = 1 + rnd(12), ang = h * 30; const o = shuf([h, ...shuf([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(z => z !== h)).slice(0, 3)]);
    const ticks = [...Array(12)].map((_, i) => { const a = (i + 1) * 30 * Math.PI / 180; return `<text x="${50 + 36 * Math.sin(a)}" y="${54 - 36 * Math.cos(a)}" font-size="9" text-anchor="middle">${i + 1}</text>`; }).join('');
    return { t: 'Đồng hồ chỉ mấy giờ?', big: `<svg viewBox="0 0 100 100" class="shp"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#0f766e" stroke-width="4"/>${ticks}<line x1="50" y1="50" x2="${50 + 22 * Math.sin(ang * Math.PI / 180)}" y2="${50 - 22 * Math.cos(ang * Math.PI / 180)}" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/><line x1="50" y1="50" x2="50" y2="14" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3"/></svg>`, o: o.map(z => z + ' giờ'), a: o.indexOf(h), sayAns: true }; },
  loivan: () => { const T = [['Lan có {a} quả táo, mẹ cho thêm {b} quả. Lan có tất cả mấy quả táo?', '+', '🍎'], ['Trên cành có {a} con chim, {b} con bay đi. Còn lại mấy con chim?', '-', '🐦'], ['Bé có {a} cái kẹo, bé cho bạn {b} cái. Bé còn mấy cái kẹo?', '-', '🍬'], ['Hộp có {a} bút chì xanh và {b} bút chì đỏ. Hộp có tất cả mấy bút chì?', '+', '✏️'], ['Ao có {a} con vịt, thêm {b} con xuống ao. Ao có tất cả mấy con vịt?', '+', '🦆']];
    const x = pick(T); let a = 2 + rnd(8), b = 1 + rnd(x[1] === '+' ? 10 - a : a - 1); if (b < 1) b = 1; if (x[1] === '+' && a + b > 10) a = 10 - b;
    const txt = x[0].replace('{a}', a).replace('{b}', b); return Object.assign({ t: txt, say: txt, big: x[2] }, numOpts(x[1] === '+' ? a + b : a - b, 0, 10)); }
};
const enQ = topic => () => { const L = EN[topic], x = pick(L), o = opts4(x, L, z => z[0]);
  return pick([{ t: 'Nghe và chọn hình đúng', say: x[0], lang: 'en', o: o.map(z => topic === 'numbers' ? `<span class="lt">${z[2]}</span>` : z[2]), a: o.indexOf(x) },
    { t: `“${x[1]}” trong tiếng Anh là gì?`, big: topic === 'numbers' ? `<span class="lt">${x[2]}</span>` : x[2], o: o.map(z => z[0]), a: o.indexOf(x), sayAns: 'en' }]); };
const enABC = () => { const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), x = pick(A), o = opts4(x, A); return { t: 'Listen! Nghe và chọn chữ cái', say: x, lang: 'en', o: o.map(z => `<span class="lt">${z}</span>`), a: o.indexOf(x) }; };
const xhQ = topic => { let bag = []; return () => { if (!bag.length) bag = shuf(XH[topic]); const x = bag.pop(), o = shuf(x[1].map((t, i) => [t, i])); return { t: x[0], say: x[0], o: o.map(z => z[0]), a: o.findIndex(z => z[1] === x[2]), long: true }; }; };

let SUBJ = [
  { id: 'tv', name: 'Tiếng Việt', ic: '🔤', col: '#e11d48', units: [['tv1', 'Chữ cái a → g', tvLet([0, 10])], ['tv2', 'Chữ cái h → p', tvLet([10, 20])], ['tv3', 'Chữ cái q → y', tvLet([20, 29])], ['tv4', 'Dấu thanh', tvTone],
    ['tv5', 'Vần 1 (an, am, ong…)', tvVan([0, 12])], ['tv6', 'Vần 2 (oa, ua, ao…)', tvVan([12, 24])], ['tv7', 'Vần 3 (ai, ay, iêu…)', tvVan([24, 36])], ['tv8', 'Đọc từ có hình', tvWord], ['tv9', 'Đọc câu ngắn', tvCau]] },
  { id: 'toan', name: 'Toán', ic: '🔢', col: '#2563eb', units: [['to1', 'Đếm đến 10', toan.dem], ['to2', 'Số liền trước, liền sau', toan.lienke], ['to3', 'So sánh số', toan.sosanh], ['to4', 'Cộng trong phạm vi 10', toan.cong10],
    ['to5', 'Trừ trong phạm vi 10', toan.tru10], ['to6', 'Cộng, trừ phạm vi 20', toan.pv20], ['to7', 'Cộng, trừ phạm vi 100', toan.pv100], ['to8', 'Nhận biết hình', toan.hinh], ['to9', 'Xem giờ đúng', toan.gio], ['to10', 'Bài toán có lời văn', toan.loivan]] },
  { id: 'ta', name: 'Tiếng Anh', ic: '🅰️', col: '#7c3aed', units: [['ta0', 'ABC', enABC]].concat(Object.keys(EN).map((k, i) => ['ta' + (i + 1), ENT[k], enQ(k)])) },
  { id: 'xh', name: 'Tự nhiên & Xã hội', ic: '🌳', col: '#16a34a', units: Object.keys(XH).map((k, i) => ['xh' + (i + 1), k, xhQ(k)]) }
];
const realU = sj => sj.units.filter(u => !u[0].startsWith('#'));
let UNIT = {};
function buildUnits() { UNIT = {}; SUBJ.forEach(s => s.units.forEach(u => { if (u[0].startsWith('#')) return; UNIT[u[0]] = { id: u[0], name: u[1], gen: u[2], s, ic: u[3] }; })); }
buildUnits();

/* ============ ÂM THANH ============ */
let AC = null;
function beep(ok) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const n = ok ? [523, 659, 784] : [220, 180];
  n.forEach((f, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; o.type = ok ? 'sine' : 'square'; g.gain.setValueAtTime(.12, AC.currentTime + i * .11); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + i * .11 + .2); o.connect(g); g.connect(AC.destination); o.start(AC.currentTime + i * .11); o.stop(AC.currentTime + i * .11 + .22); }); } catch (e) { } }
function say(text, lang) {
  if (!text || LS.get('mute', false)) return;
  const plain = String(text).replace(/<[^>]+>/g, '').replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').trim();
  if (NATIVE && Native.speak) { try { Native.speak(plain, lang || 'vi'); return; } catch (e) { } }
  try { const u = new SpeechSynthesisUtterance(plain); u.lang = lang === 'en' ? 'en-US' : 'vi-VN'; u.rate = lang === 'en' ? .85 : .9;
    const v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').startsWith(u.lang.slice(0, 2))); if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { }
}

/* ============ DỮ LIỆU HỌC ============ */
function learnRows() { const pend = LS.get('learnPend', []), ids = new Set((S.data.learn || []).map(x => x.id)); return (S.data.learn || []).concat(pend.filter(x => !ids.has(x.id))); }
function learnSync() {
  const pend = LS.get('learnPend', []); if (!pend.length || !S.data || !S.data.__srvLearn) return;
  LS.set('learnPend', []); pend.forEach(x => mut('saveLearn', { item: x }, () => upsert('learn', x)));
}
const stuL = () => { const L = myStudents(); if (S.me.role === 'hs') return L.filter(s => s.id === S.me.studentId); return L; };
let LSID = '';
const curSid = () => { const L = stuL(); if (!L.some(s => s.id === LSID)) LSID = LS.get('learnSid', '') ; if (!L.some(s => s.id === LSID)) LSID = (L[0] || {}).id; return LSID; };
const rowsOf = sid => learnRows().filter(x => x.studentId === sid);
const dayOf = iso => String(iso || '').slice(0, 10);
function statOf(sid) {
  const R = rowsOf(sid), best = {}, td = today();
  R.forEach(x => { const b = best[x.unit]; if (!b || +x.stars > b.stars || (+x.stars === b.stars && +x.score / x.total > b.pct)) best[x.unit] = { stars: +x.stars, pct: +x.score / Math.max(1, +x.total), n: (b ? b.n : 0) + 1 }; else b.n++; });
  const days = new Set(R.map(x => dayOf(x.at))); let streak = 0; const d = new Date(); if (!days.has(td)) d.setDate(d.getDate() - 1);
  while (days.has(ymd(d))) { streak++; d.setDate(d.getDate() - 1); }
  const todaySecs = R.filter(x => dayOf(x.at) === td).reduce((a, x) => a + (+x.secs || 0), 0);
  const stars = Object.values(best).reduce((a, b) => a + b.stars, 0);
  const wrong = []; R.slice(-40).forEach(x => String(x.wrong || '').split('|').filter(Boolean).forEach(w => wrong.push(x.unit)));
  return { R, best, streak, todaySecs, stars, lessons: R.length, weak: Object.keys(best).filter(k => best[k].pct < .7), wrongUnits: [...new Set(wrong)] };
}
const BADGES = [['🌱', 'Bài học đầu tiên', s => s.lessons >= 1], ['📚', '10 bài học', s => s.lessons >= 10], ['🏆', '50 bài học', s => s.lessons >= 50], ['⭐', '20 sao', s => s.stars >= 20], ['🌟', '60 sao', s => s.stars >= 60],
  ['🔥', 'Học 3 ngày liền', s => s.streak >= 3], ['🚀', 'Học 7 ngày liền', s => s.streak >= 7], ...SUBJ.map(sj => [sj.ic, 'Giỏi ' + sj.name, s => realU(sj).every(u => (s.best[u[0]] || {}).stars >= 2)])];
const lim = sid => { const s = Stu(sid); return { max: +s.learnMax || 0, brk: +s.learnBreak || 20 }; };

/* ============ TAB HỌC ============ */
function vLearn() {
  const sid = curSid(), st = statOf(sid), L = stuL(), ph = S.me.role !== 'hs', lm = lim(sid), mins = Math.round(st.todaySecs / 60);
  const asg = (S.data.assign || []).filter(a => HT.list(a.studentIds).includes(sid)).map(a => ({ a, done: HT.list(a.units).filter(u => rowsOf(sid).some(x => x.unit === u && x.assignId === a.id)).length, n: HT.list(a.units).length })).filter(x => x.done < x.n);
  let html = L.length > 1 ? `<div class="tabs">${L.map(s => `<button data-ls="${s.id}" class="${s.id === sid ? 'on' : ''}">🧒 ${h(s.name)}</button>`).join('')}</div>` : '';
  html += `<div class="card lhero"><div class="row"><span style="font-size:44px">🦉</span><div class="f"><b style="font-size:19px">Chào ${h(SN(sid))}!</b><div class="sm">Hôm nay học ${mins} phút${lm.max ? ' / ' + lm.max + ' phút' : ''}</div></div>
    <div class="r"><div class="b" style="font-size:20px">⭐ ${st.stars}</div><div class="sm">🔥 ${st.streak} ngày</div></div></div>
    ${lm.max ? `<div class="pbar"><i style="width:${Math.min(100, mins / lm.max * 100)}%"></i></div>` : ''}</div>`;
  if (asg.length) html += `<div class="card"><h3>📌 Bài được giao</h3>${asg.map(x => `<div class="item" data-as="${x.a.id}" style="cursor:pointer"><div class="f"><b>${h(x.a.title)}</b><div class="mu">${x.done}/${x.n} bài${x.a.due ? ' · hạn ' + dmy(x.a.due) : ''} · ${h(x.a.by || '')}</div></div><button class="btn ok s">Làm bài</button></div>`).join('')}</div>`;
  html += `<div class="sgrid">${SUBJ.map(sj => { const done = realU(sj).filter(u => (st.best[u[0]] || {}).stars >= 2).length;
    return `<button class="sj" data-sj="${sj.id}" style="--c:${sj.col}"><span class="ic">${sj.ic}</span><b>${sj.name}</b><span class="sm">${done}/${realU(sj).length} bài · ${realU(sj).reduce((a, u) => a + ((st.best[u[0]] || {}).stars || 0), 0)}⭐</span><i style="width:${done / realU(sj).length * 100}%"></i></button>`; }).join('')}</div>`;
  if (st.weak.length) html += `<button class="btn o w" id="review" style="margin-bottom:12px">🔁 Ôn lại bài chưa tốt (${st.weak.length})</button>`;
  html += `<div class="card"><h3>🏅 Huy hiệu</h3><div class="badges">${BADGES.map(b => `<span class="${b[2](st) ? 'got' : ''}" title="${b[1]}">${b[0]}<small>${b[1]}</small></span>`).join('')}</div></div>`;
  if (ph) html += `<div class="row wrap gap" style="margin-bottom:12px"><button class="btn p f" id="lTrack">📊 Theo dõi</button><button class="btn o f" id="lAsg">📌 Giao bài</button>${S.me.role === 'ph' ? '<button class="btn o f" id="lLim">⏱ Giới hạn</button>' : ''}</div>`;
  html += `<p class="mu sm c">🔊 Bấm loa để nghe đọc · <a href="#" id="mute">${LS.get('mute', false) ? 'Bật' : 'Tắt'} âm thanh</a></p>`;
  $('#v').innerHTML = html;
  document.querySelectorAll('#v [data-ls]').forEach(b => b.onclick = () => { LSID = b.dataset.ls; LS.set('learnSid', LSID); vLearn(); });
  document.querySelectorAll('#v [data-sj]').forEach(b => b.onclick = () => subjView(b.dataset.sj));
  document.querySelectorAll('#v [data-as]').forEach(b => b.onclick = () => { const x = asg.find(z => z.a.id === b.dataset.as); const left = HT.list(x.a.units).filter(u => !rowsOf(sid).some(r => r.unit === u && r.assignId === x.a.id)); play(left[0], x.a.id); });
  const on = (id, f) => { const e = $('#' + id); if (e) e.onclick = f; };
  on('review', () => play(pick(st.weak))); on('lTrack', track); on('lAsg', asgList); on('lLim', limForm);
  on('mute', e => { e.preventDefault(); LS.set('mute', !LS.get('mute', false)); vLearn(); });
  learnSync();
}
function subjView(id) {
  const sj = SUBJ.find(s => s.id === id), st = statOf(curSid());
  modal(`${head(sj.ic + ' ' + sj.name)}<div class="list-a">${sj.units.map((u, i) => { const b = st.best[u[0]];
    return `<div data-u="${u[0]}"><span class="un" style="background:${sj.col}">${i + 1}</span><div class="f"><b>${h(u[1])}</b><div class="mu">${b ? 'Tốt nhất ' + Math.round(b.pct * 100) + '% · ' + b.n + ' lần' : 'Chưa học'}</div></div><span class="stars">${'★'.repeat(b ? b.stars : 0)}<i>${'★'.repeat(3 - (b ? b.stars : 0))}</i></span></div>`; }).join('')}</div>`, el => {
    el.querySelectorAll('[data-u]').forEach(d => d.onclick = () => { closeModal(); play(d.dataset.u); });
  });
}

/* ============ LÀM BÀI ============ */
let P = null;
function play(unit, assignId) {
  const sid = curSid(), u = UNIT[unit]; if (!u) return;
  const lm = lim(sid), st = statOf(sid);
  if (lm.max && st.todaySecs / 60 >= lm.max && S.me.role === 'hs') return modal(`${head('⏰ Hết giờ học hôm nay')}<p style="font-size:18px">Hôm nay ${h(SN(sid))} đã học đủ <b>${lm.max} phút</b> rồi. Nghỉ ngơi, mai học tiếp nhé! 🌙</p><button class="btn p w" data-x>Đồng ý</button>`);
  const NQ = u.gen().trace ? 6 : 10;
  const qs = []; let guard = 0; while (qs.length < NQ && guard++ < 80) { const q = u.gen(); if (!qs.some(z => z.t === q.t && z.big === q.big && String(z.o) === String(q.o))) qs.push(q); }
  P = { sid, u, qs, i: 0, ok: 0, wrong: [], t0: Date.now(), assignId: assignId || '', tries: 0, brkAt: Date.now() + lm.brk * 60000 };
  let box = $('#play'); if (!box) { box = document.createElement('div'); box.id = 'play'; document.body.appendChild(box); }
  box.style.display = 'flex'; showQ();
}
function showQ() {
  const q = P.qs[P.i], box = $('#play');
  box.innerHTML = `<div class="ptop"><button class="btn s o" id="pX">✕</button><div class="pbar f"><i style="width:${P.i / P.qs.length * 100}%;background:${P.u.s.col}"></i></div><b>${P.i + 1}/${P.qs.length}</b></div>
    <div class="pq"><div class="pt">${h(q.t)}</div>${q.big ? `<div class="pbig">${q.big}</div>` : ''}${q.say ? `<button class="spk" id="pS">🔊</button>` : ''}</div>
    <div class="popts ${q.long || q.o.some(x => String(x).replace(/<[^>]+>/g, '').length > 14) ? 'long' : ''}">${q.o.map((x, i) => `<button data-o="${i}">${x}</button>`).join('')}</div>`;
  $('#pX').onclick = endPlay;
  const sp = $('#pS'); if (sp) sp.onclick = () => say(q.say, q.lang);
  if (q.say) setTimeout(() => say(q.say, q.lang), 250);
  P.tries = 0;
  box.querySelectorAll('[data-o]').forEach(b => b.onclick = () => answer(+b.dataset.o, b));
}
function answer(i, b) {
  const q = P.qs[P.i], box = $('#play'); if (box.dataset.lock) return;
  if (q.sayAns) say(String(q.o[q.a]).replace(/<[^>]+>/g, ''), q.sayAns === 'en' ? 'en' : q.lang);
  if (i === q.a) {
    if (!P.tries) P.ok++; beep(true); b.classList.add('ok'); box.dataset.lock = 1;
    setTimeout(() => { delete box.dataset.lock; P.i++; if (Date.now() > P.brkAt && P.i < P.qs.length) return pause(); P.i < P.qs.length ? showQ() : finish(); }, 750);
  } else {
    P.tries++; if (P.tries === 1) P.wrong.push(P.i); beep(false); b.classList.add('no'); b.disabled = true; vib();
    if (P.tries >= 2) { box.querySelector(`[data-o="${q.a}"]`).classList.add('hint'); }
  }
}
function pause() {
  P.brkAt = Date.now() + lim(P.sid).brk * 60000;
  $('#play').innerHTML = `<div class="pend"><div style="font-size:80px">🙈</div><h2>Nghỉ mắt một chút nhé!</h2><p>Nhìn ra xa, chớp mắt 10 lần, uống nước rồi học tiếp.</p><button class="btn p big" id="pGo">Học tiếp</button></div>`;
  say('Con học giỏi lắm. Nghỉ mắt một chút nhé!'); $('#pGo').onclick = showQ;
}
function finish() {
  const secs = Math.round((Date.now() - P.t0) / 1000), pct = P.ok / P.qs.length, stars = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .5 ? 1 : 0;
  const before = statOf(P.sid), x = { id: cid(), studentId: P.sid, unit: P.u.id, score: P.ok, total: P.qs.length, stars, secs, wrong: P.wrong.join('|'), assignId: P.assignId, at: nowIso() };
  if (Array.isArray(S.data.learn) && S.data.__srvLearn) mut('saveLearn', { item: x }, () => upsert('learn', x));
  else { const p = LS.get('learnPend', []); p.push(x); LS.set('learnPend', p); }
  const after = statOf(P.sid), newB = BADGES.filter(b => b[2](after) && !b[2](before));
  const msg = ['Cố gắng thêm nhé!', 'Khá lắm!', 'Giỏi lắm!', 'Xuất sắc!'][stars];
  $('#play').innerHTML = `<div class="pend"><div class="bigstars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><h2>${msg}</h2><p style="font-size:20px">Đúng <b>${P.ok}/${P.qs.length}</b> câu · ${Math.max(1, Math.round(secs / 60))} phút</p>
    ${newB.map(b => `<div class="newb">${b[0]} Huy hiệu mới: <b>${b[1]}</b></div>`).join('')}
    <div class="row gap" style="margin-top:18px;justify-content:center"><button class="btn o big" id="pAgain">↻ Làm lại</button><button class="btn p big" id="pNext">Bài tiếp ›</button></div><button class="btn s o" id="pEnd" style="margin-top:12px">Về trang Học</button></div>`;
  say(msg + ` Con đúng ${P.ok} trên ${P.qs.length} câu.`); if (stars >= 2) confetti();
  const u = P.u, RU = realU(u.s), idx = RU.findIndex(z => z[0] === u.id), nxt = RU[idx + 1];
  $('#pAgain').onclick = () => play(u.id, P.assignId);
  $('#pNext').onclick = () => { if (P.assignId) { const a = S.data.assign.find(z => z.id === P.assignId), left = a && HT.list(a.units).filter(z => !rowsOf(P.sid).some(r => r.unit === z && r.assignId === a.id)); if (left && left.length) return play(left[0], a.id); } nxt ? play(nxt[0]) : endPlay(); };
  $('#pEnd').onclick = endPlay;
}
function nowIso() { const d = new Date(); return ymd(d) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds()); }
function endPlay() { const b = $('#play'); if (b) { b.style.display = 'none'; b.innerHTML = ''; } try { speechSynthesis.cancel(); } catch (e) { } P = null; if (S.tab === 'learn' || S.tab === 'eng') vLearn(); }
function confetti() { const b = $('#play'); for (let i = 0; i < 26; i++) { const s = document.createElement('i'); s.className = 'cf'; s.textContent = pick(['⭐', '🎉', '✨', '🌟', '🎈']); s.style.left = rnd(100) + '%'; s.style.animationDelay = (rnd(60) / 100) + 's'; b.appendChild(s); setTimeout(() => s.remove(), 2600); } }

/* ============ PHỤ HUYNH / GIÁO VIÊN ============ */
function track() {
  const L = stuL();
  modal(`${head('📊 Theo dõi học tập')}${L.map(s => { const st = statOf(s.id), wk = [...Array(7)].map((_, k) => { const d = new Date(); d.setDate(d.getDate() - 6 + k); const ds = ymd(d); return [WDS[HT.dow(ds)], Math.round(st.R.filter(x => dayOf(x.at) === ds).reduce((a, x) => a + (+x.secs || 0), 0) / 60)]; }), mx = Math.max(10, ...wk.map(z => z[1]));
    return `<div class="card"><h3>🧒 ${h(s.name)}</h3><div class="kpi"><div><b>${Math.round(st.todaySecs / 60)}'</b><span>Hôm nay</span></div><div><b>${st.lessons}</b><span>Lượt bài</span></div><div><b>${st.stars}⭐</b><span>Sao</span></div><div><b>${st.streak}🔥</b><span>Ngày liên tiếp</span></div></div>
      <div class="sm b">Thời gian học 7 ngày (phút)</div><div class="wk">${wk.map(z => `<div><i style="height:${z[1] / mx * 70 + 2}px"></i><small>${z[1]}</small><span>${z[0]}</span></div>`).join('')}</div>
      ${SUBJ.map(sj => { const n = realU(sj).filter(u => (st.best[u[0]] || {}).stars >= 2).length; return `<div style="margin:8px 0"><div class="row sm"><span class="f">${sj.ic} ${sj.name}</span><b>${n}/${realU(sj).length}</b></div><div class="pbar"><i style="width:${n / realU(sj).length * 100}%;background:${sj.col}"></i></div></div>`; }).join('')}
      ${st.weak.length ? `<div class="warn">Cần ôn: ${st.weak.map(u => h((UNIT[u] || {}).name || u)).join(', ')}</div>` : ''}
      <div class="sm b" style="margin-top:8px">Bài làm gần đây</div>${st.R.slice(-8).reverse().map(x => `<div class="row sm" style="padding:4px 0"><span class="f">${h((UNIT[x.unit] || {}).name || x.unit)}</span><span>${x.score}/${x.total}</span><span style="width:52px;text-align:right">${'⭐'.repeat(+x.stars)}</span><span class="mu" style="width:70px;text-align:right">${dmy(dayOf(x.at)).slice(0, 5)}</span></div>`).join('') || '<div class="mu sm">Chưa có</div>'}</div>`; }).join('')}
    ${!S.data.__srvLearn ? '<p class="mu sm">⚠ Máy chủ chưa cập nhật: tiến độ đang lưu trên máy này, sẽ tự đồng bộ khi máy chủ được cập nhật.</p>' : ''}`);
}
function limForm() {
  const sid = curSid(), s = Stu(sid), lm = lim(sid);
  modal(`${head('⏱ Giới hạn giờ học · ' + h(s.name))}<label>Tối đa mỗi ngày (phút, 0 = không giới hạn)</label>${chips([0, 20, 30, 45, 60].map(v => ({ v: String(v), t: v ? v + ' phút' : 'Không giới hạn' })), 'data-mx', [String(lm.max)])}
    <label>Nhắc nghỉ mắt sau mỗi (phút)</label>${chips([10, 15, 20, 30].map(v => ({ v: String(v), t: v + ' phút' })), 'data-bk', [String(lm.brk)])}
    <p class="mu sm">Khi hết giờ, tài khoản học sinh không mở được bài mới trong ngày.</p><button class="btn p w" id="sv">Lưu</button>`, el => {
    let mx = String(lm.max), bk = String(lm.brk);
    el.querySelectorAll('[data-mx]').forEach(b => b.onclick = () => { mx = b.dataset.mx; el.querySelectorAll('[data-mx]').forEach(z => z.classList.toggle('on', z === b)); });
    el.querySelectorAll('[data-bk]').forEach(b => b.onclick = () => { bk = b.dataset.bk; el.querySelectorAll('[data-bk]').forEach(z => z.classList.toggle('on', z === b)); });
    el.querySelector('#sv').onclick = () => { const x = Object.assign({}, s, { learnMax: mx, learnBreak: bk }); mut('saveStudent', { student: x }, () => upsert('students', x)); closeModal(); vLearn(); toast('Đã lưu', 'ok'); };
  });
}
function asgList() {
  const A = S.data.assign || [];
  modal(`${head('📌 Bài được giao')}<div class="list-a">${A.map(a => { const sids = HT.list(a.studentIds), us = HT.list(a.units);
    return `<div data-a="${a.id}"><div class="f"><b>${h(a.title)}</b><div class="mu">${us.length} bài · ${sids.map(i => h(SN(i)) + ' ' + us.filter(u => learnRows().some(r => r.studentId === i && r.unit === u && r.assignId === a.id)).length + '/' + us.length).join(', ')}${a.due ? ' · hạn ' + dmy(a.due) : ''}</div></div><button class="btn s o" data-del="${a.id}">🗑</button></div>`; }).join('') || '<div class="empty">Chưa giao bài nào</div>'}</div>
    <div style="height:10px"></div><button class="btn p w" id="nw">＋ Giao bài mới</button>${!S.data.__srvLearn ? '<p class="mu sm">⚠ Cần cập nhật máy chủ để giao bài.</p>' : ''}`, el => {
    el.querySelector('#nw').onclick = () => asgForm({});
    el.querySelectorAll('[data-a]').forEach(d => d.onclick = e => { if (!e.target.closest('[data-del]')) asgForm(A.find(a => a.id === d.dataset.a)); });
    el.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { mut('deleteAssign', { id: b.dataset.del }, () => drop('assign', b.dataset.del)); asgList(); });
  });
}
function asgForm(a) {
  const sel = new Set(HT.list(a.units)), ss = new Set(a.studentIds ? HT.list(a.studentIds) : stuL().map(s => s.id));
  modal(`${head(a.id ? 'Sửa bài giao' : 'Giao bài mới')}<label>Tên bài giao</label><input id="tt" value="${h(a.title || '')}" placeholder="VD: Ôn tập tuần 12">
    <label>Học sinh</label>${chips(stuL().map(s => ({ v: s.id, t: s.name })), 'data-st', [...ss])}
    ${SUBJ.map(sj => `<label>${sj.ic} ${sj.name}</label>${chips(realU(sj).map(u => ({ v: u[0], t: u[1] })), 'data-un', [...sel])}`).join('')}
    <div class="g2"><div><label>Hạn nộp</label><input id="due" type="date" value="${a.due || ''}"></div><div><label>Lời dặn</label><input id="nt" value="${h(a.note || '')}"></div></div>
    <div style="height:12px"></div><button class="btn p w" id="sv">Giao bài</button>`, el => {
    el.querySelectorAll('[data-un]').forEach(b => b.onclick = () => { b.classList.toggle('on'); sel.has(b.dataset.un) ? sel.delete(b.dataset.un) : sel.add(b.dataset.un); });
    el.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { b.classList.toggle('on'); ss.has(b.dataset.st) ? ss.delete(b.dataset.st) : ss.add(b.dataset.st); });
    el.querySelector('#sv').onclick = () => {
      const x = { id: a.id || cid(), title: val(el, 'tt') || 'Bài tập', units: [...sel].join(','), studentIds: [...ss].join(','), due: val(el, 'due'), note: val(el, 'nt'), by: S.me.name, createdAt: nowIso() };
      if (!sel.size) return toast('Chọn ít nhất 1 bài', 'er'); if (!ss.size) return toast('Chọn học sinh', 'er');
      mut('saveAssign', { item: x }, () => upsert('assign', x)); toast('Đã giao bài', 'ok'); asgList();
    };
  });
}
