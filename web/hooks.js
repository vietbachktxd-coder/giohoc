/* GD TIỂU HỌC 2.53 — Điểm móc chung cho việc vẽ màn hình (thay cho việc bọc hàm render nhiều lớp).
   onRender(fn)            : chạy sau khi vẽ xong màn hình
   onRender(fn, 'before')  : chạy trước khi vẽ
   Thứ tự giống hệt cách bọc cũ: móc 'before' đăng ký sau chạy trước, móc 'after' đăng ký trước chạy trước.
   Mỗi móc chạy độc lập: một móc lỗi không làm hỏng cả màn hình, lỗi được ghi vào Nhật ký lỗi. */
'use strict';
const HOOKS = { before: [], after: [] };
function onRender(fn, when) { HOOKS[when === 'before' ? 'before' : 'after'].push(fn); }
function runHooks(L) { L.forEach(f => { try { f(); } catch (e) { try { ERRLOG.add('Móc vẽ ' + (f.name || '') + ': ' + e.message, 'hooks'); } catch (x) { } } }); }
{ const _rh = render; render = function () { runHooks(HOOKS.before.slice().reverse()); const r = _rh.apply(this, arguments); runHooks(HOOKS.after); return r; }; }
