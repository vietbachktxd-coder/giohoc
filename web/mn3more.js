/* GD TIỂU HỌC 2.43 — Đa dạng môn cho bé mầm non (3–5 tuổi): STEM, Tiếng Anh, Âm nhạc, Hội họa, Thể chất & dinh dưỡng.
   Theo 5 lĩnh vực phát triển của Chương trình GD mầm non (VBHN 01/VBHN-BGDĐT 2021): thể chất, nhận thức, ngôn ngữ, TC-KNXH, thẩm mỹ. */
'use strict';
const t2 = (ok, other) => { const o = shuf([ok, other]); return { o, a: o.indexOf(ok) }; };
const sw = c => `<span style="display:inline-block;width:56px;height:56px;border-radius:50%;background:${c};border:3px solid #0002"></span>`;
const M4 = {
  /* STEM */
  namcham: bank2([['Nam châm hút được cái gì?', ['📎 Kẹp sắt', '🧸 Gấu bông']], ['Nam châm hút được cái gì?', ['🔩 Đinh sắt', '🍃 Chiếc lá']], ['Nam châm KHÔNG hút được cái gì?', ['🪵 Miếng gỗ', '🔑 Chìa khóa sắt']], ['Nam châm hút được cái gì?', ['🥄 Thìa sắt', '📄 Tờ giấy']]]),
  bien: bank2([['Đá lạnh để ngoài nắng sẽ thế nào?', ['💧 Tan thành nước', '🪨 Thành hòn đá']], ['Nước bỏ tủ đá sẽ thành gì?', ['🧊 Đá lạnh', '🔥 Lửa']], ['Chiếu đèn vào người, sau lưng có gì?', ['👤 Cái bóng', '🌈 Cầu vồng']], ['Thổi vào quả bóng bay, bóng sẽ…', ['🎈 To ra', '🤏 Nhỏ lại']], ['Cái gì lăn được?', ['⚽ Quả bóng', '📦 Cái hộp']], ['Bánh xe có hình gì nên lăn được?', ['⭕ Hình tròn', '🟥 Hình vuông']]]),
  nhom: bank2([['Cái nào KHÁC nhóm? 🍎🍌🍊…', ['🚗', '🍇']], ['Cái nào KHÁC nhóm? 🐶🐱🐰…', ['✏️', '🐹']], ['Cái nào KHÁC nhóm? 🚗🚌🚲…', ['🍌', '🚂']], ['Cái nào KHÁC nhóm? 👕👖🧦…', ['🐟', '🧢']], ['Cái nào cùng nhóm với 🥄?', ['🍴', '⚽']], ['Cái nào cùng nhóm với 🐟?', ['🐠', '🌳']]]),
  ghep: bank2([['Chìa khóa đi với cái gì?', ['🔒', '🍎']], ['Bàn chải đi với cái gì?', ['🦷 Kem đánh răng', '👟 Giày']], ['Con gà con đi với ai?', ['🐔 Gà mẹ', '🐄 Bò mẹ']], ['Tất đi với cái gì?', ['👟', '🧢']], ['Bút chì đi với cái gì?', ['📒 Quyển vở', '🍳 Cái chảo']], ['Cái gối đi với cái gì?', ['🛏️', '🚲']]]),
  robot: () => { const D = [['⬆️', 'lên trên', '🍎'], ['⬇️', 'xuống dưới', '🍌'], ['⬅️', 'sang trái', '⭐'], ['➡️', 'sang phải', '🎈']], x = pick(D), y = pick(D.filter(z => z !== x));
    return Object.assign({ t: `Rô-bốt 🤖 đi theo mũi tên ${x[0]} sẽ đến đâu?`, big: `<div style="font-size:30px;line-height:1.3;display:grid;grid-template-columns:repeat(3,44px);justify-content:center;text-align:center"><span></span><span>🍎</span><span></span><span>⭐</span><span>🤖</span><span>🎈</span><span></span><span>🍌</span><span></span></div><div style="font-size:52px">${x[0]}</div>`, say: 'Rô bốt đi ' + x[1] + ' sẽ đến đâu', sayAns: 'Đi ' + x[1] }, t2(x[2], y[2])); },
  /* Tiếng Anh cho bé */
  en: [['🔴', 'red'], ['🔵', 'blue'], ['🟡', 'yellow'], ['🟢', 'green'], ['🐶', 'dog'], ['🐱', 'cat'], ['🐟', 'fish'], ['🐦', 'bird'], ['🐘', 'elephant'], ['🍎', 'apple'], ['🍌', 'banana'], ['🥚', 'egg'], ['🚗', 'car'], ['⚽', 'ball'], ['📖', 'book'], ['☀️', 'sun'], ['👀', 'eyes'], ['👃', 'nose'], ['✋', 'hand'], ['🦶', 'foot']],
  so: [['1️⃣', 'one'], ['2️⃣', 'two'], ['3️⃣', 'three'], ['4️⃣', 'four'], ['5️⃣', 'five']],
  /* Âm nhạc */
  nhaccu: bank2([['Cái trống đâu?', ['🥁', '🎺']], ['Cây đàn ghi-ta đâu?', ['🎸', '🥁']], ['Đàn piano đâu?', ['🎹', '🎻']], ['Cái kèn đâu?', ['🎺', '🎹']], ['Đàn vi-ô-lông đâu?', ['🎻', '🎸']], ['Cái gì để hát vào cho to?', ['🎤', '🥄']]]),
  baihat: bank2([['Bài “Cả nhà thương nhau” hát về ai?', ['👨‍👩‍👧 Bố, mẹ và con', '🚗 Ô tô']], ['Bài “Con cò bé bé” hát về con gì?', ['🦢 Con cò', '🐟 Con cá']], ['Bài “Một con vịt” hát về con gì?', ['🦆 Con vịt', '🐘 Con voi']], ['Bài “Chú ếch con” hát về con gì?', ['🐸 Con ếch', '🐱 Con mèo']], ['Bài “Đàn gà con” hát về con gì?', ['🐤 Gà con', '🐄 Con bò']], ['Khi nghe nhạc vui, bé làm gì?', ['💃 Vỗ tay, nhún nhảy', '😴 Đi ngủ']]]),
  caothap: () => { const hi = rnd(2), a = hi ? 'C4' : 'C5', b = hi ? 'C5' : 'C4';
    return { t: '🔊 Nghe 2 tiếng đàn: tiếng sau CAO hay THẤP?', big: `<button class="btn o pnr" data-seq="${a},${b}" data-rep="1">🔊 Nghe lại</button>`, o: ['🐦 Cao (chim hót)', '🐻 Thấp (gấu đi)'], a: hi ? 0 : 1, say: 'Bé nghe nhé' }; },
  demtieng: () => { const n = 1 + rnd(3), w = n === 3 ? 2 : n + 1, s = Array(n).fill('G4').join(',');
    return Object.assign({ t: '🔊 Bé đếm: đàn kêu mấy tiếng?', big: `<button class="btn o pnr" data-seq="${s}" data-rep="1">🔊 Nghe lại</button>`, say: 'Bé đếm xem đàn kêu mấy tiếng' }, t2('🎵'.repeat(n), '🎵'.repeat(w))); },
  nhanhcham: () => { const f = rnd(2);
    return { t: '🔊 Nghe nhạc: NHANH hay CHẬM?', big: `<button class="btn o pnr" data-tempo="${f ? 220 : 55}">🔊 Nghe lại</button>`, o: ['🐇 Nhanh', '🐢 Chậm'], a: f ? 0 : 1, say: 'Nghe xem nhạc nhanh hay chậm' }; },
  /* Hội họa */
  phamau: bank2([['Đỏ 🔴 + Vàng 🟡 thành màu gì?', [sw('#f97316') + ' Cam', sw('#7c3aed') + ' Tím']], ['Xanh dương 🔵 + Vàng 🟡 thành màu gì?', [sw('#16a34a') + ' Xanh lá', sw('#f97316') + ' Cam']], ['Đỏ 🔴 + Xanh dương 🔵 thành màu gì?', [sw('#7c3aed') + ' Tím', sw('#16a34a') + ' Xanh lá']], ['Trắng ⚪ + Đỏ 🔴 thành màu gì?', [sw('#f9a8d4') + ' Hồng', sw('#1e3a8a') + ' Xanh đậm']]]),
  tomau: bank2([['Tô quả chuối 🍌 màu gì?', [sw('#facc15'), sw('#2563eb')]], ['Tô lá cây 🍃 màu gì?', [sw('#16a34a'), sw('#ec4899')]], ['Tô bầu trời ☁️ màu gì?', [sw('#38bdf8'), sw('#78350f')]], ['Tô quả cà chua 🍅 màu gì?', [sw('#dc2626'), sw('#7c3aed')]], ['Tô củ cà rốt 🥕 màu gì?', [sw('#f97316'), sw('#2563eb')]], ['Tô con quạ 🐦‍⬛ màu gì?', [sw('#111827'), sw('#facc15')]]]),
  net: bank2([['Nét nào THẲNG?', ['<span class="lt">│</span>', '<span class="lt">〰</span>']], ['Nét nào CONG?', ['<span class="lt">◠</span>', '<span class="lt">—</span>']], ['Nét nào TRÒN?', ['<span class="lt">◯</span>', '<span class="lt">△</span>']], ['Nét nào ZÍC ZẮC?', ['<span class="lt">⋀⋀⋀</span>', '<span class="lt">○</span>']]]),
  dungcu: bank2([['Bé vẽ bằng gì?', ['🖍️ Bút sáp', '🍴 Cái nĩa']], ['Bé tô màu nước bằng gì?', ['🖌️ Cọ vẽ', '🔨 Cái búa']], ['Bé cắt giấy bằng gì (có người lớn)?', ['✂️ Kéo an toàn', '🥄 Cái thìa']], ['Bé nặn bằng gì?', ['🟠 Đất nặn', '🥛 Sữa']], ['Bé dán hình bằng gì?', ['🧴 Hồ dán', '💧 Nước']], ['Vẽ xong bé làm gì?', ['🧺 Cất bút gọn gàng', '🗑️ Vứt bút lung tung']]]),
  /* Thể chất & dinh dưỡng */
  dd: bank2([['Món nào tốt cho bé?', ['🥦 Rau xanh', '🍭 Kẹo mút']], ['Bé uống gì cho khỏe?', ['🥛 Sữa', '🥤 Nước ngọt có ga']], ['Món nào giúp bé cao lớn?', ['🐟 Cá', '🍟 Khoai chiên']], ['Bé nên ăn gì tráng miệng?', ['🍉 Hoa quả', '🍰 Nhiều bánh ngọt']], ['Khát nước bé uống gì?', ['💧 Nước lọc', '🧃 Nước có ga']], ['Ăn xong bé làm gì?', ['🪥 Súc miệng, đánh răng', '🏃 Chạy nhảy ngay']]]),
  vandong: bank2([['Con gì nhảy lò cò như bé tập?', ['🐸 Con ếch', '🐌 Con ốc']], ['Bé tập ném bóng bằng gì?', ['✋ Tay', '👂 Tai']], ['Bé đá bóng bằng gì?', ['🦶 Chân', '👃 Mũi']], ['Bò bằng 4 chân như con gì?', ['🐢 Con rùa', '🐦 Con chim']], ['Đi trên vạch thẳng bé cần…', ['🧘 Giữ thăng bằng', '🙈 Nhắm mắt']], ['Tập thể dục xong bé thấy…', ['💪 Khỏe mạnh', '🤒 Ốm']]])
};
const enPic = L => () => { const x = pick(L), y = pick(L.filter(z => z !== x)), o = shuf([x, y]);
  return { t: `Listen · Nghe và chọn: “${x[1]}”`, say: x[1], lang: 'en', o: o.map(z => `<span style="font-size:52px">${z[0]}</span>`), a: o.indexOf(x) }; };
const enWord = L => () => { const x = pick(L), y = pick(L.filter(z => z !== x)), o = shuf([x, y]);
  return { t: 'What is this? · Đây là gì?', big: `<div style="font-size:84px">${x[0]}</div>`, say: x[1], lang: 'en', sayAns: 'en', o: o.map(z => `<span class="lt">${z[1]}</span>`), a: o.indexOf(x) }; };
const EN_C = M4.en.slice(0, 4), EN_A = M4.en.slice(4, 9), EN_F = M4.en.slice(9, 16), EN_B = M4.en.slice(16);
SUBJ.push(
  { id: 'm4_stem', mn3: 1, mn: 1, name: 'STEM cho bé', ic: '🧪', col: '#0891b2', units: [['#1', 'Khoa học · Công nghệ · Kỹ thuật · Toán'],
    ['m4s0', 'Nam châm kỳ diệu', M4.namcham, '🧲'], ['m4s1', 'Thí nghiệm nhỏ: tan, bóng, lăn', M4.bien, '🧊'], ['m4s2', 'Phân loại: cái nào khác nhóm?', M4.nhom, '🧩'], ['m4s3', 'Ghép đôi đồ vật', M4.ghep, '🔑'], ['m4s4', 'Lập trình rô-bốt: mũi tên', M4.robot, '🤖']] },
  { id: 'm4_en', mn3: 1, mn: 1, name: 'Tiếng Anh cho bé', ic: '🇬🇧', col: '#dc2626', units: [['#1', 'Nghe – nói từ đơn giản (làm quen ngoại ngữ)'],
    ['m4e0', 'Colors · Màu sắc', enPic(EN_C), '🎨'], ['m4e1', 'Animals · Con vật', enPic(EN_A), '🐶'], ['m4e2', 'Food & toys · Đồ ăn, đồ chơi', enPic(EN_F), '🍎'], ['m4e3', 'My body · Cơ thể', enPic(EN_B), '👀'], ['m4e4', 'Numbers 1–5 · Số đếm', enPic(M4.so), '5️⃣'], ['m4e5', 'Listen & choose · Nghe chọn hình (ôn tập)', enPic(M4.en.slice(4, 16)), '🎧']] },
  { id: 'm4_nhac', mn3: 1, mn: 1, name: 'Âm nhạc', ic: '🎵', col: '#db2777', units: [['#1', 'Giáo dục âm nhạc – phát triển thẩm mỹ'],
    ['m4m0', 'Nhạc cụ quanh bé', M4.nhaccu, '🥁'], ['m4m1', 'Bài hát thiếu nhi', M4.baihat, '🎤'], ['m4m2', 'Tiếng cao – tiếng thấp', M4.caothap, '🐦'], ['m4m3', 'Đếm tiếng đàn', M4.demtieng, '🎹'], ['m4m4', 'Nhạc nhanh – nhạc chậm', M4.nhanhcham, '🐇']] },
  { id: 'm4_ve', mn3: 1, mn: 1, name: 'Hội họa – Tạo hình', ic: '🎨', col: '#ca8a04', units: [['#1', 'Tạo hình – phát triển thẩm mỹ, vận động tinh'],
    ['m4v0', 'Pha màu kỳ diệu', M4.phamau, '🖌️'], ['m4v1', 'Tô màu cho đúng', M4.tomau, '🍌'], ['m4v2', 'Nét thẳng, cong, tròn', M4.net, '✏️'], ['m4v3', 'Dụng cụ vẽ – nặn – cắt dán', M4.dungcu, '🖍️']] },
  { id: 'm4_tc', mn3: 1, mn: 1, name: 'Thể chất & dinh dưỡng', ic: '🤸', col: '#059669', units: [['#1', 'Phát triển thể chất – dinh dưỡng – sức khỏe'],
    ['m4t0', 'Ăn uống lành mạnh', M4.dd, '🥦'], ['m4t1', 'Bé vận động', M4.vandong, '🤸']] }
);
buildUnits();
Object.assign(SRC, { m4_stem: 'Mầm non – phát triển nhận thức, khám phá khoa học, giáo dục STEM.',
  m4_en: 'Cho trẻ mẫu giáo làm quen với tiếng Anh (Thông tư 50/2020/TT-BGDĐT): từ đơn giản về màu, con vật, đồ vật, cơ thể, số đếm.',
  m4_nhac: 'Mầm non – phát triển thẩm mỹ: nghe, nhận biết âm thanh cao thấp, nhanh chậm, nhạc cụ, bài hát thiếu nhi.',
  m4_ve: 'Mầm non – phát triển thẩm mỹ: hoạt động tạo hình (màu sắc, nét vẽ, dụng cụ).', m4_tc: 'Mầm non – phát triển thể chất: dinh dưỡng, sức khỏe, vận động.' });
/* Nghe nhanh – chậm */
new MutationObserver(() => { const b = $('#play'); if (!b) return; b.querySelectorAll('[data-tempo]:not([data-done])').forEach(e => { e.dataset.done = 1;
  const go = () => pnSeq(['C4', 'E4', 'G4', 'E4', 'C4', 'E4', 'G4', 'C5'].map(n => [n, 1]), +e.dataset.tempo); setTimeout(go, 350); e.onclick = go; }); })
  .observe(document.body, { childList: true, subtree: true });
