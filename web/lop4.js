/* GIỜ HỌC 2.25 — CHƯƠNG TRÌNH LỚP 4 (GDPT 2018 – Thông tư 32/2018/TT-BGDĐT), thứ tự chủ đề theo SGK lớp 4 bộ Kết nối tri thức với cuộc sống.
   Từ lớp 4: Khoa học (thay Tự nhiên & Xã hội) và Lịch sử – Địa lí. Câu hỏi do phần mềm tự biên soạn theo yêu cầu cần đạt. */
'use strict';
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const fr = (a, b) => `${a}/${b}`;
const frOpts = (a, b, gen) => { const ans = fr(a, b), s = new Set([ans]); let k = 0; while (s.size < 4 && k++ < 80) s.add(gen()); const o = shuf([...s]); return { o, a: o.indexOf(ans) }; };
const T4 = {
  goc: bankQ([['Góc nhỏ hơn góc vuông gọi là…', ['Góc nhọn', 'Góc tù', 'Góc bẹt', 'Góc vuông']], ['Góc lớn hơn góc vuông nhưng nhỏ hơn góc bẹt gọi là…', ['Góc tù', 'Góc nhọn', 'Góc bẹt', 'Góc vuông']],
    ['Góc vuông bằng bao nhiêu độ?', ['90°', '180°', '60°', '45°']], ['Góc bẹt bằng bao nhiêu độ?', ['180°', '90°', '360°', '100°']], ['Dụng cụ đo góc là…', ['Thước đo góc', 'Com-pa', 'Thước dây', 'Ê-ke']]]),
  sotrieu: () => { const n = 1e6 + rnd(9e8), k = rnd(3), d = String(n).padStart(9, '0');
    if (k === 0) { const pos = pick([[0, 'trăm triệu'], [2, 'triệu'], [3, 'trăm nghìn'], [5, 'nghìn']]), digit = d[pos[0]]; const o = shuf([...new Set([digit, ...'0123456789'.split('')].slice(0, 6))]).slice(0, 4); if (!o.includes(digit)) o[0] = digit; const oo = shuf(o);
      return { t: `Trong số ${n4(n)}, chữ số hàng ${pos[1]} là:`, say: '', o: oo, a: oo.indexOf(digit) }; }
    if (k === 1) { const r = Math.round(n / 1e5) * 1e5, o = shuf([r, r + 1e5, r - 1e5, r + 2e5].map(n4)); return { t: `Làm tròn ${n4(n)} đến hàng trăm nghìn`, say: '', o, a: o.indexOf(n4(r)) }; }
    const b = n + pick([1, -1]) * (1 + rnd(1e5)), s = n > b ? '>' : '<'; return { t: 'Điền dấu', big: `<span class="lt" style="font-size:26px">${n4(n)} … ${n4(b)}</span>`, say: '', o: ['>', '<', '='], a: ['>', '<', '='].indexOf(s) }; },
  daiLuong: bankQ([['1 tấn bằng bao nhiêu ki-lô-gam?', ['1000 kg', '100 kg', '10 kg', '10 000 kg']], ['1 tạ bằng bao nhiêu ki-lô-gam?', ['100 kg', '10 kg', '1000 kg', '50 kg']], ['1 yến bằng bao nhiêu ki-lô-gam?', ['10 kg', '100 kg', '1 kg', '1000 kg']],
    ['1 m² bằng bao nhiêu dm²?', ['100 dm²', '10 dm²', '1000 dm²', '1 dm²']], ['1 phút bằng bao nhiêu giây?', ['60 giây', '100 giây', '30 giây', '24 giây']], ['1 thế kỉ bằng bao nhiêu năm?', ['100 năm', '10 năm', '1000 năm', '50 năm']],
    ['Năm 2026 thuộc thế kỉ nào?', ['Thế kỉ XXI', 'Thế kỉ XX', 'Thế kỉ XIX', 'Thế kỉ XXII']]]),
  tongHieu: () => { const b = 5 + rnd(40), d = 2 * (1 + rnd(20)), a = b + d, s = a + b, lon = rnd(2);
    return Object.assign({ t: `Tổng của hai số là ${s}, hiệu của chúng là ${d}. Tìm số ${lon ? 'lớn' : 'bé'}.`, say: '' }, numOpts(lon ? a : b, 0, 200)); },
  tinhChat: bankQ([['a + b = b + a là tính chất gì?', ['Giao hoán của phép cộng', 'Kết hợp của phép cộng', 'Nhân một số với một tổng', 'Phép chia']], ['(a + b) + c = a + (b + c) là tính chất gì?', ['Kết hợp của phép cộng', 'Giao hoán', 'Phân phối', 'Không có tên']],
    ['Tính nhanh: 25 + 37 + 75 = ?', ['137', '127', '147', '237']], ['a × (b + c) bằng…', ['a × b + a × c', 'a × b + c', 'a + b × c', 'a × b × c']]]),
  songsong: bankQ([['Hai đường thẳng cắt nhau tạo thành 4 góc vuông thì…', ['Vuông góc với nhau', 'Song song với nhau', 'Trùng nhau', 'Không liên quan']], ['Hai đường thẳng không bao giờ cắt nhau (trên mặt phẳng) gọi là…', ['Hai đường thẳng song song', 'Vuông góc', 'Cắt nhau', 'Đường cong']],
    ['Hình bình hành có…', ['Hai cặp cạnh đối diện song song và bằng nhau', '4 góc vuông', '3 cạnh', 'Một cạnh cong']], ['Hình thoi có…', ['4 cạnh bằng nhau', '4 góc vuông bắt buộc', '3 cạnh bằng nhau', 'Hai cạnh']]]),
  nhan: () => { const a = 100 + rnd(900), b = rnd(2) ? 2 + rnd(8) : 11 + rnd(40), r = a * b;
    return { t: 'Tính', big: `<div class="dt" style="font-size:32px"><span>${a}</span><span>× ${b}</span><hr><span>?</span></div>`, say: '', ...(o => ({ o, a: o.indexOf(n4(r)) }))(shuf([r, r + b, r - 10, r + 100].map(n4))) }; },
  chia: () => { const b = rnd(2) ? 2 + rnd(8) : 11 + rnd(30), q = 20 + rnd(400), a = b * q;
    return { t: 'Tính', big: `<span class="lt">${n4(a)} : ${b} = ?</span>`, say: '', ...(o => ({ o, a: o.indexOf(String(q)) }))(shuf([q, q + 1, q - 2, q + 10].map(String))) }; },
  tbc: () => { const n = 3 + rnd(2), m = 10 + rnd(40), L = [...Array(n)].map(() => m + rnd(21) - 10); const s = L.reduce((a, b) => a + b); L[n - 1] += (n - s % n) % n; const t = L.reduce((a, b) => a + b) / n;
    return Object.assign({ t: `Tìm số trung bình cộng của: ${L.join('; ')}`, say: '' }, numOpts(t, 0, 100)); },
  phanso: () => { const b = 2 + rnd(9), a = 1 + rnd(b - 1);
    return Object.assign({ t: 'Phân số chỉ phần đã tô màu', big: `<div class="frbar">${'<i class="on"></i>'.repeat(a)}${'<i></i>'.repeat(b - a)}</div>`, say: '' }, frOpts(a, b, () => fr(1 + rnd(9), 2 + rnd(9)))); },
  rutgon: () => { const b0 = 2 + rnd(8), a0 = 1 + rnd(b0 - 1), g0 = gcd(a0, b0), k = 2 + rnd(5), a = a0 / g0 * k, b = b0 / g0 * k;
    return Object.assign({ t: `Rút gọn phân số ${fr(a, b)}`, big: `<span class="lt">${fr(a, b)}</span>`, say: '' }, frOpts(a0 / g0, b0 / g0, () => fr(1 + rnd(9), 2 + rnd(9)))); },
  sosanhps: () => { const b = 2 + rnd(9), a = 1 + rnd(b), c = 1 + rnd(b); const s = a > c ? '>' : a < c ? '<' : '=';
    const same = rnd(2); return same ? { t: 'So sánh hai phân số', big: `<span class="lt">${fr(a, b)} … ${fr(c, b)}</span>`, say: '', o: ['>', '<', '='], a: ['>', '<', '='].indexOf(s) }
      : (() => { const x = 1 + rnd(8), y = 1 + rnd(8); const s2 = x / (x + 1) > y / (y + 2) ? '>' : x / (x + 1) < y / (y + 2) ? '<' : '='; return { t: 'So sánh hai phân số', big: `<span class="lt">${fr(x, x + 1)} … ${fr(y, y + 2)}</span>`, say: '', o: ['>', '<', '='], a: ['>', '<', '='].indexOf(s2) }; })(); },
  tinhps: () => { const k = rnd(4), b = 2 + rnd(9), a = 1 + rnd(b - 1), c = 1 + rnd(b - 1), d = 2 + rnd(8);
    let q, ra, rb; if (k === 0) { q = `${fr(a, b)} + ${fr(c, b)}`; ra = a + c; rb = b; } else if (k === 1) { const x = Math.max(a, c), y = Math.min(a, c); q = `${fr(x, b)} − ${fr(y, b)}`; ra = x - y; rb = b; } else if (k === 2) { q = `${fr(a, b)} × ${d}`; ra = a * d; rb = b; } else { q = `${fr(a, b)} : ${d}`; ra = a; rb = b * d; }
    const g = gcd(ra, rb) || 1; ra /= g; rb /= g; const ans = rb === 1 ? String(ra) : fr(ra, rb), s = new Set([ans]); while (s.size < 4) s.add(fr(ra + rnd(3) + 1, rb) === ans ? fr(ra + 5, rb + 1) : fr(Math.max(1, ra + rnd(5) - 2), rb + rnd(3)));
    const o = shuf([...s].slice(0, 4)); return { t: 'Tính (rút gọn kết quả)', big: `<span class="lt">${q} = ?</span>`, say: '', o, a: o.indexOf(ans) }; },
  bieudo: bankQ([['Biểu đồ cột: cột cao nhất cho biết…', ['Số liệu lớn nhất', 'Số liệu bé nhất', 'Không có ý nghĩa', 'Màu đẹp nhất']], ['Dãy số liệu: 12, 15, 9, 20. Số lớn nhất là…', ['20', '15', '12', '9']],
    ['Tung đồng xu 10 lần, được 6 lần mặt sấp. Số lần mặt ngửa là…', ['4 lần', '6 lần', '10 lần', '16 lần']]])
};
const TV4 = {
  tuloai: bankQ([['Từ nào là danh từ riêng?', ['Hà Nội', 'thành phố', 'dòng sông', 'học sinh']], ['Từ nào là động từ?', ['chạy', 'đẹp', 'bàn', 'xanh']], ['Từ nào là tính từ?', ['thông minh', 'học', 'cây bút', 'viết']],
    ['Trong câu “Đàn chim bay lượn trên bầu trời”, động từ là…', ['bay lượn', 'đàn chim', 'bầu trời', 'trên']], ['Danh từ chung là…', ['tên gọi chung của sự vật cùng loại', 'tên riêng của một người', 'từ chỉ hoạt động', 'từ chỉ đặc điểm']]]),
  cauTruc: bankQ([['Chủ ngữ của câu “Những bông hoa phượng nở đỏ rực.” là…', ['Những bông hoa phượng', 'nở đỏ rực', 'đỏ rực', 'hoa phượng nở']], ['Vị ngữ của câu “Bạn Nam đang giải toán.” là…', ['đang giải toán', 'Bạn Nam', 'Nam', 'giải']],
    ['Trạng ngữ trong câu “Sáng nay, lớp em đi tham quan.” là…', ['Sáng nay', 'lớp em', 'đi tham quan', 'tham quan']], ['Trạng ngữ “Vì trời mưa” chỉ…', ['nguyên nhân', 'thời gian', 'nơi chốn', 'mục đích']]]),
  nhanHoa: bankQ([['Câu nào có biện pháp nhân hóa?', ['Ông mặt trời thức dậy, vươn vai.', 'Mặt trời mọc ở phía đông.', 'Trời hôm nay nắng to.', 'Em đi học sớm.']], ['Trong câu “Chị gió hát ru cây lá”, sự vật được nhân hóa là…', ['gió', 'cây', 'lá', 'hát']],
    ['Nhân hóa là…', ['Gọi, tả sự vật như con người', 'So sánh hai sự vật', 'Lặp lại từ ngữ', 'Viết hoa tên riêng']]]),
  dau4: bankQ([['Dấu ngoặc đơn dùng để…', ['Đánh dấu phần chú thích, giải thích', 'Kết thúc câu', 'Đánh dấu lời nói', 'Liệt kê']], ['Tên cơ quan, tổ chức viết hoa thế nào?', ['Viết hoa chữ cái đầu của bộ phận tạo thành tên riêng', 'Viết hoa tất cả các chữ', 'Không viết hoa', 'Chỉ viết hoa chữ cuối']],
    ['Cách viết đúng là…', ['Trường Tiểu học Kim Đồng', 'trường tiểu học kim đồng', 'TRƯỜNG tiểu học Kim đồng', 'Trường tiểu Học kim Đồng']]]),
  doc1: bankQ([['“Mỗi người một vẻ: Lan khéo tay, Minh giỏi toán, Hà hát hay.” Ý chính của câu là…', ['Mỗi người có một điểm mạnh riêng', 'Lan giỏi nhất', 'Không ai giỏi', 'Mọi người giống nhau']],
    ['“Cậu bé Ê-đi-xơn tò mò, ham tìm hiểu, sau này trở thành nhà phát minh nổi tiếng.” Phẩm chất giúp Ê-đi-xơn thành công là…', ['Ham học hỏi, khám phá', 'Lười biếng', 'May mắn', 'Giàu có']],
    ['“Em ước mơ trở thành bác sĩ để chữa bệnh cho mọi người.” Ước mơ của bạn nhỏ thể hiện điều gì?', ['Mong muốn giúp đỡ mọi người', 'Muốn giàu có', 'Muốn nổi tiếng', 'Không có ước mơ']]]),
  doc2: bankQ([['“Ăn quả nhớ kẻ trồng cây.” Câu tục ngữ khuyên ta…', ['Biết ơn người đi trước', 'Chăm trồng cây', 'Ăn nhiều quả', 'Hái quả']], ['“Ngày Giỗ Tổ Hùng Vương là ngày 10 tháng 3 âm lịch.” Ngày này để…', ['Tưởng nhớ các Vua Hùng dựng nước', 'Đón năm mới', 'Vui Trung thu', 'Mừng Quốc khánh']],
    ['“Chim bồ câu trắng là biểu tượng của…”', ['Hòa bình', 'Chiến tranh', 'Mùa xuân', 'Thể thao']], ['“Quê hương là chùm khế ngọt…” gợi tình cảm gì?', ['Yêu quê hương', 'Thích ăn khế', 'Nhớ trường', 'Thích đi xa']]])
};
const KH4 = {
  'Chất (nước, không khí)': [['Nước có ở những thể nào?', ['Rắn, lỏng, khí', 'Chỉ lỏng', 'Chỉ rắn', 'Chỉ khí']], ['Không khí có thành phần chính là…', ['Ni-tơ và ô-xi', 'Chỉ có ô-xi', 'Hơi nước', 'Khói']], ['Để bảo vệ nguồn nước, em cần…', ['Không xả rác xuống sông hồ', 'Đổ rác xuống ao', 'Dùng nước lãng phí', 'Xả nước thải bừa bãi']]],
  'Năng lượng (ánh sáng, âm thanh, nhiệt)': [['Vật nào tự phát sáng?', ['Mặt Trời', 'Mặt Trăng', 'Cái gương', 'Bức tường']], ['Âm thanh truyền được qua…', ['Không khí, nước, chất rắn', 'Chỉ không khí', 'Chân không', 'Không truyền được']], ['Vật dẫn nhiệt tốt là…', ['Kim loại (nồi nhôm)', 'Gỗ', 'Nhựa', 'Bông']]],
  'Thực vật và động vật': [['Thực vật cần gì để sống?', ['Ánh sáng, nước, không khí, chất khoáng', 'Chỉ cần nước', 'Chỉ cần đất', 'Bóng tối']], ['Động vật cần gì để sống?', ['Thức ăn, nước, không khí, ánh sáng', 'Chỉ cần nước', 'Không cần gì', 'Chỉ cần đất']]],
  'Nấm': [['Nấm nào ăn được?', ['Nấm rơm', 'Nấm độc lạ ngoài rừng', 'Nấm mốc trên bánh mì', 'Mọi loại nấm']], ['Bánh mì để lâu bị mốc là do…', ['Nấm mốc', 'Vi khuẩn có lợi', 'Muối', 'Đường']]],
  'Con người và sức khỏe': [['Nhóm chất cung cấp năng lượng chủ yếu là…', ['Chất bột đường', 'Vitamin', 'Chất xơ', 'Nước']], ['Để phòng bệnh béo phì, em cần…', ['Ăn uống hợp lí, vận động', 'Ăn nhiều đồ ngọt', 'Ngồi xem ti vi nhiều', 'Bỏ bữa sáng']], ['Phòng tránh đuối nước, em cần…', ['Học bơi, có người lớn đi cùng', 'Bơi một mình', 'Chơi gần ao sâu', 'Tắm sông lúc trời tối']]],
  'Sinh vật và môi trường': [['Chuỗi thức ăn đúng là…', ['Cỏ → Thỏ → Cáo', 'Cáo → Cỏ → Thỏ', 'Thỏ → Cáo → Cỏ', 'Cỏ → Cáo → Thỏ']], ['Sinh vật mở đầu chuỗi thức ăn thường là…', ['Thực vật', 'Động vật ăn thịt', 'Con người', 'Nấm độc']]]
};
const LSDL4 = {
  'Trung du và miền núi Bắc Bộ': [['Đền Hùng ở tỉnh nào?', ['Phú Thọ', 'Hà Nội', 'Huế', 'Cần Thơ']], ['Ruộng bậc thang thường thấy ở…', ['Vùng núi phía Bắc', 'Đồng bằng sông Cửu Long', 'Ven biển', 'Thành phố']]],
  'Đồng bằng Bắc Bộ': [['Đồng bằng Bắc Bộ do sông nào bồi đắp?', ['Sông Hồng và sông Thái Bình', 'Sông Mê Công', 'Sông Hương', 'Sông Đà Rằng']], ['Văn Miếu – Quốc Tử Giám ở…', ['Hà Nội', 'Huế', 'Hội An', 'Đà Lạt']], ['Thăng Long là tên cũ của…', ['Hà Nội', 'Huế', 'Sài Gòn', 'Đà Nẵng']]],
  'Duyên hải miền Trung': [['Cố đô Huế là kinh đô của triều đại…', ['Nhà Nguyễn', 'Nhà Lý', 'Nhà Trần', 'Nhà Lê']], ['Phố cổ Hội An thuộc tỉnh/thành…', ['Quảng Nam (nay thuộc TP Đà Nẵng)', 'Hà Nội', 'Cà Mau', 'Lào Cai']], ['Phong Nha – Kẻ Bàng nổi tiếng với…', ['Hang động', 'Sa mạc', 'Ruộng bậc thang', 'Tuyết']]],
  'Tây Nguyên': [['Cây công nghiệp nổi tiếng ở Tây Nguyên là…', ['Cà phê', 'Lúa nước', 'Chè', 'Dừa']], ['Không gian văn hóa nổi tiếng của Tây Nguyên là…', ['Cồng chiêng', 'Quan họ', 'Ca trù', 'Đờn ca tài tử']]],
  'Nam Bộ': [['Đồng bằng Nam Bộ do sông nào bồi đắp?', ['Sông Mê Công và sông Đồng Nai', 'Sông Hồng', 'Sông Đà', 'Sông Hương']], ['Địa đạo Củ Chi ở…', ['Thành phố Hồ Chí Minh', 'Hà Nội', 'Huế', 'Đà Nẵng']], ['Chợ nổi là nét đặc trưng của…', ['Vùng sông nước Nam Bộ', 'Vùng núi', 'Tây Nguyên', 'Hà Nội']]]
};
const DD4 = {
  'Biết ơn người lao động': [['Thể hiện biết ơn người lao động là…', ['Quý trọng sản phẩm, chào hỏi lễ phép', 'Lãng phí đồ ăn', 'Chê bai nghề nghiệp', 'Làm bẩn đường']]],
  'Cảm thông, giúp đỡ người gặp khó khăn': [['Bạn cùng lớp gặp khó khăn, em…', ['Chia sẻ, giúp đỡ bạn', 'Trêu chọc', 'Xa lánh', 'Mặc kệ']]],
  'Yêu lao động': [['Yêu lao động là…', ['Tích cực làm việc nhà, việc trường', 'Lười làm việc', 'Ngại khó', 'Nhờ người khác làm hộ']]],
  'Tôn trọng tài sản của người khác': [['Muốn dùng đồ của bạn, em…', ['Hỏi mượn và giữ gìn cẩn thận', 'Lấy không hỏi', 'Làm hỏng rồi bỏ đi', 'Giấu đi']]],
  'Bảo vệ của công': [['Bảo vệ của công là…', ['Không vẽ bậy, giữ gìn bàn ghế, cây xanh', 'Bẻ cây', 'Vẽ lên tường', 'Làm hỏng ghế đá']]],
  'Quan hệ bạn bè': [['Để có tình bạn đẹp, em cần…', ['Chân thành, tôn trọng, giúp đỡ nhau', 'Ganh tị', 'Nói dối', 'Chê bai bạn']]],
  'Sử dụng tiền hợp lí': [['Sử dụng tiền hợp lí là…', ['Chỉ mua thứ cần thiết, biết tiết kiệm', 'Mua mọi thứ thích', 'Tiêu hết tiền ngay', 'Mượn tiền để mua đồ chơi']]]
};
const TH4 = bankQ([['Gõ phím mười ngón giúp…', ['Gõ nhanh, chính xác hơn', 'Gõ chậm hơn', 'Hỏng bàn phím', 'Không có ích']], ['Phần mềm soạn thảo văn bản dùng để…', ['Viết, sửa, trình bày văn bản', 'Vẽ tranh', 'Nghe nhạc', 'Chơi game']],
  ['Phần mềm trình chiếu dùng để…', ['Tạo bài trình chiếu (slide)', 'Gõ phím', 'Tính toán', 'Lướt web']], ['Trong Scratch, nhân vật thực hiện lệnh nhờ…', ['Các khối lệnh được ghép lại', 'Bàn phím tự gõ', 'Vẽ tay', 'Âm thanh']],
  ['Tệp (file) được lưu trong…', ['Thư mục', 'Bàn phím', 'Chuột', 'Màn hình']], ['Thông tin cá nhân không nên chia sẻ trên mạng là…', ['Mật khẩu, địa chỉ nhà', 'Tên con vật yêu thích', 'Màu yêu thích', 'Môn học thích']]]);
const CN4 = bankQ([['Cây cảnh trồng trong chậu cần…', ['Tưới nước, đủ ánh sáng, đất tơi xốp', 'Để trong tủ tối', 'Không tưới nước', 'Tưới nước sôi']], ['Hoa có lợi ích gì?', ['Làm đẹp cảnh quan, làm quà tặng', 'Gây ô nhiễm', 'Làm hỏng nhà', 'Không có lợi ích']],
  ['Lắp ghép mô hình kĩ thuật cần…', ['Đọc kĩ hướng dẫn, chọn đúng chi tiết', 'Ghép tùy ý', 'Bẻ chi tiết', 'Bỏ ốc vít']], ['Đồ chơi dân gian là…', ['Diều, chong chóng, đèn ông sao', 'Máy chơi game', 'Điện thoại', 'Rô-bốt điện tử']]]);
const EN4 = bankQ([['“What day is it today?” – “It’s Monday.” Hôm nay là…', ['Thứ Hai', 'Chủ nhật', 'Thứ Sáu', 'Thứ Ba']], ['“Where are you from?” – “I’m from Viet Nam.” nghĩa là…', ['Bạn đến từ đâu? – Tớ đến từ Việt Nam.', 'Bạn bao nhiêu tuổi?', 'Bạn tên gì?', 'Bạn thích gì?']],
  ['“What can you do?” – “I can swim.” Bạn ấy có thể…', ['bơi', 'hát', 'vẽ', 'nấu ăn']], ['Từ “Wednesday” là…', ['Thứ Tư', 'Thứ Năm', 'Thứ Hai', 'Thứ Bảy']], ['“What’s your job?” hỏi về…', ['Nghề nghiệp', 'Tuổi', 'Tên', 'Quê quán']], ['Số “thirty” là…', ['30', '13', '3', '300']]]);
SUBJ.push(
  { id: 'toan4', l4: 1, name: 'Toán 4', ic: '🔢', col: '#2563eb', units: [
    ['#1', 'Chủ đề 1–3 · Ôn tập, góc; số có nhiều chữ số; đại lượng'], ['t4a', 'Góc nhọn, góc tù, góc bẹt; độ', T4.goc, '📐'], ['t4b', 'Số có nhiều chữ số, lớp triệu', T4.sotrieu, '🔢'], ['t4c', 'Yến, tạ, tấn; m², dm²; giây, thế kỉ', T4.daiLuong, '⚖️'],
    ['#2', 'Chủ đề 4–5 · Cộng, trừ; vuông góc, song song'], ['t4d', 'Tính chất giao hoán, kết hợp', T4.tinhChat, '🔁'], ['t4e', 'Tìm hai số khi biết tổng và hiệu', T4.tongHieu, '🧠'], ['t4f', 'Vuông góc, song song; hình bình hành, hình thoi', T4.songsong, '▱'],
    ['#3', 'Chủ đề 7 · Nhân, chia; trung bình cộng'], ['t4g', 'Nhân với số có một, hai chữ số', T4.nhan, '✖️'], ['t4h', 'Chia cho số có một, hai chữ số', T4.chia, '➗'], ['t4i', 'Số trung bình cộng', T4.tbc, '📊'],
    ['#4', 'Chủ đề 8–9 · Phân số và phép tính với phân số'], ['t4j', 'Khái niệm phân số', T4.phanso, '🍕'], ['t4k', 'Rút gọn phân số', T4.rutgon, '✂️'], ['t4l', 'So sánh phân số', T4.sosanhps, '⚖️'], ['t4m', 'Cộng, trừ, nhân, chia phân số', T4.tinhps, '🧮'],
    ['#5', 'Thống kê, xác suất'], ['t4n', 'Dãy số liệu, biểu đồ cột', T4.bieudo, '📊']] },
  { id: 'tv4', l4: 1, name: 'Tiếng Việt 4', ic: '📖', col: '#e11d48', units: [
    ['#1', 'Luyện từ và câu'], ['v4a', 'Danh từ, động từ, tính từ', TV4.tuloai, '🏷️'], ['v4b', 'Chủ ngữ, vị ngữ, trạng ngữ', TV4.cauTruc, '🧱'], ['v4c', 'Biện pháp nhân hóa', TV4.nhanHoa, '🌞'], ['v4d', 'Dấu ngoặc đơn; viết hoa tên cơ quan', TV4.dau4, '✍️'],
    ['#2', 'Đọc hiểu theo chủ điểm'], ['v4e', 'Tập 1: Mỗi người một vẻ · Trải nghiệm và khám phá · Niềm vui sáng tạo · Chắp cánh ước mơ', TV4.doc1, '🌟'], ['v4f', 'Tập 2: Sống để yêu thương · Uống nước nhớ nguồn · Quê hương trong tôi · Vì một thế giới bình yên', TV4.doc2, '🕊️']] },
  { id: 'ta4', l4: 1, name: 'Tiếng Anh 4', ic: '🔤', col: '#7c3aed', units: [['#1', 'Tiếng Anh 4'], ['e4a', 'Thứ trong tuần, quê quán, khả năng, nghề nghiệp', EN4, '🇬🇧']] },
  { id: 'kh4', l4: 1, name: 'Khoa học 4', ic: '🔬', col: '#16a34a', units: [['#1', '6 chủ đề Khoa học lớp 4'], ...Object.keys(KH4).map((k, i) => ['k4' + i, k, bankQ(KH4[k]), ['💧', '💡', '🌱', '🍄', '❤️', '🔗'][i]])] },
  { id: 'ls4', l4: 1, name: 'Lịch sử & Địa lí 4', ic: '🗺️', col: '#b45309', units: [['#1', 'Các vùng của Việt Nam'], ...Object.keys(LSDL4).map((k, i) => ['g4' + i, k, bankQ(LSDL4[k]), ['⛰️', '🏯', '🏖️', '☕', '🛶'][i]])] },
  { id: 'dd4', l4: 1, name: 'Đạo đức 4', ic: '🌻', col: '#ea580c', units: [['#1', 'Các chủ đề lớp 4'], ...Object.keys(DD4).map((k, i) => ['d4' + i, k, bankQ(DD4[k]), ['👷', '🤝', '🧹', '🎒', '🏛️', '👫', '💰'][i]])] },
  { id: 'th4', l4: 1, name: 'Tin học 4', ic: '💻', col: '#0891b2', units: [['#1', 'Tin học 4'], ['h4a', 'Gõ phím, soạn thảo, trình chiếu, Scratch', TH4, '⌨️']] },
  { id: 'cn4', l4: 1, name: 'Công nghệ 4', ic: '🔧', col: '#64748b', units: [['#1', 'Công nghệ 4'], ['c4a', 'Hoa, cây cảnh; lắp ghép mô hình; đồ chơi dân gian', CN4, '🌷']] }
);
buildUnits();
Object.assign(SRC, { toan4: 'Thứ tự chủ đề theo SGK Toán 4 – bộ Kết nối tri thức; yêu cầu cần đạt theo Chương trình môn Toán lớp 4 (GDPT 2018).', tv4: 'Chủ điểm theo SGK Tiếng Việt 4 – bộ Kết nối tri thức; đoạn đọc do phần mềm tự viết.',
  ta4: 'Tiếng Anh 4 theo Chương trình GDPT 2018; mẫu câu cơ bản.', kh4: 'Khoa học 4 – môn mới từ lớp 4 (thay Tự nhiên và Xã hội), chủ đề theo SGK Kết nối tri thức.', ls4: 'Lịch sử và Địa lí 4 – môn mới từ lớp 4, các vùng theo SGK Kết nối tri thức.',
  dd4: 'Đạo đức 4 – bộ Kết nối tri thức (tên chủ đề có thể khác đôi chút).', th4: 'Tin học 4 theo Chương trình GDPT 2018.', cn4: 'Công nghệ 4 theo Chương trình GDPT 2018.' });
