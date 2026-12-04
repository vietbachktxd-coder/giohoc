/* GIỜ HỌC 2.24 — CHƯƠNG TRÌNH LỚP 3 (GDPT 2018 – Thông tư 32/2018/TT-BGDĐT), thứ tự chủ đề theo SGK lớp 3 bộ Kết nối tri thức với cuộc sống.
   Lớp 3 bắt đầu có Tin học, Công nghệ, Tiếng Anh bắt buộc. Câu hỏi do phần mềm tự biên soạn theo yêu cầu cần đạt. */
'use strict';
const n4 = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const T3 = {
  bangnhan: () => { const k = 3 + rnd(7), n = 1 + rnd(10), chia = rnd(2);
    return chia ? Object.assign({ t: `Bảng chia ${k}`, big: `<span class="lt">${k * n} : ${k} = ?</span>`, say: `${k * n} chia ${k} bằng mấy` }, numOpts(n, 0, 12))
      : Object.assign({ t: `Bảng nhân ${k}`, big: `<span class="lt">${k} × ${n} = ?</span>`, say: `${k} nhân ${n} bằng mấy` }, numOpts(k * n, 0, 100)); },
  gapgiam: () => { const a = 2 + rnd(9), k = 2 + rnd(4), gap = rnd(2), r = gap ? a * k : a; const x = gap ? a : a * k;
    return Object.assign({ t: gap ? `Gấp ${x} lên ${k} lần được bao nhiêu?` : `Giảm ${x} đi ${k} lần được bao nhiêu?`, say: '' }, numOpts(r, 0, 100)); },
  hinh: bankQ([['Hình tròn tâm O, đoạn thẳng nối tâm O với một điểm trên đường tròn gọi là…', ['Bán kính', 'Đường kính', 'Cạnh', 'Đỉnh']], ['Đường kính dài gấp mấy lần bán kính?', ['2 lần', '3 lần', '1 lần', '4 lần']],
    ['M là trung điểm của đoạn AB dài 10 cm. Đoạn AM dài…', ['5 cm', '10 cm', '20 cm', '2 cm']], ['Hình chữ nhật có mấy góc vuông?', ['4 góc', '2 góc', '3 góc', '1 góc']], ['Để kiểm tra góc vuông, em dùng…', ['Ê-ke', 'Com-pa', 'Cân', 'Đồng hồ']],
    ['Khối lập phương có mấy mặt?', ['6 mặt', '4 mặt', '8 mặt', '12 mặt']], ['Dụng cụ để vẽ hình tròn là…', ['Com-pa', 'Ê-ke', 'Thước dây', 'Bút màu']]]),
  nhan2c: () => { const a = 11 + rnd(40), b = 2 + rnd(Math.min(7, Math.floor(99 / a) + 1)), r = a * b;
    return Object.assign({ t: 'Đặt tính rồi tính', big: `<div class="dt"><span>${a}</span><span>× ${b}</span><hr><span>?</span></div>`, say: `${a} nhân ${b}` }, numOpts(r, 0, 500)); },
  chiadu: () => { const b = 2 + rnd(8), q = 2 + rnd(9), d = rnd(b), a = b * q + d;
    return { t: `${a} : ${b} = ? (dư ?)`, big: `<span class="lt">${a} : ${b}</span>`, say: `${a} chia ${b}`, ...((ans) => { const o = shuf([...new Set([ans, `${q} dư ${d > 1 ? d - 1 : d + 1}`, `${q + 1} dư ${d}`, `${q - 1} dư ${d}`, `${q} dư ${b}`])].slice(0, 4)); if (!o.includes(ans)) o[0] = ans; const oo = shuf(o); return { o: oo, a: oo.indexOf(ans) }; })(d ? `${q} dư ${d}` : `${q} (chia hết)`) }; },
  motphan: () => { const k = pick([2, 3, 4, 5, 6]), n = k * (2 + rnd(8));
    return Object.assign({ t: `1/${k} của ${n} là bao nhiêu?`, big: `<span class="lt">1/${k} của ${n}</span>`, say: `Một phần ${k} của ${n} là bao nhiêu` }, numOpts(n / k, 0, 50)); },
  donvi: bankQ([['1 cm bằng bao nhiêu mi-li-mét?', ['10 mm', '100 mm', '1 mm', '1000 mm']], ['1 kg bằng bao nhiêu gam?', ['1000 g', '100 g', '10 g', '500 g']], ['1 l bằng bao nhiêu mi-li-lít?', ['1000 ml', '100 ml', '10 ml', '500 ml']],
    ['Nhiệt độ cơ thể người bình thường khoảng…', ['37 °C', '10 °C', '50 °C', '100 °C']], ['Nước sôi ở…', ['100 °C', '37 °C', '0 °C', '50 °C']], ['Quả trứng gà nặng khoảng…', ['50 g', '5 kg', '500 kg', '5 g']], ['Cốc nước uống chứa khoảng…', ['250 ml', '25 l', '2 ml', '2500 l']]]),
  nhanchia1000: () => { const chia = rnd(2), b = 2 + rnd(8);
    if (chia) { const q = 20 + rnd(Math.floor(999 / b) - 20), a = q * b; return Object.assign({ t: 'Tính', big: `<span class="lt">${a} : ${b} = ?</span>`, say: `${a} chia ${b}` }, numOpts(q, 0, 1000)); }
    const a = 100 + rnd(Math.floor(999 / b) - 99); return Object.assign({ t: 'Tính', big: `<span class="lt">${a} × ${b} = ?</span>`, say: `${a} nhân ${b}` }, numOpts(a * b, 0, 1000)); },
  bieuthuc: () => { const a = 2 + rnd(20), b = 2 + rnd(9), c = 2 + rnd(9), k = rnd(3);
    const [e, r] = k === 0 ? [`${a} + ${b} × ${c}`, a + b * c] : k === 1 ? [`(${a} + ${b}) × ${c}`, (a + b) * c] : [`${a * c + b * c} − ${b} × ${c}`, a * c];
    return Object.assign({ t: 'Tính giá trị biểu thức', big: `<span class="lt">${e}</span>`, say: 'Tính giá trị biểu thức' }, numOpts(r, 0, 400)); },
  so10000: () => { const n = 1000 + rnd(9000), k = rnd(3);
    if (k === 0) return Object.assign({ t: `Số ${n4(n)} gồm mấy nghìn?`, say: '' }, numOpts(Math.floor(n / 1000), 0, 10));
    if (k === 1) { const r = Math.round(n / 100) * 100; const o = shuf([r, r + 100, r - 100, r + 200].map(n4)); return { t: `Làm tròn số ${n4(n)} đến hàng trăm`, say: '', o, a: o.indexOf(n4(r)) }; }
    const b = 1000 + rnd(9000), s = n > b ? '>' : n < b ? '<' : '='; return { t: 'Điền dấu', big: `<span class="lt">${n4(n)} … ${n4(b)}</span>`, say: '', o: ['>', '<', '='], a: ['>', '<', '='].indexOf(s) }; },
  lama: () => { const R = [['I', 1], ['II', 2], ['III', 3], ['IV', 4], ['V', 5], ['VI', 6], ['VII', 7], ['VIII', 8], ['IX', 9], ['X', 10], ['XI', 11], ['XII', 12], ['XIX', 19], ['XX', 20]], x = pick(R);
    return Object.assign({ t: 'Chữ số La Mã sau là số mấy?', big: `<span class="lt">${x[0]}</span>`, say: 'Đọc số La Mã' }, numOpts(x[1], 1, 20)); },
  chuvi: () => { const k = rnd(3), a = 2 + rnd(12), b = 2 + rnd(8);
    if (k === 0) return Object.assign({ t: `Chu vi hình vuông cạnh ${a} cm là bao nhiêu xăng-ti-mét?`, say: '' }, numOpts(a * 4, 0, 100));
    if (k === 1) return Object.assign({ t: `Chu vi hình chữ nhật chiều dài ${a + b} cm, chiều rộng ${b} cm là bao nhiêu?`, say: '' }, numOpts((a + 2 * b) * 2, 0, 200));
    return Object.assign({ t: `Diện tích hình chữ nhật dài ${a + b} cm, rộng ${b} cm là bao nhiêu xăng-ti-mét vuông?`, say: '' }, numOpts((a + b) * b, 0, 300)); },
  cong10000: () => { const p = rnd(2), big = rnd(3) === 0; const M = big ? 100000 : 10000; let a = M / 10 + rnd(M * 0.8), b = 100 + rnd(p ? M - a - 200 : a - 200);
    const r = p ? a + b : a - b; return Object.assign({ t: 'Tính', big: `<div class="dt" style="font-size:32px"><span>${a}</span><span>${p ? '+' : '−'} ${b}</span><hr><span>?</span></div>`, say: '' }, { o: shuf([r, r + 10, r - 100, r + 1000].map(n4)), get a() { return this.o.indexOf(n4(r)); } }); },
  nhanchia10000: () => { const b = 2 + rnd(7), chia = rnd(2);
    if (chia) { const q = 1000 + rnd(Math.floor(9999 / b) - 1000), a = q * b; return { t: 'Tính', big: `<span class="lt">${n4(a)} : ${b}</span>`, say: '', o: shuf([q, q + 1, q - 10, q + 100].map(n4)), get a() { return this.o.indexOf(n4(q)); } }; }
    const a = 1000 + rnd(Math.floor(9999 / b) - 1000); return { t: 'Tính', big: `<span class="lt">${n4(a)} × ${b}</span>`, say: '', o: shuf([a * b, a * b + b, a * b - 10, a * b + 100].map(n4)), get a() { return this.o.indexOf(n4(a * b)); } }; },
  giophut: bankQ([['Đồng hồ chỉ 8 giờ 45 phút, còn gọi là…', ['9 giờ kém 15 phút', '8 giờ kém 15 phút', '9 giờ 15 phút', '8 giờ 15 phút']], ['Một năm có bao nhiêu tháng?', ['12 tháng', '10 tháng', '24 tháng', '7 tháng']],
    ['Tháng 2 thường có bao nhiêu ngày?', ['28 hoặc 29 ngày', '30 ngày', '31 ngày', '27 ngày']], ['Em vào học lúc 7 giờ 30 phút, học 45 phút thì ra chơi lúc…', ['8 giờ 15 phút', '8 giờ', '7 giờ 45 phút', '8 giờ 30 phút']]]),
  thongke: bankQ([['Bảng số liệu: Lớp 3A có 18 bạn nam, 16 bạn nữ. Lớp 3A có tất cả bao nhiêu bạn?', ['34 bạn', '32 bạn', '2 bạn', '36 bạn']], ['Gieo xúc xắc 6 mặt, có thể xuất hiện mặt 7 chấm không?', ['Không thể', 'Chắc chắn', 'Có thể', 'Luôn luôn']],
    ['Hộp có 3 bi đỏ, 1 bi xanh. Lấy 1 bi, khả năng lấy được bi màu nào nhiều hơn?', ['Bi đỏ', 'Bi xanh', 'Bằng nhau', 'Bi vàng']], ['Để ghi lại số bạn thích từng môn thể thao, em nên lập…', ['Bảng số liệu', 'Bản đồ', 'Thời khóa biểu', 'Thực đơn']]])
};
const TV3 = {
  sosanh: bankQ([['Câu nào có hình ảnh so sánh?', ['Mặt trời đỏ như quả cầu lửa.', 'Mặt trời mọc ở đằng đông.', 'Em đi học lúc sáng sớm.', 'Trời hôm nay nắng.']], ['Trong câu “Mắt bé tròn như hạt nhãn”, sự vật nào được so sánh?', ['Mắt bé với hạt nhãn', 'Bé với nhãn', 'Mắt với bé', 'Hạt nhãn với cây']],
    ['Từ nào thường dùng để so sánh?', ['như', 'và', 'nhưng', 'rất']], ['“Tiếng suối trong như tiếng hát xa.” Tiếng suối được so sánh với…', ['tiếng hát xa', 'dòng suối', 'tiếng chim', 'tiếng mưa']]]),
  kieucau: bankQ([['“Bạn hãy đóng cửa sổ lại!” là câu gì?', ['Câu khiến (yêu cầu, đề nghị)', 'Câu kể', 'Câu hỏi', 'Câu cảm']], ['“Ôi, cảnh biển đẹp quá!” là câu gì?', ['Câu cảm', 'Câu hỏi', 'Câu kể', 'Câu khiến']],
    ['“Bạn đã làm bài tập chưa?” là câu gì?', ['Câu hỏi', 'Câu kể', 'Câu cảm', 'Câu khiến']], ['“Hôm nay lớp em đi tham quan.” là câu gì?', ['Câu kể', 'Câu hỏi', 'Câu cảm', 'Câu khiến']]]),
  dau3: bankQ([['Dấu hai chấm (:) dùng để…', ['Báo hiệu phần liệt kê hoặc lời nói của nhân vật', 'Kết thúc câu', 'Ngăn cách các từ', 'Hỏi']], ['Dấu ngoặc kép (“ ”) dùng để…', ['Đánh dấu lời nói trực tiếp hoặc tên riêng', 'Kết thúc câu hỏi', 'Liệt kê', 'Thay dấu chấm']],
    ['Dấu gạch ngang (–) ở đầu dòng dùng để…', ['Đánh dấu lời nói của nhân vật trong đối thoại', 'Kết thúc đoạn văn', 'Thay dấu phẩy', 'Viết tên riêng']]]),
  tuloai3: bankQ([['Từ nào chỉ đặc điểm?', ['thông minh', 'học bài', 'sân trường', 'quyển sách']], ['Nhóm từ nào cùng chỉ hoạt động?', ['đọc, viết, vẽ', 'đỏ, xanh, vàng', 'bàn, ghế, tủ', 'cao, thấp, béo']],
    ['Từ có nghĩa giống “xinh đẹp” là…', ['xinh xắn', 'xấu xí', 'cao lớn', 'nhanh nhẹn']], ['Từ trái nghĩa với “siêng năng” là…', ['lười biếng', 'chăm chỉ', 'cần cù', 'chịu khó']], ['Từ ngữ chỉ cộng đồng là…', ['làng xóm', 'cái bút', 'chạy nhảy', 'xanh tươi']]]),
  chinhta3: () => { const G = pick([['l', 'n', [['…ăng lượng', 'n'], ['…ung linh', 'l'], ['…ặng lẽ', 'l'], ['…o lắng', 'l'], ['…ắng chang', 'n']]], ['s', 'x', [['…ản xuất', 's'], ['…uất sắc', 'x'], ['…ăn sóc', 'ch']]], ['tr', 'ch', [['…ung thu', 'tr'], ['…ăm sóc', 'ch'], ['…ân trọng', 'tr'], ['…ia sẻ', 'ch']]], ['d', 'gi', [['…ữ gìn', 'g'], ['…ạy dỗ', 'd'], ['…ản dị', 'gi'], ['…ịu dàng', 'd']]]]);
    const w = pick(G[2].filter(x => x[1] === G[0] || x[1] === G[1])); return { t: 'Chọn chữ đúng điền vào chỗ chấm', big: `<span class="lt">${w[0]}</span>`, say: '', o: [G[0], G[1]], a: w[1] === G[0] ? 0 : 1 }; },
  doc1: bankQ([['“Kì nghỉ hè, em được về quê thăm ông bà. Em được thả diều, câu cá và xem ông trồng rau.” Bài nói về chủ điểm nào?', ['Những trải nghiệm thú vị', 'Đất nước ngàn năm', 'Trái Đất của chúng mình', 'Sắc màu thiên nhiên']],
    ['“Ngày đầu đến trường mới, Nam hơi lo. Cô giáo dịu dàng giới thiệu Nam với cả lớp, các bạn vỗ tay chào đón.” Vì sao Nam hết lo?', ['Cô và các bạn chào đón Nam', 'Nam được nghỉ học', 'Nam về nhà', 'Nam được quà']],
    ['“Cả nhà quây quần bên mâm cơm tối. Bố kể chuyện cơ quan, mẹ hỏi han bài học của hai chị em.” Bức tranh gia đình thế nào?', ['Đầm ấm, yêu thương', 'Buồn bã', 'Cãi nhau', 'Vắng vẻ']],
    ['“Bà con trong xóm góp sức sửa lại con đường làng lầy lội.” Câu văn thể hiện điều gì?', ['Cộng đồng đoàn kết, gắn bó', 'Mọi người lười biếng', 'Con đường rất đẹp', 'Xóm không có ai']]]),
  doc2: bankQ([['“Mùa thu, trời trong xanh, hoa cúc vàng rực, gió heo may se lạnh.” Đoạn văn tả mùa nào?', ['Mùa thu', 'Mùa xuân', 'Mùa hè', 'Mùa đông']], ['“Cậu bé làm vỡ bình hoa, liền xin lỗi mẹ. Mẹ khen con trung thực.” Bài học rút ra là gì?', ['Trung thực, dám nhận lỗi', 'Không nên cắm hoa', 'Nên giấu lỗi', 'Không nên chơi']],
    ['“Văn Miếu – Quốc Tử Giám được coi là trường đại học đầu tiên của nước ta.” Văn Miếu – Quốc Tử Giám ở đâu?', ['Hà Nội', 'Huế', 'Đà Nẵng', 'Cần Thơ']], ['“Mỗi người hãy tiết kiệm nước, trồng thêm cây xanh để bảo vệ Trái Đất.” Bài kêu gọi điều gì?', ['Bảo vệ môi trường Trái Đất', 'Đi du lịch', 'Xây thêm nhà', 'Dùng nhiều nước']]])
};
const XH3 = {
  'Gia đình (họ nội, họ ngoại; phòng cháy)': [['Anh trai của bố, em gọi là…', ['Bác', 'Cậu', 'Dì', 'Chú']], ['Em gái của mẹ, em gọi là…', ['Dì', 'Cô', 'Bác', 'Thím']], ['Phát hiện cháy trong nhà, em cần…', ['Báo người lớn, gọi 114, thoát ra ngoài', 'Trốn trong phòng', 'Mở tủ lấy đồ', 'Đi thang máy']]],
  'Trường học': [['Hoạt động kết nối trường học với xã hội là…', ['Quyên góp ủng hộ vùng lũ', 'Ngủ trong lớp', 'Vẽ bậy lên tường', 'Đánh nhau']], ['Để an toàn khi tham gia hoạt động ở trường, em cần…', ['Làm theo hướng dẫn của thầy cô', 'Tự ý đi chỗ khác', 'Leo trèo', 'Xô đẩy bạn']]],
  'Cộng đồng địa phương': [['Hoạt động sản xuất nông nghiệp là…', ['Trồng lúa, nuôi gà', 'Dệt vải trong nhà máy', 'Bán hàng', 'Dạy học']], ['Hoạt động sản xuất công nghiệp là…', ['Sản xuất xe máy trong nhà máy', 'Trồng rau', 'Câu cá', 'Chăn bò']]],
  'Thực vật và động vật': [['Bộ phận nào của cây hút nước và muối khoáng?', ['Rễ', 'Lá', 'Hoa', 'Quả']], ['Bộ phận nào của cây làm nhiệm vụ quang hợp?', ['Lá', 'Rễ', 'Thân', 'Hạt']], ['Con vật nào có xương sống?', ['Con mèo', 'Con giun', 'Con ốc', 'Con sứa']], ['Con vật nào đẻ trứng?', ['Con gà', 'Con chó', 'Con bò', 'Con mèo']]],
  'Con người và sức khỏe': [['Cơ quan tiêu hóa gồm…', ['Miệng, thực quản, dạ dày, ruột', 'Tim, mạch máu', 'Phổi, khí quản', 'Não, dây thần kinh']], ['Tim có nhiệm vụ…', ['Bơm máu đi khắp cơ thể', 'Tiêu hóa thức ăn', 'Thở', 'Suy nghĩ']], ['Cơ quan điều khiển mọi hoạt động của cơ thể là…', ['Não (cơ quan thần kinh)', 'Dạ dày', 'Phổi', 'Thận']], ['Để bảo vệ cơ quan thần kinh, em cần…', ['Ngủ đủ giấc, học chơi điều độ', 'Thức khuya chơi game', 'Lo lắng nhiều', 'Dùng chất kích thích']]],
  'Trái Đất và bầu trời': [['Mặt Trời mọc ở phía nào?', ['Phía Đông', 'Phía Tây', 'Phía Nam', 'Phía Bắc']], ['Hiện tượng ngày và đêm là do…', ['Trái Đất tự quay quanh mình', 'Mặt Trời tắt', 'Mây che', 'Mặt Trăng che']], ['Trái Đất có dạng…', ['Hình cầu', 'Hình vuông', 'Hình tam giác', 'Phẳng như cái đĩa']], ['Quả địa cầu là…', ['Mô hình thu nhỏ của Trái Đất', 'Quả bóng', 'Mặt Trăng', 'Mặt Trời']]]
};
const DD3 = {
  'Chào cờ và hát Quốc ca': [['Khi chào cờ, em cần…', ['Đứng nghiêm, mắt nhìn Quốc kỳ, hát Quốc ca', 'Nói chuyện', 'Đùa nghịch', 'Ngồi xuống']], ['Quốc ca Việt Nam là bài…', ['Tiến quân ca', 'Bắc kim thang', 'Cháu yêu bà', 'Trống cơm']]],
  'Em yêu Tổ quốc Việt Nam': [['Thể hiện tình yêu Tổ quốc là…', ['Học tốt, giữ gìn cảnh đẹp đất nước', 'Vứt rác ở di tích', 'Chê bai đất nước', 'Không quan tâm']], ['Thủ đô của nước Việt Nam là…', ['Hà Nội', 'Huế', 'TP Hồ Chí Minh', 'Đà Nẵng']]],
  'Quan tâm hàng xóm láng giềng': [['Bác hàng xóm bị ốm, em…', ['Cùng bố mẹ sang thăm hỏi', 'Làm ồn', 'Mặc kệ', 'Chạy chơi']], ['Buổi trưa, em nên…', ['Giữ yên lặng để mọi người nghỉ', 'Bật nhạc thật to', 'Đá bóng vào tường', 'La hét']]],
  'Ham học hỏi': [['Gặp bài khó, em…', ['Suy nghĩ, hỏi thầy cô, tìm hiểu thêm', 'Bỏ qua', 'Chép bài bạn', 'Khóc']], ['Ham học hỏi giúp em…', ['Hiểu biết nhiều hơn, học tiến bộ', 'Mệt mỏi', 'Lười biếng', 'Không có bạn']]],
  'Giữ lời hứa': [['Hứa trả sách cho bạn hôm nay, em…', ['Trả đúng hẹn', 'Quên luôn', 'Giữ lại', 'Đổ lỗi']], ['Nếu không thể giữ lời hứa, em nên…', ['Xin lỗi và nói rõ lý do', 'Im lặng', 'Nói dối', 'Trốn bạn']]],
  'Tích cực hoàn thành nhiệm vụ': [['Được giao trực nhật lớp, em…', ['Làm cẩn thận, đúng giờ', 'Trốn việc', 'Nhờ bạn làm hộ', 'Làm qua loa']]],
  'Khám phá bản thân': [['Biết điểm mạnh, điểm yếu của mình giúp em…', ['Phát huy điểm mạnh, khắc phục điểm yếu', 'Tự kiêu', 'Buồn bã', 'Chê bạn']]],
  'Xử lí bất hòa với bạn bè': [['Khi bất đồng với bạn, em…', ['Bình tĩnh trao đổi, lắng nghe bạn', 'Đánh nhau', 'Nói xấu bạn', 'Nghỉ chơi mãi']]],
  'Tuân thủ quy tắc an toàn giao thông': [['Đi xe đạp, em cần…', ['Đi bên phải, đội mũ bảo hiểm', 'Đi hàng ba', 'Buông hai tay', 'Đi vào giữa đường']], ['Biển báo hình tròn, viền đỏ là…', ['Biển báo cấm', 'Biển chỉ dẫn', 'Biển báo nguy hiểm', 'Biển quảng cáo']]]
};
const TH3 = bankQ([['Bộ phận nào dùng để gõ chữ vào máy tính?', ['⌨️ Bàn phím', '🖱️ Chuột', '🖥️ Màn hình', '🔊 Loa']], ['Bộ phận nào hiển thị hình ảnh?', ['🖥️ Màn hình', '⌨️ Bàn phím', '🖱️ Chuột', '🖨️ Máy in']], ['Nháy đúp chuột là…', ['Bấm nút trái chuột 2 lần liên tiếp', 'Bấm nút phải 1 lần', 'Giữ chuột và kéo', 'Lăn bánh xe']],
  ['Ngồi máy tính đúng tư thế là…', ['Lưng thẳng, mắt cách màn hình khoảng 50–80 cm', 'Cúi sát màn hình', 'Nằm trên ghế', 'Nghiêng người']], ['Hàng phím cơ sở có hai phím có gờ là…', ['F và J', 'A và L', 'Q và P', 'Z và M']],
  ['Khi dùng Internet, gặp người lạ hỏi địa chỉ nhà, em…', ['Không trả lời, báo bố mẹ', 'Nói địa chỉ ngay', 'Gửi ảnh', 'Hẹn gặp']], ['Thông tin em nhận được qua…', ['Nghe, nhìn, đọc, sờ, ngửi, nếm', 'Chỉ đọc sách', 'Chỉ xem ti vi', 'Không có cách nào']], ['Thư mục trên máy tính dùng để…', ['Sắp xếp, lưu trữ tệp gọn gàng', 'Chơi game', 'Tắt máy', 'Gõ chữ']]]);
const CN3 = bankQ([['Đâu là sản phẩm công nghệ?', ['💡 Bóng đèn', '🌳 Cây xanh', '⛰️ Ngọn núi', '🌊 Dòng sông']], ['Đâu là đối tượng tự nhiên?', ['☀️ Mặt Trời', '📺 Ti vi', '🚗 Ô tô', '📱 Điện thoại']], ['Dùng đèn học đúng cách là…', ['Đặt đèn bên trái (nếu viết tay phải), không nhìn thẳng vào bóng', 'Nhìn thẳng vào bóng đèn', 'Để đèn sát mắt', 'Bật đèn khi ngủ']],
  ['Khi dùng quạt điện, em không được…', ['Cho tay vào lồng quạt', 'Bật nút số nhỏ', 'Tắt khi ra khỏi phòng', 'Lau quạt khi đã rút điện']], ['Máy thu thanh (radio) dùng để…', ['Nghe tin tức, âm nhạc', 'Xem phim', 'Nấu cơm', 'Giặt quần áo']], ['Ổ điện có hư hỏng, em nên…', ['Không chạm vào, báo người lớn', 'Tự sửa', 'Cắm thử', 'Đổ nước vào']],
  ['Làm đồ chơi đơn giản cần chú ý…', ['An toàn khi dùng kéo, keo dán', 'Dùng dao sắc một mình', 'Vứt giấy vụn khắp nơi', 'Không cần cẩn thận']]]);
const EN3 = bankQ([['“Hello! My name is Lan.” nghĩa là…', ['Xin chào! Tớ tên là Lan.', 'Tạm biệt Lan.', 'Cảm ơn Lan.', 'Lan bao nhiêu tuổi?']], ['“How old are you?” – trả lời đúng là…', ["I'm eight years old.", "I'm fine.", 'My name is Nam.', "It's a pen."]],
  ['Từ “school bag” nghĩa là…', ['cặp sách', 'thước kẻ', 'bút chì', 'cục tẩy']], ['“What colour is it?” – “It’s red.” Màu gì?', ['Màu đỏ', 'Màu xanh', 'Màu vàng', 'Màu đen']], ['Số “fifteen” là…', ['15', '50', '5', '13']],
  ['“This is my mother.” nghĩa là…', ['Đây là mẹ của tớ.', 'Đây là bố của tớ.', 'Đây là bạn tớ.', 'Đây là em tớ.']], ['“May I come in?” dùng khi…', ['Xin phép vào lớp', 'Chào tạm biệt', 'Hỏi tuổi', 'Cảm ơn']], ['Từ “playground” nghĩa là…', ['sân chơi', 'thư viện', 'phòng học', 'nhà ăn']]]);
SUBJ.push(
  { id: 'toan3', l3: 1, name: 'Toán 3', ic: '🔢', col: '#2563eb', units: [
    ['#1', 'Chủ đề 1–2 · Ôn tập; bảng nhân, bảng chia 3–9'], ['t3a', 'Bảng nhân, bảng chia 3 đến 9', T3.bangnhan, '✖️'], ['t3b', 'Gấp lên, giảm đi một số lần', T3.gapgiam, '🔁'],
    ['#2', 'Chủ đề 3 · Hình phẳng, hình khối'], ['t3c', 'Trung điểm, hình tròn, góc vuông, khối', T3.hinh, '⭕'],
    ['#3', 'Chủ đề 4–6 · Nhân, chia phạm vi 100, 1000; đơn vị đo'], ['t3d', 'Nhân số có hai chữ số', T3.nhan2c, '🧮'], ['t3e', 'Phép chia có dư', T3.chiadu, '➗'], ['t3f', 'Một phần mấy', T3.motphan, '🍰'], ['t3g', 'mm, g, ml, °C', T3.donvi, '🌡️'],
    ['t3h', 'Nhân, chia phạm vi 1000', T3.nhanchia1000, '💯'], ['t3i', 'Biểu thức số', T3.bieuthuc, '🧩'],
    ['#4', 'Chủ đề 8–11 · Số đến 10 000; chu vi, diện tích; cộng trừ nhân chia'], ['t3j', 'Số đến 10 000, làm tròn số', T3.so10000, '🔢'], ['t3k', 'Chữ số La Mã', T3.lama, '🏛️'], ['t3l', 'Chu vi, diện tích', T3.chuvi, '📐'],
    ['#5', 'Chủ đề 12–15 · Số đến 100 000; thời gian; thống kê, xác suất'], ['t3m', 'Cộng, trừ phạm vi 10 000 – 100 000', T3.cong10000, '➕'], ['t3n', 'Nhân, chia số có bốn chữ số', T3.nhanchia10000, '🧮'], ['t3o', 'Giờ, phút, tháng, năm', T3.giophut, '⏰'], ['t3p', 'Bảng số liệu, khả năng xảy ra', T3.thongke, '📊']] },
  { id: 'tv3', l3: 1, name: 'Tiếng Việt 3', ic: '📖', col: '#e11d48', units: [
    ['#1', 'Luyện từ và câu'], ['v3a', 'Từ chỉ sự vật, hoạt động, đặc điểm; nghĩa giống, trái nghĩa', TV3.tuloai3, '🏷️'], ['v3b', 'Biện pháp so sánh', TV3.sosanh, '🪞'], ['v3c', 'Câu kể, câu hỏi, câu cảm, câu khiến', TV3.kieucau, '🧱'], ['v3d', 'Dấu hai chấm, ngoặc kép, gạch ngang', TV3.dau3, '❝'],
    ['#2', 'Chính tả'], ['v3e', 'l/n · s/x · tr/ch · d/gi', TV3.chinhta3, '✏️'],
    ['#3', 'Đọc hiểu theo chủ điểm'], ['v3f', 'Tập 1: Trải nghiệm thú vị · Cổng trường rộng mở · Mái nhà yêu thương · Cộng đồng gắn bó', TV3.doc1, '🏫'], ['v3g', 'Tập 2: Sắc màu thiên nhiên · Bài học từ cuộc sống · Đất nước ngàn năm · Trái Đất của chúng mình', TV3.doc2, '🌏']] },
  { id: 'ta3', l3: 1, name: 'Tiếng Anh 3', ic: '🔤', col: '#7c3aed', units: [['#1', 'Tiếng Anh 3 – môn bắt buộc'], ['e3a', 'Chào hỏi, trường lớp, gia đình, màu sắc, số', EN3, '🇬🇧']] },
  { id: 'xh3', l3: 1, name: 'Tự nhiên & Xã hội 3', ic: '🌏', col: '#16a34a', units: [['#1', '6 chủ đề lớp 3'], ...Object.keys(XH3).map((k, i) => ['x3' + i, k, bankQ(XH3[k]), ['🏠', '🏫', '🏭', '🌿', '❤️', '🌍'][i]])] },
  { id: 'dd3', l3: 1, name: 'Đạo đức 3', ic: '🌻', col: '#ea580c', units: [['#1', 'Các chủ đề lớp 3'], ...Object.keys(DD3).map((k, i) => ['d3' + i, k, bankQ(DD3[k]), ['🇻🇳', '❤️', '🏘️', '📚', '🤝', '✅', '🔍', '🕊️', '🚦'][i]])] },
  { id: 'th3', l3: 1, name: 'Tin học 3', ic: '💻', col: '#0891b2', units: [['#1', 'Tin học 3 – máy tính, thông tin, an toàn Internet'], ['h3a', 'Máy tính và em', TH3, '🖥️']] },
  { id: 'cn3', l3: 1, name: 'Công nghệ 3', ic: '🔧', col: '#64748b', units: [['#1', 'Công nghệ 3 – công nghệ và đời sống, an toàn điện'], ['c3a', 'Công nghệ quanh em', CN3, '💡']] }
);
buildUnits();
Object.assign(SRC, { toan3: 'Thứ tự chủ đề theo SGK Toán 3 – bộ Kết nối tri thức với cuộc sống; yêu cầu cần đạt theo Chương trình môn Toán lớp 3 (GDPT 2018).', tv3: 'Chủ điểm theo SGK Tiếng Việt 3 – bộ Kết nối tri thức; đoạn đọc do phần mềm tự viết.',
  ta3: 'Tiếng Anh 3 – môn bắt buộc từ lớp 3 theo Chương trình GDPT 2018; mẫu câu cơ bản.', xh3: 'Chủ đề theo SGK Tự nhiên và Xã hội 3 – bộ Kết nối tri thức.', dd3: 'Chủ đề theo SGK Đạo đức 3 – bộ Kết nối tri thức (tên có thể khác đôi chút).',
  th3: 'Tin học 3 – môn mới từ lớp 3 theo Chương trình GDPT 2018.', cn3: 'Công nghệ 3 – môn mới từ lớp 3 theo Chương trình GDPT 2018.' });
