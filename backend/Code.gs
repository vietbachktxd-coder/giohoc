/* TỰ SINH từ core.js + gas.js — sửa 2 file đó rồi chạy: node tools/build-gas.js */
/* ==========================================================================
 * GIỜ HỌC — LÕI XỬ LÝ DÙNG CHUNG
 * Chạy được ở 2 nơi:
 *   - Máy chủ Google Apps Script (lưu Google Sheets)  -> backend/gas.js
 *   - Trình duyệt, chế độ dùng thử (lưu trong máy)     -> web/demo.js
 * env = { db:{all,insert,update,remove}, now:()=>({date,time,iso,ms}), hash:(s)=>hex, uid:()=>string }
 * ========================================================================== */
var HT = (function () {
  var VERSION = '2.1.0';

  var SCHEMA = {
    users: ['id', 'tid', 'username', 'name', 'role', 'pass', 'studentId', 'courseIds', 'phone', 'active', 'mustChange', 'createdAt', 'prefs', 'fails', 'lockUntil'],
    students: ['id', 'tid', 'name', 'grade', 'note', 'color', 'active', 'school', 'schoolLat', 'schoolLng', 'learnMax', 'learnBreak', 'prog'],
    timetable: ['id', 'tid', 'studentId', 'd', 'start', 'end', 'subject', 'teacher', 'room', 'note'],
    menus: ['id', 'tid', 'studentId', 'd', 'meal', 'dishes', 'note'],
    teachers: ['id', 'tid', 'name', 'phone', 'subject', 'note'],
    dishes: ['id', 'tid', 'name', 'meal'],
    learn: ['id', 'tid', 'studentId', 'unit', 'score', 'total', 'stars', 'secs', 'wrong', 'assignId', 'at'],
    assign: ['id', 'tid', 'title', 'units', 'studentIds', 'due', 'note', 'by', 'createdAt'],
    subjects: ['id', 'tid', 'name', 'teacher', 'room', 'color', 'note'],
    schoolfees: ['id', 'tid', 'studentId', 'name', 'amount', 'cycle', 'from', 'to', 'note', 'active'],
    courses: ['id', 'tid', 'name', 'subject', 'teacher', 'teacherPhone', 'place', 'mode', 'rate', 'monthlyFee', 'roundMin', 'minMin',
      'defaultMin', 'schedule', 'studentIds', 'chargeExcused', 'chargeUnexcused', 'lat', 'lng', 'radius', 'requireGps', 'color', 'active', 'note'],
    sessions: ['id', 'tid', 'courseId', 'studentId', 'date', 'start', 'end', 'minutes', 'status', 'mode', 'rate', 'note',
      'inBy', 'outBy', 'inLat', 'inLng', 'inDist', 'confirmed', 'confirmedBy', 'confirmedAt', 'createdAt', 'updatedAt'],
    payments: ['id', 'tid', 'courseId', 'feeId', 'studentId', 'month', 'type', 'amount', 'date', 'method', 'note', 'by', 'createdAt'],
    notifs: ['id', 'tid', 'to', 'title', 'body', 'at'],
    tokens: ['token', 'userId', 'createdAt', 'device', 'exp'],
    config: ['key', 'value']
  };

  var STATUS = {
    co_mat: 'Có mặt', hoc_bu: 'Học bù', vang_phep: 'Vắng có phép', vang_kp: 'Vắng không phép', gv_nghi: 'GV nghỉ'
  };
  var ROLE = { ph: 'Phụ huynh', gv: 'Giáo viên', hs: 'Học sinh' };
  var MEAL = { sang: 'Bữa sáng', trua: 'Bữa trưa', xe: 'Bữa xế', toi: 'Bữa tối' };

  /* ---------------- tiện ích ---------------- */
  function isT(v) { return v === true || v === 1 || v === '1' || String(v).toUpperCase() === 'TRUE'; }
  function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  function str(v) { return v == null ? '' : String(v).trim(); }
  function list(v) { return str(v) ? str(v).split(',').map(function (x) { return x.trim(); }).filter(String) : []; }
  function min(hhmm) { var p = str(hhmm).split(':'); return p.length < 2 ? 0 : num(p[0]) * 60 + num(p[1]); }
  function hhmm(m) { m = Math.max(0, Math.round(m)); return pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function json(v, d) { try { return typeof v === 'string' && v ? JSON.parse(v) : (v || d); } catch (e) { return d; } }
  function err(m, code) { return { ok: false, error: m, code: code || '' }; }
  function dist(a, b, c, d) {
    var R = 6371000, r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r;
    var h = Math.sin(x / 2) * Math.sin(x / 2) + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) * Math.sin(y / 2);
    return Math.round(2 * R * Math.asin(Math.sqrt(h)));
  }
  function dow(date) { var p = date.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]).getDay(); return d === 0 ? 7 : d; } // 1=T2..7=CN
  function money(n) { return Math.round(num(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' đ'; }

  /* ---------------- tính tiền 1 buổi ---------------- */
  function billable(s, c) {
    var st = s.status;
    if (st === 'co_mat' || st === 'hoc_bu') return true;
    if (st === 'vang_phep') return isT(c.chargeExcused);
    if (st === 'vang_kp') return isT(c.chargeUnexcused);
    return false;
  }
  function billMinutes(s, c) {
    var m = num(s.minutes);
    if (s.status === 'vang_phep' || s.status === 'vang_kp' || (!s.end && !m)) m = num(c.defaultMin) || 90;
    var r = num(c.roundMin);
    if (r > 0) m = Math.round(m / r) * r;
    return Math.max(m, num(c.minMin));
  }
  function sessionFee(s, c) {
    if (!billable(s, c)) return 0;
    var mode = s.mode || c.mode, rate = s.rate !== '' && s.rate != null ? num(s.rate) : num(c.rate);
    if (mode === 'gio') return Math.round(billMinutes(s, c) / 60 * rate);
    if (mode === 'buoi') return rate;
    return 0; // theo tháng: tính 1 lần ở bảng tháng
  }

  /* ---------------- bảng học phí 1 tháng (1 lớp × 1 học sinh) ---------------- */
  function monthBill(c, studentId, month, sessions, payments) {
    var ss = sessions.filter(function (s) { return s.courseId === c.id && s.studentId === studentId && s.date.slice(0, 7) === month; })
      .sort(function (a, b) { return (a.date + a.start) < (b.date + b.start) ? -1 : 1; });
    var o = { courseId: c.id, studentId: studentId, month: month, mode: c.mode, count: {}, sessions: 0, attended: 0, minutes: 0,
      billMin: 0, billCount: 0, fee: 0, adjust: 0, paid: 0, total: 0, due: 0, items: [], pays: [], unconfirmed: 0, open: 0 };
    Object.keys(STATUS).forEach(function (k) { o.count[k] = 0; });
    ss.forEach(function (s) {
      o.count[s.status] = (o.count[s.status] || 0) + 1; o.sessions++;
      if (s.status === 'co_mat' || s.status === 'hoc_bu') { o.attended++; o.minutes += num(s.minutes); }
      if (s.start && !s.end && (s.status === 'co_mat' || s.status === 'hoc_bu')) o.open++;
      if (!isT(s.confirmed)) o.unconfirmed++;
      var b = billable(s, c), f = sessionFee(s, c), bm = b ? billMinutes(s, c) : 0;
      if (b) { o.billCount++; o.billMin += bm; }
      o.fee += f;
      o.items.push({ id: s.id, date: s.date, start: s.start, end: s.end, minutes: num(s.minutes), status: s.status, billMin: bm, fee: f,
        rate: s.rate, confirmed: isT(s.confirmed), note: s.note });
    });
    if (c.mode === 'thang') o.fee = num(c.monthlyFee);
    payments.forEach(function (p) {
      if (p.courseId !== c.id || p.month !== month || (p.studentId && p.studentId !== studentId)) return;
      if (p.type === 'dc') o.adjust += num(p.amount); else o.paid += num(p.amount);
      o.pays.push(p);
    });
    o.total = o.fee + o.adjust; o.due = o.total - o.paid;
    return o;
  }

  /* ---------------- quyền ---------------- */
  function canCourse(me, c) {
    if (me.role === 'ph') return true;
    if (me.role === 'gv') return list(me.courseIds).indexOf(c.id) >= 0;
    if (me.role === 'hs') return list(c.studentIds).indexOf(me.studentId) >= 0;
    return false;
  }
  function canStudent(me, sid) { return me.role !== 'hs' || me.studentId === sid; }

  /* ---------------- máy xử lý ---------------- */
  function create(env) {
    /* Mỗi tài khoản đăng ký = 1 kho dữ liệu riêng (tid). Mọi truy vấn chỉ thấy dữ liệu của kho mình. */
    var db = env.db, T = {}, RAW = {}, TID = '';
    var SHARED = { tokens: 1, config: 1 };
    function raw(t) { return RAW[t] || (RAW[t] = db.all(t)); }
    function all(t) { if (SHARED[t]) return raw(t); return T[t] || (T[t] = raw(t).filter(function (r) { return str(r.tid) === TID; })); }
    function setTid(t) { TID = str(t); T = {}; }
    function find(t, id) { var a = all(t); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
    function newId(id) { id = str(id); return /^[a-z0-9]{8,24}$/i.test(id) && !raw('sessions').concat(raw('courses'), raw('students')).some(function (r) { return r.id === id; }) ? id : env.uid(); }
    function ins(t, o) { o.id = o.id ? newId(o.id) : env.uid(); if (!SHARED[t]) o.tid = TID; db.insert(t, o); if (T[t]) T[t].push(o); if (RAW[t] && RAW[t] !== T[t]) RAW[t].push(o); return o; }
    function upd(t, o, patch) { for (var k in patch) o[k] = patch[k]; db.update(t, o.id, patch); return o; }
    function del(t, o) { db.remove(t, o.id); if (T[t]) T[t] = T[t].filter(function (x) { return x !== o; }); if (RAW[t]) RAW[t] = RAW[t].filter(function (x) { return x !== o; }); }
    function cfg(k, d) { k = TID + ':' + k; var r = all('config').filter(function (x) { return x.key === k; })[0]; if (!r && !TID) r = all('config').filter(function (x) { return x.key === k.slice(1); })[0]; return r ? r.value : d; }
    function setCfg(k, v) {
      k = TID + ':' + k;
      var r = all('config').filter(function (x) { return x.key === k; })[0];
      if (r) { r.value = v; db.update('config', k, { value: v }, 'key'); } else { db.insert('config', { key: k, value: v }); all('config').push({ key: k, value: v }); }
    }
    function hash(p) { return env.hash('gh$' + p); }
    /* Mật khẩu: muối riêng từng tài khoản + băm SHA-256 lặp nhiều lần */
    function hash2(p, salt) { var h = salt + '|' + p; for (var i = 0; i < 300; i++) h = env.hash(h + salt); return 'v2$' + salt + '$' + h; }
    function mkPass(p) { return hash2(p, env.uid() + env.uid()); }
    function checkPass(u, p) {
      var s = str(u.pass);
      if (s.indexOf('v2$') === 0) return hash2(p, s.split('$')[1]) === s;
      if (s === hash(p)) { upd('users', u, { pass: mkPass(p) }); return true; }
      return false;
    }
    function killTokens(uid, keep) { all('tokens').filter(function (t) { return t.userId === uid && t.token !== keep; }).forEach(function (t) { db.remove('tokens', t.token, 'token'); }); }
    function pubUser(u) { return { id: u.id, username: u.username, name: u.name, role: u.role, studentId: u.studentId, courseIds: u.courseIds, phone: u.phone, active: isT(u.active), mustChange: isT(u.mustChange), prefs: json(u.prefs, {}) }; }
    function notify(to, title, body) { ins('notifs', { to: to, title: title, body: body, at: env.now().iso }); }
    function notifyRole(role, title, body, except) {
      all('users').forEach(function (u) { if (u.role === role && isT(u.active) && u.id !== except) notify(u.id, title, body); });
    }
    function teachersOf(cid) { return all('users').filter(function (u) { return u.role === 'gv' && isT(u.active) && list(u.courseIds).indexOf(cid) >= 0; }); }
    function sName(id) { var s = find('students', id); return s ? s.name : '?'; }

    function auth(p) {
      var t = str(p.token); if (!t) return null;
      var tk = raw('tokens').filter(function (x) { return x.token === t; })[0]; if (!tk) return null;
      if (num(tk.exp) && num(tk.exp) < env.now().ms) return null;
      var u = raw('users').filter(function (x) { return x.id === tk.userId; })[0];
      if (!u || !isT(u.active)) return null;
      setTid(u.tid); return find('users', u.id);
    }

    var A = {};

    A.ping = function () { return { ok: true, backend: VERSION, name: cfg('appName', 'Chương trình giáo dục tiểu học'), time: env.now().iso }; };

    A.login = function (p) {
      var un = str(p.username).toLowerCase();
      var u = raw('users').filter(function (x) { return str(x.username).toLowerCase() === un; })[0];
      if (u) { setTid(u.tid); u = find('users', u.id); }
      var nowMs = env.now().ms;
      if (u && num(u.lockUntil) > nowMs) return err('Tài khoản tạm khóa 15 phút do nhập sai mật khẩu nhiều lần. Thử lại sau.');
      if (!u || !checkPass(u, str(p.password))) {
        if (u) { var f = num(u.fails) + 1; upd('users', u, f >= 5 ? { fails: 0, lockUntil: nowMs + 15 * 60000 } : { fails: f }); }
        return err('Sai tên đăng nhập hoặc mật khẩu');
      }
      if (num(u.fails)) upd('users', u, { fails: 0, lockUntil: '' });
      if (!isT(u.active)) return err('Tài khoản chưa được duyệt hoặc đã bị khóa. Liên hệ phụ huynh (quản trị).');
      var tok = env.uid() + env.uid();
      db.insert('tokens', { token: tok, userId: u.id, createdAt: env.now().iso, device: str(p.device).slice(0, 80), exp: nowMs + 180 * 86400000 });
      return { ok: true, token: tok, me: pubUser(u) };
    };

    function secured(fn, roles) {
      return function (p) {
        var me = auth(p); if (!me) return err('Phiên đăng nhập hết hạn, vui lòng đăng nhập lại', 'AUTH');
        if (roles && roles.indexOf(me.role) < 0) return err('Bạn không có quyền thực hiện thao tác này');
        return fn(p, me);
      };
    }

    A.logout = secured(function (p) {
      var tk = all('tokens').filter(function (x) { return x.token === p.token; })[0];
      if (tk) { db.remove('tokens', tk.token, 'token'); }
      return { ok: true };
    });

    A.changePass = secured(function (p, me) {
      if (!checkPass(me, str(p.old))) return err('Mật khẩu cũ không đúng');
      var np = str(p.pass);
      if (np.length < 6) return err('Mật khẩu mới tối thiểu 6 ký tự');
      if (/^(\d)\1+$|^123456|^abc123|^password/i.test(np) || np === str(p.old)) return err('Mật khẩu quá dễ đoán, hãy chọn mật khẩu khác');
      upd('users', me, { pass: mkPass(np), mustChange: '0' });
      killTokens(me.id, str(p.token));
      return { ok: true };
    });

    /* Dữ liệu cho màn hình: danh mục + buổi học trong khoảng [from,to] + buổi đang mở */
    A.load = secured(function (p, me) {
      var courses = all('courses').filter(function (c) { return canCourse(me, c); });
      var cids = courses.map(function (c) { return c.id; });
      var studs = all('students').filter(function (s) { return canStudent(me, s.id); });
      var from = str(p.from) || env.now().date.slice(0, 7) + '-01', to = str(p.to) || env.now().date.slice(0, 7) + '-31';
      var sessions = all('sessions').filter(function (s) {
        return cids.indexOf(s.courseId) >= 0 && canStudent(me, s.studentId) && ((s.date >= from && s.date <= to) || (s.start && !s.end && (s.status === 'co_mat' || s.status === 'hoc_bu')));
      });
      var months = {}; sessions.forEach(function (s) { months[s.date.slice(0, 7)] = 1; });
      var payments = all('payments').filter(function (x) { return (cids.indexOf(x.courseId) >= 0 || (x.feeId && me.role !== 'gv')) && (!x.studentId || canStudent(me, x.studentId)) && x.month >= from.slice(0, 7) && x.month <= to.slice(0, 7); });
      var since = str(p.since);
      var nf = all('notifs').filter(function (n) { return n.to === me.id; }).sort(function (a, b) { return a.at < b.at ? 1 : -1; }).slice(0, 30);
      return {
        ok: true, me: pubUser(me), now: env.now(), appName: cfg('appName', 'Chương trình giáo dục tiểu học'),
        students: studs, courses: courses.map(function (c) { var o = {}; for (var k in c) o[k] = c[k]; o.schedule = json(c.schedule, []); return o; }),
        sessions: sessions, payments: payments, notifs: nf, unread: nf.filter(function (n) { return !since || n.at > since; }).length,
        users: me.role === 'ph' ? all('users').map(pubUser) : [],
        timetable: me.role === 'gv' ? [] : all('timetable').filter(function (t) { return canStudent(me, t.studentId); }),
        subjects: all('subjects'), teachers: all('teachers'), dishes: all('dishes'),
        learn: all('learn').filter(function (l) { return canStudent(me, l.studentId) && l.at >= str(p.learnFrom || '0'); }),
        assign: all('assign').filter(function (a) { return me.role !== 'hs' || list(a.studentIds).indexOf(me.studentId) >= 0; }),
        schoolfees: me.role === 'gv' ? [] : all('schoolfees').filter(function (f) { return canStudent(me, f.studentId); }),
        menus: me.role === 'gv' ? [] : all('menus').filter(function (m) { return !m.studentId || canStudent(me, m.studentId); })
      };
    });

    A.notifs = secured(function (p, me) {
      var since = str(p.since);
      var l = all('notifs').filter(function (n) { return n.to === me.id && (!since || n.at > since); }).sort(function (a, b) { return a.at < b.at ? 1 : -1; }).slice(0, 20);
      return { ok: true, list: l, now: env.now().iso };
    });

    /* ---- ĐIỂM DANH: bắt đầu buổi ---- */
    A.checkin = secured(function (p, me) {
      var c = find('courses', p.courseId); if (!c || !isT(c.active)) return err('Không tìm thấy lớp học');
      var sid = me.role === 'hs' ? me.studentId : str(p.studentId);
      if (!canCourse(me, c) || !canStudent(me, sid)) return err('Bạn không có quyền điểm danh lớp này');
      if (list(c.studentIds).indexOf(sid) < 0) return err('Học sinh không thuộc lớp này');
      var open = all('sessions').filter(function (s) { return s.studentId === sid && s.start && !s.end && (s.status === 'co_mat' || s.status === 'hoc_bu'); })[0];
      if (open) { var oc = find('courses', open.courseId); return err(sName(sid) + ' đang có buổi ' + (oc ? oc.name : '') + ' chưa kết thúc (bắt đầu ' + open.start + ' ngày ' + open.date + '). Hãy bấm KẾT THÚC buổi đó trước.'); }
      var n = env.now(), d = '';
      if (num(c.lat) && num(c.radius) > 0) {
        if (p.lat != null && p.lat !== '') d = dist(num(c.lat), num(c.lng), num(p.lat), num(p.lng));
        if (isT(c.requireGps)) {
          if (d === '') return err('Lớp này yêu cầu bật định vị (GPS) để điểm danh');
          if (d > num(c.radius)) return err('Bạn đang cách nơi học ' + d + ' m (cho phép ' + c.radius + ' m). Không điểm danh được.');
        }
      }
      var s = ins('sessions', { courseId: c.id, studentId: sid, date: n.date, start: n.time, end: '', minutes: 0, status: p.status === 'hoc_bu' ? 'hoc_bu' : 'co_mat',
        mode: c.mode, rate: c.mode === 'thang' ? '' : num(c.rate), note: str(p.note), inBy: me.id, outBy: '', inLat: p.lat || '', inLng: p.lng || '', inDist: d,
        confirmed: me.role === 'gv' ? '1' : '0', confirmedBy: me.role === 'gv' ? me.id : '', confirmedAt: me.role === 'gv' ? n.iso : '', createdAt: n.iso, updatedAt: n.iso });
      var msg = sName(sid) + ' bắt đầu học ' + c.name + ' lúc ' + n.time + (d !== '' ? ' (cách nơi học ' + d + ' m)' : '');
      if (me.role !== 'ph') notifyRole('ph', '▶ Bắt đầu buổi học', msg, me.id);
      return { ok: true, session: s, msg: msg };
    });

    /* ---- ĐIỂM DANH: kết thúc buổi ---- */
    A.checkout = secured(function (p, me) {
      var s = find('sessions', p.id); if (!s) return err('Không tìm thấy buổi học');
      var c = find('courses', s.courseId);
      if (!c || !canCourse(me, c) || !canStudent(me, s.studentId)) return err('Bạn không có quyền');
      if (s.end) return err('Buổi này đã kết thúc lúc ' + s.end);
      var n = env.now(), m;
      if (s.date === n.date) m = min(n.time) - min(s.start);
      else return err('Buổi học từ ngày ' + s.date + ' chưa kết thúc. Vào Nhật ký để sửa giờ kết thúc.', 'STALE');
      upd('sessions', s, { end: n.time, minutes: Math.max(0, m), outBy: me.id, updatedAt: n.iso });
      var msg = sName(s.studentId) + ' kết thúc ' + c.name + ' lúc ' + n.time + ' — học ' + Math.floor(m / 60) + ' giờ ' + (m % 60) + ' phút';
      if (me.role !== 'ph') notifyRole('ph', '■ Kết thúc buổi học', msg, me.id);
      return { ok: true, session: s, msg: msg };
    });

    /* ---- Ghi buổi thủ công / vắng / sửa ---- */
    A.saveSession = secured(function (p, me) {
      var x = p.session || {}, s = x.id ? find('sessions', x.id) : null;
      var c = find('courses', x.courseId || (s && s.courseId)); if (!c) return err('Chưa chọn lớp');
      var sid = me.role === 'hs' ? me.studentId : str(x.studentId || (s && s.studentId));
      if (!canCourse(me, c) || !canStudent(me, sid)) return err('Bạn không có quyền');
      if (list(c.studentIds).indexOf(sid) < 0) return err('Học sinh không thuộc lớp này');
      if (s && isT(s.confirmed) && me.role === 'hs') return err('Buổi đã được giáo viên xác nhận, không sửa được');
      if (me.role === 'hs' && !s && ['co_mat', 'hoc_bu'].indexOf(x.status) >= 0) return err('Học sinh hãy dùng nút BẮT ĐẦU / KẾT THÚC để điểm danh');
      if (!STATUS[x.status]) return err('Trạng thái không hợp lệ');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(str(x.date))) return err('Ngày không hợp lệ');
      var st = str(x.start), en = str(x.end), m = 0;
      if (x.status === 'co_mat' || x.status === 'hoc_bu') {
        if (!st) return err('Nhập giờ bắt đầu');
        if (en) { m = min(en) - min(st); if (m <= 0) return err('Giờ kết thúc phải sau giờ bắt đầu'); }
      } else { st = st || ''; en = en || ''; m = 0; }
      var dup = all('sessions').filter(function (o) { return o !== s && o.courseId === c.id && o.studentId === sid && o.date === x.date && o.start && st && Math.abs(min(o.start) - min(st)) < 30; })[0];
      if (dup) return err('Đã có buổi ' + c.name + ' ngày ' + x.date + ' lúc ' + dup.start + ' — tránh ghi trùng');
      var n = env.now();
      var patch = { courseId: c.id, studentId: sid, date: x.date, start: st, end: en, minutes: m, status: x.status, note: str(x.note), updatedAt: n.iso };
      if (me.role === 'ph' && x.rate !== undefined && x.rate !== '') patch.rate = num(x.rate);
      if (me.role === 'gv') { patch.confirmed = '1'; patch.confirmedBy = me.id; patch.confirmedAt = n.iso; }
      else if (me.role === 'hs') { patch.confirmed = '0'; }
      if (s) upd('sessions', s, patch);
      else {
        patch.mode = c.mode; if (patch.rate === undefined) patch.rate = c.mode === 'thang' ? '' : num(c.rate);
        patch.inBy = me.id; patch.outBy = en ? me.id : ''; patch.inLat = ''; patch.inLng = ''; patch.inDist = '';
        if (patch.confirmed === undefined) patch.confirmed = '0';
        patch.createdAt = n.iso; s = ins('sessions', patch);
      }
      if (me.role !== 'ph') notifyRole('ph', '✎ Cập nhật buổi học', sName(sid) + ' · ' + c.name + ' · ' + x.date + ': ' + STATUS[x.status], me.id);
      return { ok: true, session: s };
    });

    A.deleteSession = secured(function (p, me) {
      var s = find('sessions', p.id); if (!s) return err('Không tìm thấy');
      var c = find('courses', s.courseId);
      if (me.role === 'hs') return err('Học sinh không xóa được buổi học');
      if (me.role === 'gv' && (!c || !canCourse(me, c))) return err('Bạn không có quyền');
      del('sessions', s); return { ok: true };
    }, ['ph', 'gv']);

    A.confirm = secured(function (p, me) {
      var ids = p.ids || [], n = env.now(), k = 0, cn = {};
      ids.forEach(function (id) {
        var s = find('sessions', id), c = s && find('courses', s.courseId);
        if (!s || !c || !canCourse(me, c) || isT(s.confirmed)) return;
        upd('sessions', s, { confirmed: '1', confirmedBy: me.id, confirmedAt: n.iso }); k++; cn[c.name] = 1;
      });
      if (k && me.role === 'gv') notifyRole('ph', '✔ Giáo viên xác nhận', me.name + ' đã xác nhận ' + k + ' buổi ' + Object.keys(cn).join(', '));
      return { ok: true, count: k };
    }, ['ph', 'gv']);

    /* ---- Học phí ---- */
    A.bill = secured(function (p, me) {
      var month = str(p.month) || env.now().date.slice(0, 7), out = [];
      var ss = all('sessions'), pays = all('payments'), pays0 = pays;
      all('courses').forEach(function (c) {
        if (!canCourse(me, c)) return;
        list(c.studentIds).forEach(function (sid) {
          if (!canStudent(me, sid) || (p.studentId && sid !== str(p.studentId))) return;
          var b = monthBill(c, sid, month, ss, pays);
          if (!isT(c.active) && !b.sessions && !b.pays.length) return;
          out.push(b);
        });
      });
      var school = [];
      if (me.role !== 'gv') all('schoolfees').forEach(function (f) {
        if (!canStudent(me, f.studentId) || !isT(f.active) || (p.studentId && f.studentId && f.studentId !== str(p.studentId))) return;
        var on = f.cycle === 'lan' ? f.from === month : (month >= str(f.from) && (!str(f.to) || month <= str(f.to)));
        if (f.cycle === 'ky' && on) on = ((num(month.slice(5)) - num(str(f.from).slice(5)) + 12) % 6) === 0;
        if (f.cycle === 'nam' && on) on = month.slice(5) === str(f.from).slice(5);
        var pays = pays0.filter(function (x) { return x.feeId === f.id && x.month === month; });
        if (!on && !pays.length) return;
        var paid = 0, adj = 0; pays.forEach(function (x) { if (x.type === 'dc') adj += num(x.amount); else paid += num(x.amount); });
        var total = (on ? num(f.amount) : 0) + adj;
        school.push({ feeId: f.id, studentId: f.studentId, name: f.name, cycle: f.cycle, amount: on ? num(f.amount) : 0, adjust: adj, total: total, paid: paid, due: total - paid, pays: pays, note: f.note });
      });
      return { ok: true, month: month, bills: out, school: school };
    });

    /* Tổng hợp theo tháng trong năm (cho biểu đồ) */
    A.summary = secured(function (p, me) {
      var y = str(p.year) || env.now().date.slice(0, 4), res = [], ss = all('sessions'), pays = all('payments');
      for (var m = 1; m <= 12; m++) {
        var mon = y + '-' + pad(m), row = { month: mon, minutes: 0, attended: 0, absent: 0, fee: 0, paid: 0, due: 0, byCourse: {} };
        all('courses').forEach(function (c) {
          if (!canCourse(me, c)) return;
          list(c.studentIds).forEach(function (sid) {
            if (!canStudent(me, sid) || (p.studentId && sid !== str(p.studentId))) return;
            var b = monthBill(c, sid, mon, ss, pays);
            if (c.mode === 'thang' && !b.sessions && !b.pays.length) { b.fee = 0; b.total = b.adjust; b.due = b.total - b.paid; }
            row.minutes += b.minutes; row.attended += b.attended; row.absent += b.count.vang_phep + b.count.vang_kp;
            row.fee += b.total; row.paid += b.paid; row.due += b.due;
            var bc = row.byCourse[c.id] || (row.byCourse[c.id] = { minutes: 0, fee: 0, attended: 0 });
            bc.minutes += b.minutes; bc.fee += b.total; bc.attended += b.attended;
          });
        });
        res.push(row);
      }
      return { ok: true, year: y, months: res, scoped: !!p.studentId };
    });

    A.savePayment = secured(function (p) {
      var x = p.payment || {}, sf = x.feeId ? find('schoolfees', x.feeId) : null, c = sf ? { id: '', name: sf.name } : find('courses', x.courseId);
      if (!c) return err('Chưa chọn lớp / khoản thu');
      if (!/^\d{4}-\d{2}$/.test(str(x.month))) return err('Tháng không hợp lệ');
      if (!num(x.amount)) return err('Nhập số tiền');
      var n = env.now();
      var o = ins('payments', { courseId: c.id, feeId: sf ? sf.id : '', studentId: sf ? sf.studentId : str(x.studentId), month: x.month, type: x.type === 'dc' ? 'dc' : 'tt', amount: num(x.amount),
        date: str(x.date) || n.date, method: str(x.method), note: str(x.note), by: p.__me, createdAt: n.iso });
      if (o.type === 'tt' && !sf) teachersOf(c.id).forEach(function (t) { notify(t.id, '💰 Đã thanh toán học phí', c.name + ' tháng ' + x.month.slice(5) + '/' + x.month.slice(0, 4) + ': ' + money(o.amount) + (o.studentId ? ' (' + sName(o.studentId) + ')' : '')); });
      return { ok: true, payment: o };
    }, ['ph']);

    A.deletePayment = secured(function (p) { var o = find('payments', p.id); if (o) del('payments', o); return { ok: true }; }, ['ph']);

    /* ---- Danh mục (phụ huynh quản lý) ---- */
    A.saveCourse = secured(function (p) {
      var x = p.course || {}; if (!str(x.name)) return err('Nhập tên lớp');
      if (['gio', 'buoi', 'thang'].indexOf(x.mode) < 0) return err('Chọn cách tính tiền');
      var o = {};
      SCHEMA.courses.forEach(function (k) { if (k !== 'id' && x[k] !== undefined) o[k] = x[k]; });
      o.schedule = JSON.stringify(Array.isArray(x.schedule) ? x.schedule : json(x.schedule, []));
      o.studentIds = Array.isArray(x.studentIds) ? x.studentIds.join(',') : str(x.studentIds);
      ['chargeExcused', 'chargeUnexcused', 'requireGps', 'active'].forEach(function (k) { o[k] = isT(x[k]) ? '1' : '0'; });
      var c = x.id ? find('courses', x.id) : null;
      if (c) upd('courses', c, o); else { o.id = x.id; c = ins('courses', o); }
      return { ok: true, course: c };
    }, ['ph']);

    A.deleteCourse = secured(function (p) {
      var c = find('courses', p.id); if (!c) return err('Không tìm thấy');
      if (all('sessions').some(function (s) { return s.courseId === c.id; })) { upd('courses', c, { active: '0' }); return { ok: true, archived: true }; }
      del('courses', c); return { ok: true };
    }, ['ph']);

    A.saveStudent = secured(function (p) {
      var x = p.student || {}; if (!str(x.name)) return err('Nhập tên học sinh');
      var o = { name: str(x.name), grade: str(x.grade), note: str(x.note), color: str(x.color), active: x.active === undefined || isT(x.active) ? '1' : '0',
        school: str(x.school), schoolLat: str(x.schoolLat), schoolLng: str(x.schoolLng), learnMax: str(x.learnMax), learnBreak: str(x.learnBreak), prog: str(x.prog) };
      var s = x.id ? find('students', x.id) : null;
      if (s) upd('students', s, o); else { o.id = x.id; s = ins('students', o); }
      return { ok: true, student: s };
    }, ['ph']);

    A.saveUser = secured(function (p, me) {
      var x = p.user || {}, un = str(x.username).toLowerCase();
      if (!/^[a-z0-9._-]{3,30}$/.test(un)) return err('Tên đăng nhập 3–30 ký tự, không dấu, không cách');
      if (!str(x.name)) return err('Nhập họ tên');
      if (!ROLE[x.role]) return err('Chọn vai trò');
      if (x.role === 'hs' && !str(x.studentId)) return err('Chọn học sinh gắn với tài khoản');
      var u = x.id ? find('users', x.id) : null;
      if (raw('users').some(function (o) { return o.id !== (u && u.id) && str(o.username).toLowerCase() === un; })) return err('Tên đăng nhập đã tồn tại');
      if (u && u.id === me.id && (x.role !== 'ph' || !isT(x.active === undefined ? '1' : x.active))) return err('Không tự hạ quyền / khóa chính mình');
      var o = { username: un, name: str(x.name), role: x.role, studentId: x.role === 'hs' ? str(x.studentId) : '',
        courseIds: x.role === 'gv' ? (Array.isArray(x.courseIds) ? x.courseIds.join(',') : str(x.courseIds)) : '', phone: str(x.phone),
        active: x.active === undefined || isT(x.active) ? '1' : '0' };
      if (str(x.password)) { if (str(x.password).length < 6) return err('Mật khẩu tối thiểu 6 ký tự'); o.pass = mkPass(str(x.password)); o.mustChange = '1'; }
      if (u) { upd('users', u, o); if (o.pass || o.active === '0') killTokens(u.id); }
      else { if (!o.pass) { o.pass = mkPass('123456'); o.mustChange = '1'; } o.createdAt = env.now().iso; u = ins('users', o); }
      return { ok: true, user: pubUser(u) };
    }, ['ph']);

    A.deleteUser = secured(function (p, me) {   // xóa hẳn tài khoản không dùng (không xóa dữ liệu học sinh)
      var u = find('users', str(p.id)); if (!u) return err('Không tìm thấy tài khoản');
      if (u.id === me.id) return err('Không tự xóa tài khoản đang đăng nhập');
      killTokens(u.id); del('users', u); return { ok: true };
    }, ['ph']);

    /* Chủ phần mềm (quản trị kho gốc) xem và xóa các tài khoản tự đăng ký (mỗi tài khoản một kho riêng) */
    function isOwner(me) { return me.role === 'ph' && str(me.tid) === ''; }
    A.accounts = secured(function (p, me) {
      if (!isOwner(me)) return err('Chỉ quản trị chính mới xem được');
      var U = raw('users'), S2 = raw('students'), L = raw('learn') || [];
      return { ok: true, list: U.map(function (u) {
        var t = str(u.tid), st = S2.filter(function (x) { return str(x.tid) === t; });
        return { id: u.id, tid: t, username: u.username, name: u.name, role: u.role, active: isT(u.active), createdAt: u.createdAt, own: t === '' ,
          kids: st.map(function (x) { return x.name; }).join(', '), learn: L.filter(function (x) { return str(x.tid) === t; }).length };
      }) };
    }, ['ph']);
    A.deleteAccount = secured(function (p, me) {
      if (!isOwner(me)) return err('Chỉ quản trị chính mới xóa được');
      var u = raw('users').filter(function (x) { return x.id === str(p.id); })[0]; if (!u) return err('Không tìm thấy tài khoản');
      if (u.id === me.id) return err('Không tự xóa tài khoản đang đăng nhập');
      var t = str(u.tid); killTokens(u.id); db.remove('users', u.id); RAW.users = null; T = {};
      var left = raw('users').filter(function (x) { return str(x.tid) === t; }).length, n = 0;
      if (t && !left) Object.keys(SCHEMA).forEach(function (tb) {   // kho riêng không còn ai dùng: xóa sạch dữ liệu của kho đó
        if (SHARED[tb] || SCHEMA[tb].indexOf('tid') < 0) return;
        raw(tb).filter(function (r) { return str(r.tid) === t && r.id; }).forEach(function (r) { db.remove(tb, r.id); n++; }); RAW[tb] = null;
      });
      return { ok: true, removed: n, tenant: !!(t && !left) };
    }, ['ph']);

    /* ---- Thời khóa biểu chính khóa (phụ huynh, học sinh) ---- */
    A.saveTT = secured(function (p, me) {
      var x = p.item || {}, sid = me.role === 'hs' ? me.studentId : str(x.studentId);
      if (!find('students', sid)) return err('Chọn học sinh');
      if (!(num(x.d) >= 1 && num(x.d) <= 7)) return err('Chọn thứ');
      if (!str(x.subject)) return err('Nhập môn học');
      if (!/^\d{1,2}:\d{2}$/.test(str(x.start)) || !/^\d{1,2}:\d{2}$/.test(str(x.end)) || min(x.end) <= min(x.start)) return err('Giờ học không hợp lệ');
      var o = { studentId: sid, d: num(x.d), start: str(x.start), end: str(x.end), subject: str(x.subject), teacher: str(x.teacher), room: str(x.room), note: str(x.note) };
      var t = x.id ? find('timetable', x.id) : null;
      if (t && !canStudent(me, t.studentId)) return err('Bạn không có quyền');
      if (t) upd('timetable', t, o); else { o.id = x.id; t = ins('timetable', o); }
      return { ok: true, item: t };
    }, ['ph']);
    A.deleteTT = secured(function (p, me) { var t = find('timetable', p.id); if (t) del('timetable', t); return { ok: true }; }, ['ph']);
    /* Xóa nhiều tiết cùng lúc (ngày / cả tuần / đã chọn) để thay thời khóa biểu */
    A.deleteTTMany = secured(function (p) {
      var ids = p.ids || [], k = 0;
      ids.forEach(function (id) { var t = find('timetable', id); if (t) { del('timetable', t); k++; } });
      return { ok: true, count: k };
    }, ['ph']);

    /* ---- Khoản thu chính khóa (học phí trường, bán trú, BHYT…) ---- */
    A.saveFee = secured(function (p) {
      var x = p.item || {};
      if (!find('students', x.studentId)) return err('Chọn học sinh');
      if (!str(x.name)) return err('Nhập tên khoản thu');
      if (!(num(x.amount) > 0)) return err('Nhập số tiền');
      if (['thang', 'ky', 'nam', 'lan'].indexOf(x.cycle) < 0) return err('Chọn chu kỳ thu');
      if (!/^\d{4}-\d{2}$/.test(str(x.from))) return err('Chọn tháng bắt đầu');
      var o = { studentId: x.studentId, name: str(x.name), amount: num(x.amount), cycle: x.cycle, from: str(x.from), to: str(x.to), note: str(x.note), active: x.active === undefined || isT(x.active) ? '1' : '0' };
      var f = x.id ? find('schoolfees', x.id) : null;
      if (f) upd('schoolfees', f, o); else { o.id = x.id; f = ins('schoolfees', o); }
      return { ok: true, item: f };
    }, ['ph']);
    A.deleteFee = secured(function (p) {
      var f = find('schoolfees', p.id); if (!f) return { ok: true };
      if (all('payments').some(function (x) { return x.feeId === f.id; })) { upd('schoolfees', f, { active: '0' }); return { ok: true, archived: true }; }
      del('schoolfees', f); return { ok: true };
    }, ['ph']);
    A.deleteStudent = secured(function (p) {
      var s = find('students', p.id); if (!s) return { ok: true };
      if (all('students').filter(function (x) { return isT(x.active); }).length <= 1 && isT(s.active)) return err('Phải còn ít nhất 1 học sinh');
      var used = all('sessions').some(function (x) { return x.studentId === s.id; }) || all('payments').some(function (x) { return x.studentId === s.id; });
      all('courses').forEach(function (c) { var l = list(c.studentIds); if (l.indexOf(s.id) >= 0) upd('courses', c, { studentIds: l.filter(function (i) { return i !== s.id; }).join(',') }); });
      if (used) { upd('students', s, { active: '0' }); return { ok: true, archived: true }; }
      all('timetable').filter(function (t) { return t.studentId === s.id; }).forEach(function (t) { del('timetable', t); });
      del('students', s); return { ok: true };
    }, ['ph']);

    /* ---- Thực đơn hằng tuần ---- */
    A.saveMenu = secured(function (p) {
      var x = p.item || {};
      if (!(num(x.d) >= 1 && num(x.d) <= 7)) return err('Chọn thứ');
      if (!MEAL[x.meal]) return err('Chọn bữa');
      if (!str(x.dishes)) return err('Nhập món ăn');
      var o = { studentId: str(x.studentId), d: num(x.d), meal: x.meal, dishes: str(x.dishes), note: str(x.note) };
      var m = x.id ? find('menus', x.id) : null;
      if (m) upd('menus', m, o); else { o.id = x.id; m = ins('menus', o); }
      return { ok: true, item: m };
    }, ['ph']);
    A.deleteMenu = secured(function (p) { var m = find('menus', p.id); if (m) del('menus', m); return { ok: true }; }, ['ph']);

    /* Cài đặt riêng của từng tài khoản (nhắc lịch…), lưu trên máy chủ */
    A.savePrefs = secured(function (p, me) { upd('users', me, { prefs: JSON.stringify(p.prefs || {}).slice(0, 2000) }); return { ok: true }; });

    /* ---- Đăng ký tài khoản mới: chờ phụ huynh duyệt ---- */
    A.register = function (p) {
      setTid('');
      var un = str(p.username).toLowerCase();
      if (!/^[a-z0-9._-]{3,30}$/.test(un)) return err('Tên đăng nhập 3–30 ký tự, không dấu, không cách');
      if (!str(p.name)) return err('Nhập họ tên');
      if (str(p.password).length < 6) return err('Mật khẩu tối thiểu 6 ký tự');
      if (raw('users').some(function (o) { return str(o.username).toLowerCase() === un; })) return err('Tên đăng nhập đã có người dùng');
      setTid(env.uid() + env.uid());
      var n = env.now();
      var u = ins('users', { username: un, name: str(p.name), role: 'ph', pass: mkPass(str(p.password)), studentId: '', courseIds: '', phone: str(p.phone), active: '1', mustChange: '0', createdAt: n.iso });
      ins('students', { name: str(p.child) || 'Con', grade: str(p.grade), prog: str(p.prog || p.grade || '1'), note: '', color: '#2563eb', active: '1', school: '', schoolLat: '', schoolLng: '' });
      ['Toán', 'Ngữ văn', 'Tiếng Anh', 'Khoa học tự nhiên', 'Lịch sử và Địa lý', 'GDCD', 'Tin học', 'Công nghệ', 'Giáo dục thể chất', 'Nghệ thuật'].forEach(function (x, i) { ins('subjects', { name: x, teacher: '', room: '', color: ['#e11d48', '#2563eb', '#16a34a', '#d97706', '#7c3aed', '#0891b2', '#db2777', '#65a30d'][i % 8], note: '' }); });
      var tok = env.uid() + env.uid() + env.uid();
      db.insert('tokens', { token: tok, userId: u.id, createdAt: n.iso, device: str(p.device).slice(0, 80), exp: n.ms + 180 * 86400000 });
      return { ok: true, token: tok, me: pubUser(u), msg: 'Đã tạo tài khoản và kho dữ liệu riêng của bạn' };
    };

    /* ---- Danh mục môn học (đầu vào cho thời khóa biểu) ---- */
    A.saveSubject = secured(function (p) {
      var x = p.item || {}; if (!str(x.name)) return err('Nhập tên môn');
      var o = { name: str(x.name), teacher: str(x.teacher), room: str(x.room), color: str(x.color), note: str(x.note) };
      var m = x.id ? find('subjects', x.id) : null;
      if (m) upd('subjects', m, o); else { o.id = x.id; m = ins('subjects', o); }
      return { ok: true, item: m };
    }, ['ph']);
    A.deleteSubject = secured(function (p) { var m = find('subjects', p.id); if (m) del('subjects', m); return { ok: true }; }, ['ph']);

    /* ---- Danh mục chọn nhanh: thầy cô, món ăn ---- */
    var CAT = { teachers: ['name', 'phone', 'subject', 'note'], dishes: ['name', 'meal'] };
    A.saveCat = secured(function (p) {
      var t = p.table, x = p.item || {}; if (!CAT[t]) return err('Danh mục không hợp lệ');
      if (!str(x.name)) return err('Nhập tên');
      var o = {}; CAT[t].forEach(function (k) { o[k] = str(x[k]); });
      var m = x.id ? find(t, x.id) : null;
      if (m) upd(t, m, o); else { o.id = x.id; m = ins(t, o); }
      return { ok: true, item: m };
    }, ['ph']);
    A.deleteCat = secured(function (p) { if (!CAT[p.table]) return err('Danh mục không hợp lệ'); var m = find(p.table, p.id); if (m) del(p.table, m); return { ok: true }; }, ['ph']);

    /* ---- Học tập lớp 1: kết quả từng lượt làm bài, bài được giao ---- */
    A.saveLearn = secured(function (p, me) {
      var x = p.item || {}, sid = me.role === 'hs' ? me.studentId : str(x.studentId);
      if (!find('students', sid)) return err('Chọn học sinh');
      if (!str(x.unit)) return err('Thiếu bài học');
      var o = { id: x.id, studentId: sid, unit: str(x.unit).slice(0, 40), score: num(x.score), total: num(x.total), stars: num(x.stars), secs: Math.min(num(x.secs), 7200),
        wrong: str(x.wrong).slice(0, 500), assignId: str(x.assignId), at: str(x.at) || env.now().iso };
      if (find('learn', o.id)) return { ok: true };
      ins('learn', o);
      if (me.role === 'hs' && o.stars >= 3) notifyRole('ph', '⭐ ' + sName(sid) + ' đạt 3 sao', 'Bài ' + o.unit + ': ' + o.score + '/' + o.total + ' câu đúng', me.id);
      return { ok: true };
    });
    A.saveAssign = secured(function (p, me) {
      var x = p.item || {}; if (!str(x.title)) return err('Nhập tên bài giao');
      var o = { title: str(x.title), units: Array.isArray(x.units) ? x.units.join(',') : str(x.units), studentIds: Array.isArray(x.studentIds) ? x.studentIds.join(',') : str(x.studentIds),
        due: str(x.due), note: str(x.note), by: me.name, createdAt: env.now().iso };
      if (!o.units) return err('Chọn ít nhất 1 bài');
      var a = x.id ? find('assign', x.id) : null;
      if (a) upd('assign', a, o); else { o.id = x.id; a = ins('assign', o); list(o.studentIds).forEach(function (sid) { all('users').forEach(function (u) { if (u.role === 'hs' && u.studentId === sid && isT(u.active)) notify(u.id, '📌 Bài mới được giao', o.title + (o.due ? ' · hạn ' + o.due : '')); }); }); }
      return { ok: true, item: a };
    }, ['ph', 'gv']);
    A.deleteLearn = secured(function (p) {   // xóa kết quả học cũ của 1 học sinh (hoặc tất cả) trước thời điểm 'before'
      var b = str(p.before || '9999'), n = 0;
      all('learn').slice().forEach(function (r) { if ((!p.studentId || str(r.studentId) === str(p.studentId)) && str(r.at) < b && (!p.units || p.units.indexOf(str(r.unit)) >= 0)) { del('learn', r); n++; } });
      return { ok: true, n: n };
    }, ['ph']);
    A.deleteAssign = secured(function (p) { var a = find('assign', p.id); if (a) del('assign', a); return { ok: true }; }, ['ph', 'gv']);

    A.saveConfig = secured(function (p) { if (p.appName) setCfg('appName', str(p.appName).slice(0, 40)); return { ok: true }; }, ['ph']);

    /* Sao lưu toàn bộ dữ liệu (JSON) */
    A.backup = secured(function () {
      var o = {}; ['students', 'courses', 'sessions', 'payments'].forEach(function (t) { o[t] = all(t); });
      return { ok: true, data: o, at: env.now().iso };
    }, ['ph']);

    function handle(p) {
      p = p || {};
      var f = A[p.action]; if (!f) return err('Thao tác không hợp lệ: ' + p.action);
      try {
        var me = auth(p); if (me) p.__me = me.id;
        return f(p);
      } catch (e) { return err('Lỗi máy chủ: ' + (e && e.message ? e.message : e)); }
    }

    /* Dữ liệu ban đầu */
    function seed() {
      if (all('users').length) return false;
      var n = env.now();
      ins('users', { username: 'admin', name: 'Phụ huynh', role: 'ph', pass: mkPass('123456'), studentId: '', courseIds: '', phone: '', active: '1', mustChange: '1', createdAt: n.iso });
      var st = ins('students', { name: 'Con', grade: '', note: 'Sửa tên trong Quản lý → Học sinh', color: '#2563eb', active: '1' });
      var base = { teacherPhone: '', place: '', monthlyFee: 0, roundMin: 15, minMin: 0, defaultMin: 90, studentIds: st.id, chargeExcused: '0', chargeUnexcused: '1',
        lat: '', lng: '', radius: 150, requireGps: '0', active: '1', note: '' };
      function mk(o) { var c = {}; for (var k in base) c[k] = base[k]; for (k in o) c[k] = o[k]; return ins('courses', c); }
      mk({ name: 'Tiếng Anh', subject: 'Tiếng Anh', teacher: 'Cô Tú Hảo', mode: 'gio', rate: 0, color: '#e11d48',
        schedule: JSON.stringify([{ d: 1, t: '18:00', m: 90 }, { d: 3, t: '18:00', m: 90 }, { d: 5, t: '18:00', m: 90 }]) });
      mk({ name: 'Nâng cao Toán – Lý – Hóa', subject: 'Toán, Lý, Hóa', teacher: 'Thầy Gia Khiêm', mode: 'buoi', rate: 0, color: '#2563eb',
        schedule: JSON.stringify([{ d: 2, t: '19:00', m: 120 }, { d: 7, t: '08:00', m: 120 }]) });
      setCfg('appName', 'Chương trình giáo dục tiểu học');
      return true;
    }

    return { handle: handle, seed: seed };
  }

  return { VERSION: VERSION, SCHEMA: SCHEMA, STATUS: STATUS, ROLE: ROLE, MEAL: MEAL, create: create, monthBill: monthBill, sessionFee: sessionFee,
    billable: billable, billMinutes: billMinutes, dist: dist, dow: dow, money: money, isT: isT, list: list, min: min, hhmm: hhmm };
})();

/* ==========================================================================
 * GIỜ HỌC — MÁY CHỦ GOOGLE APPS SCRIPT (lưu dữ liệu vào Google Sheets)
 * Cài đặt: chạy hàm setup() 1 lần -> Triển khai -> Ứng dụng web (Thực thi: Tôi, Truy cập: Bất kỳ ai)
 * ========================================================================== */
var TZ = 'Asia/Ho_Chi_Minh';

function book() {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  try { var a = SpreadsheetApp.getActiveSpreadsheet(); if (a) return a; } catch (e) { }
  var ss = SpreadsheetApp.create('GioHoc_Data');
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

function sheetOf(t) {
  var ss = book(), sh = ss.getSheetByName(t), cols = HT.SCHEMA[t];
  if (!sh) {
    sh = ss.insertSheet(t);
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#dbeafe');
    sh.setFrozenRows(1);
  }
  var head = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getValues()[0];
  var miss = cols.filter(function (c) { return head.indexOf(c) < 0; });
  if (miss.length) { sh.getRange(1, head.filter(String).length + 1, 1, miss.length).setValues([miss]).setFontWeight('bold').setBackground('#dbeafe'); }
  sh.getRange(1, 1, sh.getMaxRows(), Math.max(sh.getLastColumn(), cols.length)).setNumberFormat('@');
  return sh;
}

var SH = {};
var BOOK = null;
function sh(t) { return SH[t] || (SH[t] = (BOOK || (BOOK = book())).getSheetByName(t) || sheetOf(t)); }
function cell(v) {
  if (v instanceof Date) {
    if (v.getFullYear() < 1901) return Utilities.formatDate(v, TZ, 'HH:mm');
    return Utilities.formatDate(v, TZ, "yyyy-MM-dd");
  }
  return v === null || v === undefined ? '' : v;
}

/* ---- Bộ nhớ đệm máy chủ (CacheService): đọc nhanh, tự làm mới khi có thay đổi ---- */
var CACHE = CacheService.getScriptCache(), MEM = {}, VER = {}, CK = 'gh3:', CHUNK = 30000, TTL = 1800;
function cacheLoad(tables) {
  try {
    var keys = []; tables.forEach(function (t) { keys.push(CK + 'm:' + t, CK + 'v:' + t); });
    var got = CACHE.getAll(keys), need = [], meta = {};
    tables.forEach(function (t) {
      VER[t] = got[CK + 'v:' + t] || '0';
      var m = got[CK + 'm:' + t]; if (!m) return; m = JSON.parse(m);
      if (String(m.v) !== String(VER[t])) return;
      meta[t] = m; for (var i = 0; i < m.n; i++) need.push(CK + 'c:' + t + ':' + i);
    });
    if (!need.length) return;
    var ch = CACHE.getAll(need);
    Object.keys(meta).forEach(function (t) {
      var str = ''; for (var i = 0; i < meta[t].n; i++) { var c = ch[CK + 'c:' + t + ':' + i]; if (c == null) return; str += c; }
      MEM[t] = JSON.parse(str);
    });
  } catch (e) { }
}
function cachePut(t, rows, ver) {
  try {
    var str = JSON.stringify(rows), n = Math.ceil(str.length / CHUNK) || 1; if (n > 60) return;
    var o = {}; for (var i = 0; i < n; i++) o[CK + 'c:' + t + ':' + i] = str.substr(i * CHUNK, CHUNK);
    o[CK + 'm:' + t] = JSON.stringify({ n: n, v: ver });
    CACHE.putAll(o, TTL);
  } catch (e) { }
}
function cacheBump(t) { delete MEM[t]; try { CACHE.put(CK + 'v:' + t, String(Date.now()) + Math.random().toString(36).slice(2, 6), TTL); CACHE.remove(CK + 'm:' + t); } catch (e) { } }

var DB = {
  all: function (t) {
    if (MEM[t]) return MEM[t].map(function (o) { var c = {}; for (var k in o) c[k] = o[k]; return c; });
    var ver = VER[t] || '0', rows = DB.read(t); cachePut(t, rows, ver); return rows;
  },
  read: function (t) {
    var s = sh(t), n = s.getLastRow(); if (n < 2) return [];
    var v = s.getRange(1, 1, n, s.getLastColumn()).getValues(), h = v[0], out = [];
    for (var i = 1; i < v.length; i++) {
      var o = {}, empty = true;
      for (var j = 0; j < h.length; j++) if (h[j]) { o[h[j]] = cell(v[i][j]); if (o[h[j]] !== '') empty = false; }
      if (!empty) out.push(o);
    }
    return out;
  },
  insert: function (t, o) {
    var s = sh(t), h = s.getRange(1, 1, 1, s.getLastColumn()).getValues()[0];
    var row = h.map(function (k) { var v = o[k]; return v === undefined || v === null ? '' : (typeof v === 'object' ? JSON.stringify(v) : String(v)); });
    s.getRange(s.getLastRow() + 1, 1, 1, row.length).setNumberFormat('@').setValues([row]);
    cacheBump(t);
  },
  rowOf: function (t, id, key) {
    var s = sh(t), h = s.getRange(1, 1, 1, s.getLastColumn()).getValues()[0], c = h.indexOf(key || 'id') + 1, n = s.getLastRow();
    if (c < 1 || n < 2) return { r: -1, h: h, s: s };
    var ids = s.getRange(2, c, n - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(id)) return { r: i + 2, h: h, s: s };
    return { r: -1, h: h, s: s };
  },
  update: function (t, id, patch, key) {
    var x = DB.rowOf(t, id, key); if (x.r < 0) return;
    var rg = x.s.getRange(x.r, 1, 1, x.h.length), row = rg.getValues()[0];
    for (var k in patch) { var j = x.h.indexOf(k); if (j >= 0) { var v = patch[k]; row[j] = v === undefined || v === null ? '' : (typeof v === 'object' ? JSON.stringify(v) : String(v)); } }
    rg.setNumberFormat('@').setValues([row]);
    cacheBump(t);
  },
  remove: function (t, id, key) { var x = DB.rowOf(t, id, key); if (x.r > 0) { x.s.deleteRow(x.r); cacheBump(t); } }
};

function envGas() {
  return {
    db: DB,
    now: function () {
      var d = new Date();
      return { date: Utilities.formatDate(d, TZ, 'yyyy-MM-dd'), time: Utilities.formatDate(d, TZ, 'HH:mm'), iso: Utilities.formatDate(d, TZ, "yyyy-MM-dd'T'HH:mm:ss"), ms: d.getTime() };
    },
    hash: function (s) {
      return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8)
        .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
    },
    uid: function () { return Utilities.getUuid().replace(/-/g, '').slice(0, 12); }
  };
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function run(p) {
  cacheLoad(Object.keys(HT.SCHEMA));
  var READ = { ping: 1, load: 1, bill: 1, summary: 1, notifs: 1, backup: 1 };
  if (READ[p.action]) return HT.create(envGas()).handle(p);
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'Máy chủ đang bận, thử lại sau vài giây' };
  try { return HT.create(envGas()).handle(p); } finally { lock.releaseLock(); }
}
function doGet(e) { return out(run((e && e.parameter) || {})); }
function doPost(e) { var p = {}; try { p = JSON.parse(e.postData.contents); } catch (x) { } return out(run(p)); }

/** Chạy 1 lần khi cài đặt: tạo file dữ liệu, các trang tính và tài khoản admin / 123456 */
function setup() {
  Object.keys(HT.SCHEMA).forEach(sheetOf);
  Object.keys(HT.SCHEMA).forEach(cacheBump);
  var ss = book(), d = ss.getSheetByName('Sheet1') || ss.getSheetByName('Trang tính1');
  if (d && ss.getSheets().length > 1) ss.deleteSheet(d);
  var created = HT.create(envGas()).seed();
  Logger.log('File dữ liệu: ' + ss.getUrl());
  Logger.log(created ? 'Đã tạo tài khoản: admin / 123456 (đổi mật khẩu khi đăng nhập lần đầu)' : 'Dữ liệu đã có sẵn, không tạo lại.');
}

/** Tạo sẵn tài khoản cho từng người (mật khẩu ban đầu 123456, phải đổi khi đăng nhập lần đầu). Chạy lại không tạo trùng. */
function taoTaiKhoan() {
  var env = envGas(), now = env.now().iso, users = DB.all('users'), courses = DB.all('courses'), st = DB.all('students');
  var pass = env.hash('gh$123456');
  var admin = users.filter(function (u) { return u.username === 'admin'; })[0];
  if (admin && !users.some(function (u) { return u.username === 'bach'; })) DB.update('users', admin.id, { username: 'bach', name: 'Đặng Văn Bách' });
  function cid(word) { var c = courses.filter(function (x) { return String(x.teacher).indexOf(word) >= 0; })[0]; return c ? c.id : ''; }
  [['tuhao', 'Cô Tú Hảo', 'gv', cid('Tú Hảo'), ''], ['giakhiem', 'Thầy Gia Khiêm', 'gv', cid('Gia Khiêm'), ''], ['con', st[0] ? st[0].name : 'Con', 'hs', '', st[0] ? st[0].id : '']]
    .forEach(function (a) {
      if (DB.all('users').some(function (u) { return u.username === a[0]; })) return;
      DB.insert('users', { id: env.uid(), username: a[0], name: a[1], role: a[2], pass: pass, studentId: a[4], courseIds: a[3], phone: '', active: '1', mustChange: '1', createdAt: now });
    });
  Logger.log(DB.all('users').map(function (u) { return u.username + ' · ' + u.name + ' · ' + u.role; }).join('\n'));
}
