// مكتبة الرسوم الكرتونية التفاعلية للأطفال (SVG محلي سريع وآمن 100%)
const CartoonRenderer = (() => {
  const PALETTES = [
    { bg1: '#FEF08A', bg2: '#FDE047', ring: '#F59E0B', spark: '#FB923C' }, // أصفر مشرق
    { bg1: '#BAE6FD', bg2: '#7DD3FC', ring: '#0284C7', spark: '#38BDF8' }, // سماوي مبهج
    { bg1: '#FBCFE8', bg2: '#F9A8D4', ring: '#DB2777', spark: '#F472B6' }, // وردي مرح
    { bg1: '#BBF7D0', bg2: '#86EFAC', ring: '#16A34A', spark: '#4ADE80' }, // أخضر حيوي
    { bg1: '#DDD6FE', bg2: '#C4B5FD', ring: '#7C3AED', spark: '#A78BFA' }, // بنفسجي لطيف
    { bg1: '#FED7AA', bg2: '#FDBA74', ring: '#EA580C', spark: '#FB923C' }  // برتقالي دافئ
  ];

  // رسوم كرتونية مخصصة عالية الجاذبية لأشهر الكلمات
  const CUSTOM_SVGS = {
    '🦁': `
      <circle cx="70" cy="74" r="38" fill="#D97706" stroke="#78350F" stroke-width="3.5"/>
      <circle cx="44" cy="48" r="11" fill="#F59E0B" stroke="#78350F" stroke-width="3"/>
      <circle cx="96" cy="48" r="11" fill="#F59E0B" stroke="#78350F" stroke-width="3"/>
      <circle cx="70" cy="74" r="27" fill="#FDE047" stroke="#78350F" stroke-width="3"/>
      <circle cx="59" cy="68" r="4.5" fill="#1E293B"/><circle cx="60.5" cy="66.5" r="1.5" fill="#FFF"/>
      <circle cx="81" cy="68" r="4.5" fill="#1E293B"/><circle cx="82.5" cy="66.5" r="1.5" fill="#FFF"/>
      <polygon points="70,75 64,82 76,82" fill="#9A3412"/>
      <path d="M62 87 Q70 94 78 87" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
      <circle cx="52" cy="79" r="5" fill="#FCA5A5" opacity="0.7"/>
      <circle cx="88" cy="79" r="5" fill="#FCA5A5" opacity="0.7"/>
    `,
    '🦆': `
      <ellipse cx="72" cy="90" rx="30" ry="20" fill="#FACC15" stroke="#854D0E" stroke-width="3.5"/>
      <circle cx="60" cy="58" r="19" fill="#FDE047" stroke="#854D0E" stroke-width="3.5"/>
      <ellipse cx="40" cy="62" rx="11" ry="6" fill="#F97316" stroke="#9A3412" stroke-width="2.5"/>
      <circle cx="55" cy="54" r="4" fill="#1E293B"/><circle cx="56" cy="52.5" r="1.4" fill="#FFF"/>
      <path d="M64 86 Q82 78 92 90 Q80 100 64 94 Z" fill="#EAB308" stroke="#854D0E" stroke-width="2.5"/>
      <circle cx="65" cy="62" r="4.5" fill="#FCA5A5" opacity="0.75"/>
    `,
    '🍎': `
      <path d="M70 42 C45 36 34 62 42 86 C48 104 64 108 70 102 C76 108 92 104 98 86 C106 62 95 36 70 42 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3.5"/>
      <path d="M70 42 Q72 26 80 22" fill="none" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
      <path d="M72 34 Q88 22 94 34 Q84 42 72 34 Z" fill="#22C55E" stroke="#166534" stroke-width="2.5"/>
      <circle cx="58" cy="68" r="4" fill="#1E293B"/><circle cx="59" cy="66.5" r="1.4" fill="#FFF"/>
      <circle cx="82" cy="68" r="4" fill="#1E293B"/><circle cx="83" cy="66.5" r="1.4" fill="#FFF"/>
      <path d="M63 79 Q70 86 77 79" fill="none" stroke="#7F1D1D" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="52" cy="54" rx="5" ry="9" fill="#FFF" opacity="0.35" transform="rotate(-20 52 54)"/>
    `,
    '☀️': `
      <g stroke="#F59E0B" stroke-width="5" stroke-linecap="round">
        <line x1="70" y1="18" x2="70" y2="30"/><line x1="70" y1="110" x2="70" y2="122"/>
        <line x1="18" y1="70" x2="30" y2="70"/><line x1="110" y1="70" x2="122" y2="70"/>
        <line x1="33" y1="33" x2="42" y2="42"/><line x1="98" y1="98" x2="107" y2="107"/>
        <line x1="107" y1="33" x2="98" y2="42"/><line x1="42" y1="98" x2="33" y2="107"/>
      </g>
      <circle cx="70" cy="70" r="30" fill="#FDE047" stroke="#D97706" stroke-width="3.5"/>
      <circle cx="60" cy="65" r="4" fill="#1E293B"/><circle cx="80" cy="65" r="4" fill="#1E293B"/>
      <path d="M60 77 Q70 87 80 77" fill="none" stroke="#92400E" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="51" cy="73" r="4.5" fill="#FB7185" opacity="0.65"/>
      <circle cx="89" cy="73" r="4.5" fill="#FB7185" opacity="0.65"/>
    `,
    '🌙': `
      <path d="M84 30 A38 38 0 1 0 104 96 A30 30 0 1 1 84 30 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="3.5"/>
      <circle cx="56" cy="68" r="3.8" fill="#1E293B"/>
      <path d="M52 79 Q60 85 68 79" fill="none" stroke="#854D0E" stroke-width="3" stroke-linecap="round"/>
      <polygon points="96,38 99,45 106,46 101,51 102,58 96,54 90,58 91,51 86,46 93,45" fill="#F59E0B"/>
    `,
    '🐟': `
      <polygon points="96,70 118,50 118,90" fill="#38BDF8" stroke="#0369A1" stroke-width="3"/>
      <ellipse cx="66" cy="70" rx="34" ry="24" fill="#0EA5E9" stroke="#0369A1" stroke-width="3.5"/>
      <path d="M60 46 Q72 30 82 48" fill="#FACC15" stroke="#0369A1" stroke-width="2.5"/>
      <circle cx="48" cy="64" r="5" fill="#FFF" stroke="#0369A1" stroke-width="2"/>
      <circle cx="47" cy="64" r="2.5" fill="#1E293B"/>
      <path d="M36 76 Q44 82 52 77" fill="none" stroke="#FFF" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M68 58 Q74 70 68 82" fill="none" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round"/>
      <path d="M79 60 Q84 70 79 80" fill="none" stroke="#BAE6FD" stroke-width="3" stroke-linecap="round"/>
    `,
    '🏠': `
      <polygon points="70,24 26,64 114,64" fill="#EF4444" stroke="#991B1B" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="38" y="64" width="64" height="46" rx="6" fill="#FEF3C7" stroke="#B45309" stroke-width="3.5"/>
      <rect x="60" y="80" width="20" height="30" rx="4" fill="#F59E0B" stroke="#92400E" stroke-width="3"/>
      <circle cx="75" cy="95" r="2.5" fill="#78350F"/>
      <rect x="44" y="72" width="12" height="12" rx="3" fill="#38BDF8" stroke="#0369A1" stroke-width="2.5"/>
      <rect x="84" y="72" width="12" height="12" rx="3" fill="#38BDF8" stroke="#0369A1" stroke-width="2.5"/>
    `,
    '🐱': `
      <polygon points="42,56 46,30 64,46" fill="#FB923C" stroke="#9A3412" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="98,56 94,30 76,46" fill="#FB923C" stroke="#9A3412" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="70" cy="74" r="32" fill="#FDBA74" stroke="#9A3412" stroke-width="3.5"/>
      <circle cx="58" cy="68" r="4.5" fill="#1E293B"/><circle cx="59.5" cy="66.5" r="1.5" fill="#FFF"/>
      <circle cx="82" cy="68" r="4.5" fill="#1E293B"/><circle cx="83.5" cy="66.5" r="1.5" fill="#FFF"/>
      <polygon points="70,74 66,79 74,79" fill="#EC4899"/>
      <path d="M62 84 Q70 90 78 84" fill="none" stroke="#9A3412" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="34" y1="74" x2="48" y2="76" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="92" y1="76" x2="106" y2="74" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round"/>
    `,
    '🌳': `
      <rect x="61" y="76" width="18" height="36" rx="5" fill="#92400E" stroke="#451A03" stroke-width="3"/>
      <circle cx="70" cy="54" r="28" fill="#22C55E" stroke="#166534" stroke-width="3.5"/>
      <circle cx="48" cy="64" r="18" fill="#4ADE80" stroke="#166534" stroke-width="3"/>
      <circle cx="92" cy="64" r="18" fill="#4ADE80" stroke="#166534" stroke-width="3"/>
      <circle cx="62" cy="50" r="4.5" fill="#EF4444"/><circle cx="82" cy="58" r="4.5" fill="#EF4444"/>
    `,
    '✏️': `
      <g transform="rotate(-35 70 70)">
        <rect x="58" y="34" width="24" height="62" rx="4" fill="#FACC15" stroke="#854D0E" stroke-width="3"/>
        <rect x="58" y="24" width="24" height="14" rx="4" fill="#F472B6" stroke="#9D174D" stroke-width="3"/>
        <polygon points="58,96 82,96 70,118" fill="#FDE68A" stroke="#854D0E" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="66,110 74,110 70,118" fill="#1E293B"/>
      </g>
    `
  };

  function hashStr(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = (h * 31 + str.charCodeAt(i)) >>> 0;
    }
    return h;
  }

  function renderInto(container, emoji, wordLabel) {
    const pal = PALETTES[hashStr(wordLabel || emoji) % PALETTES.length];
    const gradId = 'g' + hashStr((wordLabel || '') + emoji);
    const custom = CUSTOM_SVGS[emoji];

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 140 140');
    svg.setAttribute('width', '136');
    svg.setAttribute('height', '136');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', wordLabel ? `رسم كرتوني لكلمة ${wordLabel}` : 'رسم كرتوني');
    svg.classList.add('cartoon-svg');

    const innerContent = custom
      ? custom
      : `<text x="70" y="88" text-anchor="middle" font-size="64">${emoji}</text>`;

    svg.innerHTML = `
      <defs>
        <radialGradient id="${gradId}" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="${pal.bg1}"/>
          <stop offset="100%" stop-color="${pal.bg2}"/>
        </radialGradient>
      </defs>
      <circle cx="70" cy="70" r="62" fill="url(#${gradId})" stroke="${pal.ring}" stroke-width="5"/>
      <circle cx="70" cy="70" r="55" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="8 6" opacity="0.85"/>
      <circle cx="24" cy="28" r="6" fill="${pal.spark}" opacity="0.9"/>
      <circle cx="118" cy="34" r="5" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="114" cy="112" r="6" fill="${pal.spark}" opacity="0.85"/>
      ${innerContent}
    `;

    container.replaceChildren(svg);
  }

  return { renderInto };
})();
