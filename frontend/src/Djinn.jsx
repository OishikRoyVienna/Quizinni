import React, { useId } from 'react';

export function Djinn({ mood = 'idle', speaking = false, size = 240 }) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={`quizinni-djinn-root mood-${mood} ${speaking ? 'is-speaking' : ''}`}
      style={{
        width: size,
        height: size * 1.15,
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        userSelect: 'none',
      }}
      role="img"
      aria-label={`Quizinni Djinn (${mood})`}
    >
      <style>{`
        .quizinni-djinn-root {
          --djinn-cyan-light: #7ef9ff;
          --djinn-cyan-mid: #28b5e8;
          --djinn-cyan-deep: #11538c;
          --djinn-gold-light: #ffe787;
          --djinn-gold-mid: #f5b935;
          --djinn-gold-dark: #a66a10;
          --djinn-crimson: #e03c52;
        }

        /* Schwebe-Animation */
        @keyframes djinnFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-9px) rotate(1.2deg); }
        }
        @keyframes djinnFloatExcited {
          0%, 100% { transform: translateY(0px) scale(1); }
          35% { transform: translateY(-16px) scale(1.03); }
          70% { transform: translateY(-5px) scale(0.99); }
        }
        @keyframes djinnFloatSad {
          0%, 100% { transform: translateY(4px) rotate(-1.5deg); }
          50% { transform: translateY(8px) rotate(-2.5deg); }
        }

        .djinn-body-group {
          transform-origin: 150px 210px;
          animation: djinnFloat 4s ease-in-out infinite;
          transition: filter 0.4s ease;
        }
        .mood-celebrating .djinn-body-group {
          animation: djinnFloatExcited 1.1s ease-in-out infinite;
        }
        .mood-happy .djinn-body-group {
          animation: djinnFloatExcited 2.2s ease-in-out infinite;
        }
        .mood-sad .djinn-body-group {
          animation: djinnFloatSad 4.5s ease-in-out infinite;
          filter: saturate(0.75) brightness(0.92);
        }

        /* Lampen-Wippen & Rauch */
        @keyframes lampRock {
          0%, 100% { transform: rotate(-1.5deg); }
          50% { transform: rotate(1.5deg); }
        }
        .djinn-lamp-group {
          transform-origin: 150px 295px;
          animation: lampRock 5s ease-in-out infinite;
        }

        @keyframes smokePulse {
          0%, 100% { transform: scaleX(1) skewX(0deg); }
          50% { transform: scaleX(1.06) skewX(2deg); }
        }
        .djinn-smoke-tail {
          transform-origin: 150px 275px;
          animation: smokePulse 3.2s ease-in-out infinite;
        }

        /* Blinzeln */
        @keyframes djinnBlink {
          0%, 94%, 100% { transform: scaleY(1); }
          97% { transform: scaleY(0.08); }
        }
        .djinn-eyes-blink {
          transform-origin: 150px 118px;
          animation: djinnBlink 4.6s infinite;
        }

        /* Arme */
        @keyframes armIdleLeft {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes armIdleRight {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-5deg); }
        }
        @keyframes armCelebrateLeft {
          0%, 100% { transform: rotate(38deg) translate(-4px, -12px); }
          50% { transform: rotate(52deg) translate(-6px, -18px); }
        }
        @keyframes armCelebrateRight {
          0%, 100% { transform: rotate(-38deg) translate(4px, -12px); }
          50% { transform: rotate(-52deg) translate(6px, -18px); }
        }
        @keyframes armThinkRight {
          0%, 100% { transform: rotate(-55deg) translate(-12px, -24px); }
          50% { transform: rotate(-60deg) translate(-12px, -26px); }
        }

        .djinn-arm-left {
          transform-origin: 108px 168px;
          animation: armIdleLeft 3.6s ease-in-out infinite;
          transition: transform 0.35s ease;
        }
        .djinn-arm-right {
          transform-origin: 192px 168px;
          animation: armIdleRight 3.6s ease-in-out infinite;
          transition: transform 0.35s ease;
        }

        .mood-celebrating .djinn-arm-left,
        .mood-happy .djinn-arm-left {
          animation: armCelebrateLeft 0.9s ease-in-out infinite;
        }
        .mood-celebrating .djinn-arm-right,
        .mood-happy .djinn-arm-right {
          animation: armCelebrateRight 0.9s ease-in-out infinite;
        }
        .mood-thinking .djinn-arm-right {
          animation: armThinkRight 2.5s ease-in-out infinite;
        }
        .mood-sad .djinn-arm-left {
          transform: rotate(-14deg) translateY(6px);
          animation: none;
        }
        .mood-sad .djinn-arm-right {
          transform: rotate(14deg) translateY(6px);
          animation: none;
        }

        /* Sprechen-Animation */
        @keyframes mouthSpeak {
          0%, 100% { transform: scaleY(0.45) scaleX(0.95); }
          50% { transform: scaleY(1.15) scaleX(1.05); }
        }
        .is-speaking .djinn-mouth-talk {
          transform-origin: 150px 136px;
          animation: mouthSpeak 0.24s ease-in-out infinite;
        }

        /* Funkelnde Sterne */
        @keyframes sparkleTwinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.7) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.15) rotate(25deg); }
        }
        .djinn-sparkle-1 { transform-origin: 68px 86px; animation: sparkleTwinkle 2.6s ease-in-out infinite; }
        .djinn-sparkle-2 { transform-origin: 234px 96px; animation: sparkleTwinkle 3.1s ease-in-out 0.8s infinite; }
        .djinn-sparkle-3 { transform-origin: 226px 195px; animation: sparkleTwinkle 2.8s ease-in-out 1.4s infinite; }
        .djinn-sparkle-4 { transform-origin: 76px 185px; animation: sparkleTwinkle 3.4s ease-in-out 0.4s infinite; }

        /* Denkblase */
        @keyframes thinkPulse {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.92; }
          50% { transform: translateY(-5px) scale(1.08); opacity: 1; }
        }
        .djinn-think-orb {
          transform-origin: 222px 66px;
          animation: thinkPulse 2s ease-in-out infinite;
        }
      `}</style>

      <svg
        viewBox="0 0 300 345"
        width="100%"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <radialGradient id={`aura-${uid}`} cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor={mood === 'sad' ? '#4a7ba6' : '#38d9ff'} stopOpacity="0.32" />
            <stop offset="60%" stopColor="#1b6ca8" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#09152b" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`skin-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#8efaff" />
            <stop offset="45%" stopColor="#32bce8" />
            <stop offset="100%" stopColor="#145c9e" />
          </linearGradient>

          <linearGradient id={`smoke-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#26a9de" />
            <stop offset="55%" stopColor="#6ceeff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
          </linearGradient>

          <linearGradient id={`gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff0a6" />
            <stop offset="40%" stopColor="#f7be38" />
            <stop offset="85%" stopColor="#c47e14" />
            <stop offset="100%" stopColor="#8c5308" />
          </linearGradient>

          <linearGradient id={`vest-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#352063" />
            <stop offset="100%" stopColor="#180e36" />
          </linearGradient>

          <radialGradient id={`ruby-${uid}`} cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ff94a8" />
            <stop offset="45%" stopColor="#e6294b" />
            <stop offset="100%" stopColor="#7a0920" />
          </radialGradient>

          <filter id={`glow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Hintergrund-Aura */}
        <circle cx="150" cy="160" r="135" fill={`url(#aura-${uid})`} />

        {/* Bodenschatten */}
        <ellipse cx="150" cy="326" rx="58" ry="9" fill="#040914" opacity="0.55" />

        {/* Schwebende Sterne */}
        <g fill="#ffe484" filter={`url(#glow-${uid})`}>
          <path className="djinn-sparkle-1" d="M68 78 L70.5 83.5 L76 86 L70.5 88.5 L68 94 L65.5 88.5 L60 86 L65.5 83.5 Z" />
          <path className="djinn-sparkle-2" d="M234 86 L237 93 L244 96 L237 99 L234 106 L231 99 L224 96 L231 93 Z" />
          <path className="djinn-sparkle-3" d="M226 188 L228 193 L233 195 L228 197 L226 202 L224 197 L219 195 L224 193 Z" />
          <path className="djinn-sparkle-4" d="M76 179 L78 183 L82 185 L78 187 L76 191 L74 187 L70 185 L74 183 Z" />
        </g>

        {/* Denkblase im Thinking-Modus */}
        {mood === 'thinking' && (
          <g className="djinn-think-orb">
            <circle cx="204" cy="96" r="4.5" fill="#7ef9ff" opacity="0.7" />
            <circle cx="213" cy="84" r="6.5" fill="#7ef9ff" opacity="0.85" />
            <circle cx="228" cy="64" r="18" fill="#13294b" stroke={`url(#gold-${uid})`} strokeWidth="2.5" />
            <text
              x="228"
              y="71"
              textAnchor="middle"
              fill="#ffe787"
              fontSize="20"
              fontWeight="800"
              fontFamily="Georgia, serif"
            >
              ?
            </text>
          </g>
        )}

        {/* Konfetti-Sterne im Celebrating-Modus */}
        {mood === 'celebrating' && (
          <g filter={`url(#glow-${uid})`}>
            <circle cx="84" cy="54" r="4" fill="#ff6b8b" />
            <circle cx="216" cy="50" r="4.5" fill="#7ef9ff" />
            <circle cx="56" cy="124" r="3.5" fill="#ffe787" />
            <circle cx="246" cy="130" r="4" fill="#a78bfa" />
            <path d="M150 20 L153 28 L161 31 L153 34 L150 42 L147 34 L139 31 L147 28 Z" fill="#ffe787" />
          </g>
        )}

        {/* ==================== HAUPTFIGUR (DJINN) ==================== */}
        <g className="djinn-body-group">
          {/* Magischer Rauchschweif aus der Lampe */}
          <g className="djinn-smoke-tail">
            <path
              d="M124 205 C116 236, 174 246, 162 272 C156 284, 146 286, 148 292 C154 290, 174 278, 178 260 C183 238, 166 222, 176 205 Z"
              fill={`url(#smoke-${uid})`}
            />
            <path
              d="M134 212 C130 232, 164 244, 155 270"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>

          {/* Linker Arm */}
          <g className="djinn-arm-left">
            <path
              d="M112 162 C88 164, 74 182, 82 200 C87 210, 99 208, 102 199 C104 191, 108 183, 118 180 Z"
              fill={`url(#skin-${uid})`}
            />
            <rect
              x="76"
              y="191"
              width="18"
              height="8"
              rx="4"
              transform="rotate(-22 85 195)"
              fill={`url(#gold-${uid})`}
            />
            <circle cx="81" cy="202" r="8.5" fill={`url(#skin-${uid})`} />
          </g>

          {/* Rechter Arm */}
          <g className="djinn-arm-right">
            <path
              d="M188 162 C212 164, 226 182, 218 200 C213 210, 201 208, 198 199 C196 191, 192 183, 182 180 Z"
              fill={`url(#skin-${uid})`}
            />
            <rect
              x="206"
              y="191"
              width="18"
              height="8"
              rx="4"
              transform="rotate(22 215 195)"
              fill={`url(#gold-${uid})`}
            />
            <circle cx="219" cy="202" r="8.5" fill={`url(#skin-${uid})`} />
          </g>

          {/* Oberkörper & Weste */}
          <path
            d="M110 156 C106 182, 116 206, 132 212 L168 212 C184 206, 194 182, 190 156 C178 148, 122 148, 110 156 Z"
            fill={`url(#skin-${uid})`}
          />
          <path
            d="M113 156 C109 176, 115 194, 127 202 L144 202 L140 154 Z"
            fill={`url(#vest-${uid})`}
            stroke={`url(#gold-${uid})`}
            strokeWidth="2.2"
          />
          <path
            d="M187 156 C191 176, 185 194, 173 202 L156 202 L160 154 Z"
            fill={`url(#vest-${uid})`}
            stroke={`url(#gold-${uid})`}
            strokeWidth="2.2"
          />

          {/* Goldene Schärpe */}
          <path
            d="M122 199 Q150 207 178 199 L173 213 Q150 220 127 213 Z"
            fill={`url(#gold-${uid})`}
          />
          <circle cx="150" cy="208" r="5" fill={`url(#ruby-${uid})`} stroke="#fff3b8" strokeWidth="1.2" />

          {/* Ohren & Ohrringe */}
          <path d="M106 112 C96 106, 94 124, 107 128 Z" fill={`url(#skin-${uid})`} />
          <path d="M194 112 C204 106, 206 124, 193 128 Z" fill={`url(#skin-${uid})`} />
          <circle cx="101" cy="131" r="6" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="2.6" />
          <circle cx="199" cy="131" r="6" fill="none" stroke={`url(#gold-${uid})`} strokeWidth="2.6" />

          {/* Kopf */}
          <rect x="106" y="78" width="88" height="74" rx="37" fill={`url(#skin-${uid})`} />
          <ellipse cx="134" cy="96" rx="18" ry="8" fill="#ffffff" opacity="0.22" />

          {/* Wangenröte */}
          {mood !== 'sad' && (
            <>
              <ellipse cx="122" cy="127" rx="7" ry="4" fill="#ff7eb3" opacity="0.32" />
              <ellipse cx="178" cy="127" rx="7" ry="4" fill="#ff7eb3" opacity="0.32" />
            </>
          )}

          {/* Augenbrauen je nach Mood */}
          {mood === 'thinking' ? (
            <>
              <path d="M120 104 Q131 101 139 105" fill="none" stroke="#0c3b6e" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M161 101 Q171 93 181 99" fill="none" stroke="#0c3b6e" strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : mood === 'sad' ? (
            <>
              <path d="M120 106 Q130 100 139 102" fill="none" stroke="#0c3b6e" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M161 102 Q170 100 180 106" fill="none" stroke="#0c3b6e" strokeWidth="3.2" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M120 103 Q130 96 139 102" fill="none" stroke="#0c3b6e" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M161 102 Q170 96 180 103" fill="none" stroke="#0c3b6e" strokeWidth="3.2" strokeLinecap="round" />
            </>
          )}

          {/* Augen */}
          <g className="djinn-eyes-blink">
            {mood === 'happy' || mood === 'celebrating' ? (
              <>
                <path d="M121 118 Q130 108 139 118" fill="none" stroke="#092347" strokeWidth="3.8" strokeLinecap="round" />
                <path d="M161 118 Q170 108 179 118" fill="none" stroke="#092347" strokeWidth="3.8" strokeLinecap="round" />
              </>
            ) : (
              <>
                <ellipse cx="130" cy="116" rx="7.5" ry="8.5" fill="#081d3d" />
                <ellipse cx="170" cy="116" rx="7.5" ry="8.5" fill="#081d3d" />
                <circle
                  cx={mood === 'thinking' ? 132.5 : 127.5}
                  cy={mood === 'thinking' ? 112.5 : 113}
                  r="2.8"
                  fill="#ffffff"
                />
                <circle
                  cx={mood === 'thinking' ? 172.5 : 167.5}
                  cy={mood === 'thinking' ? 112.5 : 113}
                  r="2.8"
                  fill="#ffffff"
                />
                <circle cx="132" cy="119" r="1.2" fill="#7ef9ff" />
                <circle cx="172" cy="119" r="1.2" fill="#7ef9ff" />
              </>
            )}
          </g>

          {/* Nase */}
          <path d="M148 119 Q152 124 147 126" fill="none" stroke="#135c9c" strokeWidth="2.3" strokeLinecap="round" />

          {/* Mund & Sprech-Animation */}
          {speaking ? (
            <g className="djinn-mouth-talk">
              <ellipse cx="150" cy="136" rx="9" ry="7.5" fill="#0a254d" />
              <path d="M143 139 Q150 135 157 139 Q150 144 143 139 Z" fill="#ff6b8b" />
            </g>
          ) : mood === 'celebrating' ? (
            <g>
              <path d="M137 132 Q150 148 163 132 Z" fill="#0a254d" />
              <path d="M142 139 Q150 135 158 139 Q150 144 142 139 Z" fill="#ff6b8b" />
            </g>
          ) : mood === 'happy' ? (
            <path d="M138 133 Q150 144 162 133" fill="none" stroke="#0a254d" strokeWidth="3.4" strokeLinecap="round" />
          ) : mood === 'thinking' ? (
            <path d="M143 136 Q151 134 157 138" fill="none" stroke="#0a254d" strokeWidth="3.2" strokeLinecap="round" />
          ) : mood === 'sad' ? (
            <path d="M140 140 Q150 132 160 140" fill="none" stroke="#0a254d" strokeWidth="3.2" strokeLinecap="round" />
          ) : (
            <path d="M140 134 Q150 141 160 134" fill="none" stroke="#0a254d" strokeWidth="3.2" strokeLinecap="round" />
          )}

          {/* Kleiner Djinn-Spitzbart */}
          <path d="M146 147 Q150 156 154 147 Q150 149 146 147 Z" fill="#0d3c6e" />

          {/* Turban + Feder + Rubin */}
          <g>
            <path
              d="M148 54 C143 34, 159 24, 165 36 C169 44, 157 52, 152 56 Z"
              fill="#fff7d6"
              stroke={`url(#gold-${uid})`}
              strokeWidth="1.5"
            />
            <path
              d="M104 86 C98 62, 126 48, 150 52 C174 48, 202 62, 196 86 C182 80, 118 80, 104 86 Z"
              fill="#f7f4eb"
              stroke="#d9cfb8"
              strokeWidth="1.5"
            />
            <path
              d="M112 83 C124 66, 146 60, 166 64"
              fill="none"
              stroke={`url(#gold-${uid})`}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M188 83 C176 66, 154 60, 134 64"
              fill="none"
              stroke={`url(#gold-${uid})`}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <ellipse cx="150" cy="74" rx="10" ry="12" fill={`url(#gold-${uid})`} />
            <ellipse
              cx="150"
              cy="74"
              rx="6.5"
              ry="8"
              fill={`url(#ruby-${uid})`}
              filter={`url(#glow-${uid})`}
            />
            <circle cx="148" cy="71" r="2" fill="#ffffff" opacity="0.85" />
          </g>
        </g>

        {/* ==================== GOLDENE WUNDERLAMPE ==================== */}
        <g className="djinn-lamp-group">
          <path
            d="M108 318 L192 318 L184 309 L116 309 Z"
            fill={`url(#gold-${uid})`}
          />
          <rect x="136" y="303" width="28" height="7" rx="3" fill={`url(#gold-${uid})`} />
          <path
            d="M104 288 C100 301, 122 306, 150 306 C178 306, 200 301, 196 288 C184 282, 116 282, 104 288 Z"
            fill={`url(#gold-${uid})`}
          />
          <path
            d="M105 291 Q150 299 195 291"
            fill="none"
            stroke="#fff3b0"
            strokeWidth="2"
            opacity="0.8"
          />
          <path
            d="M188 287 C210 282, 224 270, 232 263 C224 277, 212 293, 192 296 Z"
            fill={`url(#gold-${uid})`}
          />
          <path
            d="M110 287 C88 282, 84 266, 98 265 C107 266, 106 277, 106 285"
            fill="none"
            stroke={`url(#gold-${uid})`}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <ellipse cx="150" cy="285" rx="22" ry="5" fill={`url(#gold-${uid})`} />
          <circle cx="150" cy="279" r="5.5" fill={`url(#gold-${uid})`} />
        </g>
      </svg>
    </div>
  );
}

export default Djinn;