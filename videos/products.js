// One entry per video. Scene fields: t = scene type (see B in template.html), dur = seconds, say = narration + subtitle.
// Images are named 'site/x' or 'img/x' (assets/<name>.webp). bg = a blurred photo behind non-photo scenes.
const WA = '০১৪০৬-৯৪৬৩৪৬';
const THEMES = {
  exam:   { a: '#E8B33A', b: '#0F1E3D', c: '#1B3366', ink: '#fff', soft: '#C9D3EA' }, // navy + gold
  orange: { a: '#FF7A1A', b: '#2A1406', c: '#4A2208', ink: '#fff', soft: '#F6D8C0' },
  ink:    { pa: '#FFD23F', a: '#C8102E', b: '#F4EBDD', c: '#E9DCC6', ink: '#1E1A17', soft: '#6E6152', paper: true }, // paper + brush ink
  hazard: { a: '#FFC400', b: '#111111', c: '#262626', ink: '#fff', soft: '#D6D6D6', stripes: true },
  panda:  { pa: '#FFD23F', a: '#E8232A', b: '#0E4D2B', c: '#14683A', ink: '#fff', soft: '#CFE8D8' }, // cover green/red
  royal:  { a: '#FFD23F', b: '#1A0F45', c: '#2E1B78', ink: '#fff', soft: '#D7D0F5' },
  site:   { a: '#FF8A00', b: '#141414', c: '#2B2B2B', ink: '#fff', soft: '#E0E0E0', stripes: true },
  red:    { a: '#FFD23F', b: '#9E0B22', c: '#C8102E', ink: '#fff', soft: '#FFD9DE' },
};
const PRODUCTS = [
  {
    id: 'hsk', len: 40, theme: 'exam', title: 'HSK 1 ও HSK 2 বাংলা ইবুক', cover: 'site/hsk-cover',
    scenes: [
      { t: 'photo', dur: 4, img: 'site/univ-gate', big: 'HSK <em>দেবেন?</em>', sub: 'কোথা থেকে শুরু করবেন?', say: 'HSK দেবেন, কিন্তু কোথা থেকে শুরু করবেন বুঝতে পারছেন না?' },
      { t: 'chaos', dur: 4.5, bg: 'site/univ2', big: 'হাজারটা ভিডিও\nদশটা অ্যাপ', sub: 'তবুও সিলেবাস এলোমেলো', say: 'ইউটিউবে হাজারটা ভিডিও, দশটা অ্যাপ, তবুও সিলেবাসটা গোছানো পাচ্ছেন না।' },
      { t: 'cover', dur: 4.5, bg: 'site/univ4', say: 'তাই আমরা বানিয়েছি HSK 1 ও HSK 2 সম্পূর্ণ বাংলা ইবুক।' },
      { t: 'phone', dur: 6, pages: ['site/hsk-page2', 'site/hsk-page3', 'site/hsk-page5', 'site/hsk-page4'], chips: [['৩০০', 'শব্দ'], ['৭৯', 'গ্রামার'], ['৬০', 'বাক্য']], say: '৩০০টি শব্দ, পিনইন, বাংলা উচ্চারণ আর অর্থসহ। ৭৯টি গ্রামার পয়েন্ট, ৬০টি বাস্তব বাক্য।' },
      { t: 'photo', dur: 4, img: 'site/rafi-friend', bubble: ['朋友', 'péng yǒu', 'বন্ধু'], say: 'যেমন 朋友, পাং ইয়ো, মানে বন্ধু।' },
      { t: 'fan', dur: 5, imgs: ['site/hsk-page5', 'site/hsk-words', 'site/hsk-page2'], big: '৮ সপ্তাহের\n<em>স্টাডি প্ল্যান</em>', sub: 'ফোন বা ল্যাপটপে পড়ুন', say: 'সাথে ৮ সপ্তাহের স্টাডি প্ল্যান, ফোন বা ল্যাপটপে পড়া যায়।' },
      { t: 'price', dur: 5, bg: 'site/univ-gate', old: '৪৯৯', now: '১৯৯', say: 'দাম ৪৯৯ নয়, এখন মাত্র ১৯৯ টাকা।' },
      { t: 'cta', dur: 7, bg: 'site/univ4', say: 'অর্ডার করতে WhatsApp করুন, লিংক কমেন্টে।' },
    ],
  },
  {
    id: 'w1000', len: 40, theme: 'orange', title: '1000 HSK Chinese Words', cover: 'img/words1000',
    scenes: [
      { t: 'zoom', dur: 4, img: 'site/hsk-words', big: '১০০০ শব্দ\n<em>মুখস্থ?</em>', say: 'এক হাজার শব্দ, একটা একটা করে মুখস্থ করবেন?' },
      { t: 'forget', dur: 4, big: 'দুই দিন পর\n<em>সব ভুলে যাবেন</em>', say: 'মুখস্থ করবেন, আর দুই দিন পর ভুলে যাবেন।' },
      { t: 'orbit', dur: 6, ch: '开', py: 'kāi', bn: 'খোলা', ring: ['开门', '开车', '开会', '开心', '开始', '开关'], say: 'আসল চাবিকাঠি হলো অক্ষর। একটা অক্ষর শিখলে কয়েকটা শব্দ চিনে ফেলবেন।' },
      { t: 'words', dur: 7, items: [['开门', 'kāi mén', 'দরজা খোলা'], ['开车', 'kāi chē', 'গাড়ি চালানো'], ['开会', 'kāi huì', 'মিটিং করা']], say: 'যেমন 开 মানে খোলা। 开门 দরজা খোলা, 开车 গাড়ি চালানো, 开会 মিটিং করা।' },
      { t: 'shot', dur: 3.5, img: 'site/phone-1000', say: '1000 Important HSK Chinese Words ইবুক।' },
      { t: 'fan', dur: 5, imgs: ['site/map-1', 'site/map-3', 'site/map-2'], chips: [['১০০০', 'জরুরি শব্দ'], ['১২২', 'পৃষ্ঠা']], say: '১২২ পৃষ্ঠায় ১০০০টি জরুরি শব্দ, উচ্চারণ, মানে আর ব্যবহারসহ।' },
      { t: 'price', dur: 4.5, old: '৬৯৯', now: '২৯৯', say: '৬৯৯ টাকার ইবুক এখন মাত্র ২৯৯ টাকা।' },
      { t: 'cta', dur: 6, say: 'WhatsApp করুন, লিংক কমেন্টে।' },
    ],
  },
  {
    id: 'chars', len: 40, theme: 'ink', title: 'চীনা অক্ষর শেখার চাবিকাঠি', cover: 'img/characters',
    scenes: [
      { t: 'photo', dur: 3.5, img: 'site/art-calligraphy', big: 'চীনা অক্ষর\n<em>ছবির মতো লাগে?</em>', say: 'চীনা অক্ষর দেখলে ছবির মতো লাগে?' },
      { t: 'fan', dur: 6, imgs: ['site/ch-sheet3', 'site/ch-page1', 'site/ch-sheet1'], big: 'প্রতিটা অক্ষর\n<em>কয়েকটা দাগ</em>', sub: 'দাগের একটা নির্দিষ্ট ক্রম আছে', say: 'আসলে প্রতিটা অক্ষর কয়েকটা দাগ দিয়ে বানানো, আর দাগগুলোর একটা নির্দিষ্ট ক্রম আছে।' },
      { t: 'stroke', dur: 8, ch: '木', hanzi: 'u6728', py: 'mù', bn: 'গাছ', say: 'দেখুন, 木 মানে গাছ। প্রথমে আড়াআড়ি দাগ, তারপর লম্বা দাগ, তারপর বাম, শেষে ডান।' },
      { t: 'trees', dur: 5.5, say: 'দুটো 木 মিলে 林, মানে বন। তিনটা মিলে 森, মানে ঘন জঙ্গল।' },
      { t: 'shot', dur: 3, img: 'site/phone-chars', say: 'চীনা অক্ষর শেখার চাবিকাঠি ইবুক।' },
      { t: 'phone', dur: 4.5, pages: ['site/ch-page1', 'site/ch-page2', 'site/ch-page3', 'site/ch-sheet1', 'site/ch-sheet3'], chips: [['৮', 'লেসন'], ['১৩৪', 'পৃষ্ঠা']], say: '৮টি লেসন, ১৩৪ পৃষ্ঠা, প্রতিটা লেসনে লিখে শেখার শীট।' },
      { t: 'price', dur: 4, old: '৪৯৯', now: '৯৯', say: '৪৯৯ টাকার ইবুক এখন মাত্র ৯৯ টাকা।' },
      { t: 'cta', dur: 5.5, say: 'WhatsApp করুন, লিংক কমেন্টে।' },
    ],
  },
  {
    id: 'interp', len: 40, theme: 'hazard', title: 'চীনা দোভাষীর চাবিকাঠি', cover: 'site/phone-interp',
    scenes: [
      { t: 'photo', dur: 5, img: 'site/site-meeting', big: 'সবাই আপনার\n<em>দিকে তাকিয়ে</em>', sub: 'চীনা ইঞ্জিনিয়ার কিছু বললেন...', say: 'চীনা ইঞ্জিনিয়ার কিছু বললেন, আর পুরো সাইট আপনার দিকে তাকিয়ে আছে?' },
      { t: 'photo', dur: 5, img: 'site/interp-ship', crop: true, bubble: ['工人开始干活了吗？', 'Gōngrén kāishǐ gànhuó le ma?', 'শ্রমিকরা কি কাজ শুরু করেছে?'], say: '工人开始干活了吗? মানে, শ্রমিকরা কি কাজ শুরু করেছে?' },
      { t: 'cards', dur: 6, imgs: ['site/card-qunabian', 'site/card-fadongji', 'site/card-gongjuxiang'], big: 'সাইটের ভাষা <em>≠</em> বইয়ের ভাষা', say: 'সাইটের ভাষা বইয়ের ভাষা না। ফোরম্যান, ইঞ্জিন, টুলবক্স, এসব শব্দ জানতে হয়।' },
      { t: 'shot', dur: 3, img: 'site/phone-interp', say: 'চীনা দোভাষীর চাবিকাঠি ইবুক।' },
      { t: 'collage', dur: 6, imgs: ['site/site-team', 'site/site-crew', 'site/site-walk', 'site/site-briefing'], chips: [['৩৪৭', 'পৃষ্ঠা'], ['১৬৮', 'ছবি']], say: '৩৪৭ পৃষ্ঠা, ১৬৮টি ছবিসহ উদাহরণ। নির্মাণ সাইট, প্রকল্প আর কারখানার চাইনিজ।' },
      { t: 'teacher', dur: 4, bg: 'site/site-rafi', line: '৭ বছরের অভিজ্ঞ দোভাষী', say: 'লিখেছেন আবদুর রাফি, ৭ বছরের অভিজ্ঞ দোভাষী।' },
      { t: 'price', dur: 5, bg: 'site/site-crew', old: '৯৯০', now: '১৯৯', say: '৯৯০ টাকার ইবুক এখন মাত্র ১৯৯ টাকা।' },
      { t: 'cta', dur: 6, bg: 'site/site-team', say: 'WhatsApp করুন, লিংক কমেন্টে।' },
    ],
  },
  {
    id: 'bnbook', len: 40, theme: 'panda', title: 'বাংলায় চাইনিজ শিখুন ইবুক', cover: 'img/newbook',
    scenes: [
      { t: 'photo', dur: 4.5, img: 'site/univ4', big: 'চীনে যাবেন?\n<em>চাইনিজ জানেন না?</em>', say: 'চীনে পড়তে বা কাজ করতে যাবেন, কিন্তু চাইনিজ জানেন না?' },
      { t: 'photo', dur: 5, img: 'site/kitchen', big: 'সবখানে\n<em>আটকে যাবেন</em>', sub: 'রেস্টুরেন্ট · পথ · দোকান', say: 'রেস্টুরেন্টে অর্ডার, পথ জিজ্ঞেস, দাম জিজ্ঞেস, সবখানে আটকে যাবেন।' },
      { t: 'photo', dur: 4, img: 'site/rafi-chinese', bubble: ['这个多少钱？', 'Zhège duōshǎo qián?', 'এটা কত টাকা?'], say: '这个多少钱? মানে, এটা কত টাকা?' },
      { t: 'cover', dur: 5, bg: 'site/bn-inside', say: 'বাংলায় চাইনিজ শিখুন ইবুক। Basic থেকে Advanced, সম্পূর্ণ বাংলায়।' },
      { t: 'phone', dur: 7, pages: ['site/bn-lesson1', 'site/bn-page1', 'site/bn-page2', 'site/bn-page3', 'site/bn-page4'], chips: [['দৈনন্দিন', 'কথা'], ['ব্যবসার', 'চাইনিজ'], ['HSK', '১ ও ২']], say: 'দৈনন্দিন কথা, ভ্রমণ, ব্যবসার চাইনিজ, আর HSK 1 ও 2 প্রস্তুতি, সব এক বইয়ে।' },
      { t: 'fan', dur: 4, imgs: ['site/bn-page3', 'site/bn-page4', 'site/bn-page2'], big: 'সংস্কৃতি · প্রবাদ\n<em>দ্রুত অনুবাদ</em>', say: 'সাথে চীনা সংস্কৃতি, প্রবাদ আর দ্রুত অনুবাদের কৌশল।' },
      { t: 'price', dur: 5, old: '৯৯০', now: '১৯৯', say: '৯৯০ টাকার ইবুক এখন মাত্র ১৯৯ টাকা।' },
      { t: 'cta', dur: 5.5, say: 'WhatsApp করুন, লিংক কমেন্টে।' },
    ],
  },
  {
    id: 'bcourse', len: 60, theme: 'royal', title: 'বাংলায় চাইনিজ কোর্স', cover: 'img/course-bangla',
    scenes: [
      { t: 'photo', dur: 5, img: 'site/class3', big: 'চাইনিজ শিখবেন?\n<em>কোথা থেকে শুরু?</em>', say: 'চাইনিজ শিখতে চান, কিন্তু কোথা থেকে শুরু করবেন বুঝতে পারছেন না?' },
      { t: 'chaos', dur: 6, bg: 'site/art-laptop', big: 'অ্যাপ + ইউটিউব\n= <em>০ বাক্য</em>', sub: 'তবুও একটা বাক্য বলতে পারছেন না', say: 'অ্যাপে শব্দ শিখছেন, ইউটিউবে ভিডিও দেখছেন, তবুও একটা বাক্য বলতে পারছেন না।' },
      { t: 'photo', dur: 4.5, img: 'site/art-laptop', pan: 'left', big: 'গোছানো <em>পথ নেই</em>', sub: 'বেশিরভাগ কনটেন্ট ইংরেজিতে', say: 'কারণ গোছানো পথ নেই, আর বেশিরভাগ কনটেন্ট ইংরেজিতে।' },
      { t: 'shot', dur: 6.5, img: 'site/course-poster', chips: [['৪৪', 'ভিডিও লেসন']], say: 'তাই বাংলায় চাইনিজ কোর্স। ৪৪টি ভিডিও লেসনে একদম জিরো থেকে HSK লেভেল পর্যন্ত।' },
      { t: 'collage', dur: 6.5, imgs: ['site/class1', 'site/class2', 'site/class-kids', 'site/class3'], list: ['রিয়েল-লাইফ কনভারসেশন', 'কুইজ ও অ্যাসাইনমেন্ট', 'একটি পেইড ইবুক ফ্রি'], say: 'রিয়েল-লাইফ কনভারসেশন, কুইজ আর অ্যাসাইনমেন্ট, সাথে একটি পেইড ইবুক একদম ফ্রি।' },
      { t: 'photo', dur: 5.5, img: 'site/rafi-chinese2', bubble: ['你好，我叫拉菲。', 'Nǐ hǎo, wǒ jiào Lāfēi.', 'হ্যালো, আমার নাম রাফি।'], say: 'প্রথম দিকেই বলতে পারবেন 你好, 我叫 রাফি। মানে, হ্যালো, আমার নাম রাফি।' },
      { t: 'triple', dur: 6, imgs: ['site/univ-gate', 'site/art-supplier', 'site/art-job'], labels: ['চীনে উচ্চশিক্ষা', 'সাপ্লায়ারের সাথে ব্যবসা', 'শক্তিশালী CV'], say: 'চীনে উচ্চশিক্ষা, চাইনিজ সাপ্লায়ারের সাথে ব্যবসা, বা CV শক্তিশালী করা, সবার জন্য।' },
      { t: 'teacher', dur: 4.5, bg: 'site/class1', line: '৭ বছরের অভিজ্ঞ দোভাষী ও শিক্ষক', say: 'পড়াবেন আবদুর রাফি, ৭ বছরের অভিজ্ঞ দোভাষী ও শিক্ষক।' },
      { t: 'shot', dur: 5.5, img: 'site/review-umme', say: 'শিক্ষার্থীরা বলছেন, চাইনিজ পাঠশালার বই আর লেসন ভিডিও চাইনিজ শেখাকে অনেক সহজ করে দিয়েছে।' },
      { t: 'price', dur: 4.5, old: '৩,০০০', now: '৯৯৯', say: '৩০০০ টাকার কোর্স এখন মাত্র ৯৯৯ টাকা।' },
      { t: 'cta', dur: 5.5, bg: 'site/class2', say: 'ভর্তি হতে WhatsApp করুন, লিংক কমেন্টে।' },
    ],
  },
  {
    id: 'icourse', len: 60, theme: 'site', title: 'চীনা দোভাষী কোর্স', cover: 'img/course-interpreter',
    scenes: [
      { t: 'photo', dur: 5, img: 'site/site-crew', big: 'চাইনিজ দোভাষী\n<em>দরকার!</em>', sub: 'সেতু · কারখানা · প্রকল্প', say: 'পদ্মা সেতু থেকে কারখানা, সব জায়গায় চাইনিজ দোভাষী দরকার।' },
      { t: 'photo', dur: 4.5, img: 'site/site-walk', pan: 'left', big: 'আপনি কি\n<em>প্রস্তুত?</em>', sub: 'সাইটের ভাষা জানা দোভাষী খুব কম', say: 'কিন্তু সাইটের ভাষা জানা দোভাষী খুব কম। আপনি কি প্রস্তুত?' },
      { t: 'cover', dur: 5.5, wide: true, bg: 'site/site-briefing', say: 'চীনা দোভাষী কোর্স। ৪০টি ভিডিও লেসনে বেসিক থেকে অ্যাডভান্সড।' },
      { t: 'collage', dur: 7, imgs: ['site/site-briefing', 'site/site-meeting', 'site/site-office', 'site/site-team'], chips: [['৪০', 'ভিডিও লেসন'], ['১৬৮', 'ছবি ও শীট']], say: '১৬৮টি ছবি ও প্র্যাকটিস শীট। কনস্ট্রাকশন, ফ্যাক্টরি, প্রজেক্ট আর কর্পোরেট, সব সেক্টরের শব্দ।' },
      { t: 'cards', dur: 6.5, imgs: ['site/card-dianchi', 'site/card-gongjuxiang', 'site/card-fadongji', 'site/card-qunabian'], say: '电池 ব্যাটারি, 工具箱 টুলবক্স, 发动机 ইঞ্জিন, 去那边 ওদিকে যাও।' },
      { t: 'photo', dur: 5.5, img: 'site/interp-ship', crop: true, list: ['দ্রুত ভাষান্তরের কৌশল', 'চাইনিজ কালচার', 'বিজনেস এটিকেট'], say: 'সাথে দ্রুত ভাষান্তরের কৌশল, আর চাইনিজ কালচার ও বিজনেস এটিকেট।' },
      { t: 'photo', dur: 6.5, img: 'site/site-cert', big: 'সাইট · কারখানা\n<em>· মিটিং</em>', sub: 'আত্মবিশ্বাসের সাথে দোভাষীর কাজ', say: 'কোর্স শেষে সাইটে, কারখানায় আর মিটিংয়ে আত্মবিশ্বাসের সাথে দোভাষীর কাজ করতে পারবেন।' },
      { t: 'teacher', dur: 5, bg: 'site/site-rafi', line: 'বাংলাদেশ ও চীনে ৭ বছরের পেশাদার দোভাষী', say: 'শেখাবেন আবদুর রাফি, বাংলাদেশ ও চীনে ৭ বছরের পেশাদার দোভাষী।' },
      { t: 'review', dur: 5, bg: 'site/site-meeting', who: 'Arefin Pias', shot: 'img/arefin', quote: 'যেভাবেই হোক উনি আপনাকে চাইনিজ শিখিয়েই ছাড়বে', say: 'শিক্ষার্থীরা বলছেন, রাফি ভাই যেভাবেই হোক চাইনিজ শিখিয়েই ছাড়বেন।' },
      { t: 'price', dur: 4.5, bg: 'site/site-crew', old: '১,৯৯০', now: '৯৯৯', say: '১৯৯০ টাকার কোর্স এখন মাত্র ৯৯৯ টাকা।' },
      { t: 'cta', dur: 5, bg: 'site/site-team', say: 'WhatsApp করুন, লিংক কমেন্টে।' },
    ],
  },
  {
    id: 'spoken', len: 60, theme: 'red', title: 'Basic Spoken Chinese Course', cover: '',
    scenes: [
      { t: 'photo', dur: 5, img: 'site/rafi-chinese', big: 'বুঝতে পারেন,\n<em>বলতে পারেন না?</em>', say: 'Chinese বুঝতে পারেন, কিন্তু বলতে গেলে আটকে যান?' },
      { t: 'photo', dur: 7.5, img: 'site/rafi-chinese3', pan: 'left', big: 'শব্দ ✓ গ্রামার ✓\n<em>বলা ✗</em>', sub: 'সামনে চাইনিজ মানুষ, উত্তর আসে না', say: 'শব্দ জানেন, গ্রামার জানেন, HSK-ও দিয়েছেন। কিন্তু সামনে চাইনিজ মানুষ কথা বললে উত্তরটা আসে না।' },
      { t: 'photo', dur: 5, img: 'site/class2', big: 'দরকার নিয়মিত\n<em>Speaking Practice</em>', sub: 'শুধু বই যথেষ্ট না', say: 'কারণ বলা শিখতে শুধু বই যথেষ্ট না, দরকার নিয়মিত Speaking Practice।' },
      { t: 'title', dur: 6.5, bg: 'site/class3', big: 'Basic Spoken\nChinese Course', tags: ['অনলাইন লাইভ', 'বাংলায়', 'সপ্তাহে ৩ দিন'], say: 'তাই Basic Spoken Chinese Course। অনলাইনে, লাইভ, বাংলায়, সপ্তাহে ৩ দিন।' },
      { t: 'phone', dur: 5.5, pages: ['site/bn-page2', 'site/bn-lesson1', 'site/bn-page1'], chips: [['নিজস্ব', 'Spoken ইবুক'], ['HSKK', 'প্রস্তুতি']], say: 'সাথে আমাদের নিজস্ব Spoken Chinese ইবুক, যেটা HSKK-তেও কাজে লাগবে।' },
      { t: 'photo', dur: 6.5, img: 'site/rafi-event', bubble: ['认识你很高兴', 'Rènshi nǐ hěn gāoxìng', 'পরিচিত হয়ে খুশি হলাম'], say: '认识你很高兴, মানে পরিচিত হয়ে খুশি হলাম। এমন বাস্তব কথা বলার প্র্যাকটিস প্রতি ক্লাসে।' },
      { t: 'batch', dur: 6, bg: 'site/class1', say: 'ক্লাস শুরু ২৬ ডিসেম্বর। ব্যাচ ১ রাত ৮টা, ব্যাচ ২ রাত ১০টা।' },
      { t: 'teacher', dur: 4.5, bg: 'site/class3', line: '৭ বছরের অভিজ্ঞ দোভাষী ও শিক্ষক', say: 'পড়াবেন আবদুর রাফি, ৭ বছরের অভিজ্ঞ দোভাষী ও শিক্ষক।' },
      { t: 'price', dur: 6, big: '৫০% ছাড়', sub: '৪ বছর পূর্তি অফার · সিট সীমিত', say: 'চাইনিজ পাঠশালার ৪ বছর পূর্তিতে ৫০% ছাড়। সিট সীমিত।' },
      { t: 'cta', dur: 7.5, bg: 'site/class2', say: 'আপনার ব্যাচ বেছে নিয়ে আজই WhatsApp করুন, লিংক কমেন্টে।' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = { PRODUCTS, WA, THEMES };
