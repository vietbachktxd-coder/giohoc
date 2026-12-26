/* GD TIỂU HỌC 2.51 — Nhật ký lỗi: tự ghi lại lỗi xảy ra trên máy (40 lỗi gần nhất) để phụ huynh sao chép gửi hỗ trợ */
'use strict';
(function () {
  const K = 'errLog', get = () => { try { return JSON.parse(localStorage.getItem(K) || '[]'); } catch (e) { return []; } };
  const now = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
  const add = (msg, src) => { try { const L = get(), m = String(msg || '').slice(0, 300), last = L[L.length - 1];
    if (last && last.m === m) { last.n = (last.n || 1) + 1; last.t = now(); } else L.push({ t: now(), v: self.APP_VERSION || '', tab: (typeof S !== 'undefined' && S && S.tab) || '', m, s: String(src || '').replace(/^.*\//, '').slice(0, 80), n: 1 });
    localStorage.setItem(K, JSON.stringify(L.slice(-40))); } catch (e) { } };
  window.addEventListener('error', e => add(e.message, (e.filename || '') + ':' + (e.lineno || '')));
  window.addEventListener('unhandledrejection', e => add('Promise: ' + ((e.reason && (e.reason.message || e.reason)) || ''), ''));
  window.ERRLOG = { get, clear: () => localStorage.removeItem(K), add };
})();
