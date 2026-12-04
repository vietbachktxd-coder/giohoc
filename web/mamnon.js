/* GIỜ HỌC 2.18 — Chương trình MẦM NON (mẫu giáo 4–6 tuổi)
   Khung: Chương trình Giáo dục mầm non (Văn bản hợp nhất 01/VBHN-BGDĐT năm 2021) – 5 lĩnh vực:
   Nhận thức · Ngôn ngữ (làm quen chữ cái) · Thể chất · Tình cảm & kĩ năng xã hội · Thẩm mĩ. Câu hỏi do phần mềm tự biên soạn. */
'use strict';
const MN_CHU = [['o', 'o'], ['ô', 'ô'], ['ơ', 'ơ'], ['a', 'a'], ['ă', 'á'], ['â', 'ớ'], ['e', 'e'], ['ê', 'ê'], ['u', 'u'], ['ư', 'ư'], ['i', 'i'], ['t', 'tờ'], ['c', 'cờ'], ['b', 'bờ'], ['d', 'dờ'], ['đ', 'đờ'],
  ['l', 'lờ'], ['m', 'mờ'], ['n', 'nờ'], ['h', 'hờ'], ['k', 'ca'], ['p', 'pờ'], ['q', 'quy'], ['g', 'gờ'], ['y', 'i dài'], ['s', 'sờ'], ['x', 'xờ'], ['v', 'vờ'], ['r', 'rờ']];
const MN_NHOM = [['o', 'ô', 'ơ'], ['a', 'ă', 'â'], ['e', 'ê'], ['u', 'ư'], ['i', 't', 'c'], ['b', 'd', 'đ'], ['l', 'm', 'n'], ['h', 'k'], ['p', 'q'], ['g', 'y'], ['s', 'x'], ['v', 'r']];
const chuDoc = c => (MN_CHU.find(x => x[0] === c) || [c, c])[1];
const mnLetter = grp => () => { const pool = grp || MN_CHU.map(x => x[0]), c = pick(pool), o = shuf([c, ...shuf(MN_CHU.map(x => x[0]).filter(x => x !== c && (pool.length > 3 || !pool.includes(x) || true))).slice(0, 3)]);
  return { t: 'Bé nghe cô đọc rồi chọn đúng chữ cái', big: '<span class="lt">🔊</span>', say: 'Bé hãy chọn chữ ' + chuDoc(c), o, a: o.indexOf(c), sayAns: 'Chữ ' + chuDoc(c) }; };
const MN_TU = [['cá', '🐟'], ['bò', '🐮'], ['gà', '🐔'], ['mèo', '🐱'], ['ong', '🐝'], ['ô tô', '🚗'], ['nho', '🍇'], ['táo', '🍎'], ['voi', '🐘'], ['hoa', '🌸'], ['dê', '🐐'], ['lê', '🍐'], ['xe đạp', '🚲'], ['sao', '⭐'], ['rùa', '🐢'], ['kem', '🍦'], ['đèn', '💡'], ['ếch', '🐸'], ['ủng', '👢'], ['quả bóng', '⚽']];
const mnChuDau = () => { const w = pick(MN_TU), c = w[0][0], o = shuf([c, ...shuf(MN_CHU.map(x => x[0]).filter(x => x !== c)).slice(0, 3)]);
  return { t: 'Tên con vật, đồ vật này bắt đầu bằng chữ nào?', big: `<div class="pbig2">${w[1]}</div>`, say: w[0] + '. Bắt đầu bằng chữ nào?', o, a: o.indexOf(c), sayAns: w[0] + ' bắt đầu bằng chữ ' + chuDoc(c) }; };
const MN_EM = ['🍎', '🐟', '⭐', '🌸', '🎈', '🐤', '🚗', '🍌', '🐞', '⚽'];
const mnDem = max => () => { const n = 1 + rnd(max), e = pick(MN_EM), o = shuf([...new Set([n, ...shuf([...Array(max)].map((_, i) => i + 1).filter(x => x !== n)).slice(0, 3)])]).map(String);
  return { t: 'Bé đếm xem có mấy hình?', big: `<div class="cnt">${e.repeat(n)}</div>`, say: 'Bé đếm xem có mấy hình', o, a: o.indexOf(String(n)), sayAns: 'Có ' + n }; };
const mnSo = () => { const n = 1 + rnd(10), o = shuf([n, ...shuf([...Array(10)].map((_, i) => i + 1).filter(x => x !== n)).slice(0, 3)]).map(String);
  return { t: 'Bé nghe rồi chọn đúng số', big: '<span class="lt">🔊</span>', say: 'Bé hãy chọn số ' + n, o, a: o.indexOf(String(n)) }; };
const mnNhieu = () => { let a = 1 + rnd(7), b = 1 + rnd(7); while (b === a) b = 1 + rnd(7); const e1 = pick(MN_EM), e2 = pick(MN_EM.filter(x => x !== e1)), more = rnd(2);
  const o = [e1, e2], r = more ? (a > b ? 0 : 1) : (a < b ? 0 : 1);
  return { t: `Nhóm nào ${more ? 'nhiều hơn' : 'ít hơn'}?`, big: `<div class="cnt">${e1.repeat(a)}</div><div class="cnt">${e2.repeat(b)}</div>`, say: `Nhóm nào ${more ? 'nhiều hơn' : 'ít hơn'}?`, o, a: r }; };
const MN = {
  hinh: bankQ([['Hình tròn là hình nào?', ['⚪', '🔺', '🟥', '⭐']], ['Hình tam giác là hình nào?', ['🔺', '⚪', '🟦', '❤️']], ['Hình vuông là hình nào?', ['🟩', '🔺', '⚪', '⭐']], ['Quả bóng có dạng hình gì?', ['⚪ Hình tròn', '🔺 Tam giác', '🟥 Hình vuông', '⭐ Ngôi sao']],
    ['Cái bánh chưng có dạng hình gì?', ['🟩 Hình vuông', '⚪ Hình tròn', '🔺 Tam giác', '❤️ Trái tim']], ['Mái nhà thường có dạng hình gì?', ['🔺 Tam giác', '⚪ Hình tròn', '🟥 Hình vuông', '⭐ Ngôi sao']]]),
  mau: bankQ([['Màu đỏ là màu nào?', ['🔴', '🔵', '🟡', '🟢']], ['Màu xanh lá là màu nào?', ['🟢', '🔴', '🟣', '🟡']], ['Màu vàng là màu nào?', ['🟡', '🔵', '🔴', '⚫']], ['Màu xanh dương là màu nào?', ['🔵', '🟢', '🟠', '🔴']],
    ['Lá cây thường có màu gì?', ['🟢 Xanh lá', '🔴 Đỏ', '🔵 Xanh dương', '⚫ Đen']], ['Quả chuối chín có màu gì?', ['🟡 Vàng', '🟣 Tím', '🔵 Xanh dương', '⚪ Trắng']], ['Quả dâu tây có màu gì?', ['🔴 Đỏ', '🟢 Xanh lá', '🔵 Xanh dương', '🟤 Nâu']]]),
  vitri: bankQ([['Con mèo nằm TRÊN bàn. Vậy cái bàn ở đâu so với con mèo?', ['Ở dưới', 'Ở trên', 'Bên cạnh', 'Phía sau']], ['Tay bé dùng để cầm thìa xúc cơm thường là tay…', ['Tay phải', 'Tay trái', 'Cả hai chân', 'Không tay nào']],
    ['Mặt trời ở trên cao hay dưới thấp?', ['☀️ Trên cao', 'Dưới thấp', 'Dưới nước', 'Trong nhà']], ['Bạn đứng TRƯỚC bé thì bé nhìn thấy…', ['Lưng của bạn', 'Mặt của bạn', 'Chân của bạn', 'Không thấy gì']]]),
  tonho: bankQ([['Con nào TO hơn?', ['🐘 Con voi', '🐭 Con chuột', '🐜 Con kiến', '🐤 Con gà con']], ['Con nào NHỎ nhất?', ['🐜 Con kiến', '🐘 Con voi', '🐮 Con bò', '🐴 Con ngựa']],
    ['Cái nào CAO hơn?', ['🏢 Tòa nhà', '🌷 Bông hoa', '🧸 Gấu bông', '🍎 Quả táo']], ['Cái nào DÀI hơn?', ['🐍 Con rắn', '🐛 Con sâu', '🐞 Bọ rùa', '🐜 Con kiến']]]),
  buoi: bankQ([['Bé ngủ dậy, đánh răng vào buổi nào?', ['🌅 Buổi sáng', '🌙 Buổi tối', '☀️ Buổi trưa', 'Lúc nào cũng được']], ['Trời tối, có trăng sao là buổi nào?', ['🌙 Buổi tối', '🌅 Buổi sáng', '☀️ Buổi trưa', '🌇 Buổi chiều']],
    ['Bé ăn cơm trưa rồi ngủ trưa ở lớp vào buổi nào?', ['☀️ Buổi trưa', '🌙 Buổi tối', '🌅 Sáng sớm', 'Nửa đêm']]]),
  convat: bankQ([['Con gì kêu “meo meo”?', ['🐱', '🐶', '🐮', '🐔']], ['Con gì kêu “gâu gâu”?', ['🐶', '🐱', '🦆', '🐷']], ['Con gì kêu “ò ó o”?', ['🐓', '🐱', '🐮', '🐸']], ['Con gì kêu “ụm bò”?', ['🐮', '🐶', '🐔', '🐱']],
    ['Con gì sống dưới nước?', ['🐟 Con cá', '🐔 Con gà', '🐶 Con chó', '🐱 Con mèo']], ['Con gì biết bay?', ['🐦 Con chim', '🐷 Con lợn', '🐮 Con bò', '🐟 Con cá']], ['Con gì sống trong rừng?', ['🐯 Con hổ', '🐔 Con gà', '🐱 Con mèo', '🐶 Con chó']], ['Con gì cho ta trứng?', ['🐔 Con gà', '🐶 Con chó', '🐱 Con mèo', '🐟 Con cá']]]),
  quaqua: bankQ([['Quả nào là quả cam?', ['🍊', '🍎', '🍌', '🍇']], ['Quả nào là quả chuối?', ['🍌', '🍊', '🍓', '🍉']], ['Quả nào là quả dưa hấu?', ['🍉', '🍋', '🍑', '🍐']], ['Rau nào là củ cà rốt?', ['🥕', '🥦', '🌽', '🍆']],
    ['Quả nào là quả nho?', ['🍇', '🍒', '🍊', '🥥']], ['Bắp ngô là hình nào?', ['🌽', '🥕', '🥔', '🧅']]]),
  giaothong: bankQ([['Xe nào chạy trên đường ray?', ['🚆 Tàu hỏa', '🚗 Ô tô', '🚲 Xe đạp', '🛵 Xe máy']], ['Cái gì bay trên trời?', ['✈️ Máy bay', '🚢 Tàu thủy', '🚌 Xe buýt', '🚲 Xe đạp']], ['Cái gì đi dưới nước?', ['🚢 Tàu thủy', '✈️ Máy bay', '🚗 Ô tô', '🚂 Tàu hỏa']],
    ['Đèn đỏ thì phải…', ['🛑 Dừng lại', '🏃 Đi nhanh', '🚗 Chạy tiếp', '🎵 Hát']], ['Ngồi xe máy phải đội gì?', ['⛑️ Mũ bảo hiểm', '🎩 Mũ ảo thuật', '👑 Vương miện', '🧢 Không cần']]]),
  nghe: bankQ([['Ai chữa bệnh cho mọi người?', ['👩‍⚕️ Bác sĩ', '👨‍🍳 Đầu bếp', '👨‍🌾 Nông dân', '👮 Chú công an']], ['Ai nấu ăn ở nhà hàng?', ['👨‍🍳 Đầu bếp', '👩‍🏫 Cô giáo', '👨‍🚒 Lính cứu hỏa', '👩‍⚕️ Bác sĩ']],
    ['Ai dạy các bé ở trường?', ['👩‍🏫 Cô giáo', '👨‍🌾 Bác nông dân', '👨‍🔧 Thợ sửa xe', '👨‍✈️ Phi công']], ['Ai trồng lúa, trồng rau?', ['👨‍🌾 Bác nông dân', '👩‍⚕️ Bác sĩ', '👨‍🍳 Đầu bếp', '👮 Chú công an']], ['Ai dập lửa khi có cháy?', ['👨‍🚒 Chú lính cứu hỏa', '👩‍🏫 Cô giáo', '👨‍🍳 Đầu bếp', '👨‍🌾 Nông dân']]]),
  cothe: bankQ([['Bé nhìn bằng gì?', ['👀 Mắt', '👂 Tai', '👃 Mũi', '👄 Miệng']], ['Bé nghe bằng gì?', ['👂 Tai', '👀 Mắt', '✋ Tay', '🦶 Chân']], ['Bé ngửi mùi hoa bằng gì?', ['👃 Mũi', '👂 Tai', '🦶 Chân', '✋ Tay']], ['Bé đi, chạy, nhảy bằng gì?', ['🦶 Chân', '👂 Tai', '👀 Mắt', '👃 Mũi']], ['Một bàn tay có mấy ngón?', ['5', '3', '10', '2']]]),
  giadinh: bankQ([['Mẹ của bố gọi là gì?', ['👵 Bà nội', '👵 Bà ngoại', '👩 Cô', '👧 Chị']], ['Bố của mẹ gọi là gì?', ['👴 Ông ngoại', '👴 Ông nội', '👨 Chú', '👦 Anh']], ['Khi được cho quà, bé nói…', ['🙏 Con cảm ơn ạ', 'Không thèm', 'Đưa đây', 'Im lặng']],
    ['Đi học về bé làm gì?', ['🙇 Chào ông bà, bố mẹ', '🏃 Chạy đi chơi luôn', '😴 Lên giường ngủ', '📺 Bật ti vi to']]]),
  vesinh: bankQ([['Trước khi ăn bé phải làm gì?', ['🧼 Rửa tay', '🛏️ Đi ngủ', '📺 Xem ti vi', '🎮 Chơi game']], ['Ăn xong bé nên…', ['🪥 Súc miệng, đánh răng', '😴 Ngủ ngay', '🏃 Chạy nhảy', '🍬 Ăn kẹo']],
    ['Ho, hắt hơi bé phải…', ['🤧 Lấy tay hoặc khăn che miệng', 'Hắt hơi vào bạn', 'Cười to', 'Chạy đi']], ['Rác bỏ vào đâu?', ['🗑️ Thùng rác', 'Ra sân', 'Gầm bàn', 'Dưới ao']]]),
  antoan: bankQ([['Thấy ổ điện, bé…', ['🚫 Không chạm vào', '✋ Thò tay vào', '🥄 Cắm thìa vào', '💧 Đổ nước vào']], ['Người lạ cho kẹo, rủ đi, bé…', ['🙅 Không đi, báo cô hoặc bố mẹ', '🍬 Nhận và đi theo', '🤝 Đưa tay cho người lạ', '🙈 Im lặng']],
    ['Bé có được chơi gần ao, hồ không?', ['🚫 Không được', '✅ Được', 'Chơi một mình', 'Lúc nào cũng được']], ['Thấy dao, kéo sắc, bé…', ['⚠️ Không cầm chơi', '🤺 Cầm chơi', '🎁 Đưa cho em', '👜 Bỏ túi']]]),
  amnhac: bankQ([['Cái trống kêu thế nào?', ['🥁 Tùng tùng', '🔔 Leng keng', '🐱 Meo meo', '🚗 Bíp bíp']], ['Chuông xe đạp kêu thế nào?', ['🔔 Kính coong', '🥁 Tùng tùng', '🐶 Gâu gâu', '🐮 Ụm bò']],
    ['Hình nào là cây đàn?', ['🎸', '🥄', '🧦', '🍎']], ['Khi nghe nhạc vui, bé có thể…', ['💃 Vỗ tay, nhún nhảy', '😭 Khóc', '😴 Đi ngủ', '😠 Giận dỗi']]])
};
SUBJ.push(
  { id: 'mn_nn', mn: 1, name: 'Làm quen chữ cái', ic: '🔤', col: '#e11d48', units: [['#1', 'Lĩnh vực Ngôn ngữ · 29 chữ cái'], ...MN_NHOM.map((g, i) => ['mnc' + (i + 1), 'Chữ ' + g.join(', '), mnLetter(g), '🔤']), ['mnc13', 'Ôn tất cả chữ cái', mnLetter(null), '🌈'], ['mnc14', 'Chữ cái đầu của từ', mnChuDau, '🖼️']] },
  { id: 'mn_nt', mn: 1, name: 'Làm quen với toán', ic: '🔢', col: '#2563eb', units: [['#1', 'Lĩnh vực Nhận thức · Toán'], ['mnt1', 'Đếm đến 5', mnDem(5), '🖐️'], ['mnt2', 'Đếm đến 10', mnDem(10), '🔟'], ['mnt3', 'Nhận biết số 1–10', mnSo, '🔢'], ['mnt4', 'Nhiều hơn, ít hơn', mnNhieu, '⚖️'],
    ['mnt5', 'Hình tròn, vuông, tam giác', MN.hinh, '🔺'], ['mnt6', 'Màu sắc', MN.mau, '🎨'], ['mnt7', 'To – nhỏ, cao – thấp, dài – ngắn', MN.tonho, '📏'], ['mnt8', 'Vị trí: trên – dưới, trước – sau', MN.vitri, '↕️'], ['mnt9', 'Buổi sáng, trưa, tối', MN.buoi, '🌅']] },
  { id: 'mn_kp', mn: 1, name: 'Khám phá', ic: '🔍', col: '#16a34a', units: [['#1', 'Lĩnh vực Nhận thức · Khám phá xã hội, tự nhiên'], ['mnk1', 'Con vật quanh bé', MN.convat, '🐶'], ['mnk2', 'Rau, củ, quả', MN.quaqua, '🍎'], ['mnk3', 'Phương tiện giao thông', MN.giaothong, '🚗'],
    ['mnk4', 'Các nghề', MN.nghe, '👩‍⚕️'], ['mnk5', 'Cơ thể của bé', MN.cothe, '👀'], ['mnk6', 'Gia đình của bé', MN.giadinh, '👨‍👩‍👧']] },
  { id: 'mn_kn', mn: 1, name: 'Kĩ năng & tình cảm', ic: '🤝', col: '#ea580c', units: [['#1', 'Lĩnh vực Thể chất · Tình cảm, kĩ năng xã hội'], ['mns1', 'Vệ sinh, giữ gìn sức khỏe', MN.vesinh, '🧼'], ['mns2', 'An toàn cho bé', MN.antoan, '⚠️'], ['mns3', 'Lễ phép, yêu thương', MN.giadinh, '🙏']] },
  { id: 'mn_tm', mn: 1, name: 'Âm nhạc & tạo hình', ic: '🎵', col: '#db2777', units: [['#1', 'Lĩnh vực Thẩm mĩ'], ['mna1', 'Âm thanh, nhạc cụ', MN.amnhac, '🥁'], ['mna2', 'Màu sắc khi tô vẽ', MN.mau, '🖍️'], ['mna3', 'Hình khối quanh bé', MN.hinh, '🔵']] }
);
buildUnits();
Object.assign(SRC, { mn_nn: 'Mầm non – lĩnh vực Ngôn ngữ: làm quen 29 chữ cái (Chương trình GD mầm non, VBHN 01/VBHN-BGDĐT 2021).', mn_nt: 'Mầm non – lĩnh vực Nhận thức: làm quen với toán (đếm, số, hình, màu, so sánh, vị trí).',
  mn_kp: 'Mầm non – lĩnh vực Nhận thức: khám phá tự nhiên và xã hội.', mn_kn: 'Mầm non – lĩnh vực Thể chất và Tình cảm, kĩ năng xã hội.', mn_tm: 'Mầm non – lĩnh vực Thẩm mĩ: âm nhạc, tạo hình.' });

/* ===== NHÀ TRẺ – MẦM (3–4 tuổi): mỗi câu chỉ 2 lựa chọn bằng hình, cô đọc to; nhận biết – tập nói – thói quen tốt ===== */
const bank2 = list => { const g = bankQ(list); return () => { const q = g(), ok = q.o[q.a], other = pick(q.o.filter((_, i) => i !== q.a)), o = shuf([ok, other]); return Object.assign(q, { o, a: o.indexOf(ok), long: false }); }; };
const m3Dem = () => { const n = 1 + rnd(3), e = pick(MN_EM), o = shuf(['1', '2', '3']);
  return { t: 'Có mấy hình?', big: `<div class="cnt" style="font-size:54px">${e.repeat(n)}</div>`, say: 'Bé đếm xem có mấy', o, a: o.indexOf(String(n)), sayAns: 'Có ' + n }; };
const M3 = {
  mau: bank2([['Quả bóng màu đỏ đâu nhỉ?', ['🔴', '🔵', '🟡']], ['Quả bóng màu vàng đâu nhỉ?', ['🟡', '🔴', '🟢']], ['Quả bóng màu xanh đâu nhỉ?', ['🔵', '🔴', '🟡']], ['Lá cây màu xanh đâu nhỉ?', ['🍃', '🍁']], ['Quả chuối màu vàng đâu?', ['🍌', '🍆']]]),
  hinh: bank2([['Cái nào hình tròn?', ['⚪', '🟥']], ['Cái nào hình vuông?', ['🟩', '🔵']], ['Ông mặt trời tròn đâu?', ['☀️', '⭐']], ['Quả bóng tròn đâu?', ['⚽', '📦']]]),
  tonho: bank2([['Con nào to?', ['🐘', '🐭']], ['Con nào nhỏ?', ['🐜', '🐮']], ['Quả nào to?', ['🍉', '🍒']], ['Cái nào nhỏ?', ['🔹', '🟦']]]),
  tieng: bank2([['Con gì kêu meo meo?', ['🐱', '🐶']], ['Con gì kêu gâu gâu?', ['🐶', '🐱']], ['Con gì kêu ò ó o?', ['🐓', '🐮']], ['Con gì kêu ụm bò?', ['🐮', '🐔']], ['Con gì kêu cạc cạc?', ['🦆', '🐷']], ['Con gì kêu ộp ộp?', ['🐸', '🐶']], ['Con gì kêu chíp chíp?', ['🐤', '🐮']], ['Con gì kêu be be?', ['🐐', '🐱']]]),
  convat: bank2([['Con cá đâu?', ['🐟', '🐔']], ['Con voi đâu?', ['🐘', '🐰']], ['Con thỏ đâu?', ['🐰', '🐯']], ['Con bướm đâu?', ['🦋', '🐌']], ['Con gà đâu?', ['🐔', '🐶']], ['Con khỉ đâu?', ['🐵', '🐷']]]),
  cothe: bank2([['Mắt của bé đâu?', ['👀', '👂']], ['Tai của bé đâu?', ['👂', '👃']], ['Mũi của bé đâu?', ['👃', '🦶']], ['Bàn tay của bé đâu?', ['✋', '🦶']], ['Bàn chân của bé đâu?', ['🦶', '👀']], ['Cái miệng đâu?', ['👄', '👂']]]),
  dodung: bank2([['Bé đánh răng bằng gì?', ['🪥', '🥄']], ['Bé uống nước bằng gì?', ['🥛', '👟']], ['Bé ăn cơm bằng gì?', ['🥄', '✏️']], ['Trời mưa bé cần gì?', ['☂️', '🕶️']], ['Bé đi ngủ ôm gì?', ['🧸', '🔨']], ['Bé đội gì khi ra nắng?', ['🧢', '🧦']]]),
  qua: bank2([['Quả táo đâu?', ['🍎', '🍌']], ['Quả chuối đâu?', ['🍌', '🍇']], ['Quả cam đâu?', ['🍊', '🍓']], ['Củ cà rốt đâu?', ['🥕', '🌽']], ['Quả dưa hấu đâu?', ['🍉', '🍐']], ['Chùm nho đâu?', ['🍇', '🍎']]]),
  xe: bank2([['Ô tô đâu?', ['🚗', '✈️']], ['Máy bay đâu?', ['✈️', '🚲']], ['Tàu hỏa đâu?', ['🚂', '🚗']], ['Cái thuyền đâu?', ['⛵', '🚌']], ['Xe đạp đâu?', ['🚲', '🚁']]]),
  giadinh: bank2([['Mẹ đâu?', ['👩', '👴']], ['Bố đâu?', ['👨', '👵']], ['Ông đâu?', ['👴', '👧']], ['Bà đâu?', ['👵', '👦']], ['Em bé đâu?', ['👶', '👨']]]),
  thoiquen: bank2([['Trước khi ăn, bé làm gì?', ['🧼 Rửa tay', '📺 Xem ti vi']], ['Gặp ông bà, bé làm gì?', ['🙇 Khoanh tay chào', '🏃 Chạy đi']], ['Đồ chơi chơi xong, bé…', ['🧺 Cất vào giỏ', '🦶 Đá lung tung']], ['Buổi tối bé làm gì?', ['😴 Đi ngủ', '🏊 Đi bơi']], ['Ổ điện, bé có được sờ không?', ['🚫 Không', '✅ Có']]])
};
SUBJ.push(
  { id: 'm3_nb', mn3: 1, name: 'Bé nhận biết', ic: '🌈', col: '#e11d48', units: [['#1', 'Nhà trẻ · Nhận biết'], ['m3a', 'Màu đỏ, vàng, xanh', M3.mau, '🎨'], ['m3b', 'Hình tròn, hình vuông', M3.hinh, '⚪'], ['m3c', 'To và nhỏ', M3.tonho, '🐘'], ['m3d', 'Đếm 1, 2, 3', m3Dem, '🖐️']] },
  { id: 'm3_tg', mn3: 1, name: 'Thế giới quanh bé', ic: '🐶', col: '#16a34a', units: [['#1', 'Nhà trẻ · Tập nói, nhận biết đồ vật, con vật'], ['m3e', 'Tiếng kêu con vật', M3.tieng, '🐮'], ['m3f', 'Con vật đáng yêu', M3.convat, '🐰'], ['m3g', 'Quả và rau', M3.qua, '🍎'], ['m3h', 'Xe cộ', M3.xe, '🚗']] },
  { id: 'm3_be', mn3: 1, name: 'Bé và gia đình', ic: '👨‍👩‍👦', col: '#2563eb', units: [['#1', 'Nhà trẻ · Bản thân, gia đình, thói quen tốt'], ['m3i', 'Cơ thể của bé', M3.cothe, '👀'], ['m3j', 'Đồ dùng của bé', M3.dodung, '🪥'], ['m3k', 'Gia đình bé', M3.giadinh, '👨‍👩‍👦'], ['m3l', 'Thói quen ngoan', M3.thoiquen, '🧼']] }
);
buildUnits();
Object.assign(SRC, { m3_nb: 'Nhà trẻ (24–36 tháng) và mẫu giáo bé 3–4 tuổi theo Chương trình Giáo dục mầm non: nhận biết màu, hình, kích thước, số lượng 1–3.', m3_tg: 'Nhà trẻ – mẫu giáo bé: nhận biết con vật, rau quả, phương tiện, tập nói.', m3_be: 'Nhà trẻ – mẫu giáo bé: bản thân, gia đình, thói quen vệ sinh, lễ phép, an toàn.' });
