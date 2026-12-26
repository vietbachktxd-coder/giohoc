#!/usr/bin/env python3
"""Kiểm tra chất lượng tự động cho GD Tiểu học — chạy trước mỗi lần phát hành (GitHub Actions) và khi sửa mã.
1) Cú pháp mọi file JS   2) Trùng tên biến toàn cục giữa các file   3) Xung đột thuộc tính data-* với bộ gán sự kiện toàn cục
4) Chạy thử trong trình duyệt: mọi chương trình (mầm non → lớp 6), mọi tab, mọi bài — sinh câu hỏi và kiểm tra đáp án
5) Không nút nào làm nhảy tab ngoài ý muốn ở các tab Piano, Tiếng Anh, Bài học
Thoát mã 1 nếu có lỗi."""
import asyncio, glob, http.server, os, re, socketserver, subprocess, sys, threading, functools

ROOT = os.environ.get('QA_ROOT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web')
ERR = []
def fail(m): ERR.append(m); print('  ✗', m)

def static_checks():
    print('1) Cú pháp JS')
    for f in sorted(glob.glob(os.path.join(ROOT, '*.js'))):
        r = subprocess.run(['node', '--check', f], capture_output=True, text=True)
        if r.returncode: fail(f'{os.path.basename(f)}: {r.stderr.strip().splitlines()[-1] if r.stderr else "lỗi cú pháp"}')
    print('2) Trùng tên const/let/class toàn cục')
    seen = {}
    for f in sorted(glob.glob(os.path.join(ROOT, '*.js'))):
        for m in re.finditer(r'^(?:const|let|class)\s+([A-Za-z_$][\w$]*)', open(f, encoding='utf-8').read(), re.M):
            n = m.group(1)
            if n in seen and seen[n] != os.path.basename(f): fail(f'"{n}" khai báo ở cả {seen[n]} và {os.path.basename(f)}')
            seen.setdefault(n, os.path.basename(f))
    print('3) Thuộc tính data-* dành riêng cho bộ gán sự kiện toàn cục')
    RESERVED = {'sg': {'ux.js', 'prog.js'}, 'tv': {'ux.js', 'prog.js'}, 'ftp': {'feat.js'}, 'exo': {'kid.js'}}
    for f in sorted(glob.glob(os.path.join(ROOT, '*.js'))):
        s, b = open(f, encoding='utf-8').read(), os.path.basename(f)
        for a, ok in RESERVED.items():
            if re.search(r'data-' + a + r'=', s) and b not in ok: fail(f'{b} dùng data-{a} (đã dành cho {", ".join(sorted(ok))}) → nút sẽ bị bắt nhầm, nhảy trang')

def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    h = functools.partial(Q, directory=ROOT)
    srv = socketserver.TCPServer(('127.0.0.1', 0), h); threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv.server_address[1]

VALIDATE = r"""(n)=>{const bad=[];SUBJ.forEach(s=>s.units.filter(u=>!u[0].startsWith('#')&&typeof u[2]==='function').forEach(u=>{for(let i=0;i<n;i++){let q;try{q=u[2]()}catch(e){bad.push(u[0]+': lỗi '+e.message);break}
 if(q&&(q.trace||q.write||q.draw))continue; if(!q||!Array.isArray(q.o)){bad.push(u[0]+': không có đáp án '+Object.keys(q||{}).join(','));break}
 if(q.o.length<2||!(q.a>=0&&q.a<q.o.length)){bad.push(u[0]+': chỉ số đáp án sai '+JSON.stringify(q.o).slice(0,80)+' a='+q.a);break}
 if(new Set(q.o.map(String)).size!==q.o.length){bad.push(u[0]+': đáp án trùng '+JSON.stringify(q.o).slice(0,80));break}}}));return bad}"""

async def browser_checks():
    from playwright.async_api import async_playwright
    port = serve(); base = f'http://127.0.0.1:{port}/index.html'
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1280, 'height': 800}); perr = []
        pg.on('pageerror', lambda e: perr.append(str(e)[:200]))
        pg.on('dialog', lambda d: asyncio.ensure_future(d.dismiss()))
        await pg.goto(base); await pg.wait_for_timeout(1500); await pg.click('#demo'); await pg.wait_for_timeout(2500)
        print('4) Chương trình × tab × bài học')
        for age, prog in [(3, 'mn3'), (5, 'mn'), (6, '1'), (7, '2'), (8, '3'), (9, '4'), (10, '5'), (11, '6')]:
            await pg.evaluate(f"(()=>{{const s=S.data.allStudents[0],c=cfgOf(s);c.age={age};c.prog='{prog}';c.pm=1;const x=Object.assign({{}},s,{{note:withCfg(s.note,c),grade:''}});mut('saveStudent',{{student:x}},()=>upsert('students',x));}})()")
            await pg.wait_for_timeout(600)
            tabs = await pg.evaluate("TABS.map(t=>t[0])")
            for t in tabs:
                try: await pg.evaluate(f"go('{t}')"); await pg.wait_for_timeout(200)
                except Exception as e: fail(f'[{prog}] mở tab {t}: {e}')
            await pg.evaluate("go('learn')"); await pg.wait_for_timeout(300)
            bad = await pg.evaluate(VALIDATE, 15); n = await pg.evaluate("SUBJ.reduce((a,s)=>a+s.units.filter(u=>!u[0].startsWith('#')).length,0)")
            print(f'  [{prog}] {n} bài, {len(bad)} lỗi'); [fail(f'[{prog}] {x}') for x in bad[:10]]
        print('5) Bấm nút không nhảy tab')
        for tab in ['piano', 'eng', 'learn']:
            await pg.evaluate(f"go('{tab}')"); await pg.wait_for_timeout(400)
            n = await pg.evaluate("document.querySelectorAll('#v button').length")
            for i in range(min(n, 40)):
                await pg.evaluate(f"go('{tab}')"); await pg.wait_for_timeout(80)
                lab = await pg.evaluate(f"(()=>{{const b=document.querySelectorAll('#v button')[{i}];if(!b||b.closest('[data-sg],[data-tv],[data-ls],[data-age],[data-plv]')||/Đổi|Xóa|Thoát/.test(b.textContent))return null;const t=b.textContent.trim().slice(0,30);b.click();return t}})()")
                if lab is None: continue
                await pg.wait_for_timeout(200); now = await pg.evaluate("S.tab")
                await pg.evaluate("try{if(window.__F)__F.run=false;if(window.P)endPlay()}catch(e){};try{closeModal()}catch(e){}")
                if now != tab: fail(f'tab {tab}: nút "{lab}" nhảy sang {now}')
        for e in sorted(set(perr))[:15]: fail('lỗi trang: ' + e)
        await b.close()

if __name__ == '__main__':
    if '--browser' not in sys.argv: static_checks()
    if '--static' not in sys.argv: asyncio.run(browser_checks())
    print(f'\n{"✅ ĐẠT" if not ERR else "❌ " + str(len(ERR)) + " lỗi"}')
    sys.exit(1 if ERR else 0)
