#!/usr/bin/env python3
"""Gộp các file mã giao diện (từ app.js trở đi, đều 'use strict') thành 1 file app.bundle.js để mở app nhanh hơn.
Giữ riêng errlog/config/version/core/demo (version.js cần riêng cho tự cập nhật). Dùng: python3 tools/bundle.py site"""
import os, re, sys
d = sys.argv[1]; ip = os.path.join(d, 'index.html'); html = open(ip, encoding='utf-8').read()
srcs = re.findall(r'<script src="([a-z0-9]+\.js)"></script>', html)
start = srcs.index('app.js'); B = srcs[start:]
for f in B:
    if "'use strict'" not in open(os.path.join(d, f), encoding='utf-8').read()[:800] and '"use strict"' not in open(os.path.join(d, f), encoding='utf-8').read()[:800]:
        sys.exit(f'Không gộp: {f} không có use strict')
out = ["'use strict';"] + [f'\n;/* ==== {f} ==== */\n' + open(os.path.join(d, f), encoding='utf-8').read() for f in B]
open(os.path.join(d, 'app.bundle.js'), 'w', encoding='utf-8').write(''.join(out))
for f in B: html = html.replace(f'<script src="{f}"></script>', '', 1)
html = html.replace('<script src="demo.js"></script>', '<script src="demo.js"></script>\n<script src="app.bundle.js"></script>', 1)
open(ip, 'w', encoding='utf-8').write(re.sub(r'\n\s*\n+', '\n', html))
sp = os.path.join(d, 'sw.js'); sw = open(sp, encoding='utf-8').read()
for f in B: sw = sw.replace(f"'{f}', ", '').replace(f", '{f}'", '')
sw = sw.replace("'index.html', ", "'index.html', 'app.bundle.js', ", 1); open(sp, 'w', encoding='utf-8').write(sw)
print(f'Gộp {len(B)} file → app.bundle.js ({os.path.getsize(os.path.join(d, "app.bundle.js")) // 1024} KB)')
