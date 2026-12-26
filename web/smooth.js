/* GD TIỂU HỌC 2.46 — Giữ nguyên vị trí cuộn khi màn hình vẽ lại trong cùng tab (đồng bộ dữ liệu, lưu, đổi bé…), không nháy, không nhảy */
'use strict';
{ let lastTab = null, same = false, y = 0;
  onRender(function keepPos() { const v = $('#v'); same = lastTab === S.tab; y = window.scrollY; if (same && v) v.style.minHeight = v.offsetHeight + 'px'; }, 'before');
  onRender(function restorePos() { const v2 = $('#v');
    if (same) { if (v2) v2.classList.remove('fade'); if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y); requestAnimationFrame(() => { if (v2) v2.style.minHeight = ''; }); }
    lastTab = S.tab; });
}
