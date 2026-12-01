/**
 * Illustrated "desk objects" used as draggable stickers.
 * Every object is a plain inline SVG. Add your own by adding a key below.
 */
import type { JSX } from "react";

const S = (props: { viewBox: string; children: React.ReactNode }) => (
  <svg viewBox={props.viewBox} xmlns="http://www.w3.org/2000/svg" className="block h-auto w-full" aria-hidden="true">
    {props.children}
  </svg>
);

function Laptop() {
  return (
    <S viewBox="0 0 240 170">
      <defs>
        <linearGradient id="lp-lid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2d33" /><stop offset="1" stopColor="#15171a" /></linearGradient>
        <linearGradient id="lp-scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0e1422" /><stop offset="1" stopColor="#1b2540" /></linearGradient>
        <linearGradient id="lp-base" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e3e5ea" /><stop offset="1" stopColor="#9fa4ad" /></linearGradient>
      </defs>
      <rect x="22" y="6" width="196" height="132" rx="10" fill="url(#lp-lid)" />
      <rect x="31" y="15" width="178" height="112" rx="3" fill="url(#lp-scr)" />
      <g>
        <rect x="42" y="28" width="60" height="6" rx="3" fill="#c8ff2e" />
        <rect x="108" y="28" width="40" height="6" rx="3" fill="#5b8cff" />
        <rect x="52" y="42" width="80" height="6" rx="3" fill="#e6e8ee" opacity=".8" />
        <rect x="52" y="56" width="44" height="6" rx="3" fill="#ff6a2b" />
        <rect x="102" y="56" width="56" height="6" rx="3" fill="#5b8cff" />
        <rect x="62" y="70" width="70" height="6" rx="3" fill="#e6e8ee" opacity=".6" />
        <rect x="62" y="84" width="38" height="6" rx="3" fill="#c8ff2e" />
        <rect x="52" y="98" width="24" height="6" rx="3" fill="#e6e8ee" opacity=".8" />
        <rect x="42" y="112" width="10" height="6" rx="2" fill="#c8ff2e" />
      </g>
      <path d="M31 15 L120 15 L60 127 L31 127 Z" fill="#fff" opacity=".05" />
      <path d="M4 140 H236 L226 160 Q224 164 218 164 H22 Q16 164 14 160 Z" fill="url(#lp-base)" />
      <rect x="98" y="140" width="44" height="6" rx="3" fill="#8b9098" />
    </S>
  );
}

function TeaGlass() {
  return (
    <S viewBox="0 0 130 190">
      <defs>
        <linearGradient id="tg-tea" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a3a0e" /><stop offset=".45" stopColor="#d47a22" /><stop offset="1" stopColor="#6b300b" /></linearGradient>
        <linearGradient id="tg-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a87a1c" /><stop offset=".5" stopColor="#f2cf62" /><stop offset="1" stopColor="#9c6f16" /></linearGradient>
      </defs>
      {/* mint */}
      <g fill="#2f9e44">
        <ellipse cx="52" cy="22" rx="9" ry="20" transform="rotate(-25 52 22)" />
        <ellipse cx="72" cy="16" rx="9" ry="22" transform="rotate(12 72 16)" />
        <ellipse cx="88" cy="28" rx="8" ry="17" transform="rotate(40 88 28)" fill="#3cb554" />
        <ellipse cx="62" cy="30" rx="7" ry="14" transform="rotate(-5 62 30)" fill="#47c160" />
      </g>
      <path d="M18 40 H112 L102 172 Q65 182 28 172 Z" fill="url(#tg-tea)" />
      <path d="M18 40 H112 L111 52 H19 Z" fill="#f4d8a8" opacity=".85" />
      <path d="M20 58 H110 L109 72 H21 Z" fill="url(#tg-gold)" />
      <g fill="#7a3a0e">
        {[30, 44, 58, 72, 86, 100].map((x) => (
          <circle key={x} cx={x} cy="65" r="3" />
        ))}
      </g>
      <path d="M27 160 H103 L102 172 Q65 182 28 172 Z" fill="url(#tg-gold)" />
      <path d="M30 78 L38 78 L34 158 L30 158 Z" fill="#fff" opacity=".35" />
      <path d="M18 40 H112" stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
    </S>
  );
}

function Keycap({ label = "ESC", color = "#1e1e1e", text = "#fff" }: { label?: string; color?: string; text?: string }) {
  return (
    <S viewBox="0 0 140 140">
      <rect x="6" y="10" width="128" height="124" rx="20" fill={color} />
      <rect x="6" y="10" width="128" height="124" rx="20" fill="#000" opacity=".28" />
      <rect x="18" y="8" width="104" height="100" rx="14" fill={color} />
      <rect x="18" y="8" width="104" height="100" rx="14" fill="#fff" opacity=".08" />
      <text x="70" y="70" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="30" fontWeight="700" fill={text}>
        {label}
      </text>
    </S>
  );
}

function Duck() {
  return (
    <S viewBox="0 0 170 150">
      <defs>
        <radialGradient id="dk-b" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#ffe66b" /><stop offset="1" stopColor="#f2b705" /></radialGradient>
      </defs>
      <ellipse cx="92" cy="104" rx="70" ry="40" fill="url(#dk-b)" />
      <circle cx="62" cy="56" r="38" fill="url(#dk-b)" />
      <path d="M22 60 Q2 62 4 72 Q14 80 32 72 Z" fill="#ff7a1a" />
      <circle cx="54" cy="46" r="7" fill="#111" />
      <circle cx="52" cy="44" r="2.4" fill="#fff" />
      <path d="M92 96 Q120 80 140 100 Q120 118 96 110 Z" fill="#e8a800" />
      <ellipse cx="74" cy="40" rx="10" ry="6" fill="#fff" opacity=".35" />
    </S>
  );
}

function Floppy() {
  return (
    <S viewBox="0 0 150 150">
      <path d="M8 14 Q8 8 14 8 H124 L142 26 V136 Q142 142 136 142 H14 Q8 142 8 136 Z" fill="#1f3fd6" />
      <rect x="36" y="8" width="72" height="44" rx="3" fill="#cfd3da" />
      <rect x="82" y="14" width="16" height="32" rx="2" fill="#1f3fd6" />
      <rect x="22" y="70" width="106" height="66" rx="4" fill="#f7f5ef" />
      <g stroke="#9aa3b5" strokeWidth="2">
        <line x1="30" y1="96" x2="120" y2="96" />
        <line x1="30" y1="112" x2="120" y2="112" />
        <line x1="30" y1="128" x2="120" y2="128" />
      </g>
      <text x="32" y="90" fontFamily="ui-monospace, Menlo, monospace" fontSize="13" fontWeight="700" fill="#1f3fd6">PORTFOLIO_v2</text>
    </S>
  );
}

function CD() {
  return (
    <S viewBox="0 0 170 170">
      <defs>
        <linearGradient id="cd-ir" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef0f5" />
          <stop offset=".25" stopColor="#c7d2ff" />
          <stop offset=".4" stopColor="#d9fff0" />
          <stop offset=".55" stopColor="#fff6c9" />
          <stop offset=".7" stopColor="#ffd6ea" />
          <stop offset="1" stopColor="#dfe3ea" />
        </linearGradient>
      </defs>
      <circle cx="85" cy="85" r="80" fill="url(#cd-ir)" stroke="#c9ccd4" strokeWidth="2" />
      <path d="M85 5 A80 80 0 0 1 160 60 L85 85 Z" fill="#fff" opacity=".45" />
      <path d="M85 165 A80 80 0 0 1 12 115 L85 85 Z" fill="#fff" opacity=".3" />
      <circle cx="85" cy="85" r="26" fill="#e7e9ee" stroke="#c9ccd4" strokeWidth="2" />
      <circle cx="85" cy="85" r="11" fill="#f2f0e9" stroke="#b8bcc6" strokeWidth="2" />
    </S>
  );
}

function Keys() {
  return (
    <S viewBox="0 0 200 150">
      <defs>
        <linearGradient id="ky-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f2f3f5" /><stop offset="1" stopColor="#9da2ab" /></linearGradient>
      </defs>
      <circle cx="70" cy="50" r="22" fill="none" stroke="#a5aab2" strokeWidth="5" />
      <path d="M82 58 L180 92 L176 104 L164 100 L160 110 L150 106 L152 96 L80 72 Z" fill="url(#ky-m)" />
      <circle cx="84" cy="64" r="14" fill="url(#ky-m)" />
      <path d="M70 70 L120 140 L110 146 L104 138 L96 142 L92 134 L98 130 L60 76 Z" fill="url(#ky-m)" />
      <circle cx="64" cy="72" r="13" fill="url(#ky-m)" />
      <g transform="translate(14 24) rotate(-12)">
        <path d="M0 30 L28 6 L56 30 V64 H0 Z" fill="#ff5a1f" />
        <rect x="20" y="36" width="16" height="16" fill="#fff" />
        <line x1="28" y1="36" x2="28" y2="52" stroke="#ff5a1f" strokeWidth="2" />
        <line x1="20" y1="44" x2="36" y2="44" stroke="#ff5a1f" strokeWidth="2" />
      </g>
    </S>
  );
}

function Receipt() {
  return (
    <S viewBox="0 0 120 170">
      <path d="M6 4 H114 V158 L104 166 L94 158 L84 166 L74 158 L64 166 L54 158 L44 166 L34 158 L24 166 L14 158 L6 166 Z" fill="#f6f5f1" stroke="#d9d6cc" />
      <text x="60" y="20" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="9" fontWeight="700" fill="#222">OMAR&apos;S DESK</text>
      <g stroke="#444" strokeWidth="2.4" opacity=".7">
        {[34, 44, 54, 64, 74, 84, 94].map((y, i) => (
          <g key={y}>
            <line x1="14" y1={y} x2={50 + (i % 3) * 10} y2={y} />
            <line x1="88" y1={y} x2="106" y2={y} />
          </g>
        ))}
      </g>
      <line x1="14" y1="104" x2="106" y2="104" stroke="#222" strokeDasharray="3 3" />
      <text x="14" y="118" fontFamily="ui-monospace, monospace" fontSize="9" fontWeight="700" fill="#222">TOTAL</text>
      <text x="106" y="118" textAnchor="end" fontFamily="ui-monospace, monospace" fontSize="9" fontWeight="700" fill="#222">4+ YRS</text>
      <g fill="#222">
        {Array.from({ length: 22 }).map((_, i) => (
          <rect key={i} x={16 + i * 4} y="128" width={i % 3 === 0 ? 2.5 : 1.4} height="20" />
        ))}
      </g>
    </S>
  );
}

function Polaroid() {
  return (
    <S viewBox="0 0 170 200">
      <defs>
        <linearGradient id="pl-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb36b" /><stop offset="1" stopColor="#ffe2b8" /></linearGradient>
        <linearGradient id="pl-dune" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0873a" /><stop offset="1" stopColor="#a54f17" /></linearGradient>
      </defs>
      <rect x="4" y="4" width="162" height="192" rx="3" fill="#fbfaf6" stroke="#e2dfd5" />
      <rect x="16" y="16" width="138" height="128" fill="url(#pl-sky)" />
      <circle cx="112" cy="58" r="16" fill="#fff4d6" />
      <path d="M16 112 Q56 86 96 108 T154 100 V144 H16 Z" fill="url(#pl-dune)" />
      <path d="M16 128 Q70 110 120 128 T154 124 V144 H16 Z" fill="#8c3f10" opacity=".7" />
      <text x="85" y="176" textAnchor="middle" fontFamily="'Courier Prime', ui-monospace, monospace" fontSize="14" fill="#333">GUELMIM, MA ☀</text>
    </S>
  );
}

function CodeLabel() {
  return (
    <S viewBox="0 0 220 120">
      <rect x="4" y="4" width="212" height="112" rx="10" fill="#e5322d" />
      <rect x="14" y="14" width="192" height="92" rx="6" fill="none" stroke="#fff3e6" strokeWidth="3" />
      <text x="110" y="44" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontSize="15" fontWeight="900" fill="#fff3e6" letterSpacing="2">HANDLE WITH</text>
      <text x="110" y="84" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontSize="36" fontWeight="900" fill="#fff3e6" letterSpacing="3">CODE</text>
      <text x="110" y="100" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="9" fill="#fff3e6">↑ THIS SIDE UP ↑</text>
    </S>
  );
}

function Ethernet() {
  return (
    <S viewBox="0 0 220 140">
      <path d="M10 120 C60 140 70 40 120 60 S170 110 150 72" fill="none" stroke="#2f54ff" strokeWidth="12" strokeLinecap="round" />
      <g transform="translate(140 18) rotate(18)">
        <rect x="0" y="20" width="34" height="30" rx="3" fill="#2f54ff" />
        <rect x="-4" y="-14" width="42" height="40" rx="4" fill="#dfe8ff" stroke="#9fb3ff" strokeWidth="2" opacity=".95" />
        <g fill="#e0b440">
          {[2, 7, 12, 17, 22, 27, 32].map((x) => (
            <rect key={x} x={x} y="-12" width="3" height="12" />
          ))}
        </g>
        <rect x="8" y="22" width="18" height="10" rx="2" fill="#9fb3ff" />
      </g>
    </S>
  );
}

function TShirt() {
  return (
    <S viewBox="0 0 200 190">
      <path d="M66 10 L30 26 L4 70 L36 86 L50 66 V182 H150 V66 L164 86 L196 70 L170 26 L134 10 Q124 32 100 32 Q76 32 66 10 Z" fill="#141414" />
      <path d="M66 10 Q76 32 100 32 Q124 32 134 10" fill="none" stroke="#2b2b2b" strokeWidth="6" />
      <circle cx="100" cy="100" r="34" fill="#c8ff2e" />
      <text x="100" y="110" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontSize="26" fontWeight="900" fill="#141414">OA</text>
      <text x="100" y="156" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="10" fill="#c8ff2e" letterSpacing="2">PRINT ON DEMAND</text>
    </S>
  );
}

function Camera() {
  return (
    <S viewBox="0 0 220 160">
      <defs>
        <radialGradient id="cm-l" cx=".4" cy=".35" r=".7"><stop offset="0" stopColor="#5b7dff" /><stop offset=".5" stopColor="#1a1f3a" /><stop offset="1" stopColor="#05060a" /></radialGradient>
      </defs>
      <rect x="30" y="20" width="56" height="24" rx="6" fill="#262626" />
      <rect x="8" y="34" width="204" height="118" rx="16" fill="#1b1b1b" />
      <rect x="8" y="70" width="204" height="40" fill="#2a2a2a" />
      <circle cx="116" cy="94" r="46" fill="#3a3a3a" />
      <circle cx="116" cy="94" r="36" fill="url(#cm-l)" />
      <circle cx="104" cy="82" r="8" fill="#fff" opacity=".5" />
      <circle cx="186" cy="52" r="7" fill="#ff3b30" />
      <rect x="22" y="48" width="30" height="14" rx="3" fill="#e8e8e8" opacity=".85" />
    </S>
  );
}

function Pin() {
  return (
    <S viewBox="0 0 120 170">
      <path d="M60 164 C60 164 10 96 10 58 A50 50 0 0 1 110 58 C110 96 60 164 60 164 Z" fill="#ff5a1f" />
      <circle cx="60" cy="58" r="20" fill="#fff" />
      <path d="M40 30 A36 36 0 0 1 80 22" stroke="#fff" strokeOpacity=".5" strokeWidth="6" fill="none" strokeLinecap="round" />
    </S>
  );
}

function StickyNote() {
  return (
    <S viewBox="0 0 160 160">
      <rect x="10" y="14" width="140" height="140" fill="#c8ff2e" />
      <path d="M150 124 L150 154 L120 154 Z" fill="#a6d61f" />
      <rect x="50" y="4" width="60" height="20" fill="#fff" opacity=".55" transform="rotate(-4 80 14)" />
      <text x="24" y="62" fontFamily="'Courier Prime', ui-monospace, monospace" fontSize="17" fontWeight="700" fill="#111">TODO:</text>
      <text x="24" y="88" fontFamily="'Courier Prime', ui-monospace, monospace" fontSize="16" fill="#111">ship it</text>
      <text x="24" y="112" fontFamily="'Courier Prime', ui-monospace, monospace" fontSize="16" fill="#111">drink atay</text>
      <path d="M100 82 l8 8 l16 -18" stroke="#111" strokeWidth="3" fill="none" />
    </S>
  );
}

function Star() {
  return (
    <S viewBox="0 0 120 120">
      <defs>
        <linearGradient id="st-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0a8" /><stop offset=".5" stopColor="#e3b23c" /><stop offset="1" stopColor="#9c7417" /></linearGradient>
      </defs>
      <path d="M60 6 L75 42 L114 44 L84 69 L94 108 L60 87 L26 108 L36 69 L6 44 L45 42 Z" fill="url(#st-g)" stroke="#9c7417" strokeWidth="2" strokeLinejoin="round" />
    </S>
  );
}

function Notebook() {
  return (
    <S viewBox="0 0 140 180">
      <rect x="10" y="6" width="120" height="168" rx="8" fill="#1c1c1c" />
      <rect x="10" y="6" width="16" height="168" rx="4" fill="#111" />
      <rect x="112" y="6" width="8" height="168" fill="#2f54ff" />
      <rect x="128" y="80" width="10" height="26" rx="3" fill="#2f54ff" />
      <text x="70" y="70" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="10" fill="#9a9a9a">IDEAS</text>
    </S>
  );
}

function Usb() {
  return (
    <S viewBox="0 0 200 80">
      <rect x="10" y="14" width="140" height="52" rx="12" fill="#141414" />
      <rect x="150" y="22" width="44" height="36" rx="3" fill="#cfd3da" />
      <rect x="164" y="30" width="8" height="8" fill="#8b9098" /><rect x="178" y="30" width="8" height="8" fill="#8b9098" />
      <circle cx="30" cy="40" r="6" fill="#c8ff2e" />
      <text x="90" y="46" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="14" fontWeight="700" fill="#c8ff2e">BACKUP</text>
    </S>
  );
}

function Mouse() {
  return (
    <S viewBox="0 0 120 180">
      <path d="M60 10 C96 10 110 40 110 90 C110 140 92 170 60 170 C28 170 10 140 10 90 C10 40 24 10 60 10 Z" fill="#ededed" />
      <path d="M60 10 V70" stroke="#bfbfbf" strokeWidth="3" />
      <rect x="54" y="30" width="12" height="24" rx="6" fill="#2f54ff" />
      <path d="M22 50 C24 30 40 16 58 14" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
    </S>
  );
}

function JsBadge() {
  return (
    <S viewBox="0 0 130 130">
      <rect x="5" y="5" width="120" height="120" rx="14" fill="#f7df1e" />
      <rect x="5" y="5" width="120" height="60" rx="14" fill="#fff" opacity=".12" />
      <text x="112" y="112" textAnchor="end" fontFamily="Arial Black, Arial, sans-serif" fontSize="50" fontWeight="900" fill="#111">JS</text>
    </S>
  );
}

function AiChip() {
  const pins = [26, 46, 66, 86, 106];
  return (
    <S viewBox="0 0 150 150">
      <g fill="#b9bec7">
        {pins.map((p) => (
          <g key={p}>
            <rect x={p - 4} y="4" width="8" height="18" rx="2" />
            <rect x={p - 4} y="128" width="8" height="18" rx="2" />
            <rect x="4" y={p - 4} width="18" height="8" rx="2" />
            <rect x="128" y={p - 4} width="18" height="8" rx="2" />
          </g>
        ))}
      </g>
      <rect x="18" y="18" width="114" height="114" rx="14" fill="#151515" />
      <rect x="34" y="34" width="82" height="82" rx="8" fill="none" stroke="#c8ff2e" strokeWidth="3" />
      <text x="75" y="88" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontSize="34" fontWeight="900" fill="#c8ff2e">AI</text>
      <path d="M108 38 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3 Z" fill="#fff" />
    </S>
  );
}

function Atom() {
  return (
    <S viewBox="0 0 170 150">
      <g fill="none" stroke="#2f54ff" strokeWidth="7">
        <ellipse cx="85" cy="75" rx="74" ry="28" />
        <ellipse cx="85" cy="75" rx="74" ry="28" transform="rotate(60 85 75)" />
        <ellipse cx="85" cy="75" rx="74" ry="28" transform="rotate(-60 85 75)" />
      </g>
      <circle cx="85" cy="75" r="13" fill="#2f54ff" />
      <circle cx="81" cy="71" r="4" fill="#fff" opacity=".6" />
    </S>
  );
}

function Database() {
  return (
    <S viewBox="0 0 130 160">
      <defs>
        <linearGradient id="db-s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c2f99" /><stop offset=".5" stopColor="#3f63ff" /><stop offset="1" stopColor="#1c2f99" /></linearGradient>
      </defs>
      {[108, 70, 32].map((y, i) => (
        <g key={y}>
          <path d={`M10 ${y} V${y + 30} A55 16 0 0 0 120 ${y + 30} V${y}`} fill="url(#db-s)" />
          <ellipse cx="65" cy={y} rx="55" ry="16" fill={i === 2 ? "#6f8bff" : "#2a46d6"} />
          <circle cx="100" cy={y + 22} r="3.5" fill="#c8ff2e" />
        </g>
      ))}
      <text x="65" y="38" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="15" fontWeight="700" fill="#fff">SQL</text>
    </S>
  );
}

function HexNode() {
  return (
    <S viewBox="0 0 140 150">
      <path d="M70 6 L128 40 V110 L70 144 L12 110 V40 Z" fill="#3c873a" />
      <path d="M70 6 L128 40 V75 L12 75 V40 Z" fill="#fff" opacity=".1" />
      <text x="70" y="84" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="22" fontWeight="700" fill="#fff">node</text>
    </S>
  );
}

function Sparkle() {
  return (
    <S viewBox="0 0 120 120">
      <defs>
        <linearGradient id="sp-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8ff2e" /><stop offset=".5" stopColor="#2fd0ff" /><stop offset="1" stopColor="#2f54ff" /></linearGradient>
      </defs>
      <path d="M60 4 C64 40 80 56 116 60 C80 64 64 80 60 116 C56 80 40 64 4 60 C40 56 56 40 60 4 Z" fill="url(#sp-g)" />
      <path d="M98 10 C99 18 102 21 110 22 C102 23 99 26 98 34 C97 26 94 23 86 22 C94 21 97 18 98 10 Z" fill="#c8ff2e" />
    </S>
  );
}

export const ARTS: Record<string, () => JSX.Element> = {
  js: JsBadge,
  aiChip: AiChip,
  atom: Atom,
  database: Database,
  node: HexNode,
  sparkle: Sparkle,
  laptop: Laptop,
  tea: TeaGlass,
  keyEsc: () => <Keycap label="ESC" />,
  keyEnter: () => <Keycap label="⏎" color="#ff5a1f" />,
  keyCmd: () => <Keycap label="</>" color="#c8ff2e" text="#111" />,
  duck: Duck,
  floppy: Floppy,
  cd: CD,
  keys: Keys,
  receipt: Receipt,
  polaroid: Polaroid,
  codeLabel: CodeLabel,
  ethernet: Ethernet,
  tshirt: TShirt,
  camera: Camera,
  pin: Pin,
  sticky: StickyNote,
  star: Star,
  notebook: Notebook,
  usb: Usb,
  mouse: Mouse,
};
