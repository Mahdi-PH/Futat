"""يجهّز تحديثًا موقّعًا من ملف APK:  live.py Futat.apk futat.jks pass.txt مجلد_الناتج
   يُشغَّل عند صاحب المفتاح فقط. الناتج يوضع في فرع download داخل live/ فتأخذه التطبيقات المثبّتة وحدها."""
import hashlib, pathlib, re, shutil, subprocess, sys, tempfile, zipfile
apk, jks, pw, out = sys.argv[1:5]
out = pathlib.Path(out); shutil.rmtree(out, ignore_errors=True); (out / 'f').mkdir(parents=True)
z = zipfile.ZipFile(apk); body = z.read('assets/www/live.txt')
for l in body.decode().split('\n'):
    m = re.match(r'([0-9a-f]{64}) (\d+) (.+)$', l)
    if m:
        d = z.read('assets/www/' + m[3])
        assert hashlib.sha256(d).hexdigest() == m[1] and len(d) == int(m[2]), m[3]
        (out / 'f' / m[1]).write_bytes(d)
with tempfile.TemporaryDirectory() as t:
    k = pathlib.Path(t) / 'k.pem'; k.touch(0o600)
    subprocess.run(['openssl', 'pkcs12', '-in', jks, '-nodes', '-nocerts', '-passin', 'file:' + pw, '-out', str(k)], check=True, capture_output=True)
    (pathlib.Path(t) / 'b').write_bytes(body)
    sig = subprocess.run(['openssl', 'dgst', '-sha256', '-sign', str(k), str(pathlib.Path(t) / 'b')], check=True, capture_output=True).stdout
(out / 'live.txt').write_bytes(sig.hex().encode() + b'\n' + body)
print(body.split(b'\n')[0].decode(), len(list((out / 'f').iterdir())), 'files')
