import { motion } from 'framer-motion';

export function GlowingToothHero() {
  return (
    <div className="relative w-full max-w-[440px] mx-auto aspect-square flex items-center justify-center select-none pointer-events-none">
      {/* Ambient Deep Radial Glow */}
      <div
        className="absolute inset-4 rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(56,189,248,0.48) 0%, rgba(14,165,233,0.18) 42%, transparent 72%)',
        }}
      />

      {/* Luminous Holographic Circular Podium Base */}
      <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[72%] h-[18%] flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-[100%] border border-sky-300/60"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(56,189,248,0.42) 0%, rgba(3,105,161,0.22) 55%, rgba(3,10,28,0) 80%)',
            boxShadow:
              '0 0 38px rgba(14,165,233,0.6), inset 0 0 22px rgba(186,230,253,0.35)',
          }}
        />
        <div className="absolute w-[78%] h-[68%] rounded-[100%] border border-cyan-200/70 shadow-[0_0_20px_rgba(34,211,238,0.55)]" />
        <div className="absolute w-[48%] h-[42%] rounded-[100%] bg-sky-300/35 blur-md" />
      </div>

      {/* Subtle Vertical Light Beam from Podium */}
      <div
        className="absolute bottom-[16%] left-1/2 -translate-x-1/2 w-[56%] h-[58%] opacity-30"
        style={{
          background:
            'linear-gradient(180deg, rgba(56,189,248,0) 0%, rgba(56,189,248,0.22) 68%, rgba(186,230,253,0.48) 100%)',
          clipPath: 'polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)',
        }}
      />

      {/* Tilted Orbiting Light Ring (Back Arc) */}
      <motion.svg
        viewBox="0 0 420 420"
        className="absolute inset-0 w-full h-full opacity-70"
        animate={{ rotate: [0, 3, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="58"
          fill="none"
          stroke="url(#orbitGrad)"
          strokeWidth="2.6"
          transform="rotate(-18 210 210)"
        />
        <ellipse
          cx="210"
          cy="212"
          rx="150"
          ry="46"
          fill="none"
          stroke="#38bdf8"
          strokeOpacity="0.3"
          strokeWidth="1.2"
          strokeDasharray="6 8"
          transform="rotate(-18 210 212)"
        />
      </motion.svg>

      {/* Floating Glass 3D Tooth Centerpiece */}
      <motion.div
        animate={{ y: [-7, 7, -7] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-[56%] h-[62%] -mt-6 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 240 260"
          className="w-full h-full drop-shadow-[0_0_28px_rgba(56,189,248,0.65)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="toothBody" x1="20%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.94" />
              <stop offset="28%" stopColor="#bae6fd" stopOpacity="0.78" />
              <stop offset="68%" stopColor="#0284c7" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0.82" />
            </linearGradient>
            <linearGradient id="toothInner" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#7dd3fc" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.12" />
            </linearGradient>
            <radialGradient id="toothSpec" cx="35%" cy="22%" r="48%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#bae6fd" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="toothRim" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0f9ff" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
          </defs>

          {/* Main sculpted glass tooth silhouette */}
          <path
            d="M120 34
               C98 16, 52 16, 38 56
               C26 88, 36 128, 46 154
               C56 180, 62 228, 82 238
               C98 245, 102 204, 110 182
               C114 170, 126 170, 130 182
               C138 204, 142 245, 158 238
               C178 228, 184 180, 194 154
               C204 128, 214 88, 202 56
               C188 16, 142 16, 120 34 Z"
            fill="url(#toothBody)"
            stroke="url(#toothRim)"
            strokeWidth="3.2"
          />

          {/* Translucent inner contour highlight */}
          <path
            d="M120 44
               C102 30, 62 30, 50 62
               C42 86, 50 120, 58 144
               C66 168, 72 208, 84 218
               C90 222, 96 196, 102 174
               C108 156, 132 156, 138 174
               C144 196, 150 222, 156 218
               C168 208, 174 168, 182 144
               C190 120, 198 86, 190 62
               C178 30, 138 30, 120 44 Z"
            fill="url(#toothInner)"
            opacity="0.7"
          />

          {/* Specular crown shine */}
          <ellipse cx="88" cy="70" rx="34" ry="26" fill="url(#toothSpec)" />

          {/* Left curved glass reflection arc */}
          <path
            d="M58 64 C52 84, 54 110, 62 128"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.82"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Crown center subtle ridge */}
          <path
            d="M96 42 Q120 62 144 42"
            fill="none"
            stroke="#e0f2fe"
            strokeOpacity="0.65"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Subtle clean star gleam at upper crown */}
          <g transform="translate(174 52)">
            <path
              d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z"
              fill="#f0f9ff"
              opacity="0.92"
            />
          </g>
        </svg>
      </motion.div>

      {/* Foreground Orbiting Light Arc (Passes cleanly across front of tooth) */}
      <motion.svg
        viewBox="0 0 420 420"
        className="absolute inset-0 z-20 w-full h-full pointer-events-none"
        animate={{ rotate: [0, 3, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <defs>
          <filter id="glowLine">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M 52 248 A 168 58 -18 0 0 368 172"
          fill="none"
          stroke="#bae6fd"
          strokeWidth="3.2"
          strokeLinecap="round"
          filter="url(#glowLine)"
        />
        <circle cx="322" cy="186" r="4" fill="#ffffff" filter="url(#glowLine)" />
      </motion.svg>
    </div>
  );
}
