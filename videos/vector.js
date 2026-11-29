// Vector scenes: drawn in SVG/CSS so they stay sharp at 1080x1920 (no upscaled photos).
// Timings use wt(s, 'word') = when that word is spoken, so visuals land on the narration.
const wt = (s, w) => { for (const c of s.chunks) for (const x of c) if (x.x.startsWith(w)) return +x.a.toFixed(2); return 0; };
const dl = t => `style="animation-delay:${t}s"`;

// a flat person; o: x, y, s(cale), skin, shirt, pants, hat ('white'|'yellow'|null), vest, look (eye offset, -1..1), flip
function person(o) {
  const { x, y, s = 1, skin = '#C68B59', shirt = '#3B6FB6', pants = '#2E3440', hat = null, vest = false, cls = '', eyes = '' } = o;
  return `<g class="${cls}" style="${o.st || ''}"><g transform="translate(${x},${y}) scale(${o.flip ? -s : s},${s})">
    <rect x="-42" y="215" width="34" height="150" rx="14" fill="${pants}"/><rect x="8" y="215" width="34" height="150" rx="14" fill="${pants}"/>
    <rect x="-50" y="352" width="44" height="22" rx="10" fill="#222"/><rect x="6" y="352" width="44" height="22" rx="10" fill="#222"/>
    <rect x="-98" y="80" width="34" height="140" rx="17" fill="${shirt}" transform="rotate(8 -81 80)"/><rect x="64" y="80" width="34" height="140" rx="17" fill="${shirt}" transform="rotate(-8 81 80)"/>
    <circle cx="-92" cy="222" r="18" fill="${skin}"/><circle cx="92" cy="222" r="18" fill="${skin}"/>
    <rect x="-72" y="62" width="144" height="175" rx="46" fill="${shirt}"/>
    ${vest ? `<path d="M-72 100 Q-72 62 -30 62 L-18 62 L-18 237 L-72 237 Z M72 100 Q72 62 30 62 L18 62 L18 237 L72 237 Z" fill="#FF7A00"/><rect x="-72" y="160" width="54" height="14" fill="#E8E8E8"/><rect x="18" y="160" width="54" height="14" fill="#E8E8E8"/>` : ''}
    <rect x="-16" y="30" width="32" height="40" fill="${skin}"/>
    <g class="headg ${eyes}">
      <ellipse cx="0" cy="-10" rx="58" ry="64" fill="${skin}"/>
      ${hat ? `<path d="M-66 -20 Q-66 -92 0 -92 Q66 -92 66 -20 Z" fill="${hat === 'white' ? '#F4F4F4' : '#FFC400'}"/><rect x="-78" y="-26" width="156" height="16" rx="8" fill="${hat === 'white' ? '#DADADA' : '#E0A800'}"/>` : `<path d="M-58 -20 Q-60 -80 0 -78 Q60 -80 58 -20 Q40 -50 0 -48 Q-40 -50 -58 -20Z" fill="#1E1A17"/>`}
      <g class="eyes"><circle cx="-20" cy="2" r="8" fill="#1E1A17"/><circle cx="20" cy="2" r="8" fill="#1E1A17"/></g>
      ${o.mood === 'shock' ? '<ellipse cx="0" cy="34" rx="10" ry="13" fill="#1E1A17"/>' : o.mood === 'happy' ? '<path d="M-22 26 Q0 50 22 26Z" fill="#1E1A17"/>' : '<path d="M-16 30 Q0 40 16 30" stroke="#1E1A17" stroke-width="6" fill="none" stroke-linecap="round"/>'}
      ${o.sweat ? '<path d="M54 -40 Q66 -18 54 -10 Q42 -18 54 -40Z" fill="#5AB4F0" class="sweat"/>' : ''}
    </g>
  </g></g>`;
}

const ICON = {
  helmet: '<path d="M8 40 Q8 12 32 12 Q56 12 56 40Z" fill="#FFC400"/><rect x="4" y="38" width="56" height="9" rx="4" fill="#E0A800"/><rect x="29" y="12" width="6" height="22" fill="#E0A800"/>',
  engine: '<rect x="10" y="20" width="40" height="28" rx="4" fill="#9AA5B1"/><rect x="18" y="12" width="24" height="10" fill="#7B8794"/><rect x="50" y="26" width="8" height="16" fill="#7B8794"/><rect x="4" y="28" width="6" height="12" fill="#7B8794"/><circle cx="30" cy="34" r="8" fill="#52606D"/>',
  toolbox: '<rect x="6" y="24" width="52" height="30" rx="4" fill="#E8232A"/><path d="M22 24 V16 H42 V24" stroke="#555" stroke-width="5" fill="none"/><rect x="6" y="34" width="52" height="5" fill="#B71C1C"/><rect x="28" y="31" width="8" height="10" rx="2" fill="#FFC400"/>',
  book: '<path d="M8 14 Q20 10 32 16 Q44 10 56 14 V52 Q44 48 32 54 Q20 48 8 52Z" fill="#fff" stroke="#3B6FB6" stroke-width="4"/><path d="M32 16 V54" stroke="#3B6FB6" stroke-width="3"/>',
  photo: '<rect x="6" y="12" width="52" height="40" rx="6" fill="#fff" stroke="#3B6FB6" stroke-width="4"/><circle cx="22" cy="26" r="5" fill="#FFC400"/><path d="M10 48 L26 32 L36 42 L44 34 L56 48Z" fill="#1FAF5A"/>',
  crane: '<path d="M14 58 V10 H56 M14 10 L28 22 M50 10 V28" stroke="#FFC400" stroke-width="5" fill="none"/><rect x="44" y="28" width="12" height="9" fill="#9AA5B1"/><rect x="6" y="54" width="18" height="6" fill="#555"/>',
  plan: '<rect x="6" y="10" width="52" height="44" rx="4" fill="#1E5AA8"/><path d="M14 20 H50 M14 30 H36 M14 40 H44 M40 22 V50" stroke="#CFE3FF" stroke-width="3"/>',
  factory: '<path d="M6 56 V30 L20 38 V30 L34 38 V30 L48 38 V14 H56 V56Z" fill="#9AA5B1"/><rect x="14" y="44" width="8" height="8" fill="#FFC400"/><rect x="30" y="44" width="8" height="8" fill="#FFC400"/><rect x="46" y="44" width="6" height="8" fill="#FFC400"/>',
};
Object.assign(ICON, {
  bowl: '<path d="M6 30 H58 Q56 52 32 54 Q8 52 6 30Z" fill="#E8232A"/><path d="M20 26 L44 6 M26 28 L52 12" stroke="#8D5A3B" stroke-width="3"/><ellipse cx="32" cy="30" rx="26" ry="5" fill="#FFE0A0"/>',
  pin: '<path d="M32 58 Q12 34 12 24 A20 20 0 0 1 52 24 Q52 34 32 58Z" fill="#E8232A"/><circle cx="32" cy="24" r="8" fill="#fff"/>',
  shop: '<rect x="8" y="26" width="48" height="30" fill="#F4E3C3"/><path d="M4 26 L10 10 H54 L60 26Z" fill="#E8232A"/><path d="M4 26 Q11 34 18 26 Q25 34 32 26 Q39 34 46 26 Q53 34 60 26" fill="#fff"/><rect x="26" y="38" width="12" height="18" fill="#8D5A3B"/>',
  lantern: '<rect x="29" y="2" width="6" height="8" fill="#FFC400"/><ellipse cx="32" cy="30" rx="22" ry="20" fill="#E8232A"/><path d="M22 12 Q16 30 22 48 M42 12 Q48 30 42 48 M32 10 V50" stroke="#B71C1C" stroke-width="2" fill="none"/><path d="M28 50 h8 v10 h-8z" fill="#FFC400"/>',
  scroll: '<rect x="12" y="10" width="40" height="44" fill="#F4E3C3"/><rect x="8" y="6" width="48" height="8" rx="4" fill="#8D5A3B"/><rect x="8" y="50" width="48" height="8" rx="4" fill="#8D5A3B"/><path d="M24 20 V44 M32 20 V40 M40 20 V44" stroke="#1E1A17" stroke-width="3"/>',
  swap: '<path d="M10 22 H50 L40 12 M54 42 H14 L24 52" stroke="#1FAF5A" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  chat: '<path d="M6 10 H58 V42 H24 L12 54 V42 H6Z" fill="#3B82F6"/><circle cx="20" cy="26" r="4" fill="#fff"/><circle cx="32" cy="26" r="4" fill="#fff"/><circle cx="44" cy="26" r="4" fill="#fff"/>',
  quiz: '<rect x="10" y="6" width="44" height="52" rx="5" fill="#fff" stroke="#6366F1" stroke-width="4"/><path d="M18 22 l5 5 9-10 M18 40 l5 5 9-10" stroke="#1FAF5A" stroke-width="4" fill="none"/><path d="M38 24 H48 M38 42 H48" stroke="#999" stroke-width="4"/>',
  gift: '<rect x="8" y="26" width="48" height="30" fill="#E8232A"/><rect x="4" y="18" width="56" height="10" fill="#C8102E"/><rect x="28" y="18" width="8" height="38" fill="#FFC400"/><path d="M32 18 Q20 2 14 12 Q14 18 32 18 Q44 2 50 12 Q50 18 32 18" fill="#FFC400"/>',
  cap: '<path d="M2 24 L32 12 L62 24 L32 36Z" fill="#1E1A17"/><path d="M16 30 V44 Q32 54 48 44 V30 L32 36Z" fill="#333"/><path d="M58 26 V44" stroke="#FFC400" stroke-width="3"/>',
  deal: '<rect x="8" y="16" width="48" height="36" rx="4" fill="#C68B59"/><path d="M8 26 H56 M32 16 V52" stroke="#8D5A3B" stroke-width="3"/><text x="32" y="44" font-size="20" text-anchor="middle" fill="#fff" font-weight="700">¥</text>',
  cv: '<rect x="10" y="4" width="44" height="56" rx="4" fill="#fff" stroke="#3B6FB6" stroke-width="4"/><circle cx="32" cy="20" r="7" fill="#3B6FB6"/><path d="M20 36 H44 M20 44 H44 M20 52 H36" stroke="#9AA5B1" stroke-width="3"/>',
  bridge: '<path d="M2 40 H62" stroke="#555" stroke-width="5"/><path d="M14 40 V12 M50 40 V12" stroke="#E8232A" stroke-width="5"/><path d="M2 32 Q14 12 32 32 Q50 12 62 32" stroke="#E8232A" stroke-width="3" fill="none"/><path d="M6 40 V52 M58 40 V52" stroke="#555" stroke-width="5"/>',
  office: '<rect x="12" y="6" width="40" height="52" fill="#3B6FB6"/><path d="M20 14 h6 v6 h-6z M38 14 h6 v6 h-6z M20 28 h6 v6 h-6z M38 28 h6 v6 h-6z" fill="#CFE3FF"/><rect x="28" y="44" width="8" height="14" fill="#1E1A17"/>',
  battery: '<rect x="8" y="16" width="44" height="32" rx="5" fill="#1E1A17"/><rect x="52" y="26" width="6" height="12" fill="#1E1A17"/><rect x="13" y="21" width="12" height="22" fill="#1FAF5A"/><rect x="28" y="21" width="12" height="22" fill="#1FAF5A"/>',
  point: '<path d="M8 32 H46 M34 18 L50 32 L34 46" stroke="#E8232A" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  bolt: '<path d="M36 4 L12 36 H30 L24 60 L52 26 H34Z" fill="#FFC400" stroke="#E0A800" stroke-width="2"/>',
  mic: '<rect x="22" y="6" width="20" height="34" rx="10" fill="#E8232A"/><path d="M14 30 Q14 48 32 48 Q50 48 50 30 M32 48 V58 M22 58 H42" stroke="#1E1A17" stroke-width="4" fill="none"/>',
  play: '<rect x="4" y="12" width="56" height="40" rx="10" fill="#E8232A"/><path d="M26 22 L42 32 L26 42Z" fill="#fff"/>',
  abc: '<rect x="4" y="10" width="56" height="44" rx="8" fill="#3B82F6"/><text x="32" y="42" font-size="24" text-anchor="middle" fill="#fff" font-weight="700" font-family="sans-serif">pīn</text>',
  speak: '<path d="M8 24 H20 L34 12 V52 L20 40 H8Z" fill="#1E1A17"/><path d="M42 22 Q50 32 42 42 M48 14 Q62 32 48 50" stroke="#E8232A" stroke-width="4" fill="none" stroke-linecap="round"/>',
  pencil: '<path d="M10 54 L14 40 L44 10 L54 20 L24 50Z" fill="#FFC400"/><path d="M10 54 L14 40 L24 50Z" fill="#F4E3C3"/><path d="M44 10 L54 20 L58 16 L48 6Z" fill="#E8232A"/>',
  phone: '<rect x="18" y="4" width="28" height="56" rx="6" fill="#1E1A17"/><rect x="21" y="10" width="22" height="42" fill="#7EC8F2"/>',
  laptop: '<rect x="12" y="12" width="40" height="28" rx="3" fill="#1E1A17"/><rect x="15" y="15" width="34" height="22" fill="#7EC8F2"/><path d="M4 44 H60 L56 50 H8Z" fill="#9AA5B1"/>',
  maze: '<rect x="6" y="6" width="52" height="52" rx="6" fill="#fff" stroke="#1E1A17" stroke-width="3"/><path d="M14 14 H40 V26 H22 V40 H48 V50 M48 14 V30" stroke="#E8232A" stroke-width="4" fill="none"/>',
  eng: '<rect x="4" y="12" width="56" height="40" rx="8" fill="#1E5AA8"/><text x="32" y="40" font-size="20" text-anchor="middle" fill="#fff" font-weight="700" font-family="sans-serif">ENG</text>',
  word: '<rect x="8" y="10" width="48" height="44" rx="6" fill="#fff" stroke="#E8232A" stroke-width="4"/><text x="32" y="42" font-size="26" text-anchor="middle" fill="#1E1A17" font-weight="700" font-family="Noto Sans SC">字</text>',
  grammar: '<rect x="6" y="14" width="18" height="36" rx="4" fill="#3B82F6"/><rect x="28" y="14" width="12" height="36" rx="4" fill="#E8232A"/><rect x="44" y="14" width="14" height="36" rx="4" fill="#1FAF5A"/>',
  sentence: '<path d="M6 10 H58 V42 H24 L12 54 V42 H6Z" fill="#1FAF5A"/><path d="M14 22 H50 M14 32 H40" stroke="#fff" stroke-width="4"/>',
});
Object.assign(ICON, {
  scale: '<rect x="8" y="40" width="48" height="16" rx="4" fill="#9AA5B1"/><path d="M14 40 Q32 8 50 40Z" fill="#E8E8E8" stroke="#9AA5B1" stroke-width="3"/><path d="M32 40 L42 22" stroke="#E8232A" stroke-width="4"/>',
  pot: '<path d="M6 26 H58 V44 Q58 56 32 56 Q6 56 6 44Z" fill="#E8232A"/><rect x="2" y="22" width="60" height="8" rx="4" fill="#B71C1C"/><path d="M22 18 Q18 10 22 4 M32 18 Q28 10 32 4 M42 18 Q38 10 42 4" stroke="#9AA5B1" stroke-width="3" fill="none"/>',
  flame: '<path d="M32 4 Q48 22 46 38 Q44 56 32 58 Q20 56 18 40 Q16 28 26 18 Q26 30 32 32 Q30 18 32 4Z" fill="#FF7A00"/><path d="M32 30 Q40 40 38 48 Q36 56 32 56 Q26 56 26 48 Q26 40 32 30Z" fill="#FFC400"/>',
  taxi: '<path d="M8 40 L14 24 H50 L56 40Z" fill="#FFC400"/><rect x="4" y="38" width="56" height="12" rx="4" fill="#FFC400"/><rect x="24" y="16" width="16" height="8" fill="#1E1A17"/><path d="M18 28 H30 V38 H14Z M34 28 H46 L50 38 H34Z" fill="#7EC8F2"/><circle cx="16" cy="52" r="6" fill="#1E1A17"/><circle cx="48" cy="52" r="6" fill="#1E1A17"/>',
  hotel: '<rect x="12" y="8" width="40" height="50" fill="#3B6FB6"/><rect x="18" y="14" width="28" height="10" fill="#FFC400"/><text x="32" y="23" font-size="9" text-anchor="middle" font-weight="700" fill="#1E1A17" font-family="sans-serif">HOTEL</text><path d="M18 30 h8 v6 h-8z M38 30 h8 v6 h-8z M18 40 h8 v6 h-8z M38 40 h8 v6 h-8z" fill="#CFE3FF"/><rect x="28" y="46" width="8" height="12" fill="#1E1A17"/>',
  hospital: '<rect x="8" y="12" width="48" height="44" rx="6" fill="#fff" stroke="#E8232A" stroke-width="4"/><path d="M28 22 h8 v10 h10 v8 h-10 v10 h-8 v-10 h-10 v-8 h10z" fill="#E8232A"/>',
});
const icon = (n, w = 120) => `<svg viewBox="0 0 64 64" width="${w}" height="${w}">${ICON[n]}</svg>`;

const VEC = {
  // construction site: engineer speaks, workers turn to look at the viewer
  siteHook: s => {
    const turn = wt(s, 'আর');
    return `<svg class="vscene" viewBox="0 0 1080 1920">
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7EC8F2"/><stop offset="1" stop-color="#DDF1FB"/></linearGradient></defs>
      <rect width="1080" height="1920" fill="url(#sky)"/>
      <circle cx="880" cy="380" r="90" fill="#FFD54A"/>
      <g class="cloud"><ellipse cx="200" cy="420" rx="120" ry="44" fill="#fff"/><ellipse cx="270" cy="395" rx="80" ry="50" fill="#fff"/></g>
      <g stroke="#8A95A3" stroke-width="10" fill="none"><rect x="560" y="560" width="420" height="640"/><path d="M560 720 H980 M560 880 H980 M560 1040 H980 M700 560 V1200 M840 560 V1200"/></g>
      <g stroke="#FFB300" stroke-width="14" fill="none"><path d="M230 1200 V420 H760 M230 420 L330 500 M680 420 V600"/></g>
      <rect x="650" y="600" width="60" height="44" fill="#6B7785"/>
      <rect y="1180" width="1080" height="740" fill="#C9A26B"/><rect y="1180" width="1080" height="24" fill="#A9824B"/>
      ${person({ x: 250, y: 1150, s: 1.25, skin: '#F1C9A0', shirt: '#2D6CB5', hat: 'white', cls: 'pop' })}
      ${[[560, 1200, '#8D5A3B'], [760, 1170, '#A86B45'], [950, 1210, '#7A4B2E']].map(([x, y, sk], i) => person({ x, y, s: 1.05, skin: sk, shirt: '#455A64', hat: 'yellow', vest: true, flip: true, eyes: 'look', cls: 'pop', st: `animation-delay:${.2 + i * .15}s` })).join('')}
      ${[560, 760, 950].map((x, i) => `<text x="${x + 40}" y="${1020 - (i % 2) * 40}" class="qm" ${dl(turn + .15 + i * .15)}>?</text>`).join('')}
    </svg>
    <div class="vbub" ${dl(.4)}><span class="zh">${[...'工人开始干活了吗？'].map((c, i) => `<i ${dl(.5 + i * .06)}>${c}</i>`).join('')}</span></div>
    <div class="vtitle"><div class="big"><div class="slam" ${dl(turn)}>সবাই আপনার</div><div class="slam" ${dl(turn + .25)}><em>দিকে তাকিয়ে!</em></div></div></div>
    <style>.look .eyes { animation:lookOut .35s ${turn}s both; } .look .headg { animation:headTurn .35s ${turn}s both; }</style>`;
  },
  // a translator card: Chinese line, then the Bangla meaning types in
  translate: s => {
    const at = wt(s, 'মানে') || 1.5;
    return `<div class="content"><div class="tcard pop">
      <div class="tlang">চাইনিজ</div>
      <div class="zh tzh" style="font-size:${s.zh.length <= 3 ? 170 : 92}px">${[...s.zh].map((c, i) => `<i ${dl(.3 + i * .06)}>${c}</i>`).join('')}</div>
      <div class="py up" ${dl(.9)}>${s.py}</div>
      <div class="tarrow" ${dl(at - .3)}>↓</div>
      <div class="tlang" style="background:#1FAF5A">বাংলা</div>
      <div class="tbn"><span ${dl(at)} style="animation-duration:${Math.max(.8, s.dur - at - 1.2)}s">${s.bn}</span></div>
    </div></div>`;
  },
  // textbook Chinese vs site Chinese; site words pop as they are spoken
  vs: s => {
    const no = wt(s, 'না');
    return `<div class="content"><div class="vs">
      <div class="vcol book pop"><div class="vh">${icon('book', 150)}<b>বইয়ের চাইনিজ</b></div>${s.left.map(([z, b]) => `<div class="vrow"><span class="zh">${z}</span><span>${b}</span></div>`).join('')}<div class="xmark" ${dl(no)}>✕</div></div>
      <div class="vcol site pop" ${dl(.4)}><div class="vh">${icon('helmet', 150)}<b>সাইটের চাইনিজ</b></div>${s.right.map(([ic, z, b, w]) => `<div class="vrow big2 pop" ${dl(wt(s, w))}>${icon(ic, 120)}<div><span class="zh">${z}</span><span>${b}</span></div></div>`).join('')}</div>
    </div></div>`;
  },
  // big counters, then topic tiles synced to the words
  counts: s => `<div class="content"><div class="cnts">${s.nums.map(([n, l, ic, w], i) => { const at = w ? wt(s, w) : i * .5; return `<div class="cnt pop" ${dl(at)}>${icon(ic, 120)}<b data-n="${n}" data-at="${at}">${n}</b><span>${l}</span></div>`; }).join('')}</div>
    <div class="topics">${s.topics.map(([ic, l, w]) => `<div class="topic pop" ${dl(wt(s, w))}>${icon(ic, 130)}<span>${l}</span></div>`).join('')}</div></div>`,
  // the real cover, never shown larger than its own pixels
  book: s => `<div class="content"><div class="bookw"><img src="assets/${P.cover}.webp" style="width:${s.w || 560}px"></div><div class="ptitle up" ${dl(.8)}>${P.title}</div></div>`,
};

// scenery for dialog scenes; every one is drawn, nothing upscaled
const ground = c => `<rect y="1400" width="1080" height="520" fill="${c}"/>`;
const BG = {
  site: () => `<rect width="1080" height="1920" fill="#BFE4F7"/><circle cx="900" cy="360" r="80" fill="#FFD54A"/><g stroke="#8A95A3" stroke-width="10" fill="none"><rect x="600" y="620" width="400" height="780"/><path d="M600 820 H1000 M600 1020 H1000 M600 1220 H1000 M733 620 V1400 M866 620 V1400"/></g><path d="M140 1400 V500 H700 M140 500 L240 580 M620 500 V640" stroke="#FFB300" stroke-width="14" fill="none"/>${ground('#C9A26B')}`,
  shop: () => `<rect width="1080" height="1920" fill="#F7E6C8"/>${[560, 760, 960].map(y => `<rect x="40" y="${y}" width="1000" height="16" fill="#8D5A3B"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<rect x="${70 + k * 140}" y="${y - 110}" width="100" height="110" rx="10" fill="${['#E8232A', '#FFC400', '#3B82F6', '#1FAF5A', '#F97316', '#A855F7', '#E8232A'][(k + y / 200) % 7 | 0]}"/>`).join('')}`).join('')}${[180, 900].map(x => `<g transform="translate(${x},250)"><rect x="-4" y="-60" width="8" height="40" fill="#FFC400"/><ellipse cx="0" cy="20" rx="70" ry="60" fill="#E8232A"/><rect x="-14" y="76" width="28" height="40" fill="#FFC400"/></g>`).join('')}<rect x="380" y="150" width="320" height="120" rx="16" fill="#C8102E"/><text x="540" y="240" font-size="90" text-anchor="middle" fill="#FFD23F" font-family="Noto Sans SC" font-weight="700">商店</text><rect x="0" y="1300" width="1080" height="120" fill="#A0522D"/>${ground('#D9C2A0')}`,
  street: () => `<rect width="1080" height="1920" fill="#CDEBFA"/>${[[0, 700, 220, '#9FB4C7'], [220, 520, 200, '#7F97AD'], [420, 640, 240, '#A9BCCD'], [660, 460, 200, '#8EA6BC'], [860, 600, 220, '#9FB4C7']].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${1400 - y}" fill="${c}"/>${[...Array(8)].map((_, k) => `<rect x="${x + 30 + (k % 3) * 60}" y="${y + 40 + (k / 3 | 0) * 90}" width="34" height="50" fill="#E6F2FB"/>`).join('')}`).join('')}<rect x="300" y="560" width="480" height="110" rx="14" fill="#C8102E"/><text x="540" y="645" font-size="80" text-anchor="middle" fill="#fff" font-family="Noto Sans SC" font-weight="700">欢迎来到中国</text>${ground('#B8BEC6')}`,
  office: () => `<rect width="1080" height="1920" fill="#EAF1F7"/><rect x="560" y="420" width="420" height="520" rx="10" fill="#9CCBEA" stroke="#fff" stroke-width="16"/><path d="M560 680 H980 M770 420 V940" stroke="#fff" stroke-width="12"/><circle cx="980" cy="1300" r="70" fill="#1FAF5A"/><rect x="960" y="1330" width="40" height="80" fill="#8D5A3B"/>${ground('#C7D2DC')}`,
  desk: () => `<rect width="1080" height="1920" fill="#2E2A4F"/><rect x="620" y="380" width="360" height="300" rx="12" fill="#3E3A6B"/><circle cx="800" cy="530" r="90" fill="#FFF3B0" opacity=".9"/><rect x="0" y="1260" width="1080" height="40" fill="#8D5A3B"/><rect x="0" y="1300" width="1080" height="620" fill="#5A4636"/><rect x="560" y="1060" width="300" height="200" rx="12" fill="#1E1A17"/><rect x="575" y="1075" width="270" height="170" fill="#7EC8F2"/><path d="M520 1260 H900 L880 1280 H540Z" fill="#9AA5B1"/>`,
  exam: () => `<rect width="1080" height="1920" fill="#F1EDE4"/><rect x="290" y="520" width="500" height="130" rx="14" fill="#C8102E"/><text x="540" y="615" font-size="86" text-anchor="middle" fill="#fff" font-family="Noto Sans SC" font-weight="700">HSK 考试</text><circle cx="940" cy="760" r="70" fill="#fff" stroke="#1E1A17" stroke-width="10"/><path d="M940 760 V715 M940 760 L970 778" stroke="#1E1A17" stroke-width="8" class="clockh" style="transform-origin:940px 760px"/>${[[120, 860], [420, 860], [720, 860]].map(([x, y]) => `<rect x="${x}" y="${y}" width="240" height="20" fill="#8D5A3B"/><rect x="${x + 20}" y="${y + 20}" width="12" height="120" fill="#8D5A3B"/><rect x="${x + 208}" y="${y + 20}" width="12" height="120" fill="#8D5A3B"/>`).join('')}${ground('#D8CFBF')}`,
  gallery: () => `<rect width="1080" height="1920" fill="#EFE6D6"/><rect x="140" y="520" width="560" height="500" fill="#C9A227"/><rect x="175" y="555" width="490" height="430" fill="#FFF9EE"/><text x="420" y="880" font-size="320" text-anchor="middle" fill="#1E1A17" font-family="Noto Sans SC" font-weight="700">龍</text><rect x="0" y="1380" width="1080" height="30" fill="#8D5A3B"/>${ground('#CBB89A')}`,
};
Object.assign(BG, {
  kitchen: () => `<rect width="1080" height="1920" fill="#FCEBD5"/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${k * 180}" y="420" width="180" height="180" fill="${k % 2 ? '#F6D9B6' : '#FBE6CC'}"/>`).join('')}<rect x="60" y="620" width="300" height="200" rx="14" fill="#8D5A3B"/><rect x="80" y="640" width="120" height="160" rx="8" fill="#A9714B"/><rect x="220" y="640" width="120" height="160" rx="8" fill="#A9714B"/><rect x="0" y="1180" width="1080" height="40" fill="#C9C9C9"/><rect x="0" y="1220" width="1080" height="700" fill="#8D5A3B"/><rect x="640" y="1120" width="320" height="60" rx="10" fill="#333"/><path d="M660 1120 Q800 1210 940 1120Z" fill="#1E1A17"/><path d="M700 1080 Q690 1020 710 960 M800 1070 Q790 1000 810 930 M900 1080 Q890 1020 910 960" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity=".7" class="steam"/>${[[720, 1110], [790, 1104], [860, 1110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#FFC400"/>`).join('')}<g transform="translate(900,260)"><rect x="-4" y="-60" width="8" height="40" fill="#FFC400"/><ellipse cx="0" cy="20" rx="70" ry="60" fill="#E8232A"/><rect x="-14" y="76" width="28" height="40" fill="#FFC400"/></g>`,
  airport: () => `<rect width="1080" height="1920" fill="#DCEAF5"/><rect x="0" y="560" width="1080" height="420" fill="#A8CFEA"/><path d="M0 560 H1080 M270 560 V980 M540 560 V980 M810 560 V980" stroke="#fff" stroke-width="14"/><g transform="translate(760,760) rotate(-12)"><rect x="-150" y="-16" width="300" height="32" rx="16" fill="#fff"/><path d="M-30 0 L-90 -90 L-50 -90 L40 0Z M-30 0 L-90 90 L-50 90 L40 0Z M120 0 L150 -50 L165 -50 L150 0Z" fill="#fff"/></g><rect x="120" y="1000" width="840" height="150" rx="12" fill="#1E1A17"/><text x="540" y="1095" font-size="64" text-anchor="middle" fill="#FFC400" font-family="Noto Sans SC" font-weight="700">出发 DEPARTURES</text>${ground('#C7D2DC')}`,
});
const CN = { skin: '#F1C9A0', shirt: '#2D6CB5' }, BD = { skin: '#A86B45', shirt: '#1FAF5A' };
// dialog: two people (L, R), speech bubbles in order, optional title and reaction marks
VEC.dialog = s => {
  const L = { ...(s.L === 'bd' ? BD : CN), ...(s.Lx || {}) }, R = { ...(s.R === 'cn' ? CN : BD), ...(s.Rx || {}) };
  const bubbles = (s.lines || []).map(l => {
    const at = l.w ? wt(s, l.w) : (l.at ?? .5);
    const side = l.side === 'L' ? 'left:40px' : 'left:auto;right:40px';
    return `<div class="vbub ${l.side === 'R' ? 'r' : ''}" style="${side};top:${l.top || 720}px;animation-delay:${at}s">${l.zh ? `<span class="zh">${[...l.zh].map((c, i) => `<i ${dl(at + .1 + i * .05)}>${c}</i>`).join('')}</span>` : `<span>${l.text}</span>`}${l.bn ? `<div class="vtr" ${dl(l.bw ? wt(s, l.bw) : at + .8)}>${l.bn}</div>` : ''}</div>`;
  }).join('');
  const marks = (s.marks || []).map(([x, y, ch, w], i) => `<text x="${x}" y="${y}" class="qm" ${dl(w ? wt(s, w) : .6 + i * .15)}>${ch}</text>`).join('');
  const ty = s.titleAt ? wt(s, s.titleAt) : .2;
  return `<svg class="vscene" viewBox="0 0 1080 1920">${BG[s.bg]()}
    ${person({ x: s.solo ? (s.soloX || 540) : 290, y: 1030, s: 1.3, ...L, cls: 'pop' })}
    ${s.solo ? '' : person({ x: 790, y: 1030, s: 1.3, ...R, flip: true, cls: 'pop', st: 'animation-delay:.15s' })}
    ${s.extra || ''}${marks}</svg>${bubbles}
    ${s.big ? `<div class="vtitle"><div class="big">${s.big.split('\n').map((l, i) => `<div class="slam" ${dl(ty + i * .25)}>${l}</div>`).join('')}</div></div>` : ''}`;
};
// a row/grid of icon tiles; each pops when its word is spoken. items: [icon, label, word, zh?, badge?]
VEC.icons = s => `<div class="content">${s.big ? `<div class="big">${s.big.split('\n').map((l, i) => `<div class="slam" ${dl(i * .25)}>${l}</div>`).join('')}</div>` : ''}
  <div class="itiles n${s.items.length}">${s.items.map(([ic, l, w, zh, badge], i) => `<div class="itile pop" ${dl(w ? wt(s, w) : .3 + i * .4)}>${icon(ic, s.items.length > 3 ? 150 : 170)}${zh ? `<div class="zh izh">${zh}</div>` : ''}<span>${l}</span>${badge ? `<i class="badge ${badge === '✓' ? 'ok' : 'no'}" ${dl((w ? wt(s, w) : .3 + i * .4) + .35)}>${badge}</i>` : ''}</div>`).join('')}</div></div>`;
// 8-week plan filling up, then the devices
VEC.calendar = s => { const end = wt(s, 'ফোন') || s.dur - 1.5; return `<div class="content"><div class="big" style="font-size:96px"><div class="slam">৮ সপ্তাহের <em>স্টাডি প্ল্যান</em></div></div>
  <div class="weeks">${[...Array(8)].map((_, i) => `<div class="wk pop" ${dl(.3 + i * .12)}><span>সপ্তাহ ${'১২৩৪৫৬৭৮'[i]}</span><i ${dl(.6 + i * (end - .8) / 8)}>✓</i></div>`).join('')}</div>
  <div class="devs"><span class="pop" ${dl(end)}>${icon('phone', 170)}</span><span class="pop" ${dl(wt(s, 'ল্যাপটপে') || end + .4)}>${icon('laptop', 200)}</span></div></div>`; };
// a downpour of characters piling up behind the headline
VEC.rain = s => { const ch = [...'学习中文汉字朋友老师你好谢谢再见工作吃饭喝水开门关会车人大口日月山水木火土天地风雨雪花书本笔'];
  return `<div class="content" style="z-index:3;justify-content:flex-start;padding-top:40px">${`<div class="big" style="text-shadow:0 0 30px #000,0 6px 0 #000">${s.big.split('\n').map((l, i) => `<div class="slam" ${dl(1 + i * .3)}>${l}</div>`).join('')}</div>`}</div>
  <div class="rain">${ch.map((c, i) => `<b class="zh" style="left:${(i * 97) % 960 + 20}px;--y:${1350 - (i % 6) * 120 - (i * 13) % 50}px;animation-delay:${(i * .07).toFixed(2)}s">${c}</b>`).join('')}</div>`; };
// the basic strokes, numbered
VEC.strokeset = s => `<div class="content">${s.big ? `<div class="big" style="font-size:96px">${s.big.split('\n').map((l, i) => `<div class="slam" ${dl(i * .25)}>${l}</div>`).join('')}</div>` : ''}
  <div class="sset">${[['一', 'আড়াআড়ি'], ['丨', 'লম্বা'], ['丿', 'বাম'], ['㇏', 'ডান'], ['丶', 'ফোঁটা']].map(([c, l], i) => `<div class="ss pop" ${dl(.8 + i * .45)}><i>${'১২৩৪৫'[i]}</i><div class="zh">${c}</div><span>${l}</span></div>`).join('')}</div></div>`;

// book covers popping into a grid as each one is named; items: [img, word, badge?]
VEC.covers = s => { const n = s.items.length, cols = s.cols || (n > 4 ? 4 : n), w = Math.min(300, (960 - (cols - 1) * 20) / cols);
  return `<div class="content">${s.big ? `<div class="big" style="font-size:92px">${s.big.split('\n').map((l, i) => `<div class="slam" ${dl(i * .25)}>${l}</div>`).join('')}</div>` : ''}
  <div class="cgrid" style="grid-template-columns:repeat(${cols},${w}px)">${s.items.map(([im, w2, b], i) => `<div class="cv pop" ${dl(w2 ? wt(s, w2) : .3 + i * .3)}><img src="assets/${im}.webp">${b ? `<i class="nb">${b}</i>` : ''}</div>`).join('')}</div></div>`; };
// the two courses, stacked, each with its label when spoken
VEC.courses = s => `<div class="content" style="gap:30px">${s.items.map(([im, label, w2]) => `<div class="crs pop" ${dl(wt(s, w2))}><img src="assets/${im}.webp"><b>${label}</b></div>`).join('')}</div>`;

// ---------- 3D scenes (bundle promo) ----------
const bnD = n => Number(n).toLocaleString('en-US').replace(/\d/g, c => '০১২৩৪৫৬৭৮৯'[c]);
const sparks = () => `<div class="sparks">${[...Array(28)].map((_, i) => `<i style="left:${(i * 137) % 1060}px;top:${600 + (i * 251) % 1300}px;width:${6 + i % 4 * 3}px;height:${6 + i % 4 * 3}px;animation-delay:-${(i * .37).toFixed(2)}s;animation-duration:${3 + i % 5}s"></i>`).join('')}</div>`;
// covers on a spinning 3D ring
VEC.ring = s => `${sparks()}<div class="content" style="justify-content:flex-start;padding-top:40px">
  <div class="big" style="font-size:104px">${s.big.split('\n').map((l, i) => `<div class="slam" ${dl(.6 + i * .3)}>${l}</div>`).join('')}</div>
  <div class="stage3d"><div class="ring3d">${s.imgs.map((im, i) => `<img src="assets/${im}.webp" style="transform:rotateY(${i * 360 / s.imgs.length}deg) translateZ(470px)">`).join('')}</div><div class="floor"></div></div></div>`;
// each book flies in from deep space with its price, a running total climbs
VEC.tally = s => { let sum = 0; const tot = s.items.map(([, p]) => (sum += p));
  return `${sparks()}<div class="content" style="justify-content:flex-start;padding-top:20px;gap:26px">
  <div class="big" style="font-size:84px"><div class="slam">আলাদা <em>কিনলে...</em></div></div>
  <div class="tgrid">${s.items.map(([im, p, w], i) => `<div class="tcv fly" ${dl(wt(s, w))}><img src="assets/${im}.webp"><b>${bnD(p)}</b></div>`).join('')}</div>
  <div class="tsum">মোট <span class="tnum">${tot.map((t, i) => `<i ${dl(wt(s, s.items[i][2]) + .25)}>${bnD(t)} টাকা</i>`).join('')}</span></div></div>`; };
// cards flip over in 3D
VEC.flip = s => `${sparks()}<div class="content" style="gap:40px">${s.big ? `<div class="big" style="font-size:90px"><div class="slam">${s.big}</div></div>` : ''}
  ${s.items.map(([im, label, w]) => `<div class="fcard" ${dl(wt(s, w))}><img src="assets/${im}.webp"><span class="play">▶</span><b>${label}</b></div>`).join('')}
  ${s.tag ? `<div class="save pop" ${dl(wt(s, s.tagAt))}>${s.tag}</div>` : ''}</div>`;
// the sum slams in and shakes
VEC.total = s => `${sparks()}<div class="content"><div class="sub fade">সব মিলিয়ে</div><div class="bigsum" ${dl(wt(s, s.at) || .4)}>${s.n}<small> টাকা</small></div><div class="sub fade" ${dl(1.4)}>${s.sub}</div></div>`;
// old price breaks apart, new price zooms out of the screen with confetti
VEC.reveal = s => { const at = wt(s, s.at) || 1.2;
  return `${sparks()}<div class="content" style="gap:30px"><div class="lbl fade">বান্ডেলে সবকিছু</div>
  <div class="shatter"><span class="h1" ${dl(at - .9)}>${s.old} টাকা</span><span class="h2" ${dl(at - .9)}>${s.old} টাকা</span></div>
  <div class="zoomin" ${dl(at)}><div class="rays"></div>${s.now}<small> টাকা</small></div>
  <div class="save" style="animation-delay:${wt(s, s.saveAt) || at + 1.2}s">${s.save}</div></div>
  <div class="confetti">${[...Array(60)].map((_, i) => `<i style="left:${(i * 89) % 1080}px;background:${['#FFC83D', '#E8232A', '#1FAF5A', '#3B82F6', '#fff', '#FF7A00'][i % 6]};animation-delay:${(at + (i % 12) * .05).toFixed(2)}s;--r:${(i * 47) % 720}deg;--x:${((i * 53) % 300) - 150}px"></i>`).join('')}</div>`; };
// a big image tilting in 3D with a glare sweep
VEC.hero = s => `${sparks()}<div class="content" style="gap:40px"><div class="tilt"><img src="assets/${s.img}.webp" style="width:${s.w || 940}px"><div class="glare"></div></div>${s.chips ? `<div class="chips">${s.chips.map(([b, l], i) => `<div class="chip pop" style="animation-delay:${wt(s, b) || 1 + i * .4}s"><b>${b}</b><span>${l}</span></div>`).join('')}</div>` : ''}</div>`;
// quick-fire topic cards flipping down in 3D, each on its word
VEC.flips = s => `${sparks()}<div class="content"><div class="big" style="font-size:84px"><div class="slam">একটা প্যাকেজে <em>সব</em></div></div><div class="fgrid3">${s.items.map(([ic, l, w]) => `<div class="fl" ${dl(wt(s, w))}>${icon(ic, 120)}<span>${l}</span></div>`).join('')}</div></div>`;
// final call with the wide banner
VEC.cta3d = s => `${sparks()}<div class="content" style="gap:44px"><div class="tilt sm"><img src="assets/${s.img}.webp" style="width:960px"><div class="glare"></div></div>
  <div class="avg pop" ${dl(.6)}>প্রতিটা গড়ে মাত্র <em>১৫০ টাকা</em></div>
  <div class="wa" style="animation-delay:${wt(s, 'আজই') || 2}s, 3s"><svg viewBox="0 0 32 32"><path fill="#fff" d="M16 3C8.8 3 3 8.6 3 15.6c0 2.6.8 5 2.2 7L3.6 29l6.7-1.8c1.7.8 3.6 1.3 5.7 1.3 7.2 0 13-5.6 13-12.6S23.2 3 16 3z"/></svg><div><div class="k">WhatsApp করুন</div><div class="num">${WA}</div></div></div>
  <div class="big up" style="font-size:84px;animation-delay:${(wt(s, 'লিংক') || 3)}s">লিংক কমেন্টে</div></div>`;

// ---------- story scenes for the bundle promo ----------
// books fly into a shopping cart as they are named; the cart overflows
VEC.cart = s => { let t = .3; const at = s.items.map(([, w]) => (t = w ? wt(s, w) : t + .35));
  const slots = [[430, 1010], [530, 1000], [630, 1015], [470, 950], [580, 945], [680, 960], [520, 890], [620, 885], [450, 840], [700, 850]];
  return `${sparks()}<div class="cartwrap">${s.items.map(([im], i) => { const [x, y] = slots[i % slots.length]; return `<img class="cflyer" src="assets/${im}.webp" style="--sx:${(i * 211) % 900}px;--sy:-500px;--ex:${x - 75}px;--ey:${y - 110}px;--r:${(i % 2 ? 1 : -1) * (6 + i * 3)}deg;animation-delay:${at[i]}s">`; }).join('')}
  <svg class="cartsvg" viewBox="0 0 1080 1500"><path d="M300 820 L360 820 L410 1120 L800 1120 L840 900" stroke="#ddd" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M380 900 L860 900 L810 1120 L410 1120Z" fill="#ffffff22" stroke="#eee" stroke-width="10"/>${[0, 1, 2, 3, 4].map(k => `<path d="M${440 + k * 90} 900 L${450 + k * 80} 1120" stroke="#ffffff55" stroke-width="5"/>`).join('')}<circle cx="450" cy="1180" r="36" fill="#333" stroke="#ddd" stroke-width="10"/><circle cx="760" cy="1180" r="36" fill="#333" stroke="#ddd" stroke-width="10"/></svg>
  <div class="cbadge">${at.map((a, i) => `<i ${dl(a + .5)}>${bnD(i + 1)}টি</i>`).join('')}</div></div>
  <div class="vtitle" style="top:210px"><div class="big" style="color:#fff;text-shadow:0 6px 30px #000"><div class="slam" ${dl(wt(s, s.full) || s.dur - 2)}>কার্ট <em>ভরে গেল!</em></div></div></div>`; };
// a long receipt rolls down; the total lands in red
VEC.receipt = s => `${sparks()}<div class="content" style="justify-content:flex-start;padding-top:10px"><div class="rcpt"><div class="rhead">ক্যাশ মেমো</div>${s.items.map(([n, p]) => `<div class="rrow"><span>${n}</span><b>${bnD(p)}</b></div>`).join('')}<div class="rtot" ${dl(wt(s, s.at) || 2)}><span>মোট</span><b>${bnD(s.items.reduce((a, [, p]) => a + p, 0))} টাকা</b></div></div></div>
  <svg class="vscene" viewBox="0 0 1080 1920" style="animation:none;z-index:3;pointer-events:none">${person({ x: 900, y: 1150, s: .85, ...BD, mood: 'shock', sweat: true, cls: 'pop', st: `animation-delay:${wt(s, s.at) || 2}s` })}<text x="960" y="1040" class="qm" ${dl((wt(s, s.at) || 2) + .2)}>!!</text></svg>`;
// a 3D gift box drops, the lid flies off and every product spirals out
VEC.gift = s => { const open = wt(s, s.at) || 1.6, n = s.imgs.length;
  const face = (cls, tf) => `<div class="gface ${cls}" style="transform:${tf}"></div>`;
  return `${sparks()}<div class="giftstage"><div class="gbox" style="animation-delay:.1s">
    ${face('', 'translateZ(190px)')}${face('', 'rotateY(180deg) translateZ(190px)')}${face('', 'rotateY(90deg) translateZ(190px)')}${face('', 'rotateY(-90deg) translateZ(190px)')}${face('', 'rotateX(-90deg) translateZ(190px)')}
    <div class="glid" style="animation-delay:${open}s">${face('lid', 'rotateX(90deg) translateZ(30px)')}</div></div>
    <div class="burst" style="animation-delay:${open}s"><div class="rays"></div></div>
    ${s.imgs.map((im, i) => { const a = (i / n) * Math.PI * 2; return `<img class="gout" src="assets/${im}.webp" style="--x:${Math.round(Math.cos(a) * 360)}px;--y:${Math.round(Math.sin(a) * 300 - 420)}px;animation-delay:${(open + .15 + i * .09).toFixed(2)}s">`; }).join('')}</div>
    <div class="vtitle" style="top:210px"><div class="big" style="color:#fff;text-shadow:0 6px 30px #000"><div class="slam">দাঁড়ান!</div></div></div>`; };
// the receipt tears in half; a price tag swings down on a string
VEC.tag = s => { const t = wt(s, s.at) || 1.2;
  return `${sparks()}<div class="content" style="gap:34px"><div class="tear"><span class="h1">${s.old} টাকা</span><span class="h2">${s.old} টাকা</span></div>
  <div class="ptag" style="animation-delay:${t}s, ${t + .6}s"><i class="hole"></i><small>বান্ডেলে মাত্র</small><b>${s.now}</b><span>টাকা</span></div>
  <div class="chips"><div class="chip pop" ${dl(.4)}><b>৮টি</b><span>ইবুক</span></div><div class="chip pop" ${dl(.8)}><b>২টি</b><span>ভিডিও কোর্স</span></div></div>
  <div class="save" style="animation-delay:${wt(s, s.saveAt) || t + 1.5}s">${s.save}</div></div>
  <div class="confetti">${[...Array(50)].map((_, i) => `<i style="left:${(i * 89) % 1080}px;background:${['#FFC83D', '#E8232A', '#1FAF5A', '#3B82F6', '#fff'][i % 5]};animation-delay:${(t + .3 + (i % 10) * .05).toFixed(2)}s;--r:${(i * 47) % 720}deg;--x:${((i * 53) % 300) - 150}px"></i>`).join('')}</div>`; };
// a winding road: the learner walks it while each milestone (and its book) pops up
const ROAD = [[170, 1060], [620, 930], [240, 750], [760, 580], [300, 400], [780, 230], [330, 70]];
VEC.journey = s => { const d = 'M' + ROAD.map(p => p.join(' ')).join(' L'), ts = s.items.map(([, , w]) => wt(s, w)), t0 = ts[0] - .6, t1 = ts[ts.length - 1];
  return `<div class="jbg"></div><div class="jwrap"><svg viewBox="0 0 1080 1200" class="jroad"><path d="${d}" stroke="#6B5B4B" stroke-width="96" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#8C7A66" stroke-width="80" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#fff" stroke-width="8" stroke-dasharray="28 26" fill="none" class="jline"/></svg>
    ${s.items.map(([im, label], i) => { const [x, y] = ROAD[i + 1], right = x < 540; return `<div class="mile pop" style="left:${right ? x + 60 : x - 330}px;top:${y - 90}px;animation-delay:${ts[i]}s"><img src="assets/${im}.webp"><b>${label}</b></div><div class="flag pop" style="left:${x - 22}px;top:${y - 70}px;animation-delay:${ts[i]}s"></div>`; }).join('')}
    <div class="walker" style="offset-path:path('${d}');animation-delay:${t0}s;animation-duration:${t1 - t0}s"><svg viewBox="-110 -110 220 500" width="90">${person({ x: 0, y: 0, s: 1, ...BD, mood: 'happy' }).replace(/^<g class="" style="">/, '<g>')}</svg></div></div>
    <div class="vtitle" style="top:200px"><div class="big" style="font-size:86px;color:#1E1A17;text-shadow:0 4px 0 #fff"><div class="slam">পুরো <em>যাত্রা</em> এক প্যাকেজে</div></div></div>`; };
// the learner jumps for joy under confetti
VEC.celebrate = s => `<svg class="vscene" viewBox="0 0 1080 1920">${BG.office()}<g class="jump">${person({ x: 540, y: 1030, s: 1.4, ...BD, mood: 'happy' })}</g></svg>
  <div class="vtitle" style="top:230px"><div class="big" style="font-size:96px;color:#1E1A17;text-shadow:0 4px 0 #fff"><div class="slam">প্রতিটা গড়ে মাত্র</div><div class="slam" ${dl(.4)}><em>১৫০ টাকা</em></div></div></div>
  <div class="confetti">${[...Array(60)].map((_, i) => `<i style="left:${(i * 89) % 1080}px;background:${['#FFC83D', '#E8232A', '#1FAF5A', '#3B82F6', '#A855F7'][i % 5]};animation-delay:${((i % 15) * .08).toFixed(2)}s;--r:${(i * 47) % 720}deg;--x:${((i * 53) % 300) - 150}px"></i>`).join('')}</div>`;

// ---------- mind-map ebook scenes ----------
// a learner with characters whirling round his head
VEC.dizzy = s => `<svg class="vscene" viewBox="0 0 1080 1920">${BG.desk()}${person({ x: 540, y: 1030, s: 1.3, ...BD, mood: 'shock', sweat: true, cls: 'pop' })}</svg>
  <div class="whirl">${[...'学习中文汉字朋友老师你好谢谢再见工作吃饭'].map((c, i, a) => `<b class="zh" style="--a:${(i * 360 / a.length).toFixed(1)}deg;animation-delay:${(.2 + i * .06).toFixed(2)}s">${c}</b>`).join('')}</div>
  <div class="vtitle"><div class="big" style="color:#fff;text-shadow:0 6px 30px #000">${s.big.split('\n').map((l, i) => `<div class="slam" ${dl(.3 + i * .3)}>${l}</div>`).join('')}</div></div>`;
// one root character; arrows grow out to the words built from it, each on its word
VEC.mindmap = s => { const cx = 540, cy = 620, pos = [[180, 360], [900, 360], [180, 880], [900, 880], [180, 620], [900, 620]], t0 = wt(s, s.rootAt) || .5;
  return `${sparks()}<div class="mmwrap"><svg viewBox="0 0 1080 1240" class="mmsvg">${s.items.map(([, , , w], i) => { const [x, y] = pos[i]; return `<path class="mmline" d="M${cx} ${cy} L${x} ${y}" stroke="${s.color}" ${dl(wt(s, w) - .3)}/>`; }).join('')}</svg>
    <div class="mmroot" style="left:${cx}px;top:${cy}px;background:${s.color};animation-delay:${t0}s"><b class="zh">${s.root[0]}</b><i>${s.root[1]}</i><span>${s.root[2]}</span></div>
    ${s.items.map(([zh, py, bn, w], i) => { const [x, y] = pos[i]; return `<div class="mmcard" style="left:${x}px;top:${y}px;border-color:${s.color};animation-delay:${wt(s, w)}s"><b class="zh">${zh}</b><i>${py}</i><span>${bn}</span></div>`; }).join('')}
    ${s.note ? `<div class="mmnote" style="animation-delay:${wt(s, s.noteAt) || s.dur - 2}s">${s.note}</div>` : ''}</div>`; };
// an N-week plan with ticks running across it
VEC.weeks = s => { const end = s.dur - 1.2;
  return `<div class="content"><div class="big" style="font-size:90px">${s.big.split('\n').map((l, i) => `<div class="slam" ${dl(i * .3)}>${l}</div>`).join('')}</div>
  <div class="weeks" style="grid-template-columns:repeat(5,1fr)">${[...Array(s.n)].map((_, i) => `<div class="wk pop" style="height:150px;animation-delay:${(.3 + i * .05).toFixed(2)}s"><span>সপ্তাহ ${bnD(i + 1)}</span><i ${dl(.8 + i * (end - .8) / s.n)}>✓</i></div>`).join('')}</div>
  ${s.chip ? `<div class="save" style="animation-delay:${wt(s, s.chipAt) || end}s">${s.chip}</div>` : ''}</div>`; };
