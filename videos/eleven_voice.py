# Bangla voiceover through the ElevenLabs API (key is injected by the session proxy for api.elevenlabs.io).
# Usage: python3 eleven_voice.py <voice_id> <id> [<id> ...]  -> voice/<id>.mp3
# Text = each scene's `say` from products.js, Chinese swapped for Bangla spelling, scenes joined by [long pause].
import json, os, subprocess, sys, urllib.request

ZH = {'水果': 'শুইগুও', '河水': 'হ্যশুই', '海水': 'হাইশুই', '口水': 'খৌশুই', '水': 'শুই', '番茄炒蛋': 'ফানছিয়ে ছাও দান', '有清真菜吗': 'ইয়ো ছিংজেন ছাই মা', '初级': 'ছুজি', '中级': 'জোংজি', '高级': 'গাওজি'}
here = os.path.dirname(os.path.abspath(__file__))
voice, ids = sys.argv[1], sys.argv[2:]

for vid in ids:
    says = json.loads(subprocess.run(['node', '-e', f"console.log(JSON.stringify(require('./products.js').PRODUCTS.find(p => p.id === '{vid}').scenes.map(s => s.say)))"], cwd=here, capture_output=True, text=True, check=True).stdout)
    lines = []
    for s in says:
        for k, v in ZH.items(): s = s.replace(k, v)
        assert not any('一' <= c <= '鿿' for c in s), f'untranslated Chinese in {vid}: {s}'
        lines.append(s)
    body = json.dumps({'text': '[excited] ' + ' [long pause] '.join(lines), 'model_id': 'eleven_v4', 'language_code': 'bn'}).encode()
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128', body, {'Content-Type': 'application/json'})
    out = os.path.join(here, 'voice', vid + '.mp3')
    with urllib.request.urlopen(req, timeout=180) as r, open(out, 'wb') as f: f.write(r.read())
    print('wrote', out)
