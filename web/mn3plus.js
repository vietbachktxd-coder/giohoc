/* GD TIỂU HỌC 2.42 — Bài học NÂNG CAO cho bé 3 tuổi (Đức Anh, mẫu giáo bé): toán tư duy, chữ cái & ngôn ngữ, khám phá khoa học,
   kỹ năng sống – an toàn. Theo Chương trình GD mầm non (VBHN 01/VBHN-BGDĐT 2021), lĩnh vực phát triển nhận thức, ngôn ngữ, TC-KNXH. Mỗi câu 2 lựa chọn. */
'use strict';
const EM3 = ['🍎', '🐟', '⭐', '🚗', '🐥', '🌸', '🎈', '🍌'];
const two = (ok, other) => { const o = shuf([ok, other]); return { o, a: o.indexOf(ok) }; };
const n3Count = () => { const n = 1 + rnd(5), e = pick(EM3), w = n === 1 ? 2 : n === 5 ? 4 : n + pick([-1, 1]);
  return Object.assign({ t: 'Có mấy cái? Bé đếm nhé!', big: `<div class="cnt" style="font-size:48px">${e.repeat(n)}</div>`, say: 'Bé đếm xem có mấy', sayAns: 'Có ' + n }, two(String(n), String(w))); };
const n3Digit = () => { const n = 1 + rnd(5), w = n === 5 ? 3 : n + 1 + rnd(5 - n);
  return Object.assign({ t: `Số ${n} đâu? Chọn nhóm có ${n} chấm`, big: `<span class="lt" style="font-size:90px">${n}</span>`, say: 'Số ' + n }, two('🔵'.repeat(n), '🔵'.repeat(w))); };
const n3More = () => { const a = 1 + rnd(4), b = a + 1 + rnd(5 - a), e = pick(EM3), more = rnd(2);
  return Object.assign({ t: more ? 'Bên nào NHIỀU hơn?' : 'Bên nào ÍT hơn?', say: more ? 'Bên nào nhiều hơn' : 'Bên nào ít hơn' }, two(e.repeat(more ? b : a), e.repeat(more ? a : b))); };
const n3Pattern = () => { const P = [['🔴', '🔵'], ['🐱', '🐶'], ['⭐', '🌙'], ['🍎', '🍌'], ['🟡', '🟢']], [x, y] = pick(P), len = 4 + rnd(2), seq = Array.from({ length: len }, (_, i) => i % 2 ? y : x), nx = len % 2 ? y : x;
  return Object.assign({ t: 'Tiếp theo là gì?', big: `<div style="font-size:44px;letter-spacing:4px">${seq.join('')}❓</div>`, say: 'Bé xem tiếp theo là gì' }, two(nx, nx === x ? y : x)); };
const N3 = {
  dai: bank2([['Cái nào DÀI hơn?', ['🚂🚃🚃🚃', '🚂🚃']], ['Con nào cao hơn?', ['🦒', '🐕']], ['Cái nào ngắn hơn?', ['✏️', '📏📏📏']], ['Con nào thấp hơn?', ['🐢', '🦒']], ['Cây nào cao?', ['🌳', '🌱']], ['Sợi dây nào dài?', ['〰️〰️〰️〰️', '〰️']]]),
  vitri: bank2([['Quả bóng nằm TRONG giỏ đâu?', ['🧺⚽', '⚽ · · · 🧺']], ['Con cá bơi TRONG bể đâu?', ['🐠🫧', '🐠 · · · 🏠']], ['Con chim ở trên cây đâu?', ['🐦🌳', '🌳 🐱']], ['Mặt trời ở trên trời hay dưới đất?', ['☀️ Trên trời', '🌱 Dưới đất']]]),
  hinh2: bank2([['Cái nào hình tam giác?', ['🔺', '⚪']], ['Cái nào hình chữ nhật?', ['▬', '🔺']], ['Miếng bánh pizza giống hình gì?', ['🔺 Tam giác', '⚪ Tròn']], ['Cánh cửa giống hình gì?', ['🚪 Chữ nhật', '🔺 Tam giác']], ['Bánh xe hình gì?', ['⭕ Tròn', '🟥 Vuông']], ['Ngôi sao đâu?', ['⭐', '🟩']]]),
  chu: bank2([['Chữ O tròn như quả trứng là chữ nào?', ['O', 'A']], ['Chữ A đâu?', ['A', 'O']], ['Chữ B đâu?', ['B', 'C']], ['Chữ C cong cong đâu?', ['C', 'B']], ['Chữ Ô có mũ đâu?', ['Ô', 'O']], ['Chữ I thẳng như cây gậy đâu?', ['I', 'O']]]),
  tu: bank2([['Cái gì để đội lên đầu?', ['🧢', '👟']], ['Cái gì để đi vào chân?', ['👟', '🧤']], ['Cái gì dùng để gọi điện?', ['📱', '🍎']], ['Bé ngủ trên cái gì?', ['🛏️', '🚗']], ['Cái gì để xem giờ?', ['⏰', '🧸']], ['Bé ngồi ăn ở đâu?', ['🪑', '🛁']], ['Cái gì để vẽ tranh?', ['🖍️', '🥄']]]),
  camxuc: bank2([['Bạn nào đang VUI?', ['😄', '😢']], ['Bạn nào đang BUỒN?', ['😢', '😄']], ['Bạn nào đang tức giận?', ['😠', '😊']], ['Bạn nào đang sợ hãi?', ['😨', '😁']], ['Được quà, bé thấy thế nào?', ['🥰 Vui', '😭 Buồn']], ['Bị ngã đau, bạn sẽ…', ['😢 khóc', '😆 cười']]]),
  traingh: bank2([['Cái gì NÓNG?', ['🔥', '🧊']], ['Cái gì LẠNH?', ['🧊', '☕']], ['Con gì chạy NHANH?', ['🐇', '🐢']], ['Con gì đi CHẬM?', ['🐌', '🐆']], ['Lúc nào trời TỐI?', ['🌙', '☀️']], ['Cái gì NHẸ như lông?', ['🪶', '🪨']]]),
  ainha: bank2([['Ai đang ăn?', ['🧒🍚', '🧒😴']], ['Ai đang ngủ?', ['😴🛏️', '🏃']], ['Ai đang hát?', ['🎤🧒', '📖🧒']], ['Ai đang đọc sách?', ['📖🧒', '⚽🧒']], ['Ai đang tắm?', ['🛁', '🍳']], ['Ai đang đá bóng?', ['⚽🏃', '🎨🧒']]]),
  song: bank2([['Con nào sống dưới nước?', ['🐟', '🐶']], ['Con nào bay trên trời?', ['🐦', '🐮']], ['Con nào sống trong rừng?', ['🐯', '🐔']], ['Con nào sống trong nhà bé?', ['🐱', '🦁']], ['Con nào bơi giỏi?', ['🦆', '🐘']], ['Con nào có cánh?', ['🦋', '🐍']]]),
  an: bank2([['Con thỏ thích ăn gì?', ['🥕', '🍖']], ['Con khỉ thích ăn gì?', ['🍌', '🐟']], ['Con mèo thích ăn gì?', ['🐟', '🥕']], ['Con bò ăn gì?', ['🌿', '🍰']], ['Con gà ăn gì?', ['🌾', '🍕']], ['Con chó thích gặm gì?', ['🦴', '🍇']]]),
  troi: bank2([['Trời mưa bé mang gì?', ['☂️', '🕶️']], ['Trời nắng bé đội gì?', ['👒', '🧤']], ['Trời lạnh bé mặc gì?', ['🧥', '🩳']], ['Ban đêm có gì trên trời?', ['🌙⭐', '☀️']], ['Ban ngày có gì trên trời?', ['☀️', '🌙']], ['Mưa rơi từ đâu?', ['☁️ Đám mây', '🌳 Cái cây']]]),
  nghe: bank2([['Ai chữa bệnh cho bé?', ['👩‍⚕️', '👨‍🍳']], ['Ai dạy bé học?', ['👩‍🏫', '👮']], ['Ai nấu ăn ngon?', ['👨‍🍳', '👨‍🚒']], ['Ai chữa cháy?', ['👨‍🚒', '👩‍🏫']], ['Ai lái máy bay?', ['👨‍✈️', '👩‍🌾']], ['Ai trồng lúa?', ['👨‍🌾', '👨‍⚕️']]]),
  cay: bank2([['Cây cần gì để lớn?', ['💧 Nước', '🍬 Kẹo']], ['Hạt giống mọc thành gì?', ['🌱', '🐣']], ['Bông hoa mọc từ đâu?', ['🌷 Cây', '🪨 Hòn đá']], ['Vật nào NỔI trên nước?', ['🦆 Vịt nhựa', '🪨 Hòn đá']], ['Vật nào CHÌM xuống nước?', ['🪨 Hòn đá', '🍃 Chiếc lá']], ['Gà con nở ra từ gì?', ['🥚', '🍎']]]),
  antoan: bank2([['Bé có được chạm vào ổ điện không?', ['🚫 Không chạm', '👆 Có']], ['Bếp đang nóng, bé làm gì?', ['🙅 Tránh xa', '✋ Sờ thử']], ['Người lạ cho kẹo, bé làm gì?', ['🙅 Không nhận, gọi bố mẹ', '🍬 Đi theo']], ['Qua đường, bé phải…', ['🤝 Nắm tay người lớn', '🏃 Chạy một mình']], ['Thấy kéo, dao, bé làm gì?', ['🙅 Không cầm, nhờ người lớn', '🔪 Cầm chơi']], ['Đi xe máy, bé phải…', ['⛑️ Đội mũ bảo hiểm', '🧢 Đội mũ lưỡi trai']]]),
  ngoan: bank2([['Gặp ông bà, bé làm gì?', ['🙏 Khoanh tay chào', '🙈 Chạy trốn']], ['Bạn ngã, bé làm gì?', ['🤝 Đỡ bạn dậy', '😆 Cười bạn']], ['Chơi xong đồ chơi, bé làm gì?', ['🧺 Cất gọn', '🗑️ Vứt lung tung']], ['Được cho quà, bé nói gì?', ['🙏 Cảm ơn ạ', '😶 Im lặng']], ['Bé có đồ chơi, bạn muốn chơi cùng…', ['🤗 Chia sẻ cùng chơi', '😤 Giành lấy']], ['Trước khi ăn bé làm gì?', ['🧼 Rửa tay', '🛌 Đi ngủ']]])
};
SUBJ.push(
  { id: 'm3_nct', mn3: 1, name: 'Nâng cao · Bé học toán', ic: '🔢', col: '#f97316', units: [['#1', 'Toán tư duy cho bé 3 tuổi'],
    ['m3n0', 'Đếm đến 5', n3Count, '🖐️'], ['m3n1', 'Nhận mặt số 1 – 5', n3Digit, '5️⃣'], ['m3n2', 'Nhiều hơn – ít hơn', n3More, '⚖️'], ['m3n3', 'Dài – ngắn, cao – thấp', N3.dai, '📏'],
    ['m3n4', 'Trên – dưới, trong – ngoài', N3.vitri, '📦'], ['m3n5', 'Hình tam giác, chữ nhật', N3.hinh2, '🔺'], ['m3n6', 'Quy luật: tiếp theo là gì?', n3Pattern, '🔁']] },
  { id: 'm3_ncc', mn3: 1, name: 'Nâng cao · Chữ cái & tập nói', ic: '🔤', col: '#8b5cf6', units: [['#1', 'Làm quen chữ cái, từ ngữ, cảm xúc'],
    ['m3c0', 'Làm quen chữ O, A, B, C, Ô, I', N3.chu, '🅰️'], ['m3c1', 'Đồ vật dùng để làm gì?', N3.tu, '🧢'], ['m3c2', 'Bé nhận biết cảm xúc', N3.camxuc, '😄'], ['m3c3', 'Nóng – lạnh, nhanh – chậm', N3.traingh, '🔥'], ['m3c4', 'Ai đang làm gì?', N3.ainha, '🎤']] },
  { id: 'm3_nck', mn3: 1, name: 'Nâng cao · Khám phá khoa học', ic: '🔬', col: '#0ea5e9', units: [['#1', 'Bé khám phá thế giới'],
    ['m3k0', 'Con vật sống ở đâu?', N3.song, '🐟'], ['m3k1', 'Con vật ăn gì?', N3.an, '🥕'], ['m3k2', 'Thời tiết, ngày và đêm', N3.troi, '🌦️'], ['m3k3', 'Các nghề quanh bé', N3.nghe, '👩‍⚕️'], ['m3k4', 'Cây xanh, nổi – chìm', N3.cay, '🌱']] },
  { id: 'm3_nca', mn3: 1, name: 'Nâng cao · Kỹ năng & an toàn', ic: '🛡️', col: '#16a34a', units: [['#1', 'Kỹ năng sống – an toàn – lễ phép'],
    ['m3s0', 'Bé giữ an toàn', N3.antoan, '⚡'], ['m3s1', 'Bé ngoan, lễ phép', N3.ngoan, '🙏']] }
);
buildUnits();
Object.assign(SRC, { m3_nct: 'Mẫu giáo bé 3–4 tuổi – lĩnh vực phát triển nhận thức (làm quen với toán): số lượng 1–5, so sánh, kích thước, vị trí, hình, quy luật (Chương trình GD mầm non, VBHN 01/VBHN-BGDĐT 2021).',
  m3_ncc: 'Mẫu giáo bé – phát triển ngôn ngữ, tình cảm: làm quen chữ cái, từ ngữ, cảm xúc.', m3_nck: 'Mẫu giáo bé – khám phá khoa học: động vật, thực vật, thời tiết, nghề nghiệp, hiện tượng đơn giản.', m3_nca: 'Mẫu giáo bé – kỹ năng xã hội, an toàn, lễ phép.' });
