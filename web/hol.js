/* GD TIỂU HỌC 2.35 — Lịch nghỉ (Tết, hè, lễ) của từng học sinh: thẻ áp phích Tết, đếm ngược, đang nghỉ / ngày đi học lại;
   trong ngày nghỉ, lịch chính khóa ở trường tự ẩn. Lưu trong hồ sơ học sinh (cfg.hol) nên đồng bộ mọi máy. */
'use strict';
const holOf = s => { const L = cfgOf(s || {}).hol; return Array.isArray(L) ? L.filter(x => x && x.from && x.to) : []; };
const hD = s => new Date(s + 'T00:00:00');
const hDays = (a, b) => Math.round((hD(b) - hD(a)) / 864e5);
const HWD = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const hAdd = (s, n) => { const d = hD(s); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function holOn(sid, date) { const s = (S.data.allStudents || S.data.students || []).find(x => x.id === sid); return holOf(s).find(x => date >= x.from && date <= x.to); }
/* Ngày cụ thể của thứ d (1=T2 … 7=CN) trong tuần hiện tại */
const wdDate = d => { const t = hD(today()), w = t.getDay() || 7; return hAdd(today(), (+d || 7) - w); };
const _dayItemsH = dayItems;
dayItems = function (sid, d) { const L = _dayItemsH.apply(this, arguments); try { if (holOn(sid, wdDate(d))) return L.filter(x => x.kind !== 'ck'); } catch (e) { } return L; };
function holCard(s) {
  const t = today(), L = holOf(s).filter(x => x.to >= t && hDays(t, x.from) <= 90).sort((a, b) => a.from < b.from ? -1 : 1); if (!L.length) return '';
  return L.map((x, i) => { const tet = /t[ếe]t/i.test(x.t || ''), tot = hDays(x.from, x.to) + 1, before = t < x.from, left = before ? hDays(t, x.from) : 0, back = hAdd(x.to, 1), dayN = before ? 0 : hDays(x.from, t) + 1;
    return `<div class="card hol ${tet ? 'tet' : ''}" data-hol="${i}">${tet ? '<span class="hl hl1">🏮</span><span class="hl hl2">🏮</span><span class="hm hm1">🌼</span><span class="hm hm2">🌸</span>' : ''}
      <div class="ht">${h(x.t || 'Lịch nghỉ')}</div>
      <div class="hg"><div class="hc"><i></i><b>TỪ NGÀY</b><div class="hd">${dmy(x.from)}</div><div class="hn">${h(x.fl || HWD[hD(x.from).getDay()])}</div></div>
        <div class="hc"><i></i><b>ĐẾN HẾT NGÀY</b><div class="hd">${dmy(x.to)}</div><div class="hn">${h(x.tl || HWD[hD(x.to).getDay()])}</div></div></div>
      <div class="htot">TỔNG THỜI GIAN: ${tot} NGÀY</div>
      <div class="hcd">${before ? `Còn <b>${left}</b> ngày nữa là được nghỉ${tet ? ' Tết 🧧' : ' 🎉'}` : `${tet ? '🧧 Đang nghỉ Tết' : '🎉 Đang nghỉ'} · ngày ${dayN}/${tot} · Đi học lại: <b>${HWD[hD(back).getDay()]}, ${dmy(back)}</b>`}</div>
      ${S.me.role === 'ph' ? '<button class="btn o s w hedit" style="margin-top:8px">✏ Sửa lịch nghỉ</button>' : ''}</div>`; }).join('');
}
function holForm(s) {
  const L = holOf(s).slice(); if (!L.length) L.push({ t: '', from: today(), to: today() });
  const row = (x, i) => `<div class="card" data-hr="${i}" style="padding:10px"><label>Tên đợt nghỉ</label><input class="h_t" value="${h(x.t || '')}" placeholder="VD: Nghỉ Tết Nguyên Đán, nghỉ hè">
    <div class="g2"><div><label>Từ ngày</label><input type="date" class="h_f" value="${x.from}"></div><div><label>Đến hết ngày</label><input type="date" class="h_to" value="${x.to}"></div></div>
    <div class="g2"><div><label>Ghi chú ngày bắt đầu</label><input class="h_fl" value="${h(x.fl || '')}" placeholder="VD: 25 tháng Chạp"></div><div><label>Ghi chú ngày kết thúc</label><input class="h_tl" value="${h(x.tl || '')}" placeholder="VD: Mùng 5 Tết"></div></div>
    <button class="btn o s h_x" style="color:var(--er)">🗑 Bỏ đợt nghỉ này</button></div>`;
  modal(`${head('📅 Lịch nghỉ · ' + h(s.name))}<div id="hL">${L.map(row).join('')}</div><button class="btn o w" id="hA">＋ Thêm đợt nghỉ</button><div style="height:10px"></div><button class="btn p w" id="hS">Lưu</button>`, el => {
    el.querySelector('#hA').onclick = () => el.querySelector('#hL').insertAdjacentHTML('beforeend', row({ t: '', from: today(), to: today() }, Date.now()));
    el.addEventListener('click', e => { if (e.target.classList.contains('h_x')) e.target.closest('[data-hr]').remove(); });
    el.querySelector('#hS').onclick = () => {
      const hol = [...el.querySelectorAll('[data-hr]')].map(r => ({ t: r.querySelector('.h_t').value.trim(), from: r.querySelector('.h_f').value, to: r.querySelector('.h_to').value, fl: r.querySelector('.h_fl').value.trim(), tl: r.querySelector('.h_tl').value.trim() }))
        .filter(x => x.from && x.to).map(x => x.to < x.from ? Object.assign(x, { from: x.to, to: x.from }) : x);
      const c = cfgOf(s); c.hol = hol; const x = Object.assign({}, s, { note: withCfg(s.note, c) }); mut('saveStudent', { student: x }, () => upsert('students', x));
      closeModal(); toast('Đã lưu lịch nghỉ', 'ok'); setTimeout(render, 80);
    };
  });
}
function holDecor() {
  if (!S.data || !['home', 'learn'].includes(S.tab) || $('.hol')) return;
  const s = curStu(), v = $('#v'); if (!s || !v) return;
  const html = holCard(s); if (!html) return;
  const a = $('#exC') || $('#rwB') || $('#kban'); if (a) a.insertAdjacentHTML('afterend', html); else v.insertAdjacentHTML('afterbegin', html);
  v.querySelectorAll('.hol .hedit').forEach(b => b.onclick = () => holForm(s));
}
const _renderHol = render;
render = function () { const r = _renderHol.apply(this, arguments); try { holDecor(); } catch (e) { } return r; };
/* Lối vào sửa lịch nghỉ khi chưa có: trong form "Sửa lịch kiểm tra" và tìm kiếm */
const _examFormH = examForm;
examForm = function (s) { const r = _examFormH.apply(this, arguments); try { const m = $('#modal #exS'); if (m) m.insertAdjacentHTML('afterend', '<button class="btn o w" id="exHol" style="margin-top:8px">📅 Lịch nghỉ (Tết, hè…)</button>'), $('#exHol').onclick = () => holForm(s); } catch (e) { } return r; };
const _studentFormH = studentForm;
studentForm = function (s) { const r = _studentFormH.apply(this, arguments); try { const d = $('#modal #dob'); if (d && s && s.id) { d.insertAdjacentHTML('afterend', '<button class="btn o s w" id="sfHol" style="margin-top:6px">📅 Lịch nghỉ Tết, hè, lễ của bé</button>'); $('#sfHol').onclick = () => holForm(s); } } catch (e) { } return r; };
