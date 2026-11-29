# Bangla voiceover through the ElevenLabs API (key is injected by the session proxy for api.elevenlabs.io).
# Usage: python3 eleven_voice.py <voice_id> <id> [<id> ...]            one take per video, Chinese spelled in Bangla
#        python3 eleven_voice.py <voice_id> --zh <zh_voice_id> <id> ...  Chinese spoken in Mandarin by a second voice
# Text = each scene's `say` from products.js. -> voice/<id>.mp3
import json, os, re, subprocess, sys, tempfile, urllib.request

ZH = {'水果': 'শুইগুও', '河水': 'হ্যশুই', '海水': 'হাইশুই', '口水': 'খৌশুই', '水': 'শুই', '番茄炒蛋': 'ফানছিয়ে ছাও দান', '有清真菜吗': 'ইয়ো ছিংজেন ছাই মা', '初级': 'ছুজি', '中级': 'জোংজি', '高级': 'গাওজি'}
CJK = re.compile(r'[一-鿿]+[？?！!。，,]?')
here = os.path.dirname(os.path.abspath(__file__))
args = sys.argv[1:]
voice = args.pop(0)
zh_voice = None
if args[0] == '--zh': args.pop(0); zh_voice = args.pop(0)
API = 'https://api.elevenlabs.io/v1'


def post(url, body, ctype='application/json'):
    req = urllib.request.Request(url, body, {'Content-Type': ctype})
    with urllib.request.urlopen(req, timeout=180) as r: return r.read()


def tts(text, vid, lang, out):
    open(out, 'wb').write(post(f'{API}/text-to-speech/{vid}?output_format=mp3_44100_128', json.dumps({'text': text, 'model_id': 'eleven_v4', 'language_code': lang}).encode()))


def heard(f):  # Mandarin transcript of a clip, to check the pronunciation
    b = '----x'
    body = (f'--{b}\r\nContent-Disposition: form-data; name="model_id"\r\n\r\nscribe_v1\r\n--{b}\r\nContent-Disposition: form-data; name="language_code"\r\n\r\nzho\r\n'
            f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n').encode() + open(f, 'rb').read() + f'\r\n--{b}--\r\n'.encode()
    return json.loads(post(f'{API}/speech-to-text', body, f'multipart/form-data; boundary={b}')).get('text', '')


def says(vid):
    return json.loads(subprocess.run(['node', '-e', f"console.log(JSON.stringify(require('./products.js').PRODUCTS.find(p => p.id === '{vid}').scenes.map(s => s.say)))"], cwd=here, capture_output=True, text=True, check=True).stdout)


def join(parts, gaps, out):  # concat clips with the given silence after each
    ins = sum((['-i', p] for p in parts), [])
    chain = ''.join(f'[{i}:a]aformat=sample_rates=44100:channel_layouts=mono,apad=pad_dur={g}[p{i}];' for i, g in enumerate(gaps))
    chain += ''.join(f'[p{i}]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=0:a=1[a]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', chain, '-map', '[a]', '-b:a', '192k', out], check=True)


for vid in args:
    out = os.path.join(here, 'voice', vid + '.mp3')
    if not zh_voice:  # one take; scenes split later at the long pauses
        lines = []
        for s in says(vid):
            for k, v in ZH.items(): s = s.replace(k, v)
            assert not CJK.search(s), f'untranslated Chinese in {vid}: {s}'
            lines.append(s)
        tts('[excited] ' + ' [long pause] '.join(lines), voice, 'bn', out)
        print('wrote', out); continue
    with tempfile.TemporaryDirectory() as tmp:
        scenes = []
        for i, s in enumerate(says(vid)):
            runs, pos = [], 0
            for m in CJK.finditer(s):  # alternate Bangla and Chinese runs
                if s[pos:m.start()].strip(' ,'): runs.append(('bn', s[pos:m.start()].strip(' ,')))
                runs.append(('zh', m.group().rstrip('?？!！,，') + '。')); pos = m.end()
            if s[pos:].strip(' ,'): runs.append(('bn', s[pos:].strip(' ,')))
            clips = []
            for j, (lang, text) in enumerate(runs):
                f = os.path.join(tmp, f'{i}_{j}.mp3')
                if lang == 'bn': tts(('[excited] ' if j == 0 else '') + text, voice, 'bn', f)
                else:
                    want = re.sub(r'[^一-鿿]', '', text)
                    for attempt in range(3):
                        tts(text, zh_voice, 'zh', f)
                        got = re.sub(r'[^一-鿿]', '', heard(f))
                        if got == want: break
                        print(f'  {vid} scene {i + 1}: "{want}" heard as "{got}", retrying')
                    else: print(f'  WARNING {vid} scene {i + 1}: "{want}" still heard as "{got}"')
                clips.append(f)
            sf = os.path.join(tmp, f'scene{i}.mp3')
            join(clips, [0.15] * len(clips), sf)
            scenes.append(sf)
        join(scenes, [1.0] * (len(scenes) - 1) + [0], out)
        print('wrote', out)
