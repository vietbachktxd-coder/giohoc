/* GD TIỂU HỌC 2.50 — Mầm non (3–5 tuổi, chưa biết đọc): câu hỏi và đáp án bằng HÌNH ẢNH + GIỌNG ĐỌC
   - Tự đọc to câu hỏi; mỗi đáp án có nút 🔊 nghe đọc (không tính là chọn)
   - Mọi đáp án đều có hình (kể cả đáp án sai, để bé không đoán theo "đáp án nào có hình")
   - Hình to, chữ nhỏ bên dưới; bé 3 tuổi: đáp án số có chấm tròn để đếm */
'use strict';
const MN_EMO = { 'Phía sau': '🔙', 'Ở dưới': '⬇️', 'Ở trên': '⬆️', 'Bên cạnh': '↔️', 'Dưới nước': '🌊', 'Trong nhà': '🏠', 'Dưới thấp': '⬇️', 'Cả hai chân': '🦶🦶', 'Tay phải': '👉', 'Không tay nào': '🚫', 'Tay trái': '👈', 'Không thấy gì': '🙈', 'Mặt của bạn': '😊', 'Lưng của bạn': '🧍', 'Chân của bạn': '🦶', 'Lúc nào cũng được': '🕐', 'Nửa đêm': '🌃', 'Im lặng': '🤐', 'Không thèm': '😤', 'Đưa đây': '🫴', 'Chạy đi': '🏃', 'Hắt hơi vào bạn': '🤧', 'Cười to': '😆', 'Gầm bàn': '🪑', 'Ra sân': '🏞️', 'Dưới ao': '🌊', 'Chơi một mình': '🧍' };
const MN_KW = [[/rửa tay|xà phòng/i, '🧼'], [/đánh răng/i, '🪥'], [/ngủ/i, '😴'], [/ăn/i, '🍚'], [/uống/i, '🥛'], [/cảm ơn/i, '🙏'], [/xin lỗi/i, '🙇'], [/chào/i, '👋'], [/khóc/i, '😢'], [/cười/i, '😄'], [/chạy/i, '🏃'], [/mẹ|bố|ông|bà/i, '👨‍👩‍👧'], [/nóng|lửa|bếp/i, '🔥'], [/nước/i, '💧'], [/sáng/i, '🌅'], [/trưa/i, '☀️'], [/tối|đêm/i, '🌙'], [/trên/i, '⬆️'], [/dưới/i, '⬇️'], [/trước/i, '⏩'], [/sau/i, '🔙'], [/trong/i, '📦'], [/ngoài/i, '🚪'], [/tay/i, '✋'], [/chân/i, '🦶'], [/mắt/i, '👀'], [/tai/i, '👂'], [/mũi/i, '👃'], [/miệng/i, '👄'], [/không/i, '🚫'], [/có/i, '✅']];
const PIC = /\p{Extended_Pictographic}|<svg|<img|<span style|class="sw|[▬◠◯△│〰⋀○●]/u;
const mnOn = () => { try { return /^mn/.test(progOf(curStu()) || ''); } catch (e) { return false; } };
const plain = s => String(s).replace(/<[^>]+>/g, ' ').replace(/[\p{Extended_Pictographic}\uFE0F\u200D●]/gu, ' ').replace(/\s+/g, ' ').trim();
function mnFix(q) {
  if (!q || q._mn || !q.o) return q; q._mn = 1; const age3 = /^mn3$/.test(progOf(curStu()) || ''), cnt = /mấy|đếm/i.test(q.t);
  q.o = q.o.map(o => { let t = String(o);
    if (/^\d+$/.test(t)) return age3 && cnt && +t <= 10 ? `<span class="onum">${t}</span><small class="odot">${'●'.repeat(+t)}</small>` : `<span class="onum">${t}</span>`;
    if (!PIC.test(t) && !/^.{1,2}$/.test(t)) { const e = MN_EMO[t] || (MN_KW.find(([r]) => r.test(t)) || [])[1]; if (e) t = e + ' ' + t; }
    const m = t.match(/^((?:\p{Extended_Pictographic}|\uFE0F|\u200D|[\u{1F3FB}-\u{1F3FF}]|\s)+)([^<]+)$/u);
    return m ? `<span class="oe">${m[1].trim()}</span><small class="ot">${m[2].trim()}</small>` : t; });
  if (!q.say) { const s = plain(q.t); if (s) q.say = s; }
  return q;
}
{ const _sq = showQ;
  showQ = function () {
    const on = mnOn() && P && P.qs && P.qs[P.i]; if (on) mnFix(P.qs[P.i]);
    const r = _sq.apply(this, arguments);
    const box = $('#play'); if (box) box.classList.toggle('mnpic', !!on);
    if (on && box) box.querySelectorAll('.popts button').forEach((b, i) => { if (b.querySelector('.osay')) return; const q = P.qs[P.i], txt = plain(q.o[i]) || plain(b.innerHTML); if (!txt) return;
      b.insertAdjacentHTML('beforeend', '<i class="osay" title="Nghe đọc">🔊</i>');
      b.querySelector('.osay').addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); say(txt, q.lang); }); });
    return r;
  };
}
