"""يجرّب خادم الحسابات الحقيقي كما يفعل التطبيق، بحساب مؤقت يحذفه في النهاية."""
import json, pathlib, re, secrets, sys, urllib.error, urllib.request
src = (pathlib.Path(__file__).parent / 'cloud.js').read_text()
base, key = re.search(r"https://[a-z]+\.supabase\.co", src)[0], re.search(r"sb_publishable_[\w-]+", src)[0]
ORG = 'https://appassets.androidplatform.net'
def req(path, body=None, method=None, head=None):
    r = urllib.request.Request(base + path, None if body is None else json.dumps(body).encode(), {'apikey': key, 'Content-Type': 'application/json', 'Origin': ORG, 'User-Agent': 'futat-test', **(head or {})}, method=method)
    try:
        with urllib.request.urlopen(r, timeout=30) as x: return x.status, x.headers, x.read().decode()
    except urllib.error.HTTPError as e: return e.code, e.headers, e.read().decode()
def call(f, **b):
    s, h, t = req('/rest/v1/rpc/futat_' + f, {'p_' + k: v for k, v in b.items()})
    if s != 200: raise SystemExit(f'{f}: {s} {t[:300]}')
    assert h.get('Access-Control-Allow-Origin') in ('*', ORG), 'CORS'
    return json.loads(t)
bad = 0
def ok(n, v):
    global bad
    print('ok ' if v else 'XX ', n); bad += not v
s, h, _ = req('/rest/v1/rpc/futat_get', method='OPTIONS', head={'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'apikey,content-type'})
ok(f'preflight {s} {h.get("Access-Control-Allow-Headers")}', s in (200, 204) and 'apikey' in (h.get('Access-Control-Allow-Headers') or '').lower())
n, pin, pin2 = 'فحص ' + secrets.token_hex(4), 'Khubz#77x', 'خبز وجبن 7'
S = lambda r: json.dumps({'st': {'runs': r}, 'cafe': {}, 'txt': 'خبز'}, ensure_ascii=False)
ok('weak', call('new', key=n, name=n, pin='90817263', save=S(1), dev='a')['e'] == 'weak')
a = call('new', key=n, name=n, pin=pin, save=S(1), dev='a'); ok('new', a['ok'] and a['n'] == n)
try:
    ok('taken', call('new', key=n, name=n, pin=pin, save=S(1), dev='b')['e'] == 'taken')
    ok('lookalike taken', call('new', key='x', name=n.replace('فحص ', 'فـحَص_'), pin=pin, save=S(1), dev='b')['e'] == 'taken')
    ok('wrong pin', call('in', key=n, pin='Wrong#901')['e'] == 'pin')
    b = call('in', key=n, pin=pin); ok('login brings save', b['save'] == S(1) and b['tk'] != a['tk'])
    ok('put', call('put', token=a['tk'], save=S(2), rev=2, dev='a', keep=False)['ok'])
    ok('stale put refused', call('put', token=b['tk'], save=S(9), rev=2, dev='b', keep=False)['e'] == 'rev')
    ok('get', call('get', token=b['tk'])['save'] == S(2)); ok('fake token', call('get', token='x')['e'] == 'out')
    ok('pin change', call('pin', token=a['tk'], pin=pin2)['ok'] and call('get', token=b['tk'])['e'] == 'out' and call('get', token=a['tk'])['ok'])
    ok('big save refused', not call('put', token=a['tk'], save=S(1) + ' ' * 200001, rev=3, dev='a', keep=False)['ok'])
    for t in ('players', 'sessions', 'cfg', 'names'):
        for hd in ({}, {'Accept-Profile': 'game'}):
            s, _, x = req(f'/rest/v1/{t}?select=*', head=hd); ok(f'table {t} closed {s}', s >= 400)
    s, _, x = req('/rest/v1/rpc/open', {'p_player': '00000000-0000-0000-0000-000000000000'}, head={'Content-Profile': 'game'}); ok(f'inner function closed {s}', s >= 400)
finally:
    ok('delete', call('del', token=a['tk'], pin=pin2)['ok'] or call('del', token=a['tk'], pin=pin)['ok'])
ok('gone', call('in', key=n, pin=pin2)['e'] == 'none')
ok('name stays reserved', call('new', key=n, name=n.replace(' ', '_'), pin=pin, save=S(1), dev='z')['e'] == 'taken')
ok('official name reserved', call('new', key='x', name='فُتات', pin=pin, save=S(1), dev='z')['e'] == 'taken')
sys.exit(bad and 1)
