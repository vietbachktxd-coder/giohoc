/* GD TIỂU HỌC 2.28 — Tab 🇬🇧 Tiếng Anh nâng cao (lộ trình VUS: SmartKids → SuperKids Starters / Movers / Flyers) */
'use strict';
TABS.splice(2, 0, ['eng', '🇬🇧', 'Tiếng Anh']);
FEATS.splice(2, 0, ['eng', '🇬🇧 Tiếng Anh nâng cao']);
function vusSubj(p) {
  const ids = VUS_LV[p] || VUS_LV['1'], main = /^mn/.test(p) ? 1 : 2;
  return ids.map((id, i) => { const s = ALL_SUBJ.find(x => x.id === id); return s && (i < main ? s : Object.assign({}, s, { name: 'Ôn tập · ' + s.name })); }).filter(Boolean);
}
const _applyE = applyProg;
applyProg = function () {
  if (S.tab === 'eng') { try { SUBJ = vusSubj(progOf(stuL().find(x => x.id === curSid()))); } catch (e) { } return; }
  _applyE();
};
const _vLearnE = vLearn;
vLearn = function () {
  _vLearnE();
  if (S.tab !== 'eng') return;
  const s = stuL().find(x => x.id === curSid()), p = progOf(s);
  const pb = $('#v .progbar'); if (pb) pb.innerHTML = `🇬🇧 <b>Tiếng Anh nâng cao</b> · ${VUS_TXT[p] || VUS_TXT['1']}`;
  $('#v .badges') && $('#v .badges').closest('.card').remove();
  const hero = $('#v .lhero'); if (hero) hero.insertAdjacentHTML('afterend', `<div class="card vusc"><b>🎯 Lộ trình như Anh văn Hội Việt Mỹ (VUS)</b>
    <div class="vpath">${[['mn', 'SmartKids', '4–6t'], ['1', 'Starters', 'Pre A1'], ['3', 'Movers', 'A1'], ['5', 'Flyers', 'A2']].map(x => `<span class="${(VUS_TXT[p] || '').includes(x[1]) ? 'on' : ''}">${x[1]}<small>${x[2]}</small></span>`).join('<i>›</i>')}</div>
    <div class="mu sm">Học từ vựng bằng hình & giọng đọc tiếng Anh, mẫu câu, nghe hiểu, đọc hiểu; mỗi bài 3 phần Tự học – Luyện tập – Kiểm tra.</div></div>`);
  const sl = $('#srcL'); if (sl) sl.innerHTML = '📚 Lộ trình VUS SmartKids/SuperKids · khung Cambridge Young Learners (Starters, Movers, Flyers) · câu hỏi tự biên soạn — <u>Xem nguồn</u>';
};
function vEng() { vLearn(); }
ST_SET.mn3.push('m3bo', 'm3mua', 'm3cho'); ST_SET.mn.push('khandoe', 'xuong', 'giomt'); ST_SET['1'].push('caykhe2', 'dieu', 'ongbe'); ST_SET['2'].push('trangkhuyet', 'dauxanh', 'lamchan'); ST_SET.up.push('nguyenhien', 'yetkieu', 'trangquynh', 'nguoiban');
