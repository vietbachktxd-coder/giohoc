/* GIỜ HỌC 2.23 — CHƯƠNG TRÌNH LỚP 2 (GDPT 2018 – Thông tư 32/2018/TT-BGDĐT), thứ tự chủ đề theo SGK lớp 2 bộ Kết nối tri thức với cuộc sống.
   Câu hỏi, bài tập do phần mềm tự biên soạn theo yêu cầu cần đạt, không chép nguyên văn sách. */
'use strict';
const SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
function numWord(n) {   // đọc số đến 1000 theo cách đọc lớp 2
  if (n === 1000) return 'một nghìn';
  const t = Math.floor(n / 100), c = Math.floor(n / 10) % 10, d = n % 10, out = [];
  if (t) out.push(SO[t] + ' trăm');
  if (c === 0 && d && t) out.push('linh');
  if (c === 1) out.push('mười'); else if (c) out.push(SO[c] + ' mươi');
  if (d) out.push(d === 5 && c ? 'lăm' : d === 1 && c > 1 ? 'mốt' : d === 4 && c > 1 ? 'tư' : SO[d]);
  if (!t && !c && !d) out.push('không');
  return out.join(' ');
}
const opt4 = (ans, gen) => { const s = new Set([ans]); let k = 0; while (s.size < 4 && k++ < 60) s.add(gen()); const o = shuf([...s]); return { o: o.map(String), a: o.indexOf(ans) }; };

/* ================= TOÁN 2 ================= */
const T2 = {
  thanhphan: bankQ([['Trong phép tính 25 + 13 = 38, số 38 gọi là gì?', ['Tổng', 'Số hạng', 'Hiệu', 'Số trừ']], ['Trong phép tính 47 − 12 = 35, số 47 gọi là gì?', ['Số bị trừ', 'Số trừ', 'Hiệu', 'Tổng']],
    ['Trong phép tính 47 − 12 = 35, số 35 gọi là gì?', ['Hiệu', 'Tổng', 'Số bị trừ', 'Số hạng']], ['Trong phép tính 30 + 9 = 39, số 30 và 9 gọi là gì?', ['Số hạng', 'Tổng', 'Hiệu', 'Thừa số']]]),
  hondon: () => { const a = 20 + rnd(60), b = 2 + rnd(15), more = rnd(2), w = pick([['Mai', 'Lan', 'cái kẹo'], ['Tổ Một', 'Tổ Hai', 'bông hoa'], ['Anh', 'Em', 'viên bi']]);
    return Object.assign({ t: `${w[0]} có ${a} ${w[2]}. ${w[1]} có ${more ? 'nhiều' : 'ít'} hơn ${w[0]} ${b} ${w[2]}. Hỏi ${w[1]} có bao nhiêu ${w[2]}?`, say: '', long: 1 }, numOpts(more ? a + b : a - b, 0, 100)); },
  kg: () => { const p = rnd(2), a = 2 + rnd(30), b = 1 + rnd(p ? 30 : a - 1), u = pick(['kg', 'l']);
    return Object.assign({ t: `Tính: ${a} ${u} ${p ? '+' : '−'} ${b} ${u} = ? ${u}`, big: `<span class="lt">${a}${u} ${p ? '+' : '−'} ${b}${u}</span>`, say: `${a} ${u === 'kg' ? 'ki lô gam' : 'lít'} ${p ? 'cộng' : 'trừ'} ${b} ${u === 'kg' ? 'ki lô gam' : 'lít'}` }, numOpts(p ? a + b : a - b, 0, 100)); },
  kgbank: bankQ([['Đơn vị đo khối lượng (nặng, nhẹ) là…', ['ki-lô-gam (kg)', 'lít (l)', 'xăng-ti-mét (cm)', 'giờ']], ['Đơn vị đo dung tích (nước, sữa) là…', ['lít (l)', 'ki-lô-gam (kg)', 'mét (m)', 'phút']],
    ['Để biết quả dưa nặng bao nhiêu, em dùng…', ['⚖️ Cái cân', '📏 Thước kẻ', '⏰ Đồng hồ', '🥛 Cái cốc']], ['Can 5 l đổ đầy được mấy chai 1 l?', ['5 chai', '1 chai', '10 chai', '4 chai']]]),
  gapkhuc: () => { const n = 2 + rnd(2), L = [...Array(n)].map(() => 2 + rnd(9));
    return Object.assign({ t: `Đường gấp khúc gồm ${n} đoạn thẳng dài ${L.join(' cm, ')} cm. Độ dài đường gấp khúc là bao nhiêu xăng-ti-mét?`, say: '', long: 1 }, numOpts(L.reduce((a, b) => a + b), 0, 40)); },
  hinhphang: bankQ([['Hình có 4 cạnh, 4 đỉnh gọi là…', ['Hình tứ giác', 'Hình tam giác', 'Hình tròn', 'Đoạn thẳng']], ['Ba điểm cùng nằm trên một đường thẳng gọi là…', ['Ba điểm thẳng hàng', 'Ba đoạn thẳng', 'Đường gấp khúc', 'Hình tam giác']],
    ['Đoạn thẳng AB có mấy điểm đầu mút?', ['2 điểm: A và B', '1 điểm', '3 điểm', 'Không có']], ['Đường nào không thẳng?', ['Đường cong', 'Đoạn thẳng', 'Đường thẳng', 'Cạnh hình vuông']]]),
  dongho: () => { const g = 1 + rnd(12), m = pick([0, 15, 30]); const ans = `${g} giờ${m ? ' ' + m + ' phút' : ''}`;
    const r = opt4(ans, () => `${1 + rnd(12)} giờ${pick(['', ' 15 phút', ' 30 phút'])}`);
    return Object.assign({ t: `Kim giờ chỉ ${m === 30 ? 'giữa số ' + g + ' và số ' + (g % 12 + 1) : m === 15 ? 'quá số ' + g + ' một chút' : 'số ' + g}, kim phút chỉ số ${m ? m / 5 : 12}. Đồng hồ chỉ mấy giờ?`, say: '', long: 1 }, r); },
  ngaythang: bankQ([['1 ngày có bao nhiêu giờ?', ['24 giờ', '12 giờ', '60 giờ', '10 giờ']], ['1 giờ có bao nhiêu phút?', ['60 phút', '100 phút', '24 phút', '30 phút']], ['Tháng 1 có bao nhiêu ngày?', ['31 ngày', '30 ngày', '28 ngày', '29 ngày']],
    ['Tháng 4 có bao nhiêu ngày?', ['30 ngày', '31 ngày', '28 ngày', '32 ngày']], ['Hôm nay thứ Hai ngày 5. Thứ Hai tuần sau là ngày mấy?', ['Ngày 12', 'Ngày 6', 'Ngày 10', 'Ngày 11']], ['8 giờ tối còn gọi là…', ['20 giờ', '18 giờ', '8 giờ sáng', '16 giờ']]]),
  congnhan: () => { const k = pick([2, 5]), n = 2 + rnd(5); return Object.assign({ t: 'Viết thành phép nhân', big: `<span class="lt">${Array(n).fill(k).join(' + ')}</span>`, say: 'Viết tổng thành phép nhân' }, opt4(`${k} × ${n}`, () => `${pick([2, 5, n])} × ${pick([k, n, n + 1, 2 + rnd(6)])}`)); },
  bangnhan: () => { const k = pick([2, 5]), n = 1 + rnd(10); return Object.assign({ t: `Bảng nhân ${k}`, big: `<span class="lt">${k} × ${n} = ?</span>`, say: `${k} nhân ${n} bằng mấy?` }, numOpts(k * n, 0, 50)); },
  bangchia: () => { const k = pick([2, 5]), n = 1 + rnd(10); return Object.assign({ t: `Bảng chia ${k}`, big: `<span class="lt">${k * n} : ${k} = ?</span>`, say: `${k * n} chia ${k} bằng mấy?` }, numOpts(n, 0, 12)); },
  chiadeu: () => { const k = pick([2, 5]), n = 2 + rnd(8), w = pick(['quả cam', 'cái bánh', 'quyển vở', 'bông hoa']);
    return Object.assign({ t: `Có ${k * n} ${w} chia đều cho ${k} bạn. Mỗi bạn được mấy ${w}?`, say: '', long: 1 }, numOpts(n, 0, 12)); },
  thuaso: bankQ([['Trong phép nhân 2 × 6 = 12, số 2 và 6 gọi là gì?', ['Thừa số', 'Tích', 'Số hạng', 'Thương']], ['Trong phép nhân 5 × 3 = 15, số 15 gọi là gì?', ['Tích', 'Thừa số', 'Tổng', 'Hiệu']],
    ['Trong phép chia 10 : 2 = 5, số 5 gọi là gì?', ['Thương', 'Số chia', 'Số bị chia', 'Tích']], ['Trong phép chia 20 : 5 = 4, số 20 gọi là gì?', ['Số bị chia', 'Số chia', 'Thương', 'Thừa số']]]),
  khoi: bankQ([['Quả bóng có dạng khối gì?', ['⚽ Khối cầu', 'Khối trụ', 'Khối lập phương', 'Khối hộp chữ nhật']], ['Lon nước ngọt có dạng khối gì?', ['🥫 Khối trụ', 'Khối cầu', 'Khối lập phương', 'Hình tam giác']],
    ['Viên bi có dạng khối gì?', ['Khối cầu', 'Khối trụ', 'Khối hộp', 'Hình vuông']], ['Hộp sữa giấy thường có dạng khối gì?', ['Khối hộp chữ nhật', 'Khối cầu', 'Khối trụ', 'Hình tròn']]]),
  docso: () => { const n = 100 + rnd(900); return Object.assign({ t: 'Số nào được đọc là:', big: `<span class="lt" style="font-size:24px">${numWord(n)}</span>`, say: numWord(n) }, opt4(n, () => pick([n + 10, n - 10, n + 1, n - 1, Math.floor(n / 100) * 100 + (n % 10) * 10 + Math.floor(n / 10) % 10, 100 + rnd(900)]))); },
  vietso: () => { const n = 100 + rnd(900); return Object.assign({ t: `Số ${n} đọc là:`, say: '', long: 1 }, opt4(numWord(n), () => numWord(pick([n + 1, n - 1, n + 10, n - 10, n + 100 <= 999 ? n + 100 : n - 100])))); },
  caotao: () => { const a = 1 + rnd(9), b = rnd(10), c = rnd(10), n = a * 100 + b * 10 + c;
    return Object.assign({ t: `Số gồm ${a} trăm, ${b} chục và ${c} đơn vị là:`, say: '' }, opt4(n, () => pick([a * 100 + c * 10 + b, b * 100 + a * 10 + c || 100, a * 100 + b + c * 10, n + 100 <= 999 ? n + 100 : n - 100]))); },
  sosanh3: () => { const a = 100 + rnd(900), b = rnd(3) ? 100 + rnd(900) : a, s = a > b ? '>' : a < b ? '<' : '=';
    return { t: 'Điền dấu >, <, =', big: `<span class="lt">${a} … ${b}</span>`, say: `So sánh ${a} và ${b}`, o: ['>', '<', '='], a: ['>', '<', '='].indexOf(s) }; },
  tronchuc: () => { const n = (1 + rnd(9)) * 100, k = pick([100, 10]), r = n + k <= 1000 ? n + k : n - k;
    return Object.assign({ t: `Số tròn ${k === 100 ? 'trăm' : 'chục'} liền sau${r < n ? ' (liền trước)' : ''} của ${n} là:`, say: '' }, numOpts(r, 0, 1000)); },
  dodai: bankQ([['1 m bằng bao nhiêu đề-xi-mét?', ['10 dm', '100 dm', '1 dm', '5 dm']], ['1 dm bằng bao nhiêu xăng-ti-mét?', ['10 cm', '100 cm', '1 cm', '60 cm']], ['1 m bằng bao nhiêu xăng-ti-mét?', ['100 cm', '10 cm', '1000 cm', '50 cm']],
    ['Quãng đường từ Hà Nội đến Hải Phòng nên đo bằng đơn vị nào?', ['ki-lô-mét (km)', 'xăng-ti-mét (cm)', 'đề-xi-mét (dm)', 'ki-lô-gam (kg)']], ['1 km bằng bao nhiêu mét?', ['1000 m', '100 m', '10 m', '60 m']], ['Chiều cao của em khoảng…', ['1 m 20 cm', '12 km', '12 cm', '120 m']]]),
  tien: bankQ([['Tờ 200 đồng và tờ 500 đồng là bao nhiêu tiền?', ['700 đồng', '300 đồng', '500 đồng', '1000 đồng']], ['Đổi tờ 1000 đồng được mấy tờ 500 đồng?', ['2 tờ', '5 tờ', '1 tờ', '10 tờ']],
    ['Mua bút giá 800 đồng, đưa 1000 đồng. Được trả lại bao nhiêu?', ['200 đồng', '800 đồng', '100 đồng', '1800 đồng']], ['Đơn vị tiền Việt Nam là…', ['đồng', 'đô la', 'ki-lô-gam', 'mét']]]),
  cong1000: () => { const p = rnd(2), nho = rnd(2); let a, b;
    if (p) { a = 100 + rnd(700); b = 10 + rnd(999 - a - 9); if (!nho) { b = Math.min(b, (9 - Math.floor(a / 100)) * 100 + (9 - Math.floor(a / 10) % 10) * 10 + (9 - a % 10)); } }
    else { a = 200 + rnd(799); b = 10 + rnd(a - 20); }
    const r = p ? a + b : a - b; return Object.assign({ t: 'Đặt tính rồi tính', big: `<div class="dt"><span>${a}</span><span>${p ? '+' : '−'} ${b}</span><hr><span>?</span></div>`, say: `${a} ${p ? 'cộng' : 'trừ'} ${b}` }, opt4(r, () => r + pick([10, -10, 100, -100, 1, -1, 9, -9]))); },
  bieudo: () => { const K = shuf([['🍎', 'Táo'], ['🍊', 'Cam'], ['🍌', 'Chuối'], ['🍇', 'Nho']]).slice(0, 3), N = K.map(() => 1 + rnd(6)), ask = rnd(2);
    const rows = K.map((k, i) => `<div class="bdr"><b>${k[1]}</b> ${k[0].repeat(N[i])}</div>`).join(''), i0 = rnd(3);
    if (ask) { const mx = N.indexOf(Math.max(...N)); if (N.filter(x => x === N[mx]).length > 1) N[mx]++; }
    const rows2 = K.map((k, i) => `<div class="bdr"><b>${k[1]}</b> ${k[0].repeat(N[i])}</div>`).join('');
    return ask ? { t: 'Biểu đồ tranh: loại quả nào nhiều nhất?', big: `<div class="bd">${rows2}</div>`, say: 'Đọc biểu đồ tranh, loại quả nào nhiều nhất?', o: K.map(k => k[1]), a: N.indexOf(Math.max(...N)) }
      : Object.assign({ t: `Biểu đồ tranh: có bao nhiêu quả ${K[i0][1].toLowerCase()}?`, big: `<div class="bd">${rows}</div>`, say: '' }, numOpts(N[i0], 0, 10)); },
  xacsuat: bankQ([['Trong hộp chỉ có bi đỏ. Lấy 1 viên bi, viên bi đó ___ là bi đỏ.', ['chắc chắn', 'có thể', 'không thể', 'không biết']], ['Trong hộp chỉ có bi xanh. Lấy được bi vàng là việc…', ['không thể', 'chắc chắn', 'có thể', 'rất dễ']],
    ['Túi có kẹo cam và kẹo dâu. Lấy 1 cái, được kẹo dâu là việc…', ['có thể', 'chắc chắn', 'không thể', 'không có']], ['Tung đồng xu, mặt ngửa hiện lên là việc…', ['có thể', 'chắc chắn', 'không thể', 'luôn luôn']]])
};
/* ================= TIẾNG VIỆT 2 ================= */
const TV2 = {
  tuloai: bankQ([['Từ nào chỉ sự vật?', ['cặp sách', 'chạy nhảy', 'xanh biếc', 'chăm chỉ']], ['Từ nào chỉ hoạt động?', ['tưới cây', 'bông hồng', 'đỏ thắm', 'hiền lành']], ['Từ nào chỉ đặc điểm?', ['cao lớn', 'quét nhà', 'cái bàn', 'con mèo']],
    ['Từ nào chỉ đặc điểm của tính tình?', ['ngoan ngoãn', 'tròn xoe', 'bút chì', 'nhảy dây']], ['Từ nào chỉ hoạt động học tập?', ['đọc bài', 'thơm ngát', 'cây bàng', 'xanh mướt']], ['Từ nào chỉ màu sắc?', ['vàng tươi', 'chạy', 'ngôi nhà', 'hát']]]),
  kieucau: bankQ([['“Bố em là bác sĩ.” là kiểu câu gì?', ['Câu giới thiệu (Ai là gì?)', 'Câu nêu hoạt động (Ai làm gì?)', 'Câu nêu đặc điểm (Ai thế nào?)', 'Câu hỏi']],
    ['“Mẹ đang nấu cơm.” là kiểu câu gì?', ['Câu nêu hoạt động (Ai làm gì?)', 'Câu giới thiệu (Ai là gì?)', 'Câu nêu đặc điểm (Ai thế nào?)', 'Câu cảm']],
    ['“Bông hoa hồng rất thơm.” là kiểu câu gì?', ['Câu nêu đặc điểm (Ai/Cái gì thế nào?)', 'Câu giới thiệu', 'Câu nêu hoạt động', 'Câu hỏi']],
    ['Trong câu “Bạn Lan đang đọc sách.”, bộ phận “Bạn Lan” trả lời câu hỏi nào?', ['Ai?', 'Làm gì?', 'Thế nào?', 'Ở đâu?']], ['Câu nào là câu nêu hoạt động?', ['Các bạn đang chơi đá cầu.', 'Sân trường rộng.', 'Em là học sinh lớp 2.', 'Lá cây xanh.']]]),
  dau: bankQ([['Cuối câu kể (câu nêu sự việc) em đặt dấu gì?', ['Dấu chấm (.)', 'Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Dấu gạch ngang']], ['Cuối câu “Bạn tên là gì” cần dấu gì?', ['Dấu chấm hỏi (?)', 'Dấu chấm (.)', 'Dấu phẩy (,)', 'Dấu chấm than (!)']],
    ['Câu “Ôi, bông hoa đẹp quá” nên kết thúc bằng dấu gì?', ['Dấu chấm than (!)', 'Dấu chấm hỏi (?)', 'Dấu phẩy (,)', 'Không cần dấu']], ['Dấu phẩy dùng để…', ['Ngăn cách các từ cùng loại trong câu', 'Kết thúc câu hỏi', 'Mở đầu đoạn văn', 'Viết hoa']],
    ['Chữ nào phải viết hoa?', ['Chữ đầu câu và tên riêng', 'Mọi chữ', 'Chữ cuối câu', 'Không chữ nào']]]),
  chinhta: () => { const G = pick([['s', 'x', [['…ân trường', 's'], ['…e đạp', 'x'], ['ngôi …ao', 's'], ['…anh lá', 'x'], ['…ách vở', 's'], ['…ôi gà', 'x']]], ['ch', 'tr', [['…ăm chỉ', 'ch'], ['…ường học', 'tr'], ['mặt …ời', 'tr'], ['con …ó', 'ch'], ['…ong xanh', 'tr'], ['quả …uối', 'ch']]],
      ['r', 'd', [['…ửa mặt', 'r'], ['…a dẻ', 'd'], ['con …ùa', 'r'], ['cây …ừa', 'd'], ['…ung rinh', 'r'], ['…ạy dỗ', 'd']]], ['ai', 'ay', [['bàn t…', 'ay'], ['con n…', 'ai'], ['máy b…', 'ay'], ['h… mươi', 'ai'], ['ngày m…', 'ai'], ['nhảy d…', 'ay']]], ['l', 'n', [['…ước uống', 'n'], ['…á cây', 'l'], ['…ăm học', 'n'], ['bông …úa', 'l'], ['…ón lá', 'n'], ['…ớp học', 'l']]]]);
    const w = pick(G[2].filter(x => x[1] === G[0] || x[1] === G[1])); return { t: 'Chọn chữ đúng để điền vào chỗ chấm', big: `<span class="lt">${w[0]}</span>`, say: '', o: [G[0], G[1]], a: w[1] === G[0] ? 0 : 1 }; },
  nghia: bankQ([['Từ cùng nghĩa với “chăm chỉ” là…', ['siêng năng', 'lười biếng', 'nhanh nhẹn', 'vui vẻ']], ['Từ trái nghĩa với “dũng cảm” là…', ['nhút nhát', 'gan dạ', 'mạnh mẽ', 'can đảm']], ['Từ cùng nghĩa với “to lớn” là…', ['khổng lồ', 'nhỏ bé', 'xinh xắn', 'tí hon']],
    ['Từ trái nghĩa với “đoàn kết” là…', ['chia rẽ', 'thân thiết', 'giúp đỡ', 'yêu thương']], ['Từ chỉ tình cảm gia đình là…', ['yêu thương', 'ồn ào', 'nhanh nhẹn', 'cao lớn']]]),
  doc1: bankQ([['“Bé Mai đã lớn. Bé đi giày của mẹ, đeo đồng hồ của bố, lại còn giúp mẹ quét nhà, rửa bát.” Bé Mai làm gì để chứng tỏ mình đã lớn?', ['Giúp mẹ quét nhà, rửa bát', 'Chỉ đi giày của mẹ', 'Đi chơi với bạn', 'Xem ti vi']],
    ['“Sáng nay, trường em khai giảng. Sân trường rực rỡ cờ hoa. Tiếng trống vang lên rộn rã.” Trường em có sự kiện gì?', ['Lễ khai giảng', 'Nghỉ hè', 'Thi học kì', 'Cắm trại']],
    ['“Thả diều trên cánh đồng, các bạn nhỏ reo hò. Cánh diều no gió bay cao.” Các bạn nhỏ đang chơi trò gì?', ['Thả diều', 'Đá bóng', 'Nhảy dây', 'Trốn tìm']],
    ['“Tối nào ông cũng kể chuyện cổ tích cho hai anh em nghe. Câu chuyện của ông bao giờ cũng hay.” Ai kể chuyện cho hai anh em?', ['Ông', 'Bố', 'Mẹ', 'Cô giáo']]]),
  doc2: bankQ([['“Mùa xuân, cây gạo nở hoa đỏ rực. Từng đàn chim sáo bay về hót líu lo.” Hoa gạo nở vào mùa nào?', ['Mùa xuân', 'Mùa hè', 'Mùa thu', 'Mùa đông']],
    ['“Chúng em trồng cây, nhặt rác quanh trường để bảo vệ môi trường xanh, sạch, đẹp.” Các bạn làm gì để bảo vệ môi trường?', ['Trồng cây, nhặt rác', 'Vứt rác ra sân', 'Bẻ cành cây', 'Hái hoa']],
    ['“Nam viết thư hỏi thăm ông bà ở quê. Ông bà đọc thư vui lắm.” Nam viết thư cho ai?', ['Ông bà ở quê', 'Cô giáo', 'Bạn thân', 'Bố mẹ']],
    ['“Chú bộ đội đứng gác nơi biên giới, ngày đêm canh giữ bình yên cho Tổ quốc.” Chú bộ đội làm gì?', ['Canh giữ biên giới', 'Dạy học', 'Bán hàng', 'Trồng lúa']],
    ['“Vịnh Hạ Long có hàng nghìn hòn đảo lớn nhỏ, đẹp như tranh vẽ.” Vịnh Hạ Long có gì?', ['Hàng nghìn hòn đảo', 'Nhiều ngọn núi lửa', 'Sa mạc', 'Tuyết trắng']]])
};
/* ================= TỰ NHIÊN & XÃ HỘI 2 ================= */
const XH2 = {
  'Gia đình': [['Nhà em cần làm gì để phòng ngộ độc khi ăn uống?', ['Ăn chín uống sôi, rửa sạch thực phẩm', 'Ăn đồ ôi thiu', 'Uống nước lã', 'Không rửa tay']], ['Việc nhà phù hợp với em là…', ['Gấp quần áo, quét nhà', 'Sửa điện', 'Nấu bằng bếp ga một mình', 'Lái xe']], ['Nghề nghiệp của người lớn giúp…', ['Tạo ra thu nhập, phục vụ xã hội', 'Chỉ để chơi', 'Không có ích', 'Để ngủ']]],
  'Trường học': [['Khi chơi ở trường, em nên…', ['Chơi trò an toàn, không xô đẩy', 'Trèo cây cao', 'Đánh nhau', 'Chạy ra cổng']], ['Giữ vệ sinh trường học là…', ['Bỏ rác đúng nơi, không vẽ bậy', 'Vứt rác ra sân', 'Vẽ lên tường', 'Bẻ cây']], ['Ngày Nhà giáo Việt Nam là ngày…', ['20 tháng 11', '1 tháng 6', '2 tháng 9', '8 tháng 3']]],
  'Cộng đồng địa phương': [['Người bán hàng giúp chúng ta…', ['Mua được đồ cần dùng', 'Chữa bệnh', 'Dạy học', 'Dập lửa']], ['Khi mua hàng, em nên…', ['Lễ phép, xếp hàng, trả đúng tiền', 'Chen lấn', 'Lấy hàng không trả tiền', 'La hét']], ['Đường dành cho người đi bộ là…', ['Vỉa hè', 'Giữa đường', 'Đường ray', 'Lòng đường cao tốc']]],
  'Thực vật và động vật': [['Cây nào sống dưới nước?', ['Cây sen', 'Cây xoài', 'Cây xương rồng', 'Cây bàng']], ['Con vật nào sống trên cạn?', ['Con hổ', 'Con cá', 'Con mực', 'Con tôm']], ['Để bảo vệ động vật hoang dã, em cần…', ['Không săn bắt, không mua bán', 'Bắt về nuôi', 'Phá rừng', 'Ném đá']], ['Lá cây giúp cây…', ['Hấp thụ ánh sáng để sống', 'Đứng vững', 'Hút nước', 'Ra quả ngay']]],
  'Con người và sức khỏe': [['Cơ quan nào giúp cơ thể cử động?', ['Cơ quan vận động (xương, cơ)', 'Cơ quan hô hấp', 'Tóc', 'Móng tay']], ['Khi hít vào, không khí đi vào đâu?', ['Phổi', 'Dạ dày', 'Tim', 'Thận']], ['Cơ quan nào lọc máu tạo nước tiểu?', ['Thận', 'Phổi', 'Mũi', 'Tay']], ['Để xương chắc khỏe, em cần…', ['Ăn uống đủ chất, vận động, ngồi đúng tư thế', 'Ngồi cong lưng', 'Ăn nhiều kẹo', 'Ngủ ít']]],
  'Trái Đất và bầu trời': [['Mặt Trời mọc ở hướng nào?', ['Hướng Đông', 'Hướng Tây', 'Hướng Nam', 'Hướng Bắc']], ['Khi trời nắng to, em nên…', ['Đội mũ, mặc áo dài tay', 'Phơi nắng lâu', 'Không uống nước', 'Cởi mũ ra']], ['Khi có giông sét, em nên…', ['Vào nhà, tránh xa cây cao', 'Trú dưới gốc cây to', 'Ra đồng chơi', 'Tắm mưa']], ['Bầu trời ban đêm có…', ['Mặt Trăng và các vì sao', 'Mặt Trời chói chang', 'Cầu vồng', 'Không có gì']]]
};
/* ================= ĐẠO ĐỨC 2 ================= */
const DD2 = {
  'Quê hương em': [['Thể hiện tình yêu quê hương là…', ['Giữ gìn cảnh đẹp, tự hào về quê hương', 'Vẽ bậy lên di tích', 'Vứt rác ra đường', 'Chê quê mình']], ['Em nên làm gì khi có khách đến thăm quê?', ['Giới thiệu cảnh đẹp quê mình', 'Trốn đi', 'Nói xấu quê', 'Không chào']]],
  'Kính trọng thầy cô, yêu quý bạn bè': [['Gặp thầy cô ngoài đường, em…', ['Lễ phép chào thầy cô', 'Làm ngơ', 'Chạy trốn', 'Trêu thầy cô']], ['Bạn bị ốm nghỉ học, em…', ['Thăm hỏi, chép bài giúp bạn', 'Mặc kệ', 'Cười bạn', 'Lấy đồ của bạn']]],
  'Quý trọng thời gian': [['Quý trọng thời gian là…', ['Làm việc đúng giờ, có kế hoạch', 'Để việc hôm nay sang ngày mai', 'Chơi game cả ngày', 'Ngủ dậy muộn']], ['Em nên lập gì để học tập, vui chơi hợp lý?', ['Thời gian biểu', 'Danh sách đồ chơi', 'Thực đơn', 'Bản đồ']]],
  'Nhận lỗi và sửa lỗi': [['Lỡ làm hỏng đồ của bạn, em…', ['Xin lỗi và tìm cách sửa', 'Giấu đi', 'Đổ cho người khác', 'Im lặng']], ['Biết nhận lỗi giúp em…', ['Được mọi người tin yêu, tiến bộ hơn', 'Bị ghét', 'Không có bạn', 'Bị phạt mãi']]],
  'Bảo quản đồ dùng cá nhân và gia đình': [['Sách vở dùng xong em…', ['Cất gọn, bọc cẩn thận', 'Vứt lung tung', 'Vẽ bậy lên', 'Xé giấy gấp máy bay']], ['Dùng đồ điện trong nhà, em cần…', ['Dùng đúng cách, tắt khi không dùng', 'Bật suốt ngày', 'Nghịch ổ điện', 'Đổ nước vào']]],
  'Thể hiện cảm xúc bản thân': [['Khi buồn, em có thể…', ['Chia sẻ với bố mẹ, thầy cô', 'Đập phá đồ', 'La hét với bạn', 'Giữ kín mãi']], ['Khi tức giận, em nên…', ['Hít thở sâu, bình tĩnh lại', 'Đánh bạn', 'Ném đồ', 'Chửi bậy']]],
  'Tìm kiếm sự hỗ trợ': [['Bị bạn bắt nạt ở trường, em…', ['Báo thầy cô, bố mẹ', 'Im lặng chịu đựng', 'Đánh lại thật đau', 'Nghỉ học']], ['Bị lạc ở nơi đông người, em nên nhờ…', ['Chú công an, bảo vệ, người bán hàng', 'Người lạ rủ đi', 'Không nhờ ai', 'Chạy lung tung']]],
  'Tuân thủ quy định nơi công cộng': [['Ở thư viện, em cần…', ['Giữ trật tự, nói khẽ', 'Chạy nhảy', 'Nói to', 'Ăn quà']], ['Đi xe buýt, em nên…', ['Xếp hàng, nhường ghế cho người già', 'Chen lấn', 'Thò đầu ra cửa sổ', 'Ăn uống bừa bãi']]]
};
SUBJ.push(
  { id: 'toan2', l2: 1, name: 'Toán 2', ic: '🔢', col: '#2563eb', units: [
    ['#1', 'Chủ đề 1–4 · Ôn tập; cộng trừ qua 10; khối lượng, dung tích; có nhớ phạm vi 100'], ['t2a', 'Số hạng, tổng, số bị trừ, hiệu', T2.thanhphan, '🔤'], ['t2b', 'Cộng, trừ qua 10 (phạm vi 20)', NC.conhonho20, '➕'], ['t2c', 'Ki-lô-gam, lít', T2.kg, '⚖️'], ['t2d', 'Khối lượng, dung tích', T2.kgbank, '🥛'],
    ['t2e', 'Cộng, trừ có nhớ phạm vi 100', NC.conhonho100, '🧮'], ['t2f', 'Bài toán nhiều hơn, ít hơn', T2.hondon, '📜'],
    ['#2', 'Chủ đề 5–6 · Hình phẳng; ngày – giờ, giờ – phút, ngày – tháng'], ['t2g', 'Điểm, đoạn thẳng, tứ giác', T2.hinhphang, '📐'], ['t2h', 'Độ dài đường gấp khúc', T2.gapkhuc, '〰️'], ['t2i', 'Xem đồng hồ', T2.dongho, '⏰'], ['t2j', 'Ngày, giờ, tháng', T2.ngaythang, '📅'],
    ['#3', 'Chủ đề 8–9 · Phép nhân, phép chia; khối trụ, khối cầu'], ['t2k', 'Tổng các số bằng nhau → phép nhân', T2.congnhan, '✖️'], ['t2l', 'Bảng nhân 2, bảng nhân 5', T2.bangnhan, '2️⃣'], ['t2m', 'Bảng chia 2, bảng chia 5', T2.bangchia, '➗'],
    ['t2n', 'Thừa số, tích, số bị chia, thương', T2.thuaso, '🏷️'], ['t2o', 'Bài toán chia đều', T2.chiadeu, '🍰'], ['t2p', 'Khối trụ, khối cầu', T2.khoi, '⚽'],
    ['#4', 'Chủ đề 10–12 · Số trong phạm vi 1000; độ dài, tiền; cộng trừ phạm vi 1000'], ['t2q', 'Đọc số có ba chữ số', T2.vietso, '🗣️'], ['t2r', 'Viết số theo cách đọc', T2.docso, '✍️'], ['t2s', 'Trăm, chục, đơn vị', T2.caotao, '💯'], ['t2t', 'So sánh số có ba chữ số', T2.sosanh3, '⚖️'],
    ['t2u', 'Số tròn trăm, tròn chục', T2.tronchuc, '🔟'], ['t2v', 'Đề-xi-mét, mét, ki-lô-mét', T2.dodai, '📏'], ['t2w', 'Tiền Việt Nam', T2.tien, '💵'], ['t2x', 'Cộng, trừ trong phạm vi 1000', T2.cong1000, '🧮'],
    ['#5', 'Chủ đề 13 · Thống kê, xác suất'], ['t2y', 'Biểu đồ tranh', T2.bieudo, '📊'], ['t2z', 'Chắc chắn, có thể, không thể', T2.xacsuat, '🎲']] },
  { id: 'tv2', l2: 1, name: 'Tiếng Việt 2', ic: '📖', col: '#e11d48', units: [
    ['#1', 'Luyện từ và câu'], ['v2a', 'Từ chỉ sự vật, hoạt động, đặc điểm', TV2.tuloai, '🏷️'], ['v2b', 'Câu giới thiệu, câu nêu hoạt động, đặc điểm', TV2.kieucau, '🧱'], ['v2c', 'Dấu câu, viết hoa', TV2.dau, '❓'], ['v2d', 'Từ cùng nghĩa, trái nghĩa', TV2.nghia, '↔️'],
    ['#2', 'Chính tả'], ['v2e', 's/x · ch/tr · r/d · ai/ay', TV2.chinhta, '✏️'],
    ['#3', 'Đọc hiểu theo chủ điểm'], ['v2f', 'Tập 1: Em lớn lên từng ngày · Đi học vui sao · Niềm vui tuổi thơ · Mái ấm gia đình', TV2.doc1, '🏠'], ['v2g', 'Tập 2: Vẻ đẹp quanh em · Hành tinh xanh · Giao tiếp và kết nối · Con người Việt Nam · Việt Nam quê hương em', TV2.doc2, '🇻🇳']] },
  { id: 'xh2', l2: 1, name: 'Tự nhiên & Xã hội 2', ic: '🌏', col: '#16a34a', units: [['#1', '6 chủ đề lớp 2'], ...Object.keys(XH2).map((k, i) => ['x2' + i, k, bankQ(XH2[k]), ['🏠', '🏫', '🏘️', '🌿', '🫁', '🌍'][i]])] },
  { id: 'dd2', l2: 1, name: 'Đạo đức 2', ic: '🌻', col: '#ea580c', units: [['#1', '8 chủ đề lớp 2'], ...Object.keys(DD2).map((k, i) => ['d2' + i, k, bankQ(DD2[k]), ['🏞️', '👩‍🏫', '⏰', '🙏', '🎒', '😊', '🆘', '🚌'][i]])] }
);
buildUnits();
Object.assign(SRC, { toan2: 'Thứ tự chủ đề theo SGK Toán 2 – bộ Kết nối tri thức với cuộc sống; yêu cầu cần đạt theo Chương trình môn Toán lớp 2 (GDPT 2018).', tv2: 'Chủ điểm theo SGK Tiếng Việt 2 – bộ Kết nối tri thức với cuộc sống; đoạn đọc do phần mềm tự viết.',
  xh2: 'Chủ đề theo SGK Tự nhiên và Xã hội 2 – bộ Kết nối tri thức với cuộc sống.', dd2: 'Chủ đề theo SGK Đạo đức 2 – bộ Kết nối tri thức với cuộc sống (tên chủ đề có thể khác đôi chút so với sách).' });
