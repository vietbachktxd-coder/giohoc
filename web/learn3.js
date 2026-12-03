/* GIỜ HỌC 2.4 — Bổ sung chương trình lớp 1 (GDPT 2018, bộ Kết nối tri thức):
   Toán (bảng số 1–100, lớn nhất/bé nhất, số tròn chục, tính 3 số, đo gang tay), Tiếng Việt (chính tả c/k, g/gh, ng/ngh),
   Đạo đức (8 chủ đề), Hoạt động trải nghiệm – An toàn, Mĩ thuật & Âm nhạc. */
'use strict';
const bankQ = list => { let bag = []; return () => { if (!bag.length) bag = shuf(list); const x = bag.pop(), o = shuf(x[1].map((t, i) => [t, i])); return { t: x[0], say: x[0], o: o.map(z => z[0]), a: o.findIndex(z => z[1] === 0), long: true }; }; };

/* ---------- Toán bổ sung ---------- */
Object.assign(T, {
  bang100: () => { const st = 10 * rnd(10) + 1, k = rnd(10), n = st + k, row = [...Array(10)].map((_, i) => i === k ? '<b class="qm">?</b>' : `<span>${st + i}</span>`).join('');
    return Object.assign({ t: 'Số còn thiếu là số nào?', big: `<div class="nrow">${row}</div>`, say: 'Số nào còn thiếu trong dãy số?' }, numOpts(n, 1, 100)); },
  lonbe: () => { const s = new Set(); while (s.size < 4) s.add(10 + rnd(90)); const L = [...s], big = rnd(2), r = big ? Math.max(...L) : Math.min(...L);
    return { t: `Số nào ${big ? 'lớn nhất' : 'bé nhất'}?`, say: `Số nào ${big ? 'lớn nhất' : 'bé nhất'}?`, o: L.map(String), a: L.indexOf(r) }; },
  tronchuc: () => { const p = rnd(2), a = 1 + rnd(8), b = 1 + rnd(p ? 9 - a : a); const r = p ? (a + b) * 10 : (a - b) * 10;
    return Object.assign({ t: 'Tính nhẩm', big: `<span class="lt">${a * 10} ${p ? '+' : '−'} ${b * 10} = ?</span>`, say: `${a * 10} ${p ? 'cộng' : 'trừ'} ${b * 10} bằng mấy?` }, numOpts(r, 0, 100)); },
  tinh3: () => { const a = 1 + rnd(5), b = 1 + rnd(9 - a), p = rnd(2), c = p ? rnd(11 - a - b) : 1 + rnd(a + b - 1); const r = p ? a + b + c : a + b - c;
    return Object.assign({ t: 'Tính', big: `<span class="lt">${a} + ${b} ${p ? '+' : '−'} ${c} = ?</span>`, say: `${a} cộng ${b} ${p ? 'cộng' : 'trừ'} ${c} bằng mấy?` }, numOpts(r, 0, 10)); },
  lienke: () => { const n = 2 + rnd(97), tr = rnd(2), r = tr ? n - 1 : n + 1;
    return Object.assign({ t: `Số liền ${tr ? 'trước' : 'sau'} của ${n} là số nào?`, big: `<span class="lt">${tr ? '? , ' + n : n + ' , ?'}</span>`, say: `Số liền ${tr ? 'trước' : 'sau'} của ${n} là số nào?` }, numOpts(r, 0, 100)); },
  gang: bankQ([
    ['Bạn Lan đo cái bàn được 4 gang tay. Bạn Minh tay to hơn sẽ đo được…', ['Ít gang tay hơn', 'Nhiều gang tay hơn', 'Đúng 4 gang tay', '10 gang tay']],
    ['Muốn đo chiều dài lớp học, em nên đo bằng…', ['👣 Bước chân', '✋ Gang tay', '🖍️ Bút chì', '🧽 Cục tẩy']],
    ['Đơn vị đo độ dài em đã học là…', ['xăng-ti-mét (cm)', 'ki-lô-gam (kg)', 'lít (l)', 'giờ']],
    ['Đo quyển vở bằng que tính được 2 que. Đo cái bàn được 6 que. Vật nào dài hơn?', ['Cái bàn', 'Quyển vở', 'Dài bằng nhau', 'Không biết']],
    ['Khi đo bằng thước, em đặt vạch số 0 ở…', ['Đầu của vật cần đo', 'Giữa vật', 'Cuối thước', 'Đâu cũng được']]])
});

/* ---------- Tiếng Việt: chính tả ---------- */
const CT = [['c', 'k', [['cá', '🐟'], ['cò', '🦩'], ['cua', '🦀'], ['cây', '🌳'], ['cốc', '🥛'], ['kẹo', '🍬'], ['kim', '🪡'], ['kéo', '✂️'], ['kiến', '🐜'], ['kem', '🍦']], 'k'],
  ['g', 'gh', [['gà', '🐔'], ['gấu', '🐻'], ['gối', '🛏️'], ['gỗ', '🪵'], ['ghế', '🪑'], ['ghẹ', '🦀'], ['ghim', '📌'], ['ghi', '✍️']], 'gh'],
  ['ng', 'ngh', [['ngựa', '🐴'], ['ngô', '🌽'], ['ngủ', '😴'], ['ngỗng', '🪿'], ['nghé', '🐃'], ['nghỉ', '🛋️'], ['nghe', '👂'], ['nghệ', '🟡']], 'ngh']];
const tvCT = () => { const g = pick(CT), w = pick(g[2]), hard = w[0].startsWith(g[3]), rest = w[0].slice((hard ? g[3] : g[0]).length);
  return { t: 'Chọn chữ đúng để điền vào chỗ trống', big: `<div class="pbig2">${w[1]}</div><span class="lt">…${rest}</span>`, say: `Điền ${g[0]} hay ${g[1]} vào chữ: ${w[0]}`, o: [g[0], g[1]], a: hard ? 1 : 0, sayAns: `${g[3]} đứng trước i, e, ê` }; };

/* ---------- Đạo đức 1 (8 chủ đề) ---------- */
const DD = {
  'Tự chăm sóc bản thân': [
    ['Khi nào em cần rửa tay bằng xà phòng?', ['🧼 Trước khi ăn và sau khi đi vệ sinh', '😴 Khi đi ngủ dậy muộn', '📺 Khi xem ti vi', '🚫 Không cần rửa']],
    ['Mỗi ngày em nên đánh răng mấy lần?', ['🪥 Ít nhất 2 lần: sáng và tối', '1 tuần 1 lần', 'Khi nào đau răng', 'Không cần']],
    ['Đi học về trời nắng, mồ hôi nhiều, em nên…', ['🚿 Tắm gội sạch sẽ', '🛏️ Đi ngủ luôn', '🍦 Ăn kem thật nhiều', '🎮 Chơi điện tử']],
    ['Quần áo bẩn em nên làm gì?', ['🧺 Bỏ vào giỏ để giặt', '🛏️ Nhét dưới gối', '👕 Mặc tiếp', '🗑️ Vứt đi']],
    ['Trời lạnh, em cần…', ['🧥 Mặc áo ấm, đội mũ', '🩳 Mặc quần đùi', '🧊 Uống nước đá', '🏊 Đi bơi']]],
  'Yêu thương gia đình': [
    ['Việc làm nào thể hiện em yêu thương gia đình?', ['🤗 Hỏi han, giúp đỡ bố mẹ', '😠 Cãi lại bố mẹ', '🙉 Không nghe lời', '😭 Đòi quà liên tục']],
    ['Em bé khóc vì ngã, em sẽ…', ['🫶 Dỗ dành và gọi người lớn', '😂 Cười em', '🏃 Bỏ đi', '📺 Mặc kệ']],
    ['Khi được bố mẹ cho quà, em nói…', ['🙏 Con cảm ơn bố mẹ ạ', 'Ít quá', 'Không thích', 'Im lặng']],
    ['Cả nhà cùng ăn cơm, em nên…', ['🍚 Mời ông bà, bố mẹ trước khi ăn', '🍗 Gắp hết món ngon', '📱 Vừa ăn vừa xem điện thoại', '🏃 Ăn xong chạy đi ngay']]],
  'Quan tâm, chăm sóc người thân': [
    ['Ông bà bị ốm, em có thể làm gì?', ['🥤 Lấy nước, hỏi thăm ông bà', '📢 Nói thật to', '⚽ Chơi bóng trong nhà', '🙈 Không quan tâm']],
    ['Mẹ đi làm về mệt, em nên…', ['💆 Đấm lưng, rót nước mời mẹ', '🧸 Đòi mẹ chơi cùng ngay', '😤 Kêu đói ầm ĩ', '📺 Bật ti vi to']],
    ['Anh chị em trong nhà cần…', ['🤝 Nhường nhịn, giúp đỡ nhau', '👊 Tranh giành đồ chơi', '😠 Mách lẻo', '🙅 Không chơi cùng']],
    ['Sinh nhật bố, em có thể…', ['🎨 Vẽ tặng bố một bức tranh', '🙄 Quên luôn', '🎁 Đòi bố mua quà cho em', '😴 Đi ngủ']]],
  'Thực hiện nội quy trường, lớp': [
    ['Đến lớp, em cần…', ['⏰ Đi học đúng giờ', '🐢 Đi muộn', '🏃 Chạy nhảy trong lớp', '🍿 Ăn quà trong giờ học']],
    ['Trong giờ học, muốn phát biểu em…', ['🙋 Giơ tay xin phép cô', '📢 Nói to ngay', '🗣️ Nói chuyện riêng', '🚶 Đi lại']],
    ['Gặp thầy cô giáo, em…', ['🙇 Lễ phép chào hỏi', '🙈 Làm ngơ', '🏃 Chạy đi', '😜 Lè lưỡi']],
    ['Giấy rác trong lớp, em…', ['🗑️ Nhặt bỏ vào thùng rác', '🦶 Đá vào gầm bàn', '✈️ Gấp máy bay phi', '🙈 Mặc kệ']],
    ['Học tập, sinh hoạt đúng giờ giúp em…', ['🌟 Khỏe mạnh, học tốt', '😴 Buồn ngủ', '😟 Mệt mỏi', '🐢 Chậm chạp']]],
  'Thật thà': [
    ['Em nhặt được ví tiền của người khác, em sẽ…', ['🤲 Trả lại người mất hoặc đưa thầy cô', '💰 Giữ lấy tiêu', '🙈 Giấu đi', '🗑️ Vứt đi']],
    ['Lỡ làm vỡ cốc, em nên…', ['🙏 Nhận lỗi với bố mẹ', '🐱 Đổ tại con mèo', '🙈 Giấu mảnh vỡ', '🏃 Bỏ chạy']],
    ['Muốn dùng bút của bạn, em…', ['🙋 Hỏi mượn bạn', '🤫 Lấy lén', '💪 Giật lấy', '🗑️ Vứt bút bạn']],
    ['Bạn hỏi bài kiểm tra em được mấy điểm, em…', ['✅ Nói thật điểm của mình', '🤥 Nói dối điểm cao hơn', '😠 Mắng bạn', '🙈 Bỏ đi']]],
  'Sinh hoạt nền nếp': [
    ['Học xong, đồ dùng học tập em để…', ['🎒 Gọn gàng vào cặp', '🛏️ Bừa trên giường', '🚪 Ngoài cửa', '🗑️ Thùng rác']],
    ['Chơi đồ chơi xong, em nên…', ['🧸 Cất đồ chơi đúng chỗ', '🙈 Để bừa ra nhà', '🦶 Đá vào gầm tủ', '😭 Nhờ mẹ dọn hết']],
    ['Buổi tối, em nên đi ngủ…', ['🌙 Đúng giờ, không thức khuya', '📱 Sau khi xem điện thoại thật lâu', '🎮 Khi chơi game xong', 'Lúc nào cũng được']],
    ['Giờ nào việc nấy nghĩa là…', ['⏰ Làm đúng việc vào đúng giờ', 'Làm gì cũng được', 'Chỉ chơi', 'Chỉ ngủ']]],
  'Tự giác làm việc của mình': [
    ['Buổi sáng, em tự làm được việc gì?', ['🛏️ Gấp chăn, đánh răng, rửa mặt', '🚗 Lái xe', '🍳 Nấu cơm bằng bếp ga', '🔌 Sửa điện']],
    ['Bài tập về nhà, em…', ['✏️ Tự giác làm, không cần nhắc', '😴 Đợi mẹ làm hộ', '🙈 Bỏ không làm', '📺 Xem ti vi trước đã']],
    ['Soạn sách vở theo thời khóa biểu là việc của…', ['🙋 Chính em', '👩 Mẹ', '👴 Ông', '👨‍🏫 Thầy cô']],
    ['Em tự mặc quần áo, tự đi giày là…', ['💪 Tự giác, đáng khen', 'Không cần thiết', 'Việc của người lớn', 'Rất xấu']]],
  'Phòng, tránh tai nạn, thương tích': [
    ['Thấy ổ điện, em…', ['🚫 Không chọc tay, đồ vật vào', '✋ Thò ngón tay vào', '🥢 Cắm đũa vào', '💧 Đổ nước vào']],
    ['Em không được chơi gần…', ['🌊 Ao, hồ, sông, giếng', '🌸 Vườn hoa', '📚 Thư viện', '🛋️ Ghế sofa']],
    ['Thấy lọ thuốc lạ trong nhà, em…', ['🙅 Không uống, báo người lớn', '👅 Nếm thử', '🍬 Ăn như kẹo', '🎁 Cho bạn']],
    ['Đồ vật sắc nhọn như dao, kéo…', ['⚠️ Không lấy chơi', '🤺 Đem ra chơi đánh kiếm', '🎁 Tặng em bé', '👜 Bỏ túi quần']],
    ['Nước sôi, bếp nóng, em nên…', ['🔥 Tránh xa', '✋ Sờ thử', '🥄 Tự múc', '🧒 Đứng sát nhìn']]]
};
const DDIC = ['🧼', '❤️', '👵', '🏫', '🤝', '🎒', '💪', '⚠️'];

/* ---------- Hoạt động trải nghiệm: An toàn & kĩ năng ---------- */
const KN = {
  'An toàn giao thông': [
    ['Đèn giao thông màu gì thì phải dừng lại?', ['🔴 Màu đỏ', '🟢 Màu xanh', '🟡 Màu vàng', '⚪ Màu trắng']],
    ['Đèn màu xanh nghĩa là…', ['🟢 Được đi', '🛑 Dừng lại', '⚠️ Đi thật nhanh', '🚫 Cấm đi']],
    ['Khi ngồi sau xe máy, em phải…', ['⛑️ Đội mũ bảo hiểm', '🧍 Đứng lên', '👋 Buông tay', '📱 Chơi điện thoại']],
    ['Đi bộ qua đường, em nên…', ['🦓 Đi trên vạch kẻ và nắm tay người lớn', '🏃 Chạy thật nhanh', '📱 Vừa đi vừa xem điện thoại', '⚽ Đá bóng dưới lòng đường']],
    ['Em đi bộ ở đâu là an toàn?', ['🚶 Trên vỉa hè', '🛣️ Giữa đường', '🚗 Sát ô tô', '🛤️ Đường tàu']]],
  'Kĩ năng tự bảo vệ': [
    ['Người lạ cho kẹo và rủ đi chơi, em…', ['🙅 Từ chối, chạy về báo bố mẹ', '🍬 Nhận và đi theo', '🤝 Đưa địa chỉ nhà', '🙈 Im lặng đi theo']],
    ['Bị lạc bố mẹ ở chợ, em nên…', ['👮 Nhờ chú công an, cô bán hàng giúp', '🏃 Chạy lung tung', '😭 Đi theo người lạ', '🙈 Trốn đi']],
    ['Em nên nhớ điều gì để phòng khi bị lạc?', ['📞 Tên bố mẹ và số điện thoại', 'Tên con mèo', 'Tên bài hát', 'Màu áo']],
    ['Số điện thoại gọi cứu hỏa là…', ['114', '113', '115', '111']],
    ['Số điện thoại gọi cấp cứu là…', ['115', '113', '114', '111']]],
  'Em và bạn bè': [
    ['Bạn mới chuyển đến lớp, em…', ['👋 Làm quen, rủ bạn chơi cùng', '🙈 Không chơi với bạn', '😂 Trêu bạn', '😠 Đuổi bạn đi']],
    ['Bạn bị ngã, em…', ['🤲 Đỡ bạn dậy, hỏi thăm', '😂 Cười bạn', '🏃 Chạy đi', '📸 Chụp ảnh']],
    ['Khi chơi trò chơi, em…', ['🤝 Chơi đoàn kết, đúng luật', '😤 Ăn gian', '👊 Đánh bạn', '😭 Khóc khi thua']]]
};
const KNIC = ['🚦', '🛡️', '👫'];

/* ---------- Mĩ thuật & Âm nhạc ---------- */
const MT = [
  ['Pha màu đỏ với màu vàng được màu gì?', ['🟠 Màu cam', '🟢 Màu xanh lá', '🟣 Màu tím', '⚫ Màu đen']],
  ['Pha màu xanh dương với màu vàng được màu gì?', ['🟢 Màu xanh lá', '🟠 Màu cam', '🟣 Màu tím', '🟤 Màu nâu']],
  ['Pha màu đỏ với màu xanh dương được màu gì?', ['🟣 Màu tím', '🟢 Màu xanh lá', '🟠 Màu cam', '⚪ Màu trắng']],
  ['Ba màu cơ bản là…', ['Đỏ, vàng, xanh dương', 'Đen, trắng, xám', 'Hồng, tím, nâu', 'Cam, xanh lá, tím']],
  ['Quả chuối chín có màu gì?', ['🟡 Màu vàng', '🔵 Màu xanh dương', '🟣 Màu tím', '⚫ Màu đen']],
  ['Bầu trời ban ngày thường có màu…', ['🔵 Xanh da trời', '🟤 Nâu', '🟢 Xanh lá', '🔴 Đỏ']],
  ['Hình nào giống mặt trời?', ['⚪ Hình tròn', '🔺 Hình tam giác', '⬛ Hình vuông', '▬ Hình chữ nhật']],
  ['Dụng cụ nào dùng để tô màu?', ['🖍️ Bút sáp màu', '🥄 Cái thìa', '🔨 Cái búa', '🧦 Đôi tất']]];
const AN = [
  ['Nhạc cụ nào em dùng tay gõ: tùng, tùng?', ['🥁 Cái trống', '🎻 Đàn vi-ô-lông', '🎺 Kèn', '🪈 Sáo']],
  ['Nhạc cụ nào em thổi để phát ra tiếng?', ['🪈 Sáo', '🥁 Trống', '🎹 Đàn phím', '🔔 Chuông']],
  ['Đàn có các phím đen trắng là…', ['🎹 Đàn phím (organ)', '🎸 Đàn ghi-ta', '🥁 Trống', '🪇 Lắc']],
  ['Khi hát, em cần…', ['😊 Hát vui tươi, rõ lời', '😱 Hét thật to', '🤐 Ngậm miệng', '😴 Nằm hát']],
  ['Âm thanh nào là tiếng con gà trống?', ['🐓 Ò ó o', '🐶 Gâu gâu', '🐱 Meo meo', '🐮 Ụm bò']],
  ['Âm thanh nào là tiếng con mèo?', ['🐱 Meo meo', '🐓 Ò ó o', '🐷 Ụt ịt', '🦆 Cạc cạc']],
  ['Vỗ tay theo nhịp bài hát nghĩa là…', ['👏 Vỗ đều theo nhạc', 'Vỗ lung tung', 'Không vỗ', 'Vỗ thật mạnh rồi dừng']]];

/* ---------- Gắn vào bản đồ bài học ---------- */
(function () {
  const toan = SUBJ.find(s => s.id === 'toan'), tv = SUBJ.find(s => s.id === 'tv');
  const ins = (sj, afterId, items) => { const i = sj.units.findIndex(u => u[0] === afterId); if (i >= 0) sj.units.splice(i + 1, 0, ...items); };
  ins(toan, 't14', [['t17', 'Số liền trước, số liền sau', T.lienke, '👣']]);
  ins(toan, 't34', [['t35', 'Tính có ba số', T.tinh3, '🧮']]);
  ins(toan, 't64', [['t66', 'Bảng các số từ 1 đến 100', T.bang100, '🔢'], ['t67', 'Số lớn nhất, số bé nhất', T.lonbe, '🏅']]);
  ins(toan, 't72', [['t73', 'Đo bằng gang tay, bước chân', T.gang, '✋']]);
  ins(toan, 't84', [['t85', 'Cộng, trừ số tròn chục', T.tronchuc, '🔟']]);
  ins(tv, 'tvk', [['tvct', 'Chính tả: c/k, g/gh, ng/ngh', tvCT, '✏️']]);
  SUBJ.push(
    { id: 'dd', name: 'Đạo đức', ic: '🌻', col: '#ea580c', units: [['#1', 'Đạo đức 1 · 8 chủ đề'], ...Object.keys(DD).map((k, i) => ['dd' + (i + 1), k, bankQ(DD[k]), DDIC[i]])] },
    { id: 'kn', name: 'Trải nghiệm', ic: '🛡️', col: '#0891b2', units: [['#1', 'Hoạt động trải nghiệm · An toàn & kĩ năng'], ...Object.keys(KN).map((k, i) => ['kn' + (i + 1), k, bankQ(KN[k]), KNIC[i]])] },
    { id: 'ma', name: 'Mĩ thuật – Âm nhạc', ic: '🎨', col: '#db2777', units: [['#1', 'Màu sắc, hình dạng và âm thanh'], ['mt1', 'Màu sắc và hình', bankQ(MT), '🎨'], ['an1', 'Nhạc cụ và âm thanh', bankQ(AN), '🎵']] });
  buildUnits();
})();
