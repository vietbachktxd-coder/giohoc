/* GIỜ HỌC 2.5 — Nâng cao (lớp 1 khá giỏi → lớp 2), 🎮 Trò chơi, 📖 Đọc & nghe truyện */
'use strict';

/* ============ NÂNG CAO ============ */
const NC = {
  quyluat: () => { const d = pick([1, 2, 3, 5, 10, -1, -2]), a = d > 0 ? rnd(10) : 20 + rnd(30), L = [0, 1, 2, 3].map(i => a + i * d), r = a + 4 * d;
    return Object.assign({ t: 'Số tiếp theo là số nào?', big: `<span class="lt">${L.join(', ')}, ?</span>`, say: 'Tìm quy luật rồi chọn số tiếp theo' }, numOpts(r, 0, 100)); },
  conhonho20: () => { const p = rnd(2); let a, b; if (p) { a = 5 + rnd(5); b = 10 - a + 1 + rnd(a - 1); } else { a = 11 + rnd(8); b = a % 10 + 1 + rnd(9 - a % 10); }
    const r = p ? a + b : a - b; return Object.assign({ t: 'Tính nhẩm (qua 10)', big: `<span class="lt">${a} ${p ? '+' : '−'} ${b} = ?</span>`, say: `${a} ${p ? 'cộng' : 'trừ'} ${b} bằng mấy?` }, numOpts(r, 0, 20)); },
  conhonho100: () => { const p = rnd(2); let a, b; if (p) { a = 15 + rnd(60); b = 10 - a % 10 + rnd(a % 10) + 10 * rnd(Math.max(1, 8 - Math.floor(a / 10))); if (a + b > 100) b = 100 - a; }
    else { a = 31 + rnd(68); b = a % 10 + 1 + rnd(9 - a % 10) + 10 * rnd(Math.floor(a / 10) - 1); if (b > a) b = a - 1; }
    const r = p ? a + b : a - b; return Object.assign({ t: 'Đặt tính rồi tính (có nhớ)', big: `<div class="dt"><span>${a}</span><span>${p ? '+' : '−'} ${b}</span><hr><span>?</span></div>`, say: `${a} ${p ? 'cộng' : 'trừ'} ${b} bằng mấy?` }, numOpts(r, 0, 100)); },
  nhan: () => { const k = pick([2, 5]), n = 1 + rnd(10); return Object.assign({ t: `Bảng nhân ${k}`, big: `<span class="lt">${k} × ${n} = ?</span>`, say: `${k} nhân ${n} bằng mấy?` }, numOpts(k * n, 0, 50)); },
  timx: () => { const a = rnd(10), b = rnd(10), p = rnd(3); const [q, r] = p === 0 ? [`? + ${b} = ${a + b}`, a] : p === 1 ? [`${a + b} − ? = ${a}`, b] : [`? − ${b} = ${a}`, a + b];
    return Object.assign({ t: 'Tìm số thích hợp thay cho dấu ?', big: `<span class="lt">${q}</span>`, say: 'Số nào thay cho dấu hỏi chấm?' }, numOpts(r, 0, 20)); },
  sosanhtong: () => { const a = rnd(10), b = rnd(10), c = rnd(10), d = rnd(10), l = a + b, r = c + d, s = l > r ? '>' : l < r ? '<' : '=';
    return { t: 'Điền dấu >, <, =', big: `<span class="lt">${a} + ${b} … ${c} + ${d}</span>`, say: 'Chọn dấu lớn hơn, bé hơn hay bằng', o: ['>', '<', '='], a: ['>', '<', '='].indexOf(s) }; },
  dobu: bankQ([
    ['Lan có 8 cái kẹo, Lan cho em 3 cái, mẹ cho Lan thêm 4 cái. Lan có mấy cái kẹo?', ['9', '15', '7', '5']],
    ['Trên cành có 10 con chim. 4 con bay đi, rồi 2 con bay đến. Trên cành còn mấy con chim?', ['8', '6', '4', '16']],
    ['Tổ Một có 12 bạn, tổ Hai ít hơn tổ Một 2 bạn. Tổ Hai có mấy bạn?', ['10', '14', '12', '2']],
    ['Hôm nay là thứ Năm. Hai ngày nữa là thứ mấy?', ['Thứ Bảy', 'Thứ Sáu', 'Chủ nhật', 'Thứ Ba']],
    ['Bố hơn con 30 tuổi. Năm nay con 7 tuổi. Bố bao nhiêu tuổi?', ['37 tuổi', '23 tuổi', '30 tuổi', '7 tuổi']],
    ['Có 3 con gà, mỗi con có 2 chân. Có tất cả mấy chân gà?', ['6', '5', '3', '8']],
    ['Đoạn dây dài 15 cm, cắt đi 5 cm. Đoạn dây còn lại dài bao nhiêu?', ['10 cm', '20 cm', '5 cm', '15 cm']],
    ['Nam đứng thứ 4 từ trái sang trong hàng 7 bạn. Bên phải Nam có mấy bạn?', ['3 bạn', '4 bạn', '2 bạn', '7 bạn']]]),
  trainghia: bankQ([['Từ trái nghĩa với “cao” là…', ['thấp', 'to', 'dài', 'xa']], ['Từ trái nghĩa với “nóng” là…', ['lạnh', 'ấm', 'nắng', 'khô']], ['Từ trái nghĩa với “vui” là…', ['buồn', 'cười', 'hay', 'đẹp']],
    ['Từ trái nghĩa với “nhanh” là…', ['chậm', 'mau', 'vội', 'xa']], ['Từ trái nghĩa với “sạch” là…', ['bẩn', 'mới', 'thơm', 'trắng']], ['Từ trái nghĩa với “ngày” là…', ['đêm', 'sáng', 'trưa', 'chiều']], ['Từ trái nghĩa với “to” là…', ['nhỏ', 'béo', 'cao', 'dày']]]),
  tuloai: bankQ([['Từ nào chỉ hoạt động?', ['chạy', 'quả cam', 'xanh', 'cái bàn']], ['Từ nào chỉ sự vật?', ['quyển vở', 'nhảy', 'đỏ', 'ngoan']], ['Từ nào chỉ đặc điểm?', ['chăm chỉ', 'con mèo', 'viết', 'ăn']],
    ['Từ nào chỉ hoạt động?', ['quét nhà', 'bông hoa', 'tròn', 'thơm']], ['Từ nào chỉ sự vật?', ['con thuyền', 'hát', 'cao', 'đọc']], ['Từ nào chỉ đặc điểm?', ['đỏ thắm', 'cái cặp', 'bơi', 'ngủ']]]),
  xepcau: bankQ([['Sắp xếp thành câu đúng: (học / chăm / Lan / bài)', ['Lan chăm học bài.', 'Bài học Lan chăm.', 'Chăm Lan bài học.', 'Học bài chăm Lan.']],
    ['Sắp xếp thành câu đúng: (mẹ / em / yêu / rất)', ['Em rất yêu mẹ.', 'Mẹ em yêu rất.', 'Yêu rất em mẹ.', 'Rất mẹ yêu em.']],
    ['Sắp xếp thành câu đúng: (hót / chim / trên / cành)', ['Chim hót trên cành.', 'Cành hót chim trên.', 'Trên hót chim cành.', 'Hót cành trên chim.']],
    ['Câu nào viết đúng?', ['Hà Nội là thủ đô của Việt Nam.', 'hà nội là thủ đô của việt nam.', 'Hà nội là Thủ đô của việt Nam', 'hà Nội là thủ đô Của Việt Nam.']],
    ['Cuối câu hỏi em đặt dấu gì?', ['Dấu chấm hỏi (?)', 'Dấu chấm (.)', 'Dấu phẩy (,)', 'Không cần dấu']]])
};
SUBJ.push({ id: 'nc', name: 'Nâng cao', ic: '🚀', col: '#4f46e5', units: [
  ['#1', 'Toán tư duy · lớp 1 nâng cao → lớp 2'], ['nc1', 'Tìm quy luật dãy số', NC.quyluat, '🧠'], ['nc2', 'Tìm số chưa biết', NC.timx, '❓'], ['nc3', 'So sánh hai tổng', NC.sosanhtong, '⚖️'],
  ['nc4', 'Cộng, trừ qua 10 (phạm vi 20)', NC.conhonho20, '➕'], ['nc5', 'Cộng, trừ có nhớ phạm vi 100', NC.conhonho100, '🧮'], ['nc6', 'Bảng nhân 2 và 5', NC.nhan, '✖️'], ['nc7', 'Toán đố hai bước', NC.dobu, '📜'],
  ['#2', 'Tiếng Việt nâng cao'], ['nc8', 'Từ trái nghĩa', NC.trainghia, '↔️'], ['nc9', 'Từ chỉ sự vật, hoạt động, đặc điểm', NC.tuloai, '🏷️'], ['nc10', 'Sắp xếp câu, dấu câu', NC.xepcau, '🧱']] });
buildUnits();

/* ============ 🎮 TRÒ CHƠI ============ */
const gKey = g => 'gBest_' + curSid() + '_' + g, gLv = () => { const p = progOf(stuL().find(x => x.id === curSid())); return p === 'mn3' ? 0 : p === 'mn' || p === '1' ? 1 : p === '2' ? 2 : 3; };
const GAMES = [['mem', '🃏', 'Lật thẻ trí nhớ', 'Tìm các cặp giống nhau'], ['race', '⚡', 'Đua tính nhẩm', '60 giây, đúng càng nhiều càng giỏi'], ['spell', '🔤', 'Ghép chữ', 'Xếp chữ cái thành từ'],
  ['order', '🎈', 'Bấm số theo thứ tự', 'Bấm 1, 2, 3… thật nhanh'], ['odd', '🔍', 'Tìm hình khác', 'Hình nào không giống?'], ['patt', '🧩', 'Quy luật hình', 'Hình nào tiếp theo?']];
const GFN = { mem: gMem, race: gRace, spell: gSpell, order: gOrder, odd: gOdd, patt: gPatt };
/* Mỗi cấp học một bộ trò chơi riêng, độ khó tự theo chương trình của bé (không còn chọn mức tay) */
const GAME_SET = { mn3: ['mem', 'order', 'odd', 'count', 'listen', 'patt'], mn: ['listen', 'count', 'mem', 'odd', 'patt', 'order'], '1': ['spell', 'race', 'count', 'listen', 'mem', 'big', 'order', 'patt'],
  '2': ['race', 'spell', 'big', 'order', 'odd', 'patt', 'mem'], up: ['race', 'big', 'spell', 'order', 'patt', 'odd', 'mem'] };
const GAME_TXT = { mn3: 'bé 3 tuổi · rất dễ, có cô đọc', mn: 'mẫu giáo · nhận biết, nghe và đếm', '1': 'lớp 1 · cộng trừ phạm vi 10, ghép chữ', '2': 'lớp 2 · cộng trừ phạm vi 100, số đến 1000', up: 'lớp 3–5 · bảng nhân chia, số lớn, từ khó' };
function vGame() {
  const p = progOf(stuL().find(x => x.id === curSid())), k = GAME_SET[p] ? p : 'up', GL = GAME_SET[k].map(id => GAMES.find(g => g[0] === id)).filter(Boolean);
  $('#v').innerHTML = `<div class="card"><b>🎮 Trò chơi</b> <span class="mu sm">· ${GAME_TXT[k]}</span></div>
    <div class="ggrid">${GL.map(g => { const b = LS.get(gKey(g[0]), null); return `<button class="gm" data-g="${g[0]}"><span class="ic">${g[1]}</span><b>${g[2]}</b><span class="sm">${g[3]}</span>${b ? `<em>🏆 ${b}</em>` : ''}</button>`; }).join('')}</div>`;
  document.querySelectorAll('#v [data-g]').forEach(b => b.onclick = () => GFN[b.dataset.g]());
}
function gOpen(title, html, mount) { modal(`${head(title)}<div class="gbox">${html}</div>`, mount); $('#modal .sh').classList.add('tall'); }
const alive = el => document.body.contains(el);
function gEnd(g, score, better, msg) {   // better(a,b): a tốt hơn b
  const k = gKey(g), old = LS.get(k, null), rec = old === null || better(score, old); if (rec) LS.set(k, score);
  beep(true); say(rec ? 'Kỉ lục mới! Con giỏi quá!' : 'Hoàn thành! Con làm tốt lắm!');
  $('#modal .gbox').innerHTML = `<div class="gwin"><div style="font-size:64px">${rec ? '🏆' : '🎉'}</div><h2>${msg}</h2>${rec ? '<p><b>Kỉ lục mới!</b></p>' : `<p class="mu">Kỉ lục: ${old}</p>`}<button class="btn p w" id="gAg">Chơi lại</button></div>`;
  $('#gAg').onclick = () => GFN[g]();
  if (S.tab === 'game') setTimeout(() => { if (!$('#modal').innerHTML) vGame(); }, 0);
}
function gTimer(el, cb) { const t0 = Date.now(), id = setInterval(() => { if (!alive(el)) return clearInterval(id); cb((Date.now() - t0) / 1000, id); }, 200); return id; }

function gMem() {
  const n = [3, 6, 8, 10][gLv()], pool = shuf(['🐶', '🐱', '🐰', '🦊', '🐻', '🐼', '🐸', '🐵', '🦁', '🐯', '🐮', '🐷']).slice(0, n), cards = shuf([...pool, ...pool]);
  let open = [], done = 0, moves = 0, lock = false;
  gOpen('🃏 Lật thẻ trí nhớ', `<p class="mu c" id="gInfo">Lượt: 0</p><div class="mem c${n}">${cards.map((c, i) => `<button data-i="${i}"><span>${c}</span></button>`).join('')}</div>`, el => {
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      if (lock || b.classList.contains('up')) return; b.classList.add('up'); open.push(b);
      if (open.length < 2) return; moves++; el.querySelector('#gInfo').textContent = 'Lượt: ' + moves;
      const [x, y] = open; open = [];
      if (cards[x.dataset.i] === cards[y.dataset.i]) { x.classList.add('ok'); y.classList.add('ok'); beep(true); if (++done === n) setTimeout(() => gEnd('mem', moves, (a, b) => a < b, `Xong sau ${moves} lượt`), 500); }
      else { lock = true; setTimeout(() => { x.classList.remove('up'); y.classList.remove('up'); lock = false; }, 800); }
    });
  });
}
function gRace() {
  const lv = gLv(), lim = [5, 10, 100, 100][lv]; let score = 0, q;
  const next = el => { if (lv >= 3 || (lv === 2 && rnd(3) === 0)) { const k = lv >= 3 ? 2 + rnd(8) : pick([2, 5]), n = 1 + rnd(10), d = rnd(2); q = Object.assign({ e: d ? `${k * n} : ${k}` : `${k} × ${n}` }, numOpts(d ? n : k * n, 0, 100)); }
    else { const p = rnd(2), a = rnd(lim + 1), b = p ? rnd(lim - a + 1) : rnd(a + 1); q = Object.assign({ e: `${a} ${p ? '+' : '−'} ${b}` }, numOpts(p ? a + b : a - b, 0, lim)); }
    el.querySelector('#rq').textContent = q.e + ' = ?'; el.querySelector('#ro').innerHTML = q.o.map((x, i) => `<button data-o="${i}">${x}</button>`).join('');
    el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if (+b.dataset.o === q.a) { score++; beep(true); } else { beep(false); b.classList.add('no'); } el.querySelector('#rs').textContent = '⭐ ' + score; next(el); }); };
  gOpen('⚡ Đua tính nhẩm', `<div class="row"><b id="rs" class="f">⭐ 0</b><b id="rt">⏱ 60</b></div><div class="rq" id="rq"></div><div class="popts" id="ro"></div>`, el => {
    next(el); gTimer(el, (t, id) => { const r = Math.max(0, 60 - Math.floor(t)); el.querySelector('#rt').textContent = '⏱ ' + r; if (r === 0) { clearInterval(id); gEnd('race', score, (a, b) => a > b, `Con làm đúng ${score} phép tính`); } });
  });
}
const WORDS1 = [['mẹ', '👩'], ['bố', '👨'], ['cá', '🐟'], ['gà', '🐔'], ['bò', '🐮'], ['hổ', '🐯'], ['nho', '🍇'], ['ghế', '🪑'], ['mèo', '🐱'], ['chó', '🐶'], ['xe', '🚗'], ['nhà', '🏠']],
  WORDS2 = [['cam', '🍊'], ['sách', '📕'], ['trăng', '🌙'], ['thuyền', '⛵'], ['chuối', '🍌'], ['bướm', '🦋'], ['khỉ', '🐵'], ['ngựa', '🐴'], ['voi', '🐘'], ['hoa', '🌸'], ['sao', '⭐'], ['táo', '🍎']];
const WORDS3 = [['thuyền', '⛵'], ['trường', '🏫'], ['nghiêng', '📐'], ['khuyên', '💍'], ['chuyện', '📖'], ['giường', '🛏️'], ['quyển', '📕'], ['nguyệt', '🌙'], ['khoảng', '📏'], ['huyền', '🎵']];
function gSpell() {
  const L = shuf(gLv() >= 3 ? WORDS3 : gLv() === 2 ? WORDS2 : WORDS1).slice(0, 5); let k = 0, ok = 0;
  const show = el => { if (k >= L.length) return gEnd('spell', ok, (a, b) => a > b, `Con ghép đúng ${ok}/${L.length} từ`);
    const [w, e] = L[k], ch = [...w.normalize('NFC')]; let pos = 0, miss = 0; say(w);
    el.querySelector('#sp').innerHTML = `<div class="pbig2">${e}</div><div class="slots">${ch.map(() => '<span></span>').join('')}</div><div class="tiles">${shuf(ch.map((c, i) => [c, i])).map(z => `<button data-c="${z[0]}">${z[0]}</button>`).join('')}</div><p class="mu c">${k + 1}/${L.length} · bấm 🔊 để nghe</p>`;
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { if (b.dataset.c === ch[pos]) { el.querySelectorAll('.slots span')[pos].textContent = ch[pos]; b.disabled = true; pos++; beep(true);
      if (pos === ch.length) { if (!miss) ok++; say(w); k++; setTimeout(() => show(el), 900); } } else { miss++; beep(false); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); } });
  };
  gOpen('🔤 Ghép chữ', `<button class="spk" id="spS" style="float:right">🔊</button><div id="sp"></div>`, el => { el.querySelector('#spS').onclick = () => say(L[Math.min(k, L.length - 1)][0]); show(el); });
}
function gOrder() {
  const n = [5, 12, 20, 25][gLv()], nums = shuf([...Array(n)].map((_, i) => i + 1)); let want = 1;
  gOpen('🎈 Bấm số theo thứ tự', `<div class="row"><b class="f" id="ow">Bấm số 1</b><b id="ot">⏱ 0</b></div><div class="balls n${n}">${nums.map(x => `<button data-n="${x}" style="--h:${x * 37 % 360}">${x}</button>`).join('')}</div>`, el => {
    let sec = 0; const id = gTimer(el, t => { sec = t; el.querySelector('#ot').textContent = '⏱ ' + Math.floor(t); });
    el.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { if (+b.dataset.n !== want) { beep(false); return; } b.classList.add('pop'); beep(true); want++;
      el.querySelector('#ow').textContent = want > n ? 'Xong!' : 'Bấm số ' + want; if (want > n) { clearInterval(id); const s = Math.round(sec); gEnd('order', s, (a, b) => a < b, `Xong trong ${s} giây`); } });
  });
}
const ODD = [['🍎', '🍅'], ['🐶', '🐺'], ['😀', '😃'], ['🌕', '🌝'], ['⭐', '🌟'], ['🚗', '🚙'], ['🐟', '🐠'], ['🌸', '💮'], ['🔵', '🟦'], ['🐱', '🐈'], ['🍊', '🍑'], ['🌲', '🌳']];
function gOdd() {
  let r = 0, t0 = Date.now(); const N = 8, size = [4, 9, 16, 16][gLv()];
  const show = el => { if (r >= N) { const s = Math.round((Date.now() - t0) / 1000); return gEnd('odd', s, (a, b) => a < b, `Xong ${N} màn trong ${s} giây`); }
    const [a, b] = shuf(pick(ODD)), k = rnd(size);
    el.querySelector('#og').innerHTML = [...Array(size)].map((_, i) => `<button data-k="${i}">${i === k ? b : a}</button>`).join(''); el.querySelector('#or').textContent = `Màn ${r + 1}/${N}`;
    el.querySelectorAll('[data-k]').forEach(x => x.onclick = () => { if (+x.dataset.k === k) { beep(true); r++; show(el); } else { beep(false); x.classList.add('no'); } });
  };
  gOpen('🔍 Tìm hình khác', `<p class="c"><b id="or"></b> · Hình nào khác các hình còn lại?</p><div class="odd s${size}" id="og"></div>`, el => show(el));
}
function gPatt() {
  let r = 0, ok = 0; const N = 8, SH = ['🔴', '🔵', '🟡', '🟢', '🟣', '⭐', '🔺', '🟧'];
  const show = el => { if (r >= N) return gEnd('patt', ok, (a, b) => a > b, `Đúng ${ok}/${N} câu`);
    const len = gLv() <= 1 ? 2 : pick([2, 3, 3]), base = shuf(SH).slice(0, len), seq = [...Array(len * 2 + 1)].map((_, i) => base[i % len]), ans = base[(len * 2 + 1) % len], o = shuf([...new Set([ans, ...shuf(SH)])].slice(0, 4));
    el.querySelector('#pg').innerHTML = `<div class="pseq">${seq.join(' ')} <b class="qm">?</b></div><div class="popts">${o.map(x => `<button data-p="${x}">${x}</button>`).join('')}</div><p class="mu c">Câu ${r + 1}/${N}</p>`;
    el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const y = b.dataset.p === ans; beep(y); if (y) ok++; r++; setTimeout(() => show(el), y ? 300 : 700); if (!y) b.classList.add('no'); });
  };
  gOpen('🧩 Quy luật hình', '<div id="pg"></div>', el => show(el));
}

/* ============ 📖 ĐỌC & NGHE TRUYỆN (truyện cổ tích, ngụ ngôn – kể lại ngắn gọn) ============ */
const STORIES = [
  ['rua', '🐢', 'Rùa và Thỏ', 'Ngụ ngôn', 'Thỏ chạy rất nhanh nên hay chê Rùa chậm chạp. Rùa liền rủ Thỏ thi chạy. Vừa xuất phát, Thỏ đã bỏ xa Rùa. Thỏ nghĩ: “Còn sớm chán, ta ngủ một giấc đã.” Rùa thì cứ chậm rãi bò, không nghỉ một phút nào. Khi Thỏ tỉnh dậy, Rùa đã gần tới đích. Thỏ cắm cổ chạy nhưng không kịp nữa. Rùa đã thắng cuộc.', 'Chăm chỉ, kiên trì sẽ thành công. Không được chủ quan, kiêu ngạo.',
    [['Vì sao Thỏ thua?', ['Vì Thỏ chủ quan, ngủ quên', 'Vì Thỏ chạy chậm', 'Vì Thỏ bị ốm', 'Vì trời mưa']], ['Rùa thắng nhờ đâu?', ['Kiên trì bò không nghỉ', 'Chạy rất nhanh', 'Được Thỏ cõng', 'Đi đường tắt']]]],
  ['quacao', '🦊', 'Cáo và Quạ', 'Ngụ ngôn', 'Một con Quạ ngậm miếng pho mát đậu trên cành cây. Cáo đi qua, thèm lắm, bèn nghĩ ra một mẹo. Cáo khen: “Chị Quạ ơi, lông chị đẹp quá! Chắc giọng hát của chị còn hay hơn nữa.” Quạ nghe khen thì thích lắm, liền há mỏ ra hát. Miếng pho mát rơi xuống đất. Cáo đớp lấy rồi chạy mất.', 'Đừng vội tin lời khen ngọt ngào của người có ý xấu.',
    [['Cáo khen Quạ để làm gì?', ['Để lấy miếng pho mát', 'Để kết bạn', 'Để nghe hát', 'Để đi chơi']], ['Vì sao Quạ mất miếng pho mát?', ['Vì há mỏ ra hát', 'Vì ngủ quên', 'Vì bị gió thổi', 'Vì cho Cáo']]]],
  ['kien', '🐜', 'Kiến và Châu chấu', 'Ngụ ngôn', 'Mùa hè, đàn Kiến chăm chỉ tha thức ăn về tổ. Châu chấu thì chỉ nhảy nhót, ca hát suốt ngày. Châu chấu cười: “Trời đẹp thế này, làm việc làm gì cho mệt!” Mùa đông đến, trời lạnh giá, cỏ cây khô héo. Châu chấu đói lả, phải đến xin Kiến thức ăn. Kiến chia cho Châu chấu một ít và khuyên bạn từ nay phải chăm chỉ.', 'Phải chăm chỉ làm việc, biết lo xa.',
    [['Mùa hè, Kiến làm gì?', ['Tha thức ăn về tổ', 'Ca hát suốt ngày', 'Đi ngủ', 'Đi du lịch']], ['Câu chuyện khuyên em điều gì?', ['Chăm chỉ và biết lo xa', 'Chỉ nên vui chơi', 'Không cần làm việc', 'Ngủ thật nhiều']]]],
  ['cuu', '🐑', 'Cậu bé chăn cừu', 'Ngụ ngôn', 'Có một cậu bé chăn cừu bên sườn đồi. Buồn chán, cậu hét to: “Sói! Sói đến!” Mọi người vội chạy tới giúp, nhưng chẳng thấy sói đâu, cậu bé cười ha hả. Cậu còn lừa mọi người thêm một lần nữa. Một hôm, sói đến thật. Cậu bé kêu cứu thảm thiết, nhưng không ai tin nữa. Đàn cừu bị sói bắt mất mấy con.', 'Phải luôn nói thật. Nói dối sẽ mất lòng tin của mọi người.',
    [['Cậu bé đã làm gì sai?', ['Nói dối là có sói', 'Chăn cừu', 'Ngủ quên', 'Đánh nhau']], ['Vì sao lần cuối không ai đến giúp?', ['Vì không ai tin cậu nữa', 'Vì trời tối', 'Vì mọi người đi vắng', 'Vì cậu không kêu']]]],
  ['sutu', '🦁', 'Sư tử và Chuột nhắt', 'Ngụ ngôn', 'Sư tử đang ngủ thì một chú Chuột nhắt chạy qua người. Sư tử tóm được Chuột. Chuột van xin: “Xin tha cho tôi, sau này tôi sẽ giúp ông.” Sư tử bật cười rồi thả Chuột đi. Ít lâu sau, Sư tử bị mắc vào lưới của thợ săn. Chuột nghe tiếng gầm liền chạy tới, gặm đứt từng mắt lưới. Sư tử được cứu thoát.', 'Không được coi thường người nhỏ bé. Ai cũng có thể giúp đỡ người khác.',
    [['Ai đã cứu Sư tử?', ['Chuột nhắt', 'Thợ săn', 'Con voi', 'Con hổ']], ['Chuột cứu Sư tử bằng cách nào?', ['Gặm đứt lưới', 'Gọi thợ săn', 'Kéo Sư tử', 'Hét thật to']]]],
  ['binh', '🐦', 'Con quạ thông minh', 'Ngụ ngôn', 'Một con quạ khát nước bay mãi mới thấy một cái bình. Nước trong bình chỉ còn một ít ở đáy, quạ không thò mỏ tới được. Quạ nghĩ một lúc rồi đi nhặt từng viên sỏi nhỏ thả vào bình. Sỏi nhiều dần, nước dâng lên cao dần. Cuối cùng quạ uống được nước.', 'Gặp khó khăn, hãy bình tĩnh suy nghĩ để tìm cách giải quyết.',
    [['Quạ làm gì để uống được nước?', ['Thả sỏi vào bình', 'Đập vỡ bình', 'Gọi bạn', 'Bay đi chỗ khác']], ['Câu chuyện khen quạ thế nào?', ['Thông minh, kiên nhẫn', 'Lười biếng', 'Hay khóc', 'Ăn nhiều']]]],
  ['de', '🐐', 'Hai con dê', 'Ngụ ngôn', 'Có một chiếc cầu rất hẹp bắc qua suối. Dê Trắng và Dê Đen cùng lúc bước lên cầu từ hai đầu. Con nào cũng không chịu nhường con nào. Chúng húc nhau ở giữa cầu. Cuối cùng cả hai cùng ngã ùm xuống suối, ướt sũng.', 'Biết nhường nhịn nhau thì mọi việc sẽ tốt đẹp.',
    [['Vì sao hai con dê ngã xuống suối?', ['Vì không chịu nhường nhau', 'Vì cầu gãy', 'Vì trời mưa', 'Vì bị đẩy']], ['Em học được điều gì?', ['Biết nhường nhịn', 'Phải húc nhau', 'Không đi qua cầu', 'Đi thật nhanh']]]],
  ['giong', '🐎', 'Thánh Gióng', 'Truyền thuyết', 'Ngày xưa, ở làng Gióng có một cậu bé lên ba tuổi mà chưa biết nói, biết cười. Khi giặc Ân kéo đến, nghe sứ giả nhà vua đi tìm người tài, cậu bé bỗng cất tiếng nói xin đi đánh giặc. Từ đó cậu lớn nhanh như thổi. Bà con cả làng góp gạo nuôi cậu. Gióng vươn vai thành tráng sĩ, mặc áo giáp sắt, cưỡi ngựa sắt xông ra trận. Roi sắt gãy, Gióng nhổ bụi tre bên đường quật vào giặc. Giặc tan, Gióng cưỡi ngựa bay về trời.', 'Ca ngợi lòng yêu nước và sức mạnh của nhân dân.',
    [['Gióng đi đánh giặc nào?', ['Giặc Ân', 'Giặc Minh', 'Giặc Pháp', 'Giặc Nguyên']], ['Khi roi sắt gãy, Gióng dùng gì đánh giặc?', ['Bụi tre', 'Cây gậy', 'Hòn đá', 'Thanh kiếm']]]],
  ['vusua', '🍈', 'Sự tích cây vú sữa', 'Cổ tích', 'Ngày xưa có một cậu bé ham chơi. Một lần bị mẹ mắng, cậu vùng vằng bỏ nhà đi. Mẹ ở nhà ngóng con mãi, rồi hóa thành một cái cây. Khi cậu bé đói, rét, quay về thì không thấy mẹ đâu. Cậu ôm lấy cái cây mà khóc. Cây nở hoa, kết quả. Quả chín, có dòng sữa trắng ngọt thơm như sữa mẹ. Người ta gọi đó là cây vú sữa.', 'Phải biết vâng lời, yêu thương cha mẹ.',
    [['Vì sao cậu bé bỏ nhà đi?', ['Vì bị mẹ mắng', 'Vì đi học', 'Vì đi chợ', 'Vì đi chơi với bạn']], ['Quả vú sữa có dòng sữa giống gì?', ['Sữa mẹ', 'Nước suối', 'Mật ong', 'Nước chanh']]]],
  ['khe', '⭐', 'Cây khế', 'Cổ tích', 'Hai anh em được cha mẹ để lại gia tài. Người anh tham lam lấy hết, chỉ chia cho em một cây khế. Người em chăm sóc cây khế, cây sai trĩu quả. Một con chim lạ đến ăn khế và hứa: “Ăn một quả, trả cục vàng, may túi ba gang, mang đi mà đựng.” Chim chở người em ra đảo lấy vàng, em chỉ lấy vừa đủ. Người anh biết chuyện, đổi lấy cây khế, may túi thật to. Ra đảo, anh lấy thật nhiều vàng, nặng quá nên rơi xuống biển.', 'Sống hiền lành sẽ gặp điều tốt. Tham lam sẽ bị trừng phạt.',
    [['Chim dặn may túi mấy gang?', ['Ba gang', 'Một gang', 'Mười gang', 'Hai gang']], ['Vì sao người anh rơi xuống biển?', ['Vì tham lấy quá nhiều vàng', 'Vì chim bay nhanh', 'Vì trời bão', 'Vì ngủ quên']]]],
  ['tichchu', '💧', 'Tích Chu', 'Cổ tích', 'Tích Chu được bà nuôi từ nhỏ, bà rất thương cậu. Nhưng lớn lên, Tích Chu chỉ mải chơi, không quan tâm đến bà. Một hôm bà ốm, khát nước, gọi mãi mà Tích Chu không về. Bà hóa thành chim bay đi. Tích Chu hối hận, vượt bao khó khăn đi lấy nước suối tiên cho bà uống. Bà trở lại thành người. Từ đó Tích Chu luôn chăm sóc bà chu đáo.', 'Phải biết yêu thương, chăm sóc ông bà.',
    [['Khi bà ốm, bà cần gì?', ['Nước uống', 'Đồ chơi', 'Quần áo', 'Sách vở']], ['Tích Chu làm gì để cứu bà?', ['Đi lấy nước suối tiên', 'Đi chơi', 'Đi ngủ', 'Đi câu cá']]]],
  ['traicay', '🍉', 'Sự tích dưa hấu', 'Cổ tích', 'Ngày xưa, Mai An Tiêm bị đày ra một hòn đảo hoang. Ông không buồn chán mà chăm chỉ dựng nhà, tìm cái ăn. Một hôm, chim thả xuống những hạt giống lạ. An Tiêm đem gieo, cây mọc lên cho quả to, vỏ xanh, ruột đỏ, ăn ngọt mát. Đó là quả dưa hấu. Ông khắc tên lên quả rồi thả xuống biển. Thuyền buôn nhặt được, tìm đến đổi hàng. Nhờ chăm chỉ, gia đình An Tiêm có cuộc sống đầy đủ.', 'Chăm chỉ lao động sẽ làm ra của cải.',
    [['Quả dưa hấu có ruột màu gì?', ['Đỏ', 'Xanh', 'Tím', 'Đen']], ['Mai An Tiêm là người thế nào?', ['Chăm chỉ, không nản lòng', 'Lười biếng', 'Hay khóc', 'Tham lam']]]]
];
const stKey = () => 'stRead_' + curSid();
function vStory() {
  const rd = LS.get(stKey(), {});
  $('#v').innerHTML = `<div class="card"><b>📖 Truyện cho bé</b><span class="mu"> · ${Object.keys(rd).length}/${STORIES.length} truyện đã đọc. Bấm vào truyện để đọc và nghe cô kể.</span></div>
    <div class="slist">${STORIES.map(s => `<button data-st="${s[0]}"><span class="ic">${s[1]}</span><span class="f"><b>${s[2]}</b><span class="mu sm">${s[3]} · ${Math.ceil(s[4].length / 400)} phút</span></span>${rd[s[0]] ? `<em>${'⭐'.repeat(rd[s[0]])}</em>` : ''}</button>`).join('')}</div>`;
  document.querySelectorAll('#v [data-st]').forEach(b => b.onclick = () => readStory(b.dataset.st));
}
function stopSay() { try { speechSynthesis.cancel(); } catch (e) { } try { if (NATIVE && Native.speak) Native.speak(' ', 'vi'); } catch (e) { } }
function readStory(id) {
  const s = STORIES.find(x => x[0] === id), sens = s[4].split(/(?<=[.!?…”])\s+/);
  let i = -1, playing = false, tm = null;
  modal(`${head(s[1] + ' ' + s[2])}<div class="story"><div class="sico">${s[1]}</div><p>${sens.map((t, k) => `<span data-k="${k}">${h(t)}</span>`).join(' ')}</p>
    <div class="row gap"><button class="btn p f" id="sP">▶ Nghe cô kể</button><button class="btn o" id="sR">↺ Từ đầu</button></div>
    <div class="moral" hidden id="sM">💡 <b>Bài học:</b> ${h(s[5])}</div><button class="btn o w" id="sQ" hidden>✍ Trả lời câu hỏi</button></div>`, el => {
    const btn = el.querySelector('#sP');
    const hl = k => el.querySelectorAll('[data-k]').forEach(z => z.classList.toggle('on', +z.dataset.k === k));
    const step = () => { if (!alive(el) || !playing) return stopSay(); i++; if (i >= sens.length) { playing = false; btn.textContent = '▶ Nghe lại'; hl(-1); el.querySelector('#sM').hidden = false; el.querySelector('#sQ').hidden = false; say('Bài học. ' + s[5]); return; }
      hl(i); el.querySelector(`[data-k="${i}"]`).scrollIntoView({ block: 'nearest', behavior: 'smooth' }); say(sens[i]);
      const rate = LS.get('tRate', .75); tm = setTimeout(step, Math.max(1600, sens[i].length * 85 / rate) + 450); };
    btn.onclick = () => { if (playing) { playing = false; clearTimeout(tm); stopSay(); btn.textContent = '▶ Nghe tiếp'; return; } playing = true; btn.textContent = '⏸ Tạm dừng'; if (i >= sens.length - 1) i = -1; i--; i = Math.max(-1, i); step(); };
    el.querySelector('#sR').onclick = () => { clearTimeout(tm); stopSay(); i = -1; playing = true; btn.textContent = '⏸ Tạm dừng'; step(); };
    el.querySelectorAll('[data-k]').forEach(z => z.onclick = () => { clearTimeout(tm); playing = false; btn.textContent = '▶ Nghe tiếp'; i = +z.dataset.k; hl(i); say(sens[i]); });
    el.querySelector('#sQ').onclick = () => storyQuiz(s);
    setTimeout(() => btn.click(), 400);
  });
  $('#modal .sh').classList.add('tall');
}
function storyQuiz(s) {
  stopSay(); let k = 0, ok = 0;
  const show = el => { if (k >= s[6].length) { const st = ok === s[6].length ? 3 : ok ? 2 : 1, rd = LS.get(stKey(), {}); rd[s[0]] = Math.max(rd[s[0]] || 0, st); LS.set(stKey(), rd);
      el.innerHTML = `${head('🎉 Hoàn thành')}<div class="gwin"><div style="font-size:56px">${'⭐'.repeat(st)}</div><h2>Đúng ${ok}/${s[6].length} câu</h2><button class="btn p w" data-x>Đọc truyện khác</button></div>`;
      el.querySelector('[data-x]').onclick = () => { closeModal(); if (S.tab === 'story') vStory(); }; beep(true); say(ok === s[6].length ? 'Con giỏi quá!' : 'Con cố gắng lần sau nhé!'); return; }
    const q = s[6][k], o = shuf(q[1].map((t, i) => [t, i]));
    el.innerHTML = `${head(s[1] + ' Câu ' + (k + 1) + '/' + s[6].length)}<div class="pt">${h(q[0])}</div><div class="popts long">${o.map(z => `<button data-a="${z[1]}">${h(z[0])}</button>`).join('')}</div>`;
    el.querySelector('[data-x]').onclick = closeModal; say(q[0]);
    el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const y = b.dataset.a === '0'; beep(y); b.classList.add(y ? 'ok' : 'no'); if (y) ok++; k++; setTimeout(() => show(el), y ? 500 : 900); });
  };
  show($('#modal .sh'));
}

/* ============ 📝 KIỂM TRA CẢ MÔN (Tự học → Luyện tập → Kiểm tra, như mô hình LMS) ============ */
const _subjView = subjView;
subjView = function (id) {
  _subjView(id);
  const sj = SUBJ.find(s => s.id === id), RU = realU(sj).filter(u => { try { return !u[2]().trace; } catch (e) { return false; } }), st = statOf(curSid()), b = st.best['kt_' + id];
  const m = $('#modal .map'); if (!m || !RU.length) return;
  m.insertAdjacentHTML('beforebegin', `<div class="kt"><button class="btn p" id="ktGo">📝 Kiểm tra cả môn${b ? ' · ' + '⭐'.repeat(b.stars || 0) : ''}</button></div><p class="mu sm" style="margin:-4px 0 8px">Học lần lượt từng bài trên bản đồ, rồi làm bài kiểm tra 10 câu trộn từ tất cả các bài.</p>`);
  $('#ktGo').onclick = () => { UNIT['kt_' + id] = { id: 'kt_' + id, name: 'Kiểm tra ' + sj.name, gen: () => { const u = pick(RU); return u[2](); }, s: sj, ic: '📝' }; closeModal(); play('kt_' + id); };
};
