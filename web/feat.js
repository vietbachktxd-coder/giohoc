/* GD TIỂU HỌC 2.47 — Tính năng mới tham khảo các ứng dụng học trực tuyến (Duolingo, VioEdu, Monkey, Khan Academy, Kahoot, Quizlet):
   1) Hôm nay học gì — gợi ý cá nhân hóa (học thích ứng)   2) Nhiệm vụ hằng ngày + rương báu
   3) Sổ tay câu sai — luyện lại đúng câu đã làm sai       4) Thử thách 60 giây (thi tốc độ)
   5) Bảng xếp hạng gia đình theo tuần                     6) Báo cáo tuần cho phụ huynh */
'use strict';
const FT = {
  mk: sid => 'mist_' + sid,
  mist: sid => LS.get(FT.mk(sid), []),
  setMist: (sid, L) => LS.set(FT.mk(sid), L.slice(-80)),
  key: q => String(q.t).replace(/^🔁 /, '') + '¦' + String(q.big || '') + '¦' + String(q.o),
  wk: () => { const d = new Date(); d.setDate(d.getDate() - 6); return ymd(d); },
  unitSubj: (() => { let M = null; return id => { if (!M) { M = {}; ALL_SUBJ.forEach(s => s.units.forEach(u => { if (!u[0].startsWith('#')) M[u[0]] = s; })); } return M[id]; }; })()
};
/* ---------- 3) Sổ tay câu sai ---------- */
{ const _ans = answer;
  answer = function (i, b) {
    const q = P && P.qs[P.i], first = P && !P.tries, box = $('#play');
    if (q && P && !(box && box.dataset.lock)) {
      if (i !== q.a && first && P.u.id !== 'zfast' && !q.trace) { const L = FT.mist(P.sid).filter(x => FT.key(x.q) !== FT.key(q)); const c = {}; ['t', 'o', 'a', 'big', 'say', 'lang', 'sayAns', 'long'].forEach(k => { if (q[k] != null) c[k] = q[k]; }); L.push({ u: P.u.id, q: c, at: today() }); FT.setMist(P.sid, L); }
      if (i === q.a && first && P.u.id === 'zmist') FT.setMist(P.sid, FT.mist(P.sid).filter(x => FT.key(x.q) !== FT.key(q)));
    }
    return _ans.apply(this, arguments);
  };
}
const MIST_S = { id: 'zmist', name: 'Ôn câu sai', ic: '🔁', col: '#e11d48', units: [] };
{ const _pl = play;
  play = function (unit) {
    if (unit === 'zmist') { const sid = curSid(), L = FT.mist(sid); if (!L.length) return modal(`${head('🔁 Sổ tay câu sai')}<p style="font-size:18px">Chưa có câu sai nào. Con giỏi quá! 🎉</p><button class="btn p w" data-x>Đóng</button>`);
      const src = shuf(L.slice()); let k = 0; const gen = () => { const x = src[k++ % src.length]; const q = JSON.parse(JSON.stringify(x.q)); q.t = '🔁 ' + q.t.replace(/^🔁 /, ''); return q; };
      MIST_S.units = [['zmist', 'Ôn câu sai', gen, '🔁']]; UNIT.zmist = { id: 'zmist', name: 'Ôn câu sai', gen, s: MIST_S, ic: '🔁' }; }
    return _pl.apply(this, arguments);
  };
}
/* ---------- 4) Thử thách 60 giây ---------- */
function fastPool() { const L = []; SUBJ.forEach(s => realU(s).forEach(u => { if (/^(zmist|kt_)/.test(u[0])) return; L.push(u); })); return L; }
function fastQ(pool) { for (let k = 0; k < 40; k++) { const u = pick(pool); try { const q = u[2](); if (q && q.o && !q.trace && !/data-(seq|pn|tempo|chord)/.test(String(q.big || '')) && q.o.length <= 4) return q; } catch (e) { } } return { t: '2 + 3 = ?', o: ['5', '4', '6'], a: 0 }; }
function fastStart() {
  const sid = curSid(), pool = fastPool(); if (!pool.length) return;
  let box = $('#play'); if (!box) { box = document.createElement('div'); box.id = 'play'; document.body.appendChild(box); } box.style.display = 'flex';
  const F = { sid, score: 0, miss: 0, end: Date.now() + 60000, q: null, run: true }; window.__F = F;
  const tick = () => { if (!F.run) return; const left = Math.max(0, F.end - Date.now()), el = $('#fT'), bar = $('#fB'); if (el) el.textContent = Math.ceil(left / 1000); if (bar) bar.style.width = (left / 600) + '%'; if (left <= 0) return done(); requestAnimationFrame(tick); };
  const show = () => { const q = F.q = fastQ(pool);
    box.innerHTML = `<div class="ptop"><button class="btn s o" id="fX">✕</button><div class="pbar f"><i id="fB" style="width:100%;background:#f59e0b;transition:none"></i></div><b class="fsc">⚡ <span id="fS">${F.score}</span> · ⏱ <span id="fT">60</span></b></div>
      <div class="pq"><div class="pt">${h(q.t)}</div>${q.big ? `<div class="pbig">${q.big}</div>` : ''}</div>
      <div class="popts ${q.long || q.o.some(x => String(x).replace(/<[^>]+>/g, '').length > 14) ? 'long' : ''}">${q.o.map((x, i) => `<button data-f="${i}">${x}</button>`).join('')}</div>`;
    $('#fX').onclick = () => { F.run = false; endPlay(); };
    box.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { if (!F.run) return; const ok = +b.dataset.f === F.q.a; beep(ok); if (ok) { F.score++; b.classList.add('ok'); } else { F.miss++; b.classList.add('no'); box.querySelector(`[data-f="${F.q.a}"]`).classList.add('hint'); vib(); } setTimeout(() => F.run && show(), ok ? 220 : 650); });
    tick(); };
  const done = () => { F.run = false; const bk = 'fast_' + sid, best = LS.get(bk, 0), rec = F.score > best; if (rec) LS.set(bk, F.score); LS.set('fastDay_' + sid, today());
    box.innerHTML = `<div class="pend"><div style="font-size:84px">${rec ? '🏆' : '⚡'}</div><h2>${rec ? 'Kỷ lục mới!' : 'Hết giờ!'}</h2><p style="font-size:22px">Đúng <b>${F.score}</b> câu trong 60 giây${F.miss ? ` · sai ${F.miss}` : ''}</p><p class="sm">Kỷ lục: ${Math.max(best, F.score)} câu</p>
      <div class="row gap" style="margin-top:18px;justify-content:center"><button class="btn o big" id="fA">↻ Chơi lại</button><button class="btn p big" id="fE">Về trang Học</button></div></div>`;
    say(rec ? `Kỷ lục mới! Con đúng ${F.score} câu.` : `Hết giờ! Con đúng ${F.score} câu.`); if (rec || F.score >= 10) confetti();
    $('#fA').onclick = fastStart; $('#fE').onclick = endPlay; };
  say('Bắt đầu! Trả lời thật nhanh nhé!'); show();
}
/* ---------- 2) Nhiệm vụ hằng ngày ---------- */
function questsOf(sid) {
  const st = statOf(sid), td = today(), R = st.R.filter(x => dayOf(x.at) === td), old = new Set(st.R.filter(x => dayOf(x.at) < td).map(x => x.unit));
  const P0 = [
    ['📘', 'Học 2 bài', Math.min(2, R.filter(x => x.unit !== 'zmist').length), 2],
    ['⭐', 'Đạt 3 sao một bài', Math.min(1, R.filter(x => +x.stars === 3).length), 1],
    ['⏱', 'Học 10 phút', Math.min(10, Math.floor(st.todaySecs / 60)), 10],
    ['🔁', 'Làm lại một bài đã học', Math.min(1, R.filter(x => old.has(x.unit)).length), 1],
    ['⚡', 'Chơi Thử thách 60 giây', LS.get('fastDay_' + sid, '') === td ? 1 : 0, 1]
  ];
  if (FT.mist(sid).length) P0.push(['🩹', 'Ôn câu sai một lần', Math.min(1, R.filter(x => x.unit === 'zmist').length), 1]);
  const seed = +td.replace(/-/g, '') + sid.length, idx = P0.map((_, i) => i).sort((a, b) => ((a * 7919 + seed) % 97) - ((b * 7919 + seed) % 97));
  return [0, ...idx.filter(i => i !== 0)].slice(0, 3).map(i => P0[i]);
}
function chestOpen(sid) { LS.set('chest_' + sid, today()); beep(true);
  modal(`${head('🎁 Rương báu hôm nay')}<div style="text-align:center"><div style="font-size:96px">🎉</div><h2>Hoàn thành mọi nhiệm vụ!</h2><p style="font-size:18px">${h(SN(sid))} được tặng huy hiệu <b>Chăm chỉ ${new Date().getDate()}/${new Date().getMonth() + 1}</b> 🏅</p><button class="btn p w" data-x>Tuyệt vời!</button></div>`);
  say('Hoan hô! Con đã hoàn thành mọi nhiệm vụ hôm nay!'); }
/* ---------- 1) Hôm nay học gì ---------- */
function suggestOf(sid) {
  const st = statOf(sid), out = [], n = FT.mist(sid).length;
  if (n) out.push(['zmist', '🔁', `Ôn ${n} câu đã làm sai`, 'Sổ tay câu sai']);
  const weak = Object.keys(st.best).filter(k => UNIT[k] && st.best[k].pct < .7).sort((a, b) => st.best[a].pct - st.best[b].pct)[0];
  if (weak) out.push([weak, UNIT[weak].ic || '📌', 'Ôn lại: ' + UNIT[weak].name, UNIT[weak].s.name + ' · mới đúng ' + Math.round(st.best[weak].pct * 100) + '%']);
  const prog = SUBJ.filter(s => !s.kx || true).map(s => { const RU = realU(s), d = RU.filter(u => (st.best[u[0]] || {}).stars >= 2).length, nx = RU.find(u => !((st.best[u[0]] || {}).stars >= 2)); return { s, r: RU.length ? d / RU.length : 1, nx }; }).filter(x => x.nx && !/^zmist/.test(x.nx[0])).sort((a, b) => a.r - b.r);
  const seen = new Set(); for (const x of prog) { if (out.length >= 3) break; if (seen.has(x.s.id)) continue; seen.add(x.s.id); out.push([x.nx[0], x.nx[3] || x.s.ic, x.nx[1], x.s.name + ' · bài tiếp theo']); }
  return out.slice(0, 3);
}
/* ---------- 5) Bảng xếp hạng gia đình ---------- */
function boardHtml() {
  const L = stuL(); if (L.length < 2) return ''; const w = FT.wk();
  const rows = L.map(s => { const R = rowsOf(s.id).filter(x => dayOf(x.at) >= w); return { s, stars: R.reduce((a, x) => a + (+x.stars || 0), 0), n: R.length, m: Math.round(R.reduce((a, x) => a + (+x.secs || 0), 0) / 60) }; }).sort((a, b) => b.stars - a.stars || b.m - a.m);
  const md = ['🥇', '🥈', '🥉'];
  return `<div class="card ftb"><b>🏆 Bảng xếp hạng gia đình · 7 ngày</b>${rows.map((r, i) => `<div class="ftr${r.s.id === curSid() ? ' me' : ''}"><span class="md">${md[i] || i + 1}</span><span class="f">${h(r.s.name)}</span><span>⭐ ${r.stars}</span><span class="sm">${r.n} bài · ${r.m} phút</span></div>`).join('')}</div>`;
}
/* ---------- 6) Báo cáo tuần ---------- */
function weekReport() {
  const sid = curSid(), days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return ymd(d); });
  const R = rowsOf(sid).filter(x => dayOf(x.at) >= days[0] && x.unit !== 'zmist'), mins = days.map(d => Math.round(R.filter(x => dayOf(x.at) === d).reduce((a, x) => a + (+x.secs || 0), 0) / 60));
  const tot = R.length, sc = R.reduce((a, x) => a + (+x.score || 0), 0), tt = R.reduce((a, x) => a + (+x.total || 0), 0), acc = tt ? Math.round(sc / tt * 100) : 0, mx = Math.max(10, ...mins);
  const BY = {}; R.forEach(x => { const s = FT.unitSubj(x.unit); const k = s ? s.name : 'Khác'; (BY[k] = BY[k] || { sc: 0, tt: 0, n: 0, ic: s ? s.ic : '📘' }); BY[k].sc += +x.score || 0; BY[k].tt += +x.total || 0; BY[k].n++; });
  const subs = Object.entries(BY).map(([k, v]) => ({ k, ...v, p: v.tt ? Math.round(v.sc / v.tt * 100) : 0 })).sort((a, b) => b.n - a.n);
  const good = subs.filter(x => x.p >= 85 && x.n >= 1).map(x => x.k), weak = subs.filter(x => x.p < 70).map(x => x.k), TD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const bw = 34, gap = 12, H = 120, svg = `<svg viewBox="0 0 ${7 * (bw + gap)} ${H + 34}" style="width:100%;max-width:420px;height:auto">${mins.map((m, i) => { const bh = Math.round(m / mx * H), x = i * (bw + gap) + gap / 2; return `<rect x="${x}" y="${H - bh + 14}" width="${bw}" height="${Math.max(2, bh)}" rx="6" fill="${days[i] === today() ? '#f97316' : '#38bdf8'}"/><text x="${x + bw / 2}" y="${H - bh + 10}" text-anchor="middle" font-size="12" fill="#334155">${m || ''}</text><text x="${x + bw / 2}" y="${H + 30}" text-anchor="middle" font-size="12" fill="#64748b">${TD[new Date(days[i]).getDay()]}</text>`; }).join('')}</svg>`;
  modal(`${head('📊 Báo cáo tuần · ' + h(SN(sid)))}
    <div class="ftk"><div><b>${mins.reduce((a, b) => a + b, 0)}</b><span>phút học</span></div><div><b>${tot}</b><span>bài đã làm</span></div><div><b>${acc}%</b><span>trả lời đúng</span></div><div><b>${statOf(sid).streak}</b><span>ngày liên tiếp</span></div></div>
    <p class="sm" style="margin:10px 0 2px">Thời gian học mỗi ngày (phút)</p>${svg}
    ${subs.length ? `<p class="sm" style="margin:10px 0 4px">Kết quả theo môn</p>${subs.map(x => `<div class="ftr"><span>${x.ic}</span><span class="f">${h(x.k)}</span><span class="sm">${x.n} bài</span><span style="color:${x.p >= 85 ? '#16a34a' : x.p >= 70 ? '#ca8a04' : '#dc2626'};font-weight:800">${x.p}%</span></div>`).join('')}` : '<p>Tuần này chưa có bài học nào.</p>'}
    ${good.length ? `<p>💪 <b>Học tốt:</b> ${good.map(h).join(', ')}</p>` : ''}${weak.length ? `<p>📌 <b>Cần ôn thêm:</b> ${weak.map(h).join(', ')}</p>` : ''}
    <p class="sm">Câu sai đang chờ ôn: <b>${FT.mist(sid).length}</b>. Mẹo: mỗi ngày học 15–20 phút đều đặn hiệu quả hơn học dồn.</p>
    <button class="btn p w" data-x>Đóng</button>`);
}
/* ---------- Gắn vào tab Bài học ---------- */
function featHtml() {
  const sid = curSid(); if (!sid) return '';
  const Qs = questsOf(sid), all = Qs.every(q => q[2] >= q[3]), opened = LS.get('chest_' + sid, '') === today(), sg = suggestOf(sid), nm = FT.mist(sid).length, best = LS.get('fast_' + sid, 0);
  return `<div class="ftwrap">
    <div class="card ftc"><b>🎯 Hôm nay học gì?</b><div class="ftsg">${sg.map(x => `<button class="ftsb" data-ftp="${x[0]}"><span class="ic">${x[1]}</span><span class="f"><b>${h(x[2])}</b><small>${h(x[3])}</small></span><span>›</span></button>`).join('') || '<p class="sm">Con đã học hết các bài! 🎉</p>'}</div></div>
    <div class="card ftc"><b>📋 Nhiệm vụ hôm nay</b>${Qs.map(q => `<div class="ftq${q[2] >= q[3] ? ' ok' : ''}"><span>${q[2] >= q[3] ? '✅' : q[0]}</span><span class="f">${q[1]}</span><span class="sm">${q[2]}/${q[3]}</span><i style="--w:${q[2] / q[3] * 100}%"></i></div>`).join('')}
      <button class="btn ${all && !opened ? 'p' : 'o'} w" id="ftChest" ${all && !opened ? '' : 'disabled'}>${opened ? '🎉 Đã mở rương hôm nay' : all ? '🎁 Mở rương báu!' : '🎁 Xong 3 nhiệm vụ để mở rương'}</button></div>
    <div class="fttools"><button class="ftt" data-ftp="zmist"><span>🔁</span><b>Sổ tay câu sai</b><small>${nm} câu</small></button><button class="ftt" id="ftFast"><span>⚡</span><b>Thử thách 60 giây</b><small>Kỷ lục ${best}</small></button>${S.me.role !== 'hs' ? '<button class="ftt" id="ftRep"><span>📊</span><b>Báo cáo tuần</b><small>Cho phụ huynh</small></button>' : ''}</div>
    ${boardHtml()}</div>`;
}
{ const _rf = render;
  render = function () { const r = _rf.apply(this, arguments);
    try { if (S.tab === 'learn' && S.me) { const v = $('#v'), g = v && v.querySelector('.sgrid'); if (g && !v.querySelector('.ftwrap')) { g.insertAdjacentHTML('beforebegin', featHtml());
      v.querySelectorAll('[data-ftp]').forEach(b => b.onclick = () => play(b.dataset.ftp)); const f = $('#ftFast'); if (f) f.onclick = fastStart; const rp = $('#ftRep'); if (rp) rp.onclick = weekReport; const c = $('#ftChest'); if (c) c.onclick = () => { chestOpen(curSid()); render(); }; } } } catch (e) { console.warn('feat', e); }
    return r; };
}
/* Kết thúc bài học / thử thách → cập nhật lại nhiệm vụ */
{ const _ep = endPlay; endPlay = function () { if (window.__F) window.__F.run = false; return _ep.apply(this, arguments); }; }
/* ---------- 2.51: Nhật ký lỗi trong Cài đặt ---------- */
function errLogView() { const L = (window.ERRLOG ? ERRLOG.get() : []).slice().reverse();
  const txt = `GD Tiểu học ${APP_VERSION} · ${navigator.userAgent.replace(/^.*?\(([^)]*)\).*$/, '$1')}\n` + L.map(e => `${e.t} [${e.v} · ${e.tab}] ${e.m} ${e.s}${e.n > 1 ? ' ×' + e.n : ''}`).join('\n');
  modal(`${head('🐞 Nhật ký lỗi')}<p class="sm">Phiên bản ${APP_VERSION}. ${L.length ? `${L.length} lỗi gần nhất trên máy này. Bấm <b>Sao chép</b> rồi dán gửi hỗ trợ để sửa nhanh.` : 'Chưa ghi nhận lỗi nào trên máy này. 👍'}</p>
    ${L.length ? `<pre class="errpre">${h(txt)}</pre>` : ''}<div class="row gap">${L.length ? '<button class="btn p f" id="elC">📋 Sao chép</button><button class="btn o" id="elX">🗑 Xóa</button>' : ''}<button class="btn o f" data-x>Đóng</button></div>`);
  const c = $('#elC'); if (c) c.onclick = async () => { try { await navigator.clipboard.writeText(txt); toast('Đã sao chép', 'ok'); } catch (e) { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); toast('Đã sao chép', 'ok'); } };
  const x = $('#elX'); if (x) x.onclick = () => { ERRLOG.clear(); closeModal(); toast('Đã xóa nhật ký lỗi', 'ok'); }; }
{ const _rl = render;
  render = function () { const r = _rl.apply(this, arguments);
    try { if (S.tab === 'more') { const v = $('#v'); if (v && !v.querySelector('#elCard')) { const n = window.ERRLOG ? ERRLOG.get().length : 0;
      v.insertAdjacentHTML('beforeend', `<div class="card" id="elCard"><div class="row" style="justify-content:space-between;align-items:center"><span><b>🐞 Nhật ký lỗi & phiên bản</b><div class="mu sm">Bản ${APP_VERSION}${n ? ` · ${n} lỗi được ghi lại` : ' · không có lỗi'}</div></span><button class="btn o s" id="elOpen">Xem</button></div></div>`);
      $('#elOpen').onclick = errLogView; } } } catch (e) { }
    return r; };
}
