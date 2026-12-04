/* GIỜ HỌC 2.8 — Thêm dữ liệu: Nâng cao, Trải nghiệm, Ngoại khóa, Trò chơi, Truyện; Xóa kết quả học cũ (bấm 2 lần) */
'use strict';

/* ============ 🗑 XÓA KẾT QUẢ HỌC CŨ ============ */
const _learnRows = learnRows;
learnRows = function () { return _learnRows().filter(x => { const at = String(x.at || ''); return at >= LS.get('lclr_' + x.studentId, '') && at >= (LS.get('lclrU_' + x.studentId, {})[x.unit] || ''); }); };
function dblTap(btn, label, fn) {   // bấm lần 1: hỏi lại · bấm lần 2 trong 4 giây: thực hiện
  let armed = 0;
  btn.onclick = () => { if (Date.now() - armed < 4000) { armed = 0; btn.classList.remove('dbl'); btn.textContent = label; return fn(); }
    armed = Date.now(); btn.classList.add('dbl'); btn.textContent = '⚠ Bấm lần nữa để xóa'; buzz(30);
    setTimeout(() => { if (armed && Date.now() - armed >= 4000) { armed = 0; btn.classList.remove('dbl'); btn.textContent = label; } }, 4100); };
}
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { } };
function clearLearnForm() {
  const L = stuL(); let sid = L.length === 1 ? L[0].id : '', age = '30';
  const draw = el => {
    el.querySelector('#cS').innerHTML = [{ id: '', name: 'Tất cả' }, ...L].map(s => `<button class="${sid === s.id ? 'on' : ''}" data-s="${s.id}">${h(s.name)}</button>`).join('');
    el.querySelector('#cA').innerHTML = [['7', 'Cũ hơn 7 ngày'], ['30', 'Cũ hơn 30 ngày'], ['0', 'Toàn bộ']].map(a => `<button class="${age === a[0] ? 'on' : ''}" data-a="${a[0]}">${a[1]}</button>`).join('');
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { sid = b.dataset.s; draw(el); });
    el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { age = b.dataset.a; draw(el); });
  };
  modal(`${head('🗑 Xóa kết quả học cũ')}<p class="mu">Xóa sao, điểm, lịch sử bài học để bé học lại từ đầu. Kỉ lục trò chơi và truyện đã đọc cũng được xóa khi chọn "Toàn bộ".</p>
    <label>Học sinh</label><div class="qk" id="cS"></div><label>Phạm vi</label><div class="qk" id="cA"></div><div style="height:12px"></div>
    <button class="btn o w" id="cGo" style="color:var(--er)">🗑 Xóa</button>`, el => {
    draw(el);
    dblTap(el.querySelector('#cGo'), '🗑 Xóa', async () => {
      const d = new Date(); if (+age) d.setDate(d.getDate() - +age); const before = +age ? ymd(d) : new Date(Date.now() + 864e5).toISOString(), ids = sid ? [sid] : L.map(s => s.id);
      ids.forEach(i => LS.set('lclr_' + i, before > LS.get('lclr_' + i, '') ? before : LS.get('lclr_' + i, '')));
      LS.set('learnPend', LS.get('learnPend', []).filter(x => !ids.includes(x.studentId) || String(x.at) >= before));
      if (!+age) ids.forEach(i => { GAMES.forEach(g => LS.set('gBest_' + i + '_' + g[0], null)); LS.set('stRead_' + i, {}); });
      try { await api('deleteLearn', { studentId: sid, before }); } catch (e) { }   // máy chủ cũ chưa có lệnh này: vẫn ẩn trên máy
      closeModal(); toast('✅ Đã xóa kết quả học cũ', 'ok'); render();
    });
  });
}

/* ============ 🚀 NÂNG CAO thêm ============ */
Object.assign(NC, {
  donghong: bankQ([['Kim ngắn chỉ số 3, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?', ['3 giờ', '12 giờ', '3 giờ rưỡi', '9 giờ']], ['Kim ngắn chỉ số 7, kim dài chỉ số 12 là…', ['7 giờ', '12 giờ', '6 giờ', '8 giờ']],
    ['Em đi học lúc 7 giờ, học 2 tiếng. Em học xong lúc mấy giờ?', ['9 giờ', '5 giờ', '8 giờ', '10 giờ']], ['Một ngày có bao nhiêu giờ?', ['24 giờ', '12 giờ', '10 giờ', '60 giờ']],
    ['Một tuần lễ có mấy ngày?', ['7 ngày', '5 ngày', '10 ngày', '30 ngày']], ['Hôm qua là thứ Hai thì hôm nay là…', ['Thứ Ba', 'Chủ nhật', 'Thứ Tư', 'Thứ Hai']]]),
  tinhnhanh: () => { const a = 1 + rnd(9), b = 10 - a, c = 1 + rnd(9), L = shuf([a, c, b]);
    return Object.assign({ t: 'Tính nhanh (tìm 2 số cộng lại được 10)', big: `<span class="lt">${L.join(' + ')} = ?</span>`, say: L.join(' cộng ') + ' bằng mấy?' }, numOpts(20 - 10 + c, 0, 30)); },
  demhinh: bankQ([['Một hình vuông có mấy cạnh?', ['4 cạnh', '3 cạnh', '5 cạnh', '6 cạnh']], ['Hình tam giác có mấy góc?', ['3 góc', '4 góc', '2 góc', '5 góc']],
    ['Khối lập phương (như con xúc xắc) có mấy mặt?', ['6 mặt', '4 mặt', '8 mặt', '3 mặt']], ['Kẻ 1 đường chéo hình vuông được mấy hình tam giác?', ['2 hình', '1 hình', '3 hình', '4 hình']],
    ['Gấp đôi tờ giấy hình chữ nhật theo chiều dài, mở ra được mấy phần bằng nhau?', ['2 phần', '3 phần', '4 phần', '1 phần']], ['Đồng hồ treo tường thường có hình gì?', ['Hình tròn', 'Hình tam giác', 'Hình sao', 'Hình thoi']]]),
  thutu: bankQ([['An cao hơn Bình, Bình cao hơn Chi. Ai thấp nhất?', ['Chi', 'An', 'Bình', 'Bằng nhau']], ['Lan đứng trước Mai, Mai đứng trước Hoa. Ai đứng đầu hàng?', ['Lan', 'Mai', 'Hoa', 'Không biết']],
    ['Nhà có 5 bạn xếp hàng. Bạn Nam đứng giữa. Nam đứng thứ mấy?', ['Thứ 3', 'Thứ 2', 'Thứ 4', 'Thứ 5']], ['Em có 2 anh trai và 1 chị gái. Nhà em có mấy anh chị em (kể cả em)?', ['4', '3', '2', '5']],
    ['Mẹ mua 1 chục quả trứng. 1 chục là bao nhiêu?', ['10', '12', '100', '5']], ['Số nào vừa lớn hơn 7 vừa bé hơn 9?', ['8', '6', '10', '7']]]),
  docHieu: bankQ([['“Sáng nay, Minh dậy sớm tưới cây rồi đi học.” Minh làm gì trước khi đi học?', ['Tưới cây', 'Đá bóng', 'Xem ti vi', 'Ngủ tiếp']],
    ['“Chú mèo nhà em lông trắng như bông, hay nằm sưởi nắng.” Lông mèo màu gì?', ['Trắng', 'Đen', 'Vàng', 'Xám']],
    ['“Mùa hè, hoa phượng nở đỏ rực sân trường.” Hoa phượng nở vào mùa nào?', ['Mùa hè', 'Mùa xuân', 'Mùa thu', 'Mùa đông']],
    ['“Bà kể chuyện, cả nhà ngồi nghe say sưa.” Ai kể chuyện?', ['Bà', 'Mẹ', 'Bố', 'Em']],
    ['“Đàn vịt bơi lội tung tăng dưới ao.” Đàn vịt ở đâu?', ['Dưới ao', 'Trên cây', 'Trong nhà', 'Trên trời']]]),
  caudo: bankQ([['Con gì có cái vòi dài, tai to như cái quạt?', ['🐘 Con voi', '🐷 Con lợn', '🐮 Con bò', '🐴 Con ngựa']], ['Quả gì vỏ xanh, ruột đỏ, hạt đen, ăn mát lành?', ['🍉 Dưa hấu', '🍊 Quả cam', '🍌 Quả chuối', '🥥 Quả dừa']],
    ['Cái gì càng lau càng ướt?', ['Cái khăn lau', 'Cái bàn', 'Quyển vở', 'Cái ghế']], ['Con gì sáng sớm gáy “ò ó o” đánh thức mọi người?', ['🐓 Gà trống', '🐱 Con mèo', '🐶 Con chó', '🦆 Con vịt']],
    ['Cái gì có mặt mà không có miệng, có kim mà không khâu?', ['⏰ Đồng hồ', '🪡 Cái kim', '🪞 Cái gương', '📺 Ti vi']], ['Con gì mang nhà trên lưng, đi chậm rì rì?', ['🐌 Con ốc sên', '🐢 Con thỏ', '🦀 Con cua', '🐟 Con cá']]])
});
(function () {
  const nc = SUBJ.find(s => s.id === 'nc'), i = nc.units.findIndex(u => u[0] === '#2');
  nc.units.splice(i, 0, ['nc11', 'Xem giờ, ngày trong tuần', NC.donghong, '⏰'], ['nc12', 'Tính nhanh tròn chục', NC.tinhnhanh, '⚡'], ['nc13', 'Hình học vui', NC.demhinh, '🔷'], ['nc14', 'Suy luận, thứ tự', NC.thutu, '🧩']);
  nc.units.push(['nc15', 'Đọc hiểu câu văn', NC.docHieu, '📖'], ['nc16', 'Câu đố vui', NC.caudo, '🤔']);

  /* Trải nghiệm thêm chủ đề */
  const KN2 = {
    'Phòng cháy, đuối nước': [['Thấy cháy, em phải…', ['🏃 Chạy ra ngoài, gọi người lớn, gọi 114', '🙈 Trốn vào gầm giường', '💧 Tự dập lửa to', '📱 Quay phim']], ['Khi có khói nhiều, em nên…', ['🧎 Cúi thấp, che mũi bằng khăn ướt', '🧍 Đứng thẳng', '🛗 Đi thang máy', '🔒 Đóng cửa ở trong']],
      ['Đi bơi, em cần…', ['👨‍👩‍👧 Có người lớn trông và mặc áo phao', '🏊 Bơi một mình', '🌊 Ra chỗ nước sâu', '🍔 Ăn no rồi bơi ngay']], ['Bạn bị đuối nước, em nên…', ['📢 Hô to gọi người lớn, ném phao/gậy', '🏊 Nhảy xuống cứu', '🙈 Bỏ chạy', '📱 Chụp ảnh']]],
    'Tiết kiệm và bảo vệ môi trường': [['Ra khỏi phòng, em nên…', ['💡 Tắt đèn, tắt quạt', 'Bật hết đèn', 'Mở ti vi', 'Mở vòi nước']], ['Đánh răng xong, em…', ['🚰 Khóa vòi nước', 'Để nước chảy', 'Mở vòi to hơn', 'Đi ra ngay']],
      ['Vỏ chai nhựa nên bỏ vào…', ['♻️ Thùng rác tái chế', 'Ao hồ', 'Gầm giường', 'Lề đường']], ['Việc làm nào bảo vệ cây xanh?', ['🌱 Tưới cây, không bẻ cành', 'Bẻ cành chơi', 'Khắc tên lên cây', 'Nhổ cây non']]],
    'Ngày lễ, Tết của em': [['Tết Nguyên đán, trẻ em thường được…', ['🧧 Mừng tuổi (lì xì)', '🎃 Hóa trang ma', '🎄 Trang trí cây thông', '🥚 Tìm trứng']], ['Tết Trung thu có bánh gì?', ['🥮 Bánh trung thu', '🎂 Bánh kem', '🍞 Bánh mì', '🍩 Bánh rán']],
      ['Ngày 20 tháng 11 là ngày gì?', ['👩‍🏫 Ngày Nhà giáo Việt Nam', 'Ngày Tết', 'Ngày Quốc tế Thiếu nhi', 'Ngày Trung thu']], ['Ngày 1 tháng 6 là ngày…', ['🎈 Quốc tế Thiếu nhi', 'Nhà giáo Việt Nam', 'Tết Nguyên đán', 'Phụ nữ Việt Nam']]]
  };
  const kn = SUBJ.find(s => s.id === 'kn'); Object.keys(KN2).forEach((k, i) => kn.units.push(['kn' + (4 + i), k, bankQ(KN2[k]), ['🔥', '♻️', '🎉'][i]]));

  /* Ngoại khóa */
  const NK = {
    'Thể thao, vận động': [['Trước khi chạy nhảy, em cần…', ['🤸 Khởi động tay chân', '🍰 Ăn thật no', '😴 Ngủ một giấc', '📱 Chơi điện thoại']], ['Môn thể thao nào dùng quả bóng và chân?', ['⚽ Bóng đá', '🏸 Cầu lông', '🏊 Bơi lội', '🥋 Võ']],
      ['Tập thể dục mỗi ngày giúp em…', ['💪 Khỏe mạnh', '😷 Hay ốm', '😴 Buồn ngủ', '😟 Mệt mỏi']], ['Chơi xong, mồ hôi nhiều, em nên…', ['🥤 Uống nước từ từ, nghỉ ngơi', '🧊 Uống nước đá ngay', '🚿 Tắm nước lạnh ngay', '🏃 Chạy tiếp']]],
    'Khám phá khoa học': [['Thả vào chậu nước, vật nào nổi?', ['🍂 Chiếc lá', '🪨 Hòn đá', '🔑 Chìa khóa', '🥄 Cái thìa sắt']], ['Nam châm hút được vật nào?', ['📎 Cái kẹp giấy sắt', '📄 Tờ giấy', '🧸 Gấu bông', '🍃 Chiếc lá']],
      ['Nước để trong tủ đá sẽ thành…', ['🧊 Đá', '☁️ Mây', '🔥 Lửa', '🧂 Muối']], ['Cây cần gì để lớn?', ['☀️ Ánh sáng, nước, không khí', '🍬 Kẹo', '📺 Ti vi', '🧸 Đồ chơi']], ['Cầu vồng thường xuất hiện khi…', ['🌦 Vừa mưa vừa nắng', 'Ban đêm', 'Trời rất lạnh', 'Có bão']]],
    'Đất nước Việt Nam': [['Quốc kỳ Việt Nam là…', ['🇻🇳 Cờ đỏ sao vàng', 'Cờ xanh sao trắng', 'Cờ vàng sao đỏ', 'Cờ trắng']], ['Thủ đô của Việt Nam là…', ['Hà Nội', 'Thành phố Hồ Chí Minh', 'Đà Nẵng', 'Huế']],
      ['Vị lãnh tụ được thiếu nhi gọi là “Bác” là…', ['Bác Hồ', 'Bác sĩ', 'Bác nông dân', 'Bác bảo vệ']], ['Hoa nào thường gắn với Tết miền Bắc?', ['🌸 Hoa đào', '🌻 Hoa hướng dương', '🌹 Hoa hồng', '🌷 Hoa tulip']]],
    'Thế giới động vật': [['Con vật nào sống dưới nước?', ['🐟 Con cá', '🐔 Con gà', '🐶 Con chó', '🐒 Con khỉ']], ['Con vật nào biết bay?', ['🐦 Con chim', '🐷 Con lợn', '🐄 Con bò', '🐊 Con cá sấu']],
      ['Con gì cho ta sữa để uống?', ['🐄 Con bò', '🐔 Con gà', '🐟 Con cá', '🐸 Con ếch']], ['Con vật nào được gọi là chúa sơn lâm?', ['🐯 Con hổ', '🐰 Con thỏ', '🐱 Con mèo', '🦆 Con vịt']], ['Con gì nhả tơ?', ['🐛 Con tằm', '🐜 Con kiến', '🐝 Con ong', '🦋 Con bướm']]]
  };
  SUBJ.push({ id: 'nk', name: 'Ngoại khóa', ic: '⚽', col: '#16a34a', units: [['#1', 'Hoạt động ngoại khóa · khám phá'], ...Object.keys(NK).map((k, i) => ['nk' + (i + 1), k, bankQ(NK[k]), ['⚽', '🔬', '🇻🇳', '🦁'][i]])] });
  buildUnits();
})();

/* ============ 🎮 Trò chơi thêm ============ */
GAMES.push(['count', '🔢', 'Đếm nhanh', 'Có bao nhiêu hình?'], ['listen', '👂', 'Nghe và chọn', 'Nghe cô đọc, chọn hình đúng'], ['big', '⚖️', 'Số nào lớn hơn', 'Chọn thật nhanh trong 45 giây']);
function gCount() {
  let r = 0, ok = 0; const N = 8, max = [3, 10, 20, 20][gLv()], EM = ['🍎', '⭐', '🐟', '🌸', '🎈', '🐞', '🍓', '🚗'];
  const show = el => { if (r >= N) return gEnd('count', ok, (a, b) => a > b, `Đếm đúng ${ok}/${N} lần`);
    const n = max <= 3 ? 1 + rnd(3) : 3 + rnd(max - 2), e = pick(EM), q = max <= 3 ? (o => ({ o, a: o.indexOf(String(n)) }))(['1', '2', '3']) : numOpts(n, 1, max);
    el.querySelector('#cg').innerHTML = `<div class="cnt">${e.repeat(n)}</div><div class="popts">${q.o.map((x, i) => `<button data-o="${i}">${x}</button>`).join('')}</div><p class="mu c">Câu ${r + 1}/${N}</p>`;
    el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const y = +b.dataset.o === q.a; beep(y); if (y) ok++; else b.classList.add('no'); r++; setTimeout(() => show(el), y ? 300 : 700); });
  };
  gOpen('🔢 Đếm nhanh', '<div id="cg"></div>', el => { say('Có bao nhiêu hình?'); show(el); });
}
function gListen() {
  let r = 0, ok = 0; const N = 8, W = [...WORDS1, ...WORDS2];
  const show = el => { if (r >= N) return gEnd('listen', ok, (a, b) => a > b, `Nghe đúng ${ok}/${N} từ`);
    const w = pick(W), o = shuf([w, ...shuf(W.filter(x => x[1] !== w[1])).slice(0, gLv() ? 3 : 1)]); say(w[0]);
    el.querySelector('#lg').innerHTML = `<p class="c"><button class="btn o" id="lS">🔊 Nghe lại</button></p><div class="odd s4">${o.map(x => `<button data-w="${x[0]}">${x[1]}</button>`).join('')}</div><p class="mu c">Câu ${r + 1}/${N}</p>`;
    el.querySelector('#lS').onclick = () => say(w[0]);
    el.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const y = b.dataset.w === w[0]; beep(y); if (y) ok++; else b.classList.add('no'); r++; setTimeout(() => show(el), y ? 400 : 900); });
  };
  gOpen('👂 Nghe và chọn', '<div id="lg"></div>', el => show(el));
}
function gBig() {
  let score = 0; const max = [10, 20, 1000, 100000][gLv()];
  const next = el => { let a = rnd(max + 1), b = rnd(max + 1); while (b === a) b = rnd(max + 1);
    el.querySelector('#bg').innerHTML = `<div class="popts">${[a, b].map(x => `<button data-n="${x}" style="font-size:40px;padding:26px 0">${x}</button>`).join('')}</div>`;
    el.querySelectorAll('[data-n]').forEach(x => x.onclick = () => { if (+x.dataset.n === Math.max(a, b)) { score++; beep(true); } else beep(false); el.querySelector('#bs').textContent = '⭐ ' + score; next(el); }); };
  gOpen('⚖️ Số nào lớn hơn', `<div class="row"><b id="bs" class="f">⭐ 0</b><b id="bt">⏱ 45</b></div><p class="c">Bấm vào số <b>lớn hơn</b></p><div id="bg"></div>`, el => {
    next(el); gTimer(el, (t, id) => { const r = Math.max(0, 45 - Math.floor(t)); el.querySelector('#bt').textContent = '⏱ ' + r; if (!r) { clearInterval(id); gEnd('big', score, (a, b) => a > b, `Con chọn đúng ${score} lần`); } });
  });
}
Object.assign(GFN, { count: gCount, listen: gListen, big: gBig });

/* ============ 📖 Truyện thêm ============ */
STORIES.push(
  ['rongtien', '🐉', 'Con Rồng cháu Tiên', 'Truyền thuyết', 'Ngày xưa, Lạc Long Quân thuộc nòi rồng, sống dưới biển. Âu Cơ thuộc dòng tiên, sống trên núi cao. Hai người gặp nhau, nên duyên vợ chồng. Âu Cơ sinh ra một bọc trăm trứng, nở thành một trăm người con. Năm mươi người con theo cha xuống biển, năm mươi người con theo mẹ lên núi. Người con trưởng làm vua, lập ra nước Văn Lang. Vì thế người Việt Nam tự hào là con Rồng cháu Tiên.', 'Người Việt Nam cùng một nguồn gốc, phải thương yêu, đoàn kết.',
    [['Âu Cơ sinh ra bọc trứng có bao nhiêu trứng?', ['Một trăm', 'Mười', 'Năm mươi', 'Một nghìn']], ['Lạc Long Quân thuộc nòi gì?', ['Nòi rồng', 'Nòi tiên', 'Nòi hổ', 'Nòi chim']]]],
  ['hoguom', '🗡️', 'Sự tích Hồ Gươm', 'Truyền thuyết', 'Ngày xưa, giặc Minh sang xâm lược nước ta. Lê Lợi dựng cờ khởi nghĩa ở Lam Sơn. Đức Long Quân cho nghĩa quân mượn một thanh gươm thần. Có gươm thần, nghĩa quân đánh đâu thắng đó, đuổi sạch giặc ra khỏi bờ cõi. Một hôm, vua Lê Lợi đi thuyền trên hồ. Rùa Vàng nổi lên đòi lại gươm thần. Vua trao gươm, Rùa ngậm gươm lặn xuống nước. Từ đó hồ được gọi là Hồ Gươm, hay hồ Hoàn Kiếm.', 'Ca ngợi chiến thắng chống giặc và mong muốn hòa bình của dân tộc.',
    [['Ai đòi lại gươm thần?', ['Rùa Vàng', 'Cá chép', 'Rồng xanh', 'Chim hạc']], ['Hồ Gươm còn có tên là gì?', ['Hồ Hoàn Kiếm', 'Hồ Tây', 'Hồ Ba Bể', 'Hồ Núi Cốc']]]],
  ['coc', '🐸', 'Cóc kiện Trời', 'Cổ tích', 'Ngày xưa, trời hạn hán rất lâu, ruộng đồng nứt nẻ, cây cỏ héo khô. Cóc quyết lên thiên đình kiện Trời. Dọc đường, Cua, Gấu, Cọp, Ong và Cáo cùng xin đi theo. Cóc bày mưu cho từng bạn nấp ở chỗ khác nhau. Lên tới nơi, Cóc đánh trống ầm ĩ. Trời sai quân ra bắt, nhưng các bạn của Cóc đánh lui hết. Trời đành mời Cóc vào và hứa làm mưa ngay. Từ đó, hễ Cóc nghiến răng là trời đổ mưa.', 'Đoàn kết và dũng cảm thì việc khó mấy cũng làm được.',
    [['Vì sao Cóc lên kiện Trời?', ['Vì trời hạn hán lâu', 'Vì Cóc buồn', 'Vì trời lạnh', 'Vì Cóc đói']], ['Nhờ đâu Cóc thắng?', ['Nhờ các bạn đoàn kết giúp sức', 'Nhờ Cóc to khỏe', 'Nhờ Trời thương', 'Nhờ may mắn']]]],
  ['heo', '🐷', 'Ba chú heo con', 'Truyện thiếu nhi', 'Ba chú heo con rời nhà mẹ, mỗi chú tự làm một ngôi nhà. Chú út làm nhà bằng rơm cho nhanh. Chú thứ hai làm nhà bằng gỗ. Chú cả chăm chỉ xây nhà bằng gạch, mất nhiều công sức. Sói đến thổi bay nhà rơm, rồi xô đổ nhà gỗ. Hai chú em chạy sang nhà anh cả. Sói thổi mãi, húc mãi mà nhà gạch vẫn vững chắc. Sói đành bỏ đi, ba anh em an toàn.', 'Làm việc gì cũng cần cẩn thận, chăm chỉ, đừng làm qua loa.',
    [['Ngôi nhà nào vững chắc nhất?', ['Nhà gạch', 'Nhà rơm', 'Nhà gỗ', 'Nhà lá']], ['Vì sao ba chú heo được an toàn?', ['Nhờ ngôi nhà gạch của anh cả', 'Vì Sói ngủ quên', 'Vì mẹ đến cứu', 'Vì chạy vào rừng']]]],
  ['vit', '🦢', 'Chú vịt xấu xí', 'Truyện thiếu nhi', 'Trong đàn vịt có một chú vịt con lông xám, to xác, trông khác hẳn các anh chị. Ai cũng chê chú xấu xí, nên chú buồn bã bỏ đi. Chú lang thang qua mùa đông giá lạnh, chịu bao vất vả. Mùa xuân đến, chú nhìn xuống mặt hồ. Chú ngạc nhiên thấy mình đã thành một chú thiên nga trắng muốt, xinh đẹp. Đàn thiên nga vui vẻ đón chú về.', 'Không nên chê bai người khác vì vẻ bề ngoài. Ai cũng có điểm đẹp riêng.',
    [['Cuối cùng chú vịt xấu xí trở thành con gì?', ['Thiên nga', 'Con gà', 'Con cò', 'Con công']], ['Vì sao chú bỏ đi?', ['Vì bị mọi người chê xấu', 'Vì đi chơi', 'Vì đi học', 'Vì tìm thức ăn']]]],
  ['nho', '🍇', 'Cáo và chùm nho', 'Ngụ ngôn', 'Một con cáo đói đi qua giàn nho. Những chùm nho chín mọng treo lủng lẳng trên cao. Cáo nhảy lên với, nhưng không tới. Cáo nhảy mãi, nhảy mãi, vẫn không hái được quả nào. Mệt quá, cáo bỏ đi và nói: “Nho còn xanh lắm, chua lắm, ta chẳng thèm ăn!”', 'Đừng chê bai điều mình không làm được. Hãy cố gắng hơn.',
    [['Vì sao cáo chê nho chua?', ['Vì cáo không hái được', 'Vì nho chua thật', 'Vì cáo no', 'Vì cáo không thích nho']], ['Câu chuyện khuyên em điều gì?', ['Không chê bai điều mình chưa làm được', 'Phải ăn thật nhiều nho', 'Không nên trồng nho', 'Nên nhảy cao']]]],
  ['bodua', '🥢', 'Bó đũa', 'Ngụ ngôn', 'Ngày xưa, có một người cha có mấy người con. Lớn lên, các con hay va chạm, cãi nhau. Người cha rất buồn. Ông đặt một bó đũa lên bàn, bảo các con thử bẻ. Không ai bẻ gãy được. Người cha cởi bó đũa ra, bẻ từng chiếc một cách dễ dàng. Ông nói: “Đứng riêng lẻ thì yếu, đoàn kết lại thì mạnh.” Các con hiểu ra và từ đó thương yêu nhau.', 'Anh chị em phải đoàn kết, thương yêu nhau.',
    [['Vì sao không ai bẻ được bó đũa?', ['Vì nhiều chiếc đũa bó lại rất chắc', 'Vì đũa bằng sắt', 'Vì các con yếu', 'Vì đũa quá dài']], ['Người cha muốn dạy các con điều gì?', ['Đoàn kết sẽ mạnh', 'Phải bẻ đũa', 'Không dùng đũa', 'Ăn bằng thìa']]]],
  ['nhac', '🔔', 'Đeo nhạc cho mèo', 'Ngụ ngôn', 'Họ nhà chuột rất sợ mèo. Chúng họp nhau bàn cách đối phó. Một chú chuột nghĩ ra ý hay: đeo một cái nhạc vào cổ mèo, mèo đến là nghe tiếng leng keng để chạy trốn. Cả họ chuột reo lên khen giỏi. Nhưng khi hỏi ai sẽ đi đeo nhạc cho mèo, thì con nào cũng cúi đầu, lẩn đi. Thế là cái nhạc vẫn nằm đó.', 'Nói thì dễ, làm mới khó. Hãy dũng cảm làm điều mình nói.',
    [['Họ chuột định đeo gì vào cổ mèo?', ['Cái nhạc (chuông)', 'Cái vòng', 'Sợi dây', 'Cái nơ']], ['Vì sao kế hoạch không thành?', ['Vì không ai dám đi đeo', 'Vì mèo đi vắng', 'Vì mất nhạc', 'Vì trời mưa']]]]
);

/* ============ 🧹 DỌN DỮ LIỆU LỖI: buổi quên kết thúc, buổi của lớp đã xóa ============ */
async function delSessions(ids) {
  let ok = 0;
  for (const id of ids) { const r = await api('deleteSession', { id }); if (r.ok) ok++; }
  S.data.sessions = S.data.sessions.filter(s => !ids.includes(s.id));
  toast(ok === ids.length ? `✅ Đã xóa ${ok} buổi lỗi` : `Xóa được ${ok}/${ids.length} buổi, thử lại sau`, ok === ids.length ? 'ok' : 'er');
  closeModal(); render(); try { reload(); } catch (e) { }
}
function badSessions() {
  const d = today(), cids = new Set(S.data.courses.map(c => c.id));
  return S.data.sessions.filter(s => (!s.end && s.date !== d) || (s.courseId && !cids.has(s.courseId) && !s.course));
}
function fixDataForm() {
  const B = badSessions();
  modal(`${head('🧹 Dọn dữ liệu lỗi')}${B.length ? `<p class="mu">Tìm thấy <b>${B.length}</b> buổi lỗi: quên bấm kết thúc từ hôm trước, hoặc thuộc lớp đã bị xóa.</p>
    <div class="list-a">${B.slice(0, 30).map(s => `<div><span class="f"><b>${dmy(s.date)}</b> · ${h((S.data.courses.find(c => c.id === s.courseId) || {}).name || 'Lớp đã xóa')} · ${h(SN(s.studentId))}</span><span class="mu">${s.start || ''}${s.end ? '–' + s.end : ' (chưa kết thúc)'}</span></div>`).join('')}</div>
    <div style="height:12px"></div><button class="btn o w" id="fxGo" style="color:var(--er)">🗑 Xóa ${B.length} buổi lỗi</button>`
    : '<p>✅ Không có dữ liệu lỗi. Mọi thứ đều sạch sẽ.</p><button class="btn p w" data-x>Đóng</button>'}`, el => {
    const b = el.querySelector('#fxGo'); if (b) dblTap(b, b.textContent, () => delSessions(B.map(s => s.id)));
  });
}

/* ============ ℹ NGUỒN CHƯƠNG TRÌNH (ghi rõ trong phần mềm) ============ */
const SRC_BASE = 'Khung: Chương trình giáo dục phổ thông 2018 (Thông tư 32/2018/TT-BGDĐT của Bộ GD&ĐT).';
const SRC = {
  tv: 'Thứ tự âm, vần, chủ điểm bám SGK Tiếng Việt 1 – bộ Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam).',
  toan: 'Thứ tự chủ đề bám SGK Toán 1 – bộ Kết nối tri thức với cuộc sống (NXB Giáo dục Việt Nam).',
  ta: 'Từ vựng, mẫu câu cơ bản ở mức làm quen tiếng Anh lớp 1–2 theo định hướng của Bộ GD&ĐT.',
  xh: 'Chủ đề bám SGK Tự nhiên và Xã hội 1 – bộ Kết nối tri thức với cuộc sống.',
  dd: 'Chủ đề theo SGK Đạo đức 1 – bộ Kết nối tri thức với cuộc sống. Tên chủ đề 5, 6, 7 đặt theo nội dung bài học, có thể khác tên trong sách.',
  kn: 'Theo mạch Hoạt động trải nghiệm lớp 1 (an toàn, kĩ năng, quan hệ bạn bè, ngày lễ).',
  ma: 'Theo mạch Mĩ thuật và Âm nhạc lớp 1 (màu sắc, hình dạng, nhạc cụ, âm thanh).',
  nc: 'Mức nâng cao: kiến thức lớp 1 khá giỏi và đầu lớp 2 (cộng trừ có nhớ, bảng nhân 2 và 5, toán đố hai bước, từ loại, câu).',
  nk: 'Hoạt động ngoại khóa, khám phá: thể thao, khoa học đơn giản, đất nước Việt Nam, thế giới động vật.'
};
const SRC_NOTE = 'Câu hỏi, bài tập, hình minh họa do phần mềm tự biên soạn theo các chủ đề trên, không sao chép nguyên văn sách giáo khoa. Nếu trường của con học bộ sách khác (Chân trời sáng tạo, Cánh Diều), thứ tự bài có thể khác.';
function srcInfo() {
  modal(`${head('ℹ Nguồn chương trình học')}<p><b>${SRC_BASE}</b></p><div class="list-a src">${SUBJ.map(s => `<div><span style="font-size:22px">${s.ic}</span><span class="f"><b>${h(s.name)}</b><br><span class="mu sm">${h(SRC[s.id] || 'Tự biên soạn theo nội dung lớp 1–2.')}</span></span></div>`).join('')}
    <div><span style="font-size:22px">🎮</span><span class="f"><b>Trò chơi</b><br><span class="mu sm">Tự thiết kế, luyện kiến thức lớp 1–2 (đếm, tính nhẩm, ghép chữ, quy luật).</span></span></div>
    <div><span style="font-size:22px">📖</span><span class="f"><b>Truyện</b><br><span class="mu sm">Truyện ngụ ngôn (Aesop), cổ tích và truyền thuyết Việt Nam, truyện thiếu nhi phổ biến (Andersen, dân gian Anh). Phần mềm kể lại ngắn gọn bằng lời văn riêng, không chép nguyên văn sách.</span></span></div>
    <div><span style="font-size:22px">🔊</span><span class="f"><b>Giọng đọc</b><br><span class="mu sm">Giọng đọc tiếng Việt có sẵn trên điện thoại (không phải giọng ghi âm của giáo viên).</span></span></div></div>
    <p class="mu sm">${SRC_NOTE}</p><button class="btn p w" data-x>Đã hiểu</button>`);
}
/* Gắn ghi chú nguồn: cuối tab Bài học, đầu bản đồ từng môn, đầu tab Truyện */
const _vLearnS = vLearn;
vLearn = function () { _vLearnS(); $('#v').insertAdjacentHTML('beforeend', `<p class="mu sm c srcl" id="srcL">📚 Theo Chương trình GDPT 2018 · SGK Kết nối tri thức · câu hỏi tự biên soạn — <u>Xem nguồn</u></p>`); $('#srcL').onclick = srcInfo; };
const _subjViewS = subjView;
subjView = function (id) { _subjViewS(id); const m = $('#modal .map'); if (m) { m.insertAdjacentHTML('beforebegin', `<p class="mu sm srcl" id="srcS">📚 Nguồn: ${h(SRC[id] || 'Tự biên soạn theo nội dung lớp 1–2.')} <u>Chi tiết</u></p>`); $('#srcS').onclick = srcInfo; } };
const _vStoryS = vStory;
vStory = function () { _vStoryS(); $('#v').insertAdjacentHTML('beforeend', `<p class="mu sm c srcl" id="srcT">📖 Truyện ngụ ngôn, cổ tích, truyền thuyết — phần mềm kể lại ngắn gọn bằng lời văn riêng. <u>Xem nguồn</u></p>`); $('#srcT').onclick = srcInfo; };
