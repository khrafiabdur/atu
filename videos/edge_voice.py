# Free Bangla voiceover via Microsoft Edge TTS (fallback when ElevenLabs credits run out).
# Usage: python3 edge_voice.py <id> [<id> ...]  -> voice/<id>.mp3, one line per scene, 1.2s pause between.
# Chinese is written in Bangla letters here so the voice reads it.
import json, os, subprocess, sys, tempfile

LINES = {
    'cook': [
        'রেস্টুরেন্টের মতো ফ্রাইড রাইস আর চাওমিন, ঘরেই বানাতে চান?',
        'কিন্তু রেসিপি ইংরেজিতে, উপকরণ চেনেন না, মাপ বোঝেন না।',
        'তাই ঘরে চাইনিজ রান্না ইবুক। ৪৭টি রেসিপি, সম্পূর্ণ বাংলায়।',
        'রান্নার ২৩৫টি পর্যায় চিত্র, বাজারের তালিকা থেকে পরিবেশন পর্যন্ত।',
        'প্রতিটা খাবারের চীনা নাম আর পিনইন। যেমন, ফানছিয়ে ছাও দান, মানে টমেটো দিয়ে ডিম ভাজি।',
        'ফ্রাইড রাইস, উৎসবের খাবার, হটপট, বিবিকিউ আর উইঘুর খাবার।',
        '৫৯৯ টাকার ইবুক এখন মাত্র ১৯৯ টাকা!',
        'হোয়াটসঅ্যাপ করুন, লিংক কমেন্টে।',
    ],
    'survival': [
        'প্রথমবার চীনে যাচ্ছেন? বিমানবন্দরেই প্রশ্ন শুরু।',
        'ট্যাক্সি, হোটেল, হালাল খাবার, হাসপাতাল, সবখানে চাইনিজ লাগবে।',
        'তাই চায়না সারভাইভাল কিট ইবুক। চীনে নতুন জীবনের ব্যবহারিক বাংলা গাইড।',
        '২৬টি লেসন, প্রতিটা বাক্য চাইনিজ, পিনইন আর বাংলা উচ্চারণসহ।',
        'যেমন, ইয়ো ছিংজেন ছাই মা? মানে, হালাল খাবার আছে?',
        'সাথে ব্যবসার মিটিং, ১০টি খাতের শব্দ, আর চীনে পড়তে যাওয়া শিক্ষার্থীদের প্রস্তুতি।',
        '৪৯৯ টাকার ইবুক এখন মাত্র ১৯৯ টাকা!',
        'হোয়াটসঅ্যাপ করুন, লিংক কমেন্টে।',
    ],
    'bundle3d': [
        'থামুন! চাইনিজ শিখতে চাইলে, এই অফারটা মিস করবেন না।',
        'আলাদা কিনলে, বাংলায় চাইনিজ শিখুন ১৯৯, এইচএসকে ১৯৯, দোভাষীর চাবিকাঠি ১৯৯, অক্ষর ৯৯, ১০০০ শব্দ ২৯৯, স্পোকেন, সারভাইভাল কিট আর রান্না, প্রতিটা ১৯৯ টাকা।',
        'সাথে দুটি ভিডিও কোর্স, প্রতিটা ৯৯৯ টাকা।',
        'সব মিলিয়ে, ৩৫৯০ টাকা!',
        'কিন্তু বান্ডেলে পাচ্ছেন সবকিছু, মাত্র ১৪৯৯ টাকায়! বাঁচবে ২০৯১ টাকা।',
        '৮টি বাংলা পিডিএফ ইবুক, আর ২টি ভিডিও কোর্স, একসাথে।',
        'শুরু থেকে শেখা, এইচএসকে, স্পোকেন, দোভাষীর কাজ, চীনে যাওয়ার গাইড, এমনকি রান্নার বই।',
        'প্রতিটা প্রোডাক্ট গড়ে মাত্র ১৫০ টাকা। আজই হোয়াটসঅ্যাপ করুন, লিংক কমেন্টে।',
    ],
    'bundle': [
        'চাইনিজ শেখার জন্য আলাদা আলাদা বই আর কোর্স কিনবেন কেন?',
        'পাচ্ছেন আমাদের ৫টি জনপ্রিয় ইবুক: এইচএসকে, ১০০০ শব্দ, চীনা অক্ষর, দোভাষীর চাবিকাঠি, বাংলায় চাইনিজ শিখুন।',
        'সাথে নতুন তিনটি ইবুক: ঘরে চাইনিজ রান্না, চায়না সারভাইভাল কিট আর স্পোকেন চাইনিজ।',
        'আর দুটি ভিডিও কোর্স: ৪৪ লেসনের বাংলায় চাইনিজ কোর্স, আর ৪০ লেসনের চীনা দোভাষী কোর্স।',
        'এইচএসকে, স্পোকেন, দোভাষী, চীনে বসবাস, শূন্য থেকে পুরো পথ এক প্যাকেজে।',
        'আলাদা কিনলে ৩৭৯৪ টাকা, প্যাকেজে মাত্র ১৪৯৯ টাকা!',
        'সবকিছু ফোন বা ল্যাপটপে, আর বাঁচবে ২২৯৫ টাকা।',
        'পুরো প্যাকেজ নিতে হোয়াটসঅ্যাপ করুন, লিংক কমেন্টে।',
    ],
}
VOICE, RATE, GAP = 'bn-BD-PradeepNeural', '+8%', 1.2
FAST = {'bundle3d': ('+16%', 0.8)}  # promo: quicker read and shorter pauses to fit 60s
here = os.path.dirname(os.path.abspath(__file__))
env = {**os.environ, 'SSL_CERT_FILE': '/root/.ccr/ca-bundle.crt'}

for vid in sys.argv[1:]:
    with tempfile.TemporaryDirectory() as tmp:
        parts = []
        for i, line in enumerate(LINES[vid]):
            f = os.path.join(tmp, f'{i}.mp3')
            rate, GAP = FAST.get(vid, (RATE, 1.2))
            cmd = ['edge-tts', '--voice', VOICE, f'--rate={rate}', '--text', line, '--write-media', f]
            if os.environ.get('HTTPS_PROXY'): cmd += ['--proxy', os.environ['HTTPS_PROXY']]
            subprocess.run(cmd, check=True, env=env, capture_output=True)
            assert os.path.getsize(f) > 1000, f'empty audio for {vid} line {i + 1}'
            w = f[:-4] + '.wav'  # decode so the length is exact (mp3 headers from edge-tts misreport it)
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, w], check=True)
            parts.append(w)
        # join: each line, then silence so the scene lasts as long as planned in products.js (at least GAP)
        plan = json.loads(subprocess.run(['node', '-e', f"console.log(JSON.stringify(require('./products.js').PRODUCTS.find(p => p.id === '{vid}').scenes.map(s => s.dur)))"], cwd=here, capture_output=True, text=True, check=True).stdout)
        length = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
        lens = [length(p) for p in parts]
        pads = [max(GAP, plan[i] - length(p)) if i < len(parts) - 1 else 0 for i, p in enumerate(parts)]
        ins = sum((['-i', p] for p in parts), [])
        chain = ''.join(f'[{i}:a]aformat=sample_rates=44100:channel_layouts=mono,apad,atrim=end={lens[i] + pads[i]:.3f},asetpts=N/SR/TB[p{i}];' for i in range(len(parts)))
        chain += ''.join(f'[p{i}]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=0:a=1[a]'
        out = os.path.join(here, 'voice', vid + '.mp3')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', chain, '-map', '[a]', '-b:a', '192k', out], check=True)
        print('wrote', out)
