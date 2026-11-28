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
      <path d="M-16 30 Q0 40 16 30" stroke="#1E1A17" stroke-width="6" fill="none" stroke-linecap="round"/>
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
      <div class="zh tzh">${[...s.zh].map((c, i) => `<i ${dl(.3 + i * .06)}>${c}</i>`).join('')}</div>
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
  counts: s => `<div class="content"><div class="cnts">${s.nums.map(([n, l, ic], i) => `<div class="cnt pop" ${dl(i * .5)}>${icon(ic, 120)}<b data-n="${n}" data-at="${i * .5}">${n}</b><span>${l}</span></div>`).join('')}</div>
    <div class="topics">${s.topics.map(([ic, l, w]) => `<div class="topic pop" ${dl(wt(s, w))}>${icon(ic, 130)}<span>${l}</span></div>`).join('')}</div></div>`,
  // the real cover, never shown larger than its own pixels
  book: s => `<div class="content"><div class="bookw"><img src="assets/${P.cover}.webp" style="width:${s.w || 560}px"></div><div class="ptitle up" ${dl(.8)}>${P.title}</div></div>`,
};
