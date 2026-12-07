/* GD TIỂU HỌC 2.29 — cảnh nền sinh động, bảng gỗ tiêu đề, thẻ "Lịch kiểm tra" kiểu áp phích */
'use strict';
(function () {
  const sc = document.createElement('div'); sc.className = 'scene';
  sc.innerHTML = '<div class="sun"></div><div class="cl c1"></div><div class="cl c2"></div><div class="cl c3"></div><div class="hill"></div><div class="hill h2"></div><span class="fl f1">🌻</span><span class="fl f2">🌼</span><span class="fl f3">🌷</span>';
  document.body.prepend(sc);
})();
const KBAN = { learn: ['📚 BÀI HỌC', 'Chương trình GDPT 2018'], eng: ['🇬🇧 TIẾNG ANH', 'Lộ trình SmartKids · SuperKids'], game: ['🎮 TRÒ CHƠI', 'Vừa chơi vừa học'], story: ['📖 TRUYỆN HAY', 'Nghe kể · đọc · trả lời'] };
/* Lịch kiểm tra: cfg.ex = [{m: tên môn, d: yyyy-mm-dd, sj: mã môn, t: tên kỳ}] — mặc định lớp 1: lịch cuối HK I năm học 2026–2027 */
const EX_DEF = { '1': [{ t: 'Kiểm tra cuối học kỳ I · 2026 – 2027', m: 'Tiếng Việt', d: '2026-12-23', sj: 'tv' }, { t: 'Kiểm tra cuối học kỳ I · 2026 – 2027', m: 'Toán', d: '2026-12-24', sj: 'toan' }] };
const exOf = s => { const c = cfgOf(s); return Array.isArray(c.ex) ? c.ex : (EX_DEF[progOf(s)] || []); };
const KWD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const dLeft = d => Math.round((new Date(d + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5);
function examCard(s) {
  const L = exOf(s).filter(x => dLeft(x.d) >= -1); if (!L.length) return '';
  const col = [['#f9a8d4', '#fce7f3'], ['#93c5fd', '#dbeafe'], ['#86efac', '#dcfce7'], ['#fcd34d', '#fef3c7']];
  return `<div class="card exam" id="exC"><div class="eh">📢 THÔNG BÁO</div><div class="es">${h(L[0].t || 'Lịch kiểm tra')}</div>
    <div class="eg">${L.map((x, i) => { const n = dLeft(x.d), wd = KWD[new Date(x.d + 'T00:00:00').getDay()];
      return `<div class="eb ${n < 0 ? 'past' : ''}" style="--ec:${col[i % 4][0]};--eb:${col[i % 4][1]}"><b>Môn ${h(x.m)}</b><div class="ed">📅 ${wd}, ${dmy(x.d)}</div>
      <div class="ec">${n > 0 ? `Còn <b style="display:inline;background:none;padding:0;color:#dc2626">${n}</b> ngày` : n === 0 ? '🔔 Hôm nay kiểm tra!' : 'Đã kiểm tra'}</div>
      ${x.sj && n >= 0 ? `<button class="btn ok s" data-exo="${x.sj}">✍️ Ôn tập</button>` : ''}</div>`; }).join('')}</div>
    <div class="ent">Cố lên con! Ôn bài mỗi ngày một chút nhé! 💪</div>${S.me.role === 'ph' ? '<button class="btn o s w" id="exE" style="margin-top:8px">✏ Sửa lịch kiểm tra</button>' : ''}</div>`;
}
function examForm(s) {
  const L = exOf(s).slice(), subj = (typeof progSubj === 'function' ? progSubj(progOf(s)) : SUBJ).filter(x => !/^Ôn tập/.test(x.name));
  const row = (x, i) => `<div class="row gap" style="margin-bottom:6px" data-r="${i}"><select class="f exm">${subj.map(z => `<option value="${z.id}" ${z.id === x.sj ? 'selected' : ''}>${h(z.name)}</option>`).join('')}</select><input type="date" class="exd" value="${x.d || today()}" style="width:150px"><button class="btn o s exx">✕</button></div>`;
  modal(`${head('📢 Lịch kiểm tra · ' + h(s.name))}<label>Tên kỳ kiểm tra</label><input id="exT" value="${h((L[0] || {}).t || 'Kiểm tra cuối học kỳ I')}">
    <div id="exL" style="margin-top:10px">${L.map(row).join('')}</div><button class="btn o w" id="exA">＋ Thêm môn</button><div style="height:10px"></div><button class="btn p w" id="exS">Lưu</button>`, el => {
    el.querySelector('#exA').onclick = () => el.querySelector('#exL').insertAdjacentHTML('beforeend', row({ sj: (subj[0] || {}).id, d: today() }, Date.now()));
    el.addEventListener('click', e => { if (e.target.classList.contains('exx')) e.target.closest('[data-r]').remove(); });
    el.querySelector('#exS').onclick = () => {
      const t = val(el, 'exT'), ex = [...el.querySelectorAll('[data-r]')].map(r => { const id = r.querySelector('.exm').value, sj = subj.find(z => z.id === id) || {};
        return { t, m: (sj.name || '').replace(/^.*·\s*/, ''), sj: id, d: r.querySelector('.exd').value }; }).filter(x => x.d).sort((a, b) => a.d < b.d ? -1 : 1);
      const c = cfgOf(s); c.ex = ex; const x = Object.assign({}, s, { note: withCfg(s.note, c) }); mut('saveStudent', { student: x }, () => upsert('students', x));
      closeModal(); toast('Đã lưu lịch kiểm tra', 'ok'); setTimeout(render, 80);
    };
  });
}
function kidDecor() {
  const v = $('#v'); if (!v) return;
  const k = KBAN[S.tab]; if (k && !$('#kban')) v.insertAdjacentHTML('afterbegin', `<div class="kban" id="kban">${k[0]}<small>${k[1]}</small></div>`);
  const s = curStu();
  if (s && (S.tab === 'learn' || S.tab === 'home') && !$('#exC')) {
    const html = examCard(s); if (html) { const a = $('#rwB') || $('#kban'); if (a) a.insertAdjacentHTML('afterend', html); else v.insertAdjacentHTML('afterbegin', html);
      v.querySelectorAll('[data-exo]').forEach(b => b.onclick = () => { if (S.tab !== 'learn') go('learn'); setTimeout(() => subjView(b.dataset.exo), 120); });
      const e = $('#exE'); if (e) e.onclick = () => examForm(s); }
  }
}
['render', 'vGame', 'vStory', 'vLearn'].forEach(fn => { const o = window[fn]; if (typeof o !== 'function') return; window[fn] = function () { const r = o.apply(this, arguments); try { kidDecor(); } catch (e) { } return r; }; });
