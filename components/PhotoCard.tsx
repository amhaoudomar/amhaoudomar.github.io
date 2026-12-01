import Image from "next/image";

/**
 * Photo on a coloured backdrop, scrapbook style.
 * Best with a cut-out PNG of yourself (transparent background) that pops out above the frame.
 * Without a photo it shows an illustrated placeholder.
 */
export default function PhotoCard({ src, alt }: { src: string; alt: string }) {
  return (
    <figure data-reveal="fade" className="relative">
      <div className="relative aspect-[4/5] overflow-visible rounded-[6px] bg-orange shadow-[0_24px_40px_rgba(0,0,0,0.18)]">
        {src ? (
          <Image src={src} alt={alt} fill sizes="(min-width: 768px) 440px, 90vw" className="object-cover object-bottom" />
        ) : (
          <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" role="img" aria-label="Photo placeholder">
            <defs>
              <pattern id="pc-dots" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.6" fill="#000" opacity=".12" />
              </pattern>
            </defs>
            <rect width="400" height="500" fill="url(#pc-dots)" />
            {/* bust silhouette */}
            <path d="M70 500 C80 400 130 350 200 345 C270 350 320 400 330 500 Z" fill="#111" />
            <rect x="178" y="280" width="44" height="72" rx="18" fill="#1d1d1d" />
            <ellipse cx="200" cy="225" rx="72" ry="86" fill="#1d1d1d" />
            <path d="M128 210 C126 150 160 128 202 128 C248 128 278 152 274 212 C262 180 236 168 204 170 C170 172 146 184 128 210 Z" fill="#0b0b0b" />
            {/* lime glasses */}
            <rect x="142" y="214" width="50" height="30" rx="8" fill="none" stroke="#c8ff2e" strokeWidth="7" />
            <rect x="208" y="214" width="50" height="30" rx="8" fill="none" stroke="#c8ff2e" strokeWidth="7" />
            <line x1="192" y1="226" x2="208" y2="226" stroke="#c8ff2e" strokeWidth="6" />
            <text x="200" y="470" textAnchor="middle" fontFamily="'Courier Prime', ui-monospace, monospace" fontSize="15" fill="#c8ff2e" letterSpacing="2">
              PHOTO COMING SOON
            </text>
          </svg>
        )}
      </div>
    </figure>
  );
}
