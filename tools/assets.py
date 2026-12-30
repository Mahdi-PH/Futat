"""يجهّز ملفات اللعبة داخل التطبيق: game/ + الخطوط + app.js.   الاستعمال: assets.py مجلد_الخطوط مجلد_الناتج"""
import hashlib, os, pathlib, re, shutil, sys

root = pathlib.Path(__file__).resolve().parent.parent
fonts, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
if out.exists():
    shutil.rmtree(out)
shutil.copytree(root / 'game', out)
(out / 'fonts').mkdir()
css = ''
for pack, weights in {'baloo-bhaijaan-2': (700, 800), 'lalezar': (400,), 'tajawal': (400, 500, 700)}.items():
    for w in weights:
        for sub in ('arabic', 'latin'):
            name = f'{pack}-{sub}-{w}-normal.woff2'
            shutil.copy(fonts / pack / 'files' / name, out / 'fonts' / name)
            fam = {'baloo-bhaijaan-2': 'Baloo Bhaijaan 2', 'lalezar': 'Lalezar', 'tajawal': 'Tajawal'}[pack]
            rng = {'arabic': 'U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC',
                   'latin': 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-200B,U+2012-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'}[sub]
            css += f"@font-face{{font-family:'{fam}';font-weight:{w};font-display:swap;src:url({name}) format('woff2');unicode-range:{rng}}}\n"
(out / 'fonts' / 'fonts.css').write_text(css)
page = (out / 'index.html').read_text()
page, n = re.subn(r'<link rel="stylesheet"[^>]*fonts\.googleapis\.com[^>]*>', '<link rel="stylesheet" href="fonts/fonts.css">', page)
assert n == 1, 'رابط الخطوط تغيّر في index.html'
page, n = re.subn(r'(<script src="ui\.js"></script>)', r'\1\n<script src="app.js"></script>', page)
assert n == 1, 'ui.js غير موجود في index.html'
page, n = re.subn(r'(<script src="account\.js"></script>)', r'<script src="cloud.js"></script>\n\1', page)
assert n == 1, 'account.js غير موجود في index.html'
(out / 'index.html').write_text(page)
for js in ('app.js', 'cloud.js'):
    shutil.copy(root / 'tools' / js, out / js)
# قائمة الملفات وبصماتها: يقارن بها المحدّث ليعرف ما تغيّر
shell = re.search(r'int SHELL = (\d+)', (root / 'app/src/main/java/com/mahdi/futat/Live.java').read_text())[1]
rows = [f'version {os.environ.get("BUILD_NO", "1")}', f'shell {shell}']
for f in sorted(p for p in out.rglob('*') if p.is_file()):
    d = f.read_bytes()
    rows.append(f'{hashlib.sha256(d).hexdigest()} {len(d)} {f.relative_to(out).as_posix()}')
(out / 'live.txt').write_text('\n'.join(rows) + '\n')
print('جاهز:', sum(1 for f in out.rglob('*') if f.is_file()), 'ملفًا')
