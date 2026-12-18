import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

export function OfficeChairSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 290"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="chair-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#247BA0" stopOpacity="0.34" />
          <stop offset="70%" stopColor="#87CEEB" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#87CEEB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="chair-shell" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#133C55" />
          <stop offset="100%" stopColor="#0B2239" />
        </linearGradient>
      </defs>

      {/* Floor Shadow */}
      <ellipse cx="120" cy="272" rx="74" ry="12" fill="url(#chair-shadow)" />

      {/* 5-Star Base & Casters */}
      <path d="M120 218 L120 250" stroke="#0B2239" strokeWidth="11" strokeLinecap="round" />
      <path d="M120 246 L68 263 M120 246 L172 263 M120 246 L94 268 M120 246 L148 268" stroke="#0B2239" strokeWidth="7.5" strokeLinecap="round" />
      <circle cx="66" cy="266" r="6" fill="#0B2239" stroke="#87CEEB" strokeWidth="1.5" />
      <circle cx="94" cy="271" r="6" fill="#0B2239" stroke="#87CEEB" strokeWidth="1.5" />
      <circle cx="148" cy="271" r="6" fill="#0B2239" stroke="#87CEEB" strokeWidth="1.5" />
      <circle cx="174" cy="266" r="6" fill="#0B2239" stroke="#87CEEB" strokeWidth="1.5" />

      {/* Backrest Ergonomic Shell */}
      <rect x="64" y="34" width="112" height="148" rx="28" fill="url(#chair-shell)" stroke="#247BA0" strokeWidth="2.5" />
      {/* Ribbed Cushion Lines */}
      <path d="M84 52 C84 44, 156 44, 156 52 L152 152 C152 162, 88 162, 88 152 Z" fill="#0F304D" stroke="#87CEEB" strokeOpacity="0.28" strokeWidth="1.5" />
      <path d="M88 86 Q120 92 152 86" stroke="#87CEEB" strokeOpacity="0.24" strokeWidth="2.2" />
      <path d="M88 118 Q120 124 152 118" stroke="#87CEEB" strokeOpacity="0.24" strokeWidth="2.2" />

      {/* Armrests */}
      <path d="M56 142 L68 142 L68 192 L58 192 Z" fill="#0B2239" />
      <rect x="40" y="136" width="38" height="11" rx="5.5" fill="#133C55" stroke="#87CEEB" strokeOpacity="0.45" strokeWidth="1.5" />
      <path d="M172 142 L184 142 L182 192 L172 192 Z" fill="#0B2239" />
      <rect x="162" y="136" width="38" height="11" rx="5.5" fill="#133C55" stroke="#87CEEB" strokeOpacity="0.45" strokeWidth="1.5" />

      {/* Seat Cushion */}
      <rect x="62" y="176" width="116" height="28" rx="12" fill="url(#chair-shell)" stroke="#247BA0" strokeWidth="2" />
      <path d="M110 204 L130 204 L126 220 L114 220 Z" fill="#247BA0" />
    </svg>
  );
}

export function SeatedCharacterSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 290"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Dangling Ice-Blue Tether / Mouse */}
      <g className="animate-tether-swing" style={{ transformOrigin: '62px 150px' }}>
        <path
          d="M62 150 C52 174, 48 192, 54 214"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect x="47" y="212" width="14" height="21" rx="7" fill="#FFFFFF" stroke="#247BA0" strokeWidth="1.6" />
        <line x1="54" y1="214" x2="54" y2="222" stroke="#87CEEB" strokeWidth="1.8" />
      </g>

      {/* Seated Torso & Deep Ocean Draped Streetwear Jacket */}
      <path
        d="M84 96 C72 104, 62 126, 56 154 L76 164 L84 136 L82 184 L158 184 L156 136 L166 162 L184 152 C178 124, 168 104, 154 96 Z"
        fill="#0B2239"
        stroke="#87CEEB"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Pure White Inner Tee Peek & Jacket Folds */}
      <path d="M108 98 L120 116 L132 98" fill="#FFFFFF" />
      <path d="M100 102 L104 176 M140 102 L136 176" stroke="#247BA0" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
      <path d="M88 126 Q104 138 96 158 M152 126 Q136 138 144 158" stroke="#87CEEB" strokeOpacity="0.28" strokeWidth="1.8" />

      {/* Hands */}
      <circle cx="62" cy="150" r="8" fill="#E5B89B" stroke="#0B2239" strokeWidth="1.5" />
      <circle cx="176" cy="148" r="8" fill="#E5B89B" stroke="#0B2239" strokeWidth="1.5" />

      {/* Relaxed Cargo Pants & Crossed Legs */}
      <path
        d="M82 180 L158 180 L168 232 L144 234 L126 198 L112 246 L86 244 Z"
        fill="#133C55"
        stroke="#87CEEB"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Cargo Pocket Accents */}
      <path d="M88 205 L106 208 M142 204 L160 202" stroke="#87CEEB" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />

      {/* Signature Sky-Blue Sneakers (#247BA0 / #87CEEB) */}
      <g>
        {/* Left Sneaker */}
        <path
          d="M84 242 L114 244 L120 261 C120 265, 114 268, 104 268 L80 266 C76 266, 76 258, 84 242 Z"
          fill="#247BA0"
          stroke="#0B2239"
          strokeWidth="2"
        />
        <path d="M79 262 L118 264" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        {/* Right Sneaker */}
        <path
          d="M142 232 L170 232 L182 249 C184 253, 178 257, 168 257 L142 254 C138 253, 138 244, 142 232 Z"
          fill="#87CEEB"
          stroke="#0B2239"
          strokeWidth="2"
        />
        <path d="M141 251 L180 253" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Head, Swept Dark Hair & Futuristic Blue-Glint Shades */}
      <rect x="112" y="84" width="16" height="16" rx="6" fill="#E5B89B" />
      <ellipse cx="120" cy="68" rx="18" ry="20" fill="#E5B89B" stroke="#0B2239" strokeWidth="1.5" />
      <path
        d="M100 66 C98 46, 114 38, 128 42 C142 45, 145 60, 141 72 C136 58, 124 54, 114 57 C106 59, 102 63, 100 66 Z"
        fill="#0B2239"
      />
      <path d="M101 64 C94 74, 96 86, 104 90 L106 72 Z" fill="#0B2239" />
      <path d="M140 66 C146 74, 144 86, 136 90 L134 72 Z" fill="#0B2239" />
      <rect x="104" y="61" width="14" height="9" rx="2.5" fill="#0B2239" />
      <rect x="122" y="61" width="14" height="9" rx="2.5" fill="#0B2239" />
      <line x1="118" y1="64" x2="122" y2="64" stroke="#0B2239" strokeWidth="2" />
      <line x1="106" y1="63" x2="112" y2="63" stroke="#87CEEB" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="124" y1="63" x2="130" y2="63" stroke="#87CEEB" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function SkydivingCharacterSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Dynamic Billowing Jacket Tails */}
      <path
        d="M92 78 C66 64, 48 80, 38 104 L68 112 L88 122 L126 118 L156 96 C172 80, 184 62, 178 48 C162 56, 140 72, 124 76 Z"
        fill="#0B2239"
        stroke="#87CEEB"
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M52 94 Q78 88 94 102 M138 92 Q156 80 170 64" stroke="#87CEEB" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />

      {/* Outstretched Arms in Skydiving Balance */}
      <path d="M84 84 L40 60 L48 52 L92 74 Z" fill="#133C55" stroke="#87CEEB" strokeOpacity="0.4" strokeWidth="1.8" />
      <circle cx="38" cy="56" r="7" fill="#E5B89B" stroke="#0B2239" strokeWidth="1.4" />
      <path d="M132 82 L178 54 L184 64 L138 94 Z" fill="#133C55" stroke="#87CEEB" strokeOpacity="0.4" strokeWidth="1.8" />
      <circle cx="182" cy="56" r="7" fill="#E5B89B" stroke="#0B2239" strokeWidth="1.4" />

      {/* Legs Bent in Aerodynamic Freefall */}
      <path
        d="M90 116 L128 116 L146 158 L126 164 L110 136 L94 172 L72 164 Z"
        fill="#133C55"
        stroke="#87CEEB"
        strokeOpacity="0.4"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Glowing Sky-Blue Sneakers */}
      <g>
        <path
          d="M72 162 L96 168 L100 184 C98 189, 88 190, 78 185 L62 174 C60 170, 64 166, 72 162 Z"
          fill="#247BA0"
          stroke="#0B2239"
          strokeWidth="2"
        />
        <path d="M64 173 L96 184" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />

        <path
          d="M126 162 L148 156 L160 171 C162 176, 155 182, 144 182 L124 176 C121 173, 122 167, 126 162 Z"
          fill="#87CEEB"
          stroke="#0B2239"
          strokeWidth="2"
        />
        <path d="M126 174 L158 175" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Head & Wind-Swept Hair */}
      <ellipse cx="110" cy="56" rx="16" ry="18" fill="#E5B89B" stroke="#0B2239" strokeWidth="1.5" />
      <path
        d="M92 54 C88 34, 110 26, 126 32 C136 36, 138 48, 130 58 C122 46, 108 44, 92 54 Z"
        fill="#0B2239"
      />
      <path d="M90 48 L78 40 L94 42 Z" fill="#0B2239" />
      <rect x="96" y="51" width="12" height="7.5" rx="2" fill="#0B2239" />
      <rect x="111" y="51" width="12" height="7.5" rx="2" fill="#0B2239" />
      <line x1="108" y1="54" x2="111" y2="54" stroke="#0B2239" strokeWidth="2" />
      <line x1="98" y1="53" x2="104" y2="53" stroke="#87CEEB" strokeWidth="1.5" />
      <line x1="113" y1="53" x2="119" y2="53" stroke="#87CEEB" strokeWidth="1.5" />
    </svg>
  );
}

export function SuperheroLandingSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 230"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="impact-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#87CEEB" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#247BA0" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#247BA0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Glowing Sky-Blue Ground Impact Shockwave Under Fist & Knees */}
      <ellipse cx="144" cy="196" rx="108" ry="19" fill="url(#impact-glow)" />
      <ellipse cx="144" cy="197" rx="82" ry="11" stroke="#87CEEB" strokeWidth="2.5" opacity="0.92" />
      <ellipse cx="144" cy="197" rx="52" ry="6" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.92" />

      {/* Three-Point Superhero Crouch Silhouette */}
      <path d="M132 108 L188 86 L194 96 L142 120 Z" fill="#133C55" stroke="#87CEEB" strokeOpacity="0.48" strokeWidth="1.8" />
      <circle cx="192" cy="91" r="7" fill="#E5B89B" stroke="#0B2239" strokeWidth="1.4" />

      {/* Crouched Cargo Legs */}
      <path
        d="M110 132 L152 132 L176 184 L152 188 L138 156 L112 184 L92 178 Z"
        fill="#133C55"
        stroke="#87CEEB"
        strokeOpacity="0.42"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Torso & Flaring Jacket */}
      <path
        d="M96 98 L142 96 L160 136 L104 142 Z"
        fill="#0B2239"
        stroke="#87CEEB"
        strokeOpacity="0.48"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M138 100 C168 88, 188 98, 200 112 L156 128 Z" fill="#0B2239" stroke="#87CEEB" strokeOpacity="0.38" strokeWidth="1.6" />

      {/* Planted Right Fist on Impact Point */}
      <path d="M104 114 L92 188 L108 190 L118 124 Z" fill="#133C55" stroke="#87CEEB" strokeOpacity="0.48" strokeWidth="1.8" />
      <circle cx="100" cy="191" r="8.5" fill="#E5B89B" stroke="#87CEEB" strokeWidth="2.2" />

      {/* Sky-Blue Sneakers */}
      <path
        d="M150 182 L178 180 L190 194 C190 198, 182 200, 170 200 L146 196 Z"
        fill="#87CEEB"
        stroke="#0B2239"
        strokeWidth="2"
      />
      <path d="M148 194 L188 196" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />

      <path
        d="M106 180 L128 180 L132 195 L104 195 Z"
        fill="#247BA0"
        stroke="#0B2239"
        strokeWidth="2"
      />

      {/* Head Looking Confidently Forward */}
      <ellipse cx="114" cy="80" rx="16" ry="17" fill="#E5B89B" stroke="#0B2239" strokeWidth="1.5" />
      <path
        d="M96 78 C95 58, 114 50, 130 58 C136 62, 136 74, 128 82 C120 70, 108 70, 96 78 Z"
        fill="#0B2239"
      />
      <rect x="100" y="74" width="12" height="7" rx="2" fill="#0B2239" />
      <rect x="114" y="74" width="12" height="7" rx="2" fill="#0B2239" />
      <line x1="102" y1="76" x2="108" y2="76" stroke="#87CEEB" strokeWidth="1.5" />
      <line x1="116" y1="76" x2="122" y2="76" stroke="#87CEEB" strokeWidth="1.5" />
    </svg>
  );
}

interface HeroChairCharacterProps {
  className?: string;
}

export function HeroChairCharacter({ className = '' }: HeroChairCharacterProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const seatedOpacity = useTransform(scrollYProgress, [0, 0.015, 0.032], [1, 0.85, 0]);
  const seatedLeapY = useTransform(scrollYProgress, [0, 0.03], [0, -34]);
  const seatedLeapX = useTransform(scrollYProgress, [0, 0.03], [0, 26]);
  const seatedRotate = useTransform(scrollYProgress, [0, 0.03], [0, 14]);

  return (
    <div className={`relative w-[220px] sm:w-[250px] h-[270px] sm:h-[300px] mx-auto select-none ${className}`}>
      {/* Empty Chair Remains Anchored on Screen When Character Leaps */}
      <OfficeChairSVG className="w-full h-full drop-shadow-[0_18px_32px_rgba(36,123,160,0.22)]" />

      {/* Seated Character Layer That Leaps Off */}
      {prefersReducedMotion ? (
        <div className="absolute inset-0">
          <SeatedCharacterSVG className="w-full h-full" />
        </div>
      ) : (
        <motion.div
          style={{
            opacity: seatedOpacity,
            y: seatedLeapY,
            x: seatedLeapX,
            rotate: seatedRotate,
          }}
          className="absolute inset-0"
        >
          <SeatedCharacterSVG className="w-full h-full" />
        </motion.div>
      )}
    </div>
  );
}

export function ScrollSkydiverOverlay() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 24,
    mass: 0.45,
  });

  const opacity = useTransform(smoothProgress, [0.015, 0.035, 0.87, 0.925], [0, 1, 1, 0]);

  const xPercent = useTransform(
    smoothProgress,
    [0.02, 0.14, 0.35, 0.56, 0.68, 0.77, 0.85, 0.92],
    ['0vw', '38vw', '41vw', '42vw', '36vw', '16vw', '39vw', '24vw'],
  );

  const yPercent = useTransform(
    smoothProgress,
    [0.02, 0.14, 0.35, 0.60, 0.72, 0.80, 0.92],
    ['34vh', '12vh', '10vh', '11vh', '14vh', '16vh', '46vh'],
  );

  const rotate = useTransform(
    smoothProgress,
    [0.02, 0.12, 0.35, 0.58, 0.68, 0.77, 0.85, 0.92],
    [-22, 14, -8, 10, -28, -210, -355, -360],
  );

  const scale = useTransform(
    smoothProgress,
    [0.02, 0.14, 0.75, 0.92],
    [0.85, 0.96, 0.9, 0.84],
  );

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 hidden md:flex items-start justify-center overflow-hidden"
    >
      <motion.div
        style={{
          opacity,
          x: xPercent,
          y: yPercent,
          rotate,
          scale,
        }}
        className="w-[130px] lg:w-[156px] h-[130px] lg:h-[156px] will-change-transform"
      >
        <SkydivingCharacterSVG className="w-full h-full drop-shadow-[0_18px_28px_rgba(36,123,160,0.28)]" />
      </motion.div>
    </div>
  );
}
