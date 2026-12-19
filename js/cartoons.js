// مكتبة الرسوم الكرتونية الواقعية ثلاثية الأبعاد للأطفال (SVG محلي فائق الجودة وآمن 100%)
const CartoonRenderer = (() => {
  'use strict';
  const PALETTES = [
    { bg1: '#FFFBEB', bg2: '#FDE047', ring: '#F59E0B', spark: '#FB923C', floor: '#FEF08A' },
    { bg1: '#F0F9FF', bg2: '#7DD3FC', ring: '#0284C7', spark: '#38BDF8', floor: '#BAE6FD' },
    { bg1: '#FDF2F8', bg2: '#F9A8D4', ring: '#DB2777', spark: '#F472B6', floor: '#FBCFE8' },
    { bg1: '#F0FDF4', bg2: '#86EFAC', ring: '#16A34A', spark: '#4ADE80', floor: '#BBF7D0' },
    { bg1: '#F5F3FF', bg2: '#C4B5FD', ring: '#7C3AED', spark: '#A78BFA', floor: '#DDD6FE' },
    { bg1: '#FFF7ED', bg2: '#FDBA74', ring: '#EA580C', spark: '#FB923C', floor: '#FED7AA' }
  ];

  // رسوم كرتونية واقعية بتظليل ثلاثي الأبعاد ولمعان عيون
  const CUSTOM_SVGS = {
    '🦁': `
      <ellipse cx="70" cy="116" rx="34" ry="8" fill="#78350F" opacity="0.18"/>
      <circle cx="70" cy="72" r="40" fill="#B45309" stroke="#78350F" stroke-width="3"/>
      <circle cx="70" cy="70" r="36" fill="#D97706"/>
      <circle cx="43" cy="46" r="12" fill="#F59E0B" stroke="#78350F" stroke-width="2.8"/>
      <circle cx="43" cy="46" r="6" fill="#FDE68A"/>
      <circle cx="97" cy="46" r="12" fill="#F59E0B" stroke="#78350F" stroke-width="2.8"/>
      <circle cx="97" cy="46" r="6" fill="#FDE68A"/>
      <circle cx="70" cy="74" r="27" fill="#FDE047" stroke="#92400E" stroke-width="2.6"/>
      <ellipse cx="70" cy="83" rx="14" ry="10" fill="#FEF9C3"/>
      <circle cx="58" cy="67" r="5.2" fill="#0F172A"/><circle cx="60" cy="65" r="2" fill="#FFF"/>
      <circle cx="82" cy="67" r="5.2" fill="#0F172A"/><circle cx="84" cy="65" r="2" fill="#FFF"/>
      <path d="M65 76 Q70 72 75 76 L70 83 Z" fill="#9A3412"/>
      <path d="M62 86 Q70 93 78 86" fill="none" stroke="#78350F" stroke-width="2.8" stroke-linecap="round"/>
      <ellipse cx="50" cy="77" rx="5.5" ry="3.5" fill="#FB7185" opacity="0.55"/>
      <ellipse cx="90" cy="77" rx="5.5" ry="3.5" fill="#FB7185" opacity="0.55"/>
    `,
    '🦆': `
      <ellipse cx="72" cy="114" rx="34" ry="8" fill="#0369A1" opacity="0.18"/>
      <ellipse cx="73" cy="89" rx="31" ry="21" fill="#EAB308" stroke="#854D0E" stroke-width="3"/>
      <ellipse cx="71" cy="85" rx="26" ry="16" fill="#FACC15"/>
      <circle cx="58" cy="57" r="20" fill="#FDE047" stroke="#854D0E" stroke-width="3"/>
      <ellipse cx="38" cy="61" rx="12" ry="6.5" fill="#F97316" stroke="#9A3412" stroke-width="2.4"/>
      <circle cx="53" cy="53" r="4.8" fill="#0F172A"/><circle cx="54.8" cy="51.2" r="1.8" fill="#FFF"/>
      <path d="M62 85 Q82 76 94 89 Q82 101 62 94 Z" fill="#EAB308" stroke="#854D0E" stroke-width="2.4"/>
      <ellipse cx="64" cy="62" rx="5" ry="3.2" fill="#FB7185" opacity="0.6"/>
    `,
    '🍎': `
      <ellipse cx="70" cy="114" rx="28" ry="7" fill="#7F1D1D" opacity="0.18"/>
      <path d="M70 42 C44 35 32 62 41 88 C47 106 64 110 70 104 C76 110 93 106 99 88 C108 62 96 35 70 42 Z" fill="#DC2626" stroke="#991B1B" stroke-width="3"/>
      <path d="M70 44 C50 40 42 62 48 84 C52 96 63 100 70 96 C77 100 88 96 92 84 C98 62 90 40 70 44 Z" fill="#EF4444"/>
      <path d="M70 42 Q72 25 81 20" fill="none" stroke="#78350F" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M72 34 Q89 21 96 34 Q85 43 72 34 Z" fill="#22C55E" stroke="#166534" stroke-width="2.5"/>
      <ellipse cx="52" cy="56" rx="6" ry="12" fill="#FFFFFF" opacity="0.38" transform="rotate(-18 52 56)"/>
      <circle cx="58" cy="69" r="4.5" fill="#0F172A"/><circle cx="59.5" cy="67.5" r="1.7" fill="#FFF"/>
      <circle cx="82" cy="69" r="4.5" fill="#0F172A"/><circle cx="83.5" cy="67.5" r="1.7" fill="#FFF"/>
      <path d="M62 81 Q70 88 78 81" fill="none" stroke="#7F1D1D" stroke-width="3" stroke-linecap="round"/>
    `,
    '☀️': `
      <g stroke="#F59E0B" stroke-width="5.5" stroke-linecap="round">
        <line x1="70" y1="16" x2="70" y2="29"/><line x1="70" y1="111" x2="70" y2="124"/>
        <line x1="16" y1="70" x2="29" y2="70"/><line x1="111" y1="70" x2="124" y2="70"/>
        <line x1="32" y1="32" x2="41" y2="41"/><line x1="99" y1="99" x2="108" y2="108"/>
        <line x1="108" y1="32" x2="99" y2="41"/><line x1="41" y1="99" x2="32" y2="108"/>
      </g>
      <circle cx="70" cy="70" r="32" fill="#F59E0B"/>
      <circle cx="68" cy="68" r="29" fill="#FDE047" stroke="#D97706" stroke-width="2.5"/>
      <circle cx="59" cy="65" r="4.5" fill="#0F172A"/><circle cx="60.5" cy="63.5" r="1.6" fill="#FFF"/>
      <circle cx="81" cy="65" r="4.5" fill="#0F172A"/><circle cx="82.5" cy="63.5" r="1.6" fill="#FFF"/>
      <path d="M60 77 Q70 87 80 77" fill="none" stroke="#92400E" stroke-width="3.2" stroke-linecap="round"/>
      <ellipse cx="50" cy="74" rx="5" ry="3.2" fill="#FB7185" opacity="0.65"/>
      <ellipse cx="90" cy="74" rx="5" ry="3.2" fill="#FB7185" opacity="0.65"/>
    `,
    '🌙': `
      <path d="M84 28 A40 40 0 1 0 106 96 A31 31 0 1 1 84 28 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="3.2"/>
      <circle cx="56" cy="68" r="4.2" fill="#0F172A"/><circle cx="57.5" cy="66.5" r="1.5" fill="#FFF"/>
      <path d="M51 79 Q60 86 69 79" fill="none" stroke="#854D0E" stroke-width="3" stroke-linecap="round"/>
      <polygon points="96,36 99,44 108,45 101,51 103,59 96,55 89,59 91,51 84,45 93,44" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1.5"/>
    `,
    '🐟': `
      <ellipse cx="70" cy="112" rx="34" ry="7" fill="#0369A1" opacity="0.18"/>
      <polygon points="95,70 120,48 120,92" fill="#0284C7" stroke="#0369A1" stroke-width="2.8" stroke-linejoin="round"/>
      <ellipse cx="66" cy="70" rx="35" ry="25" fill="#0EA5E9" stroke="#0369A1" stroke-width="3"/>
      <ellipse cx="64" cy="66" rx="28" ry="18" fill="#38BDF8"/>
      <path d="M58 45 Q71 28 83 47" fill="#FACC15" stroke="#0369A1" stroke-width="2.5"/>
      <circle cx="47" cy="64" r="6" fill="#FFF" stroke="#0369A1" stroke-width="2"/>
      <circle cx="46" cy="64" r="3" fill="#0F172A"/><circle cx="47" cy="62.5" r="1.2" fill="#FFF"/>
      <path d="M36 77 Q44 83 52 78" fill="none" stroke="#FFF" stroke-width="2.8" stroke-linecap="round"/>
    `,
    '🏠': `
      <ellipse cx="70" cy="114" rx="40" ry="7" fill="#78350F" opacity="0.18"/>
      <polygon points="70,22 24,64 116,64" fill="#EF4444" stroke="#991B1B" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="36" y="64" width="68" height="47" rx="7" fill="#FEF3C7" stroke="#B45309" stroke-width="3.2"/>
      <rect x="59" y="80" width="22" height="31" rx="5" fill="#F59E0B" stroke="#92400E" stroke-width="2.8"/>
      <circle cx="76" cy="95" r="2.8" fill="#78350F"/>
      <rect x="42" y="72" width="13" height="13" rx="3" fill="#38BDF8" stroke="#0369A1" stroke-width="2.4"/>
      <rect x="85" y="72" width="13" height="13" rx="3" fill="#38BDF8" stroke="#0369A1" stroke-width="2.4"/>
    `,
    '🐱': `
      <ellipse cx="70" cy="114" rx="32" ry="7" fill="#9A3412" opacity="0.18"/>
      <polygon points="40,56 45,28 65,45" fill="#FB923C" stroke="#9A3412" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="100,56 95,28 75,45" fill="#FB923C" stroke="#9A3412" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="70" cy="74" r="33" fill="#FDBA74" stroke="#9A3412" stroke-width="3.2"/>
      <ellipse cx="70" cy="83" rx="14" ry="9" fill="#FFEDD5"/>
      <circle cx="57" cy="68" r="5" fill="#0F172A"/><circle cx="58.8" cy="66.2" r="1.8" fill="#FFF"/>
      <circle cx="83" cy="68" r="5" fill="#0F172A"/><circle cx="84.8" cy="66.2" r="1.8" fill="#FFF"/>
      <polygon points="70,74 65,79 75,79" fill="#EC4899"/>
      <path d="M62 84 Q70 90 78 84" fill="none" stroke="#9A3412" stroke-width="2.8" stroke-linecap="round"/>
    `,
    '🌳': `
      <ellipse cx="70" cy="116" rx="34" ry="7" fill="#14532D" opacity="0.18"/>
      <rect x="60" y="76" width="20" height="38" rx="6" fill="#92400E" stroke="#451A03" stroke-width="3"/>
      <circle cx="70" cy="52" r="29" fill="#16A34A" stroke="#166534" stroke-width="3"/>
      <circle cx="47" cy="64" r="19" fill="#22C55E" stroke="#166534" stroke-width="2.8"/>
      <circle cx="93" cy="64" r="19" fill="#22C55E" stroke="#166534" stroke-width="2.8"/>
      <circle cx="62" cy="49" r="5" fill="#EF4444"/><circle cx="83" cy="57" r="5" fill="#EF4444"/>
    `,
    '✏️': `
      <ellipse cx="70" cy="116" rx="28" ry="6" fill="#78350F" opacity="0.16"/>
      <g transform="rotate(-35 70 70)">
        <rect x="57" y="34" width="26" height="62" rx="4" fill="#FACC15" stroke="#854D0E" stroke-width="3"/>
        <rect x="57" y="22" width="26" height="15" rx="5" fill="#F472B6" stroke="#9D174D" stroke-width="3"/>
        <polygon points="57,96 83,96 70,119" fill="#FDE68A" stroke="#854D0E" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="66,111 74,111 70,119" fill="#0F172A"/>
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
    svg.setAttribute('width', '142');
    svg.setAttribute('height', '142');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', wordLabel ? `رسم كرتوني لكلمة ${wordLabel}` : 'رسم كرتوني');
    svg.classList.add('cartoon-svg');

    const innerContent = custom
      ? custom
      : `<ellipse cx="70" cy="110" rx="30" ry="7" fill="#0F172A" opacity="0.12"/><text x="70" y="90" text-anchor="middle" font-size="66">${emoji}</text>`;

    svg.innerHTML = `
      <defs>
        <radialGradient id="${gradId}" cx="32%" cy="24%" r="76%">
          <stop offset="0%" stop-color="${pal.bg1}"/>
          <stop offset="100%" stop-color="${pal.bg2}"/>
        </radialGradient>
      </defs>
      <circle cx="70" cy="70" r="64" fill="url(#${gradId})" stroke="${pal.ring}" stroke-width="5"/>
      <ellipse cx="48" cy="30" rx="22" ry="10" fill="#FFFFFF" opacity="0.55" transform="rotate(-18 48 30)"/>
      <circle cx="70" cy="70" r="57" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-dasharray="9 6" opacity="0.88"/>
      <circle cx="22" cy="28" r="6" fill="${pal.spark}" opacity="0.9"/>
      <circle cx="118" cy="32" r="5" fill="#FFFFFF" opacity="0.95"/>
      <circle cx="115" cy="112" r="6" fill="${pal.spark}" opacity="0.85"/>
      ${innerContent}
    `;

    container.replaceChildren(svg);
  }

  return { renderInto };
})();
