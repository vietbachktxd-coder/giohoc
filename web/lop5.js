/* GIỜ HỌC 2.26 — CHƯƠNG TRÌNH LỚP 5 (GDPT 2018 – Thông tư 32/2018/TT-BGDĐT), thứ tự chủ đề theo SGK lớp 5 bộ Kết nối tri thức với cuộc sống.
   + Học theo 3 phần như LMS360: Tự nghiên cứu → Luyện tập → Kiểm tra đánh giá. Câu hỏi do phần mềm tự biên soạn. */
'use strict';
const dec = x => String(Math.round(x * 1000) / 1000).replace('.', ',');
const decOpts = (ans, gen) => { const s = new Set([dec(ans)]); let k = 0; while (s.size < 4 && k++ < 60) s.add(dec(gen())); const o = shuf([...s]); return { o, a: o.indexOf(dec(ans)) }; };
const T5 = {
  honso: bankQ([['Hỗn số 2 1/3 đọc là…', ['hai và một phần ba', 'hai một ba', 'hai phần ba', 'một phần hai ba']], ['Chuyển 1 1/2 thành phân số:', ['3/2', '1/2', '2/3', '11/2']], ['Phân số thập phân là phân số có mẫu số là…', ['10; 100; 1000…', 'số chẵn', 'số lẻ', 'số 1']], ['Viết 7/10 dưới dạng số thập phân:', ['0,7', '7,0', '0,07', '70']]]),
  stp: () => { const k = rnd(3), a = (1 + rnd(999)) / 100;
    if (k === 0) { const b = Math.round((a + (rnd(2) ? 0.1 : -0.01) * (1 + rnd(5))) * 100) / 100; const s = a > b ? '>' : a < b ? '<' : '='; return { t: 'So sánh hai số thập phân', big: `<span class="lt">${dec(a)} … ${dec(b)}</span>`, say: '', o: ['>', '<', '='], a: ['>', '<', '='].indexOf(s) }; }
    if (k === 1) { const r = Math.round(a * 10) / 10; return Object.assign({ t: `Làm tròn ${dec(a)} đến hàng phần mười`, say: '' }, decOpts(r, () => r + pick([0.1, -0.1, 0.2, 1]))); }
    const p = Math.floor(a * 10) % 10; return Object.assign({ t: `Trong số ${dec(a)}, chữ số hàng phần mười là:`, say: '' }, numOpts(p, 0, 9)); },
  dientich: bankQ([['1 ha bằng bao nhiêu m²?', ['10 000 m²', '1000 m²', '100 m²', '100 000 m²']], ['1 km² bằng bao nhiêu ha?', ['100 ha', '10 ha', '1000 ha', '10 000 ha']], ['Diện tích một sân bóng đá khoảng…', ['7000 m²', '7 km²', '70 cm²', '7 m²']], ['1 m² bằng bao nhiêu cm²?', ['10 000 cm²', '100 cm²', '1000 cm²', '100 000 cm²']]]),
  tinhstp: () => { const k = rnd(4), a = (10 + rnd(990)) / 10, b = (1 + rnd(99)) / 10; let q, r;
    if (k === 0) { q = `${dec(a)} + ${dec(b)}`; r = a + b; } else if (k === 1) { q = `${dec(a)} − ${dec(b)}`; r = a - b; } else if (k === 2) { const m = 2 + rnd(8); q = `${dec(b)} × ${m}`; r = b * m; } else { const m = pick([10, 100, 1000]); q = `${dec(a)} × ${m}`; r = a * m; }
    return Object.assign({ t: 'Tính', big: `<span class="lt">${q} = ?</span>`, say: '' }, decOpts(r, () => r * pick([10, 0.1]) + pick([0, 0.1, -0.1, 1]))); },
  hinh: () => { const k = rnd(3), a = 2 + rnd(15), h = 2 + rnd(10), b = 2 + rnd(10), R = 1 + rnd(9);
    if (k === 0) return Object.assign({ t: `Diện tích hình tam giác đáy ${a} cm, chiều cao ${h} cm là bao nhiêu cm²?`, say: '' }, decOpts(a * h / 2, () => a * h + pick([0, 1, -1]) * rnd(5)));
    if (k === 1) return Object.assign({ t: `Diện tích hình thang đáy lớn ${a + b} cm, đáy bé ${b} cm, chiều cao ${h} cm là bao nhiêu cm²?`, say: '' }, decOpts((a + 2 * b) * h / 2, () => (a + 2 * b) * h + pick([0, 2, -2])));
    return Object.assign({ t: `Chu vi hình tròn bán kính ${R} cm là (lấy π = 3,14)`, say: '' }, decOpts(2 * R * 3.14, () => R * 3.14 * pick([1, 4, 3]) + pick([0, 0.5]))); },
  tiso: () => { const k = rnd(3);
    if (k === 0) { const a = pick([10, 20, 25, 40, 50]), b = 200; return Object.assign({ t: `Tỉ số phần trăm của ${a} và ${b} là:`, say: '' }, { o: shuf([a / 2 + '%', a + '%', a * 2 + '%', a / 4 + '%']), get a() { return this.o.indexOf(a / 2 + '%'); } }); }
    if (k === 1) { const p = pick([10, 20, 25, 50]), n = pick([200, 400, 800, 120]); return Object.assign({ t: `${p}% của ${n} là bao nhiêu?`, say: '' }, numOpts(n * p / 100, 0, 1000)); }
    const m = 1 + rnd(4), n = m + 1 + rnd(4), u = 3 + rnd(20), s = (m + n) * u; return Object.assign({ t: `Tổng hai số là ${s}, tỉ số của số bé và số lớn là ${m}/${n}. Tìm số bé.`, say: '' }, numOpts(m * u, 0, 500)); },
  bando: bankQ([['Bản đồ tỉ lệ 1 : 1000, 1 cm trên bản đồ ứng với bao nhiêu mét thực tế?', ['10 m', '1 m', '100 m', '1000 m']], ['Tỉ lệ 1 : 100 000 nghĩa là 1 cm trên bản đồ ứng với…', ['1 km thực tế', '100 m thực tế', '10 km thực tế', '1 m thực tế']]]),
  thetich: bankQ([['1 dm³ bằng bao nhiêu cm³?', ['1000 cm³', '100 cm³', '10 cm³', '10 000 cm³']], ['1 m³ bằng bao nhiêu dm³?', ['1000 dm³', '100 dm³', '10 dm³', '1 000 000 dm³']], ['1 dm³ nước bằng…', ['1 lít', '10 lít', '100 ml', '1 ml']]]),
  hhcn: () => { const a = 2 + rnd(9), b = 2 + rnd(8), c = 2 + rnd(7), k = rnd(3);
    if (k === 0) return Object.assign({ t: `Thể tích hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm là bao nhiêu cm³?`, say: '' }, numOpts(a * b * c, 0, 800));
    if (k === 1) return Object.assign({ t: `Thể tích hình lập phương cạnh ${a} cm là bao nhiêu cm³?`, say: '' }, numOpts(a * a * a, 0, 1000));
    return Object.assign({ t: `Diện tích xung quanh hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm là bao nhiêu cm²?`, say: '' }, numOpts((a + b) * 2 * c, 0, 400)); },
  vantoc: () => { const v = pick([30, 40, 45, 50, 60]), t = 1 + rnd(4), k = rnd(3), s = v * t;
    if (k === 0) return Object.assign({ t: `Ô tô đi ${s} km trong ${t} giờ. Vận tốc của ô tô là bao nhiêu km/giờ?`, say: '' }, numOpts(v, 0, 100));
    if (k === 1) return Object.assign({ t: `Xe máy đi với vận tốc ${v} km/giờ trong ${t} giờ. Quãng đường đi được là bao nhiêu km?`, say: '' }, numOpts(s, 0, 300));
    return Object.assign({ t: `Quãng đường ${s} km, vận tốc ${v} km/giờ. Thời gian đi hết là bao nhiêu giờ?`, say: '' }, numOpts(t, 0, 10)); },
  thoigian: bankQ([['2 giờ 15 phút = ? phút', ['135 phút', '215 phút', '125 phút', '150 phút']], ['1,5 giờ = ? phút', ['90 phút', '150 phút', '105 phút', '60 phút']], ['1 năm thường có bao nhiêu ngày?', ['365 ngày', '366 ngày', '360 ngày', '300 ngày']]]),
  thongke: bankQ([['Biểu đồ hình quạt tròn thường dùng để biểu diễn…', ['Tỉ số phần trăm các phần của một tổng thể', 'Đường đi', 'Nhiệt độ theo giờ', 'Bản đồ']], ['Tung đồng xu 20 lần, được 12 lần sấp. Tỉ số số lần sấp và tổng số lần là…', ['12/20', '8/20', '20/12', '12/8']],
    ['Biểu đồ quạt: 50% học sinh thích bóng đá, lớp có 40 bạn. Số bạn thích bóng đá là…', ['20 bạn', '40 bạn', '10 bạn', '50 bạn']]])
};
const TV5 = {
  dongnghia: bankQ([['Từ đồng nghĩa với “siêng năng” là…', ['cần cù', 'lười nhác', 'thông minh', 'dũng cảm']], ['Từ nào đồng nghĩa với “Tổ quốc”?', ['Đất nước', 'Quê nhà', 'Làng xóm', 'Thành phố']], ['Từ trái nghĩa với “hòa bình” là…', ['chiến tranh', 'yên bình', 'thanh bình', 'thái bình']]]),
  danghia: bankQ([['Từ “chân” trong “chân bàn” được dùng với nghĩa…', ['Nghĩa chuyển', 'Nghĩa gốc', 'Từ đồng âm', 'Không có nghĩa']], ['Từ đa nghĩa là từ…', ['Có một nghĩa gốc và một hay nhiều nghĩa chuyển', 'Có âm giống nhau nhưng nghĩa khác hẳn', 'Chỉ có một nghĩa', 'Không có nghĩa']], ['“Mắt” trong câu nào mang nghĩa gốc?', ['Đôi mắt em bé đen láy.', 'Quả na mở mắt.', 'Mắt lưới thưa.', 'Mắt tre.']]]),
  tuloai: bankQ([['Từ nào là đại từ?', ['tôi', 'bàn', 'đẹp', 'chạy']], ['Từ nào là kết từ?', ['và', 'học sinh', 'nhanh', 'nhảy']], ['Trong câu “Tôi đi học còn em đi nhà trẻ.”, kết từ là…', ['còn', 'tôi', 'học', 'em']]]),
  caughep: bankQ([['Câu nào là câu ghép?', ['Trời mưa to, đường ngập nước.', 'Em đi học.', 'Bông hoa rất đẹp.', 'Mẹ nấu cơm.']], ['Các vế trong câu ghép “Vì trời mưa nên em ở nhà.” được nối bằng…', ['Cặp kết từ vì… nên…', 'Dấu phẩy', 'Dấu chấm', 'Không nối']],
    ['Liên kết câu bằng cách dùng từ ngữ thay thế là…', ['Thay từ đã dùng ở câu trước bằng từ khác cùng chỉ đối tượng', 'Lặp lại y nguyên', 'Bỏ chủ ngữ', 'Dùng dấu chấm than']], ['Điệp từ, điệp ngữ là…', ['Lặp lại từ ngữ để nhấn mạnh', 'Từ trái nghĩa', 'Từ đồng âm', 'Câu hỏi']]]),
  doc: bankQ([['“Tuổi thơ em gắn với cánh diều, dòng sông và những buổi chiều chăn trâu.” Chủ điểm phù hợp là…', ['Thế giới tuổi thơ', 'Thế giới của chúng ta', 'Nghệ thuật muôn màu', 'Tiếp bước cha ông']],
    ['“Vịnh Hạ Long với hàng nghìn đảo đá là kì quan thiên nhiên thế giới.” Chủ điểm phù hợp là…', ['Thiên nhiên kì thú', 'Trên con đường học tập', 'Vẻ đẹp cuộc sống', 'Thế giới tuổi thơ']],
    ['“Ngày 27 tháng 7, chúng em thắp nến tri ân các anh hùng liệt sĩ.” Chủ điểm phù hợp là…', ['Tiếp bước cha ông', 'Hương sắc trăm miền', 'Nghệ thuật muôn màu', 'Thiên nhiên kì thú']],
    ['“Mỗi vùng miền có món ăn, câu hò, điệu hát riêng.” Chủ điểm phù hợp là…', ['Hương sắc trăm miền', 'Thế giới tuổi thơ', 'Trên con đường học tập', 'Thế giới của chúng ta']]])
};
const KH5 = {
  'Chất': [['Hỗn hợp nào tách được bằng cách lọc?', ['Nước lẫn cát', 'Nước muối', 'Nước đường', 'Không khí']], ['Đốt tờ giấy là…', ['Biến đổi hóa học', 'Biến đổi lí học', 'Không biến đổi', 'Hòa tan']], ['Dung dịch nước muối được tạo thành khi…', ['Hòa tan muối vào nước', 'Trộn cát với nước', 'Đun sôi nước', 'Làm lạnh nước']]],
  'Năng lượng': [['Mạch điện thắp sáng cần…', ['Nguồn điện, dây dẫn, bóng đèn, công tắc tạo mạch kín', 'Chỉ bóng đèn', 'Chỉ dây điện', 'Nước']], ['Năng lượng sạch, tái tạo là…', ['Năng lượng mặt trời, gió, nước', 'Than đá', 'Dầu mỏ', 'Khí đốt']], ['Vật dẫn điện là…', ['Đồng, nhôm, sắt', 'Nhựa, cao su', 'Gỗ khô', 'Thủy tinh']]],
  'Thực vật và động vật': [['Cơ quan sinh sản của cây có hoa là…', ['Hoa', 'Rễ', 'Thân', 'Lá']], ['Động vật nào đẻ con?', ['Con bò', 'Con gà', 'Con rùa', 'Con ếch']]],
  'Vi khuẩn': [['Vi khuẩn có lợi được dùng để…', ['Làm sữa chua, muối dưa', 'Gây bệnh', 'Làm hỏng thức ăn', 'Không có ích']], ['Phòng bệnh do vi khuẩn, em cần…', ['Ăn chín, uống sôi, rửa tay', 'Ăn đồ sống', 'Uống nước lã', 'Không rửa tay']]],
  'Con người và sức khỏe': [['Tuổi dậy thì ở nữ thường bắt đầu khoảng…', ['10 – 15 tuổi', '3 – 5 tuổi', '20 – 25 tuổi', '40 tuổi']], ['Khi có người có hành vi xâm hại, em cần…', ['Nói không, bỏ đi và báo người tin cậy', 'Giữ bí mật', 'Đi theo người đó', 'Im lặng']]],
  'Sinh vật và môi trường': [['Việc làm bảo vệ môi trường là…', ['Trồng cây, phân loại rác, tiết kiệm điện nước', 'Đốt rác bừa bãi', 'Xả rác xuống sông', 'Chặt cây']]]
};
const LSDL5 = {
  'Đất nước và con người Việt Nam': [['Thủ đô của Việt Nam là…', ['Hà Nội', 'TP Hồ Chí Minh', 'Huế', 'Đà Nẵng']], ['Hai quần đảo của Việt Nam ở Biển Đông là…', ['Hoàng Sa và Trường Sa', 'Cát Bà và Côn Đảo', 'Phú Quốc và Lý Sơn', 'Cô Tô và Bạch Long Vĩ']], ['Quốc khánh nước Cộng hòa xã hội chủ nghĩa Việt Nam là ngày…', ['2 tháng 9', '30 tháng 4', '1 tháng 5', '19 tháng 8']]],
  'Những quốc gia đầu tiên': [['Nhà nước đầu tiên của người Việt là…', ['Văn Lang', 'Đại Việt', 'Đại Cồ Việt', 'Âu Lạc']], ['Thành Cổ Loa gắn với…', ['An Dương Vương (nước Âu Lạc)', 'Vua Quang Trung', 'Lý Thái Tổ', 'Trần Hưng Đạo']]],
  'Xây dựng và bảo vệ đất nước': [['Ngô Quyền đánh tan quân Nam Hán trên sông…', ['Bạch Đằng (năm 938)', 'Như Nguyệt', 'Hồng', 'Đà']], ['Lý Thái Tổ dời đô về Thăng Long năm…', ['1010', '938', '1428', '1945']], ['Ba lần đánh thắng quân Mông – Nguyên là dưới thời nhà…', ['Trần', 'Lý', 'Lê', 'Nguyễn']], ['Chiến dịch Điện Biên Phủ thắng lợi năm…', ['1954', '1945', '1975', '1930']], ['Ngày giải phóng miền Nam, thống nhất đất nước là…', ['30/4/1975', '2/9/1945', '7/5/1954', '19/8/1945']]],
  'Các nước láng giềng và thế giới': [['Nước nào không giáp Việt Nam trên đất liền?', ['Thái Lan', 'Lào', 'Campuchia', 'Trung Quốc']], ['Việt Nam là thành viên của tổ chức khu vực…', ['ASEAN', 'EU', 'NATO', 'Liên minh châu Phi']], ['Đại dương lớn nhất thế giới là…', ['Thái Bình Dương', 'Đại Tây Dương', 'Ấn Độ Dương', 'Bắc Băng Dương']]]
};
const DD5 = { 'Biết ơn người có công với đất nước': [['Ngày Thương binh – Liệt sĩ là…', ['27 tháng 7', '22 tháng 12', '20 tháng 11', '1 tháng 6']]], 'Tôn trọng sự khác biệt': [['Bạn có hoàn cảnh, sở thích khác mình, em…', ['Tôn trọng, không chê bai', 'Trêu chọc', 'Xa lánh', 'Nói xấu']]],
  'Vượt qua khó khăn': [['Gặp bài khó, em nên…', ['Kiên trì tìm cách giải, hỏi khi cần', 'Bỏ cuộc', 'Chép bài bạn', 'Than vãn']]], 'Bảo vệ cái đúng, cái tốt': [['Thấy bạn bị bắt nạt, em…', ['Can ngăn, báo thầy cô', 'Đứng xem', 'Cổ vũ kẻ bắt nạt', 'Bỏ đi']]],
  'Bảo vệ môi trường sống': [['Em làm gì để giảm rác thải nhựa?', ['Dùng túi vải, bình nước cá nhân', 'Dùng nhiều túi ni-lông', 'Vứt chai nhựa ra đường', 'Đốt nhựa']]], 'Lập kế hoạch cá nhân': [['Lập kế hoạch giúp em…', ['Làm việc khoa học, đúng hạn', 'Lãng phí thời gian', 'Quên việc', 'Mệt mỏi']]],
  'Phòng, tránh xâm hại': [['Vùng riêng tư trên cơ thể là…', ['Vùng không ai được chạm vào trừ khi cần thiết (khám bệnh có bố mẹ)', 'Bàn tay', 'Khuôn mặt', 'Mái tóc']]] };
const TH5 = bankQ([['Để tìm thông tin trên Internet, em dùng…', ['Máy tìm kiếm (ví dụ Google)', 'Phần mềm vẽ', 'Máy tính bỏ túi', 'Loa']], ['Từ khóa tìm kiếm nên…', ['Ngắn gọn, đúng trọng tâm', 'Thật dài', 'Không liên quan', 'Toàn kí hiệu']],
  ['Trong Scratch, khối “nếu… thì…” dùng để…', ['Thực hiện lệnh khi điều kiện đúng', 'Lặp mãi', 'Vẽ hình', 'Tắt máy']], ['Biến trong lập trình dùng để…', ['Lưu trữ giá trị có thể thay đổi', 'Vẽ nhân vật', 'Phát nhạc', 'Xóa chương trình']],
  ['Tôn trọng bản quyền là…', ['Ghi nguồn khi dùng tài liệu của người khác', 'Sao chép không ghi nguồn', 'Bán lại phần mềm lậu', 'Đổi tên tác giả']]]);
const CN5 = bankQ([['Sáng chế là…', ['Tạo ra sản phẩm, giải pháp mới có ích', 'Sao chép sản phẩm', 'Mua đồ mới', 'Vứt đồ cũ']], ['Thiết kế sản phẩm bắt đầu bằng…', ['Xác định nhu cầu, vấn đề cần giải quyết', 'Sơn màu', 'Bán sản phẩm', 'Vứt bản vẽ']],
  ['Dùng điện thoại an toàn là…', ['Không nghe điện thoại khi đang sạc pin, giữ bí mật mật khẩu', 'Cho người lạ mật khẩu', 'Dùng khi tay ướt', 'Sạc qua đêm trên giường']], ['Pin mặt trời biến đổi…', ['Năng lượng ánh sáng thành điện', 'Điện thành ánh sáng', 'Nước thành điện', 'Gió thành nhiệt']]]);
const EN5 = bankQ([['“What’s your address?” hỏi về…', ['Địa chỉ', 'Tuổi', 'Sở thích', 'Thời tiết']], ['“What will the weather be like tomorrow?” hỏi về…', ['Thời tiết ngày mai', 'Ngày sinh', 'Món ăn', 'Môn học']],
  ['“How often do you go swimming?” – “Twice a week.” nghĩa là…', ['Hai lần một tuần', 'Mỗi ngày', 'Một lần một tháng', 'Không bao giờ']], ['Quá khứ của “go” là…', ['went', 'goed', 'gone', 'goes']], ['“I’d like to be a doctor.” nghĩa là…', ['Tớ muốn trở thành bác sĩ.', 'Tớ là bác sĩ.', 'Tớ thích bác sĩ.', 'Tớ đi bác sĩ.']]]);
SUBJ.push(
  { id: 'toan5', l5: 1, name: 'Toán 5', ic: '🔢', col: '#2563eb', units: [
    ['#1', 'Chủ đề 1–3 · Ôn tập, hỗn số; số thập phân; đơn vị đo diện tích'], ['t5a', 'Phân số thập phân, hỗn số', T5.honso, '🍕'], ['t5b', 'Số thập phân: đọc, so sánh, làm tròn', T5.stp, '🔢'], ['t5c', 'Héc-ta, ki-lô-mét vuông', T5.dientich, '🗺️'],
    ['#2', 'Chủ đề 4–5 · Phép tính với số thập phân; hình tam giác, hình thang, hình tròn'], ['t5d', 'Cộng, trừ, nhân số thập phân', T5.tinhstp, '🧮'], ['t5e', 'Diện tích tam giác, hình thang; chu vi hình tròn', T5.hinh, '⭕'],
    ['#3', 'Chủ đề 7 · Tỉ số và các bài toán liên quan'], ['t5f', 'Tỉ số phần trăm; tổng – tỉ', T5.tiso, '％'], ['t5g', 'Tỉ lệ bản đồ', T5.bando, '🗺️'],
    ['#4', 'Chủ đề 8–9 · Thể tích; hình hộp chữ nhật, hình lập phương'], ['t5h', 'cm³, dm³, m³', T5.thetich, '🧊'], ['t5i', 'Diện tích xung quanh, thể tích', T5.hhcn, '📦'],
    ['#5', 'Chủ đề 10–11 · Thời gian, vận tốc; thống kê, xác suất'], ['t5j', 'Số đo thời gian', T5.thoigian, '⏱️'], ['t5k', 'Vận tốc, quãng đường, thời gian', T5.vantoc, '🚗'], ['t5l', 'Biểu đồ hình quạt tròn; tỉ số số lần lặp', T5.thongke, '🥧']] },
  { id: 'tv5', l5: 1, name: 'Tiếng Việt 5', ic: '📖', col: '#e11d48', units: [['#1', 'Luyện từ và câu'], ['v5a', 'Từ đồng nghĩa, trái nghĩa', TV5.dongnghia, '↔️'], ['v5b', 'Từ đa nghĩa', TV5.danghia, '🔀'], ['v5c', 'Đại từ, kết từ', TV5.tuloai, '🔗'], ['v5d', 'Câu ghép, liên kết câu, điệp từ', TV5.caughep, '🧱'],
    ['#2', 'Đọc hiểu theo chủ điểm'], ['v5e', 'Thế giới tuổi thơ · Thiên nhiên kì thú · Trên con đường học tập · Nghệ thuật muôn màu · Vẻ đẹp cuộc sống · Hương sắc trăm miền · Tiếp bước cha ông · Thế giới của chúng ta', TV5.doc, '📚']] },
  { id: 'ta5', l5: 1, name: 'Tiếng Anh 5', ic: '🔤', col: '#7c3aed', units: [['#1', 'Tiếng Anh 5'], ['e5a', 'Địa chỉ, thời tiết, tần suất, quá khứ, ước mơ', EN5, '🇬🇧']] },
  { id: 'kh5', l5: 1, name: 'Khoa học 5', ic: '🔬', col: '#16a34a', units: [['#1', '6 chủ đề Khoa học lớp 5'], ...Object.keys(KH5).map((k, i) => ['k5' + i, k, bankQ(KH5[k]), ['⚗️', '⚡', '🌸', '🦠', '🧒', '♻️'][i]])] },
  { id: 'ls5', l5: 1, name: 'Lịch sử & Địa lí 5', ic: '🗺️', col: '#b45309', units: [['#1', 'Việt Nam và thế giới'], ...Object.keys(LSDL5).map((k, i) => ['g5' + i, k, bankQ(LSDL5[k]), ['🇻🇳', '🏺', '⚔️', '🌏'][i]])] },
  { id: 'dd5', l5: 1, name: 'Đạo đức 5', ic: '🌻', col: '#ea580c', units: [['#1', 'Các chủ đề lớp 5'], ...Object.keys(DD5).map((k, i) => ['d5' + i, k, bankQ(DD5[k]), ['🎖️', '🤝', '💪', '⚖️', '🌳', '🗓️', '🛡️'][i]])] },
  { id: 'th5', l5: 1, name: 'Tin học 5', ic: '💻', col: '#0891b2', units: [['#1', 'Tin học 5'], ['h5a', 'Tìm kiếm thông tin, Scratch (biến, điều kiện), bản quyền', TH5, '🔎']] },
  { id: 'cn5', l5: 1, name: 'Công nghệ 5', ic: '🔧', col: '#64748b', units: [['#1', 'Công nghệ 5'], ['c5a', 'Sáng chế, thiết kế, điện thoại, năng lượng mặt trời', CN5, '☀️']] }
);
buildUnits();
Object.assign(SRC, { toan5: 'Thứ tự chủ đề theo SGK Toán 5 – bộ Kết nối tri thức; yêu cầu cần đạt theo Chương trình môn Toán lớp 5 (GDPT 2018).', tv5: 'Chủ điểm theo SGK Tiếng Việt 5 – bộ Kết nối tri thức; đoạn đọc do phần mềm tự viết.',
  ta5: 'Tiếng Anh 5 theo Chương trình GDPT 2018.', kh5: 'Khoa học 5 – chủ đề theo SGK Kết nối tri thức.', ls5: 'Lịch sử và Địa lí 5 – chủ đề theo SGK Kết nối tri thức.', dd5: 'Đạo đức 5 – bộ Kết nối tri thức (tên chủ đề có thể khác đôi chút).', th5: 'Tin học 5 theo Chương trình GDPT 2018.', cn5: 'Công nghệ 5 theo Chương trình GDPT 2018.' });

/* ===== Học theo 3 phần (như LMS360): 📘 Tự nghiên cứu → ✍️ Luyện tập → 📝 Kiểm tra đánh giá ===== */
const _subjView3 = subjView;
subjView = function (id) {
  _subjView3(id);
  const m = $('#modal .sh'), map = m && m.querySelector('.map'); if (!map) return;
  const sj = SUBJ.find(s => s.id === id) || ALL_SUBJ.find(s => s.id === id); if (!sj) return;
  const st = statOf(curSid()), U = sj.units, chap = [];
  U.forEach(u => { if (String(u[0]).startsWith('#')) chap.push({ name: u[1], items: [] }); else (chap[chap.length - 1] || (chap[0] = { name: sj.name, items: [] })).items.push(u); });
  const done = U.filter(u => !String(u[0]).startsWith('#') && st.best[u[0]]).length, tot = U.filter(u => !String(u[0]).startsWith('#')).length;
  const kt = $('#ktGo'), src = m.querySelector('#srcS');
  m.querySelector('h2').insertAdjacentHTML('afterend', `<div class="tabs seg ph3"><button data-p3="1">📘 Tự nghiên cứu</button><button data-p3="2" class="on">✍️ Luyện tập</button><button data-p3="3">📝 Kiểm tra</button></div>
    <div id="p3a" hidden><p class="sm">${src ? src.innerHTML.replace(/<u>.*<\/u>/, '') : ''}</p>${chap.map((c, i) => `<div class="card tn"><b>Phần ${i + 1}. ${h(c.name)}</b><div class="sm mu">Em sẽ học:</div><ul>${c.items.map(u => `<li>${u[3] || '•'} ${h(u[1])} ${st.best[u[0]] ? '✅' : ''}</li>`).join('')}</ul></div>`).join('')}
      <p class="mu sm">Đọc mục tiêu từng phần, rồi chuyển sang <b>Luyện tập</b> để làm từng bài trên bản đồ.</p></div>
    <div id="p3c" hidden><div class="card"><b>📊 Tiến độ: ${done}/${tot} bài</b><div class="pgb"><i style="width:${tot ? Math.round(done / tot * 100) : 0}%"></i></div>
      <p class="sm mu">Bài kiểm tra gồm 10 câu trộn từ tất cả các bài của môn. Đạt 9–10 câu: ⭐⭐⭐ · 7–8 câu: ⭐⭐ · 5–6 câu: ⭐.</p><button class="btn p w" id="kt2">📝 Làm bài kiểm tra cả môn</button></div>
      ${S.me.role === 'ph' ? '<button class="btn o w" id="clrS" style="color:var(--er)">🗑 Xóa kết quả học môn này (bấm 2 lần)</button><p class="mu sm">Xóa sao, điểm của môn này để bé học lại từ đầu. Các môn khác giữ nguyên.</p>' : ''}</div>`);
  const parts = { 1: m.querySelector('#p3a'), 3: m.querySelector('#p3c') }, practice = [map, kt && kt.parentNode, kt && kt.parentNode.nextElementSibling, src].filter(Boolean);
  m.querySelectorAll('[data-p3]').forEach(b => b.onclick = () => { m.querySelectorAll('[data-p3]').forEach(x => x.classList.toggle('on', x === b)); const p = +b.dataset.p3;
    parts[1].hidden = p !== 1; parts[3].hidden = p !== 3; parts[1].style.display = p === 1 ? "" : "none"; parts[3].style.display = p === 3 ? "" : "none"; practice.forEach(e => e.style.display = p !== 2 ? 'none' : ''); });
  const k2 = m.querySelector('#kt2'); if (k2) k2.onclick = () => kt ? kt.click() : null;
  const cs = m.querySelector('#clrS'); if (cs) dblTap(cs, cs.textContent, async () => {
    const sid = curSid(), ids = U.filter(u => !String(u[0]).startsWith('#')).map(u => u[0]).concat('kt_' + id), now = new Date().toISOString(), M = LS.get('lclrU_' + sid, {});
    ids.forEach(u => M[u] = now); LS.set('lclrU_' + sid, M); LS.set('learnPend', LS.get('learnPend', []).filter(x => !(x.studentId === sid && ids.includes(x.unit))));
    try { await api('deleteLearn', { studentId: sid, units: ids, before: now }); } catch (e) { }
    toast('✅ Đã xóa kết quả môn ' + sj.name, 'ok'); closeModal(); render(); });
};
