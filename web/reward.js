/* GD TIỂU HỌC 2.28 — 🏆 Khen thưởng: điểm thưởng, cấp độ, bộ sưu tập nhãn dán, phần thưởng bố mẹ đặt, giấy khen */
'use strict';
const RW_LV = [[0, "🌱", "Hạt mầm"], [20, '🌿', 'Chồi xanh'], [50, '🍀', 'Lá may mắn'], [100, '🌼', 'Bông hoa'], [180, '⭐', 'Ngôi sao'], [300, '🌟', 'Siêu sao'], [500, '🏆', 'Nhà vô địch'], [800, '👑', 'Thần đồng']];
const RW_ST = '🐶🐱🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🐔🐧🐦🦄🐝🦋🐞🐢🐬🐳🦖🌈⭐🌙☀️🌸🌻🍎🍓🍉🍦🍰🎈🎁🚀🚂⚽🎨🎸🏆👑💎'.match(/\p{Extended_Pictographic}/gu);
const rwGameMax = 5;   // mỗi ngày tối đa 5 điểm từ trò chơi
function rwPts(sid) {
  const st = statOf(sid), rd = LS.get('stRead_' + sid, {}), story = Object.values(rd).reduce((a, b) => a + (+b || 0), 0), game = +LS.get('gPts_' + sid, 0) || 0;
  return { learn: st.stars, story, game, total: st.stars + story + game, streak: st.streak };
}
const rwLv = t => { let i = 0; RW_LV.forEach((l, k) => { if (t >= l[0]) i = k; }); return { i, cur: RW_LV[i], next: RW_LV[i + 1] }; };
const rwGoals = s => (cfgOf(s).rw || []);
function rwSaveGoals(s, list) { const c = cfgOf(s); c.rw = list; const x = Object.assign({}, s, { note: withCfg(s.note, c) }); mut('saveStudent', { student: x }, () => upsert('students', x)); }
/* Trò chơi: hoàn thành 1 lượt = +1 điểm (tối đa 5/ngày) */
const _gEndR = gEnd;
gEnd = function () {
  try { const sid = curSid(), d = LS.get('gDay_' + sid, {}), td = today(); if (d.d !== td) { d.d = td; d.n = 0; }
    if (d.n < rwGameMax) { d.n++; LS.set('gDay_' + sid, d); LS.set('gPts_' + sid, (+LS.get('gPts_' + sid, 0) || 0) + 1); setTimeout(() => toast('🏆 +1 điểm thưởng', 'ok'), 900); } } catch (e) { }
  return _gEndR.apply(this, arguments);
};
function rwBar() {
  if (!['learn', 'eng', 'game', 'story'].includes(S.tab) || $('#rwB')) return;
  const s = curStu(); if (!s) return;
  const p = rwPts(s.id), L = rwLv(p.total), g = rwGoals(s).find(x => !x.g);
  const v = $('#v'); if (!v) return;
  v.insertAdjacentHTML('afterbegin', `<div class="rwbar" id="rwB"><span class="rwi">${L.cur[1]}</span><div class="f"><b>${L.cur[2]}</b> · ${p.total} điểm
    ${g ? `<div class="sm">🎁 ${h(g.t)}: ${Math.min(p.total, g.n)}/${g.n}</div>` : L.next ? `<div class="sm">Còn ${L.next[0] - p.total} điểm để lên ${L.next[1]} ${L.next[2]}</div>` : ''}</div><b>🏆 ›</b></div>`);
  $('#rwB').onclick = () => rwView();
  rwCheck(s, p);
}
function rwCheck(s, p) {   // chúc mừng khi lên cấp hoặc đạt phần thưởng
  const k = 'rwLast_' + s.id, old = LS.get(k, null); LS.set(k, p.total); if (old === null || p.total <= old) return;
  const up = rwLv(p.total).i > rwLv(old).i, gl = rwGoals(s).filter(x => !x.g && old < x.n && p.total >= x.n);
  if (up) rwParty(`${rwLv(p.total).cur[1]} Lên cấp ${rwLv(p.total).cur[2]}!`, `Con giỏi quá! Con đã lên cấp ${rwLv(p.total).cur[2]}.`);
  else if (gl.length) rwParty(`🎁 Đạt phần thưởng: ${gl[0].t}`, `Chúc mừng con! Con đã đủ điểm để nhận phần thưởng ${gl[0].t}.`);
  else if (Math.floor(p.total / 5) > Math.floor(old / 5)) toast(`🎉 Nhãn dán mới: ${RW_ST[Math.min(RW_ST.length, Math.floor(p.total / 5)) - 1]}`, 'ok');
}
function rwParty(title, speech) {
  const c = document.createElement('div'); c.className = 'confetti';
  c.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;animation-delay:${Math.random() * .8}s">${pick(['🎉', '⭐', '🎈', '🌟', '🎊', '💖'])}</i>`).join('') + `<div class="cbox"><h2>${h(title)}</h2><button class="btn p">Tuyệt vời!</button></div>`;
  document.body.appendChild(c); beep(true); say(speech);
  const close = () => c.remove(); c.querySelector('button').onclick = close; setTimeout(close, 7000);
}
function rwView() {
  const s = curStu(); if (!s) return;
  const p = rwPts(s.id), L = rwLv(p.total), ph = S.me.role === 'ph', G = rwGoals(s), nSt = Math.min(RW_ST.length, Math.floor(p.total / 5));
  const pc = L.next ? (p.total - L.cur[0]) / (L.next[0] - L.cur[0]) * 100 : 100;
  modal(`${head('🏆 Khen thưởng · ' + h(s.name))}
    <div class="rwhero"><div class="rwbig">${L.cur[1]}</div><b>${L.cur[2]}</b><div class="mu">${p.total} điểm thưởng${p.streak ? ' · 🔥 ' + p.streak + ' ngày liền' : ''}</div>
      <div class="rwp"><i style="width:${pc}%"></i></div><div class="sm mu">${L.next ? `Còn ${L.next[0] - p.total} điểm để lên ${L.next[1]} ${L.next[2]}` : 'Đã đạt cấp cao nhất!'}</div></div>
    <div class="rwsum"><span>📚 Bài học<b>${p.learn}⭐</b></span><span>📖 Truyện<b>${p.story}⭐</b></span><span>🎮 Trò chơi<b>${p.game}</b></span></div>
    <h3>🎁 Phần thưởng bố mẹ hứa</h3>
    ${G.length ? G.map((g, i) => `<div class="item rwg ${g.g ? 'gv' : ''}"><div class="f"><b>${h(g.t)}</b><div class="rwp"><i style="width:${Math.min(100, p.total / g.n * 100)}%"></i></div>
      <div class="sm mu">${g.g ? '✅ Đã nhận ngày ' + dmy(g.g) : p.total >= g.n ? '🎉 Đủ điểm! Xin bố mẹ nhận thưởng' : `${p.total}/${g.n} điểm`}</div></div>
      ${ph ? `${!g.g && p.total >= g.n ? `<button class="btn ok s" data-gv="${i}">Trao</button>` : ''}<button class="btn o s" data-gd="${i}">🗑</button>` : ''}</div>`).join('') : `<p class="mu sm">${ph ? 'Chưa có. Đặt phần thưởng để con có mục tiêu cố gắng.' : 'Bố mẹ chưa đặt phần thưởng.'}</p>`}
    ${ph ? `<div class="row gap" style="margin:6px 0 12px"><input id="gT" class="f" placeholder="VD: Đi công viên, mua truyện…"><input id="gN" type="number" inputmode="numeric" style="width:80px" placeholder="Điểm" value="${Math.max(10, Math.ceil((p.total + 20) / 10) * 10)}"><button class="btn p" id="gAdd">＋</button></div>` : ''}
    <h3>🌟 Bộ sưu tập nhãn dán <span class="mu sm">(${nSt}/${RW_ST.length} · cứ 5 điểm được 1)</span></h3>
    <div class="stk">${RW_ST.map((e, i) => `<span class="${i < nSt ? 'got' : ''}">${i < nSt ? e : '❔'}</span>`).join('')}</div>
    <h3>📜 Cách tính điểm</h3><p class="sm mu">Mỗi ⭐ ở Bài học và Tiếng Anh (lấy điểm cao nhất mỗi bài), mỗi ⭐ khi trả lời câu hỏi truyện, mỗi lượt chơi hết trò chơi +1 (tối đa ${rwGameMax}/ngày).</p>
    <button class="btn o w" id="gCert">🖨 In giấy khen</button>`, el => {
    const q = (x, f) => { const b = el.querySelector(x); if (b) b.onclick = f; };
    q('#gAdd', () => { const t = val(el, 'gT'), n = +val(el, 'gN'); if (!t || !(n > 0)) return toast('Nhập phần thưởng và số điểm', 'er'); rwSaveGoals(s, G.concat([{ i: cid(), t, n, g: '' }])); setTimeout(rwView, 60); toast('Đã đặt phần thưởng', 'ok'); });
    el.querySelectorAll('[data-gv]').forEach(b => b.onclick = () => { const L2 = G.slice(); L2[+b.dataset.gv] = Object.assign({}, L2[+b.dataset.gv], { g: today() }); rwSaveGoals(s, L2); rwParty('🎁 ' + L2[+b.dataset.gv].t, 'Bố mẹ trao thưởng cho con. Con giỏi lắm!'); setTimeout(rwView, 60); });
    el.querySelectorAll('[data-gd]').forEach(b => dblTap(b, '🗑', () => { rwSaveGoals(s, G.filter((_, i) => i !== +b.dataset.gd)); setTimeout(rwView, 60); }));
    q('#gCert', () => rwCert(s, p, L));
  });
}
function rwCert(s, p, L) {
  $('#print').innerHTML = `<div class="cert"><div class="cb">🏆</div><h1>GIẤY KHEN</h1><p>Bố mẹ khen tặng con</p><h2>${h(s.name)}</h2>
    <p>Đã chăm chỉ học tập, đạt <b>${p.total} điểm thưởng</b> và lên cấp <b>${L.cur[1]} ${L.cur[2]}</b>.</p>
    <p>📚 Bài học ${p.learn}⭐ · 📖 Truyện ${p.story}⭐ · 🎮 Trò chơi ${p.game}</p><p class="cd">Ngày ${dmy(today())}</p><p class="cs">Bố mẹ<br><br><br></p></div>`;
  window.print();
}
const _renderRW = render;
render = function () { _renderRW(); try { rwBar(); } catch (e) { } };
const _vGameRW = vGame; vGame = function () { _vGameRW(); try { rwBar(); } catch (e) { } };
const _vStoryRW = vStory; vStory = function () { _vStoryRW(); try { rwBar(); } catch (e) { } };
const _vLearnRW = vLearn; vLearn = function () { _vLearnRW(); try { rwBar(); } catch (e) { } };
