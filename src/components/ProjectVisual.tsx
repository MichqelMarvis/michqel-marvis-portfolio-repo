import { ProjectItem } from '../types/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export default function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  if (project.screenshots.length > 0) {
    const cover = project.screenshots[0];
    return (
      <div
        className={`relative w-full aspect-[16/10] bg-[#141816] overflow-hidden border border-[#F2EFE8]/10 ${className}`}
      >
        <img
          src={cover.src}
          alt={cover.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain bg-[#0E1110] p-2 transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[16/10] bg-[#121714] border border-[#F2EFE8]/10 overflow-hidden flex items-center justify-center ${className}`}
    >
      {project.visualKey === 'pushnest' && (
        <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="PushNest system architecture schematic">
          <defs>
            <linearGradient id="pnGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1A241E" />
              <stop offset="100%" stopColor="#0E1210" />
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill="url(#pnGrad)" />
          <g stroke="#F2EFE8" strokeOpacity="0.06" strokeWidth="1">
            <line x1="0" y1="75" x2="480" y2="75" />
            <line x1="0" y1="150" x2="480" y2="150" />
            <line x1="0" y1="225" x2="480" y2="225" />
            <line x1="120" y1="0" x2="120" y2="300" />
            <line x1="240" y1="0" x2="240" y2="300" />
            <line x1="360" y1="0" x2="360" y2="300" />
          </g>
          {/* Three-node architecture schematic */}
          <rect x="44" y="102" width="108" height="96" rx="4" fill="#171E1A" stroke="#84C09C" strokeOpacity="0.55" />
          <text x="98" y="142" textAnchor="middle" fill="#84C09C" fontSize="10" fontFamily="JetBrains Mono, monospace">CLIENT</text>
          <text x="98" y="160" textAnchor="middle" fill="#F2EFE8" fontSize="12" fontFamily="DM Sans, sans-serif">Kotlin Android</text>
          <text x="98" y="176" textAnchor="middle" fill="#9EA59F" fontSize="9.5" fontFamily="DM Sans, sans-serif">SwiftUI planned</text>

          <line x1="152" y1="150" x2="186" y2="150" stroke="#84C09C" strokeWidth="1.5" strokeDasharray="4 3" />

          <rect x="186" y="84" width="108" height="132" rx="4" fill="#1A221E" stroke="#F2EFE8" strokeOpacity="0.35" />
          <text x="240" y="128" textAnchor="middle" fill="#84C09C" fontSize="10" fontFamily="JetBrains Mono, monospace">API LAYER</text>
          <text x="240" y="148" textAnchor="middle" fill="#F2EFE8" fontSize="12" fontFamily="DM Sans, sans-serif">Node + Express</text>
          <text x="240" y="166" textAnchor="middle" fill="#9EA59F" fontSize="9.5" fontFamily="DM Sans, sans-serif">Hosted on Railway</text>
          <text x="240" y="182" textAnchor="middle" fill="#9EA59F" fontSize="9.5" fontFamily="DM Sans, sans-serif">Verify workflows</text>

          <line x1="294" y1="126" x2="328" y2="126" stroke="#84C09C" strokeWidth="1.5" />
          <line x1="294" y1="176" x2="328" y2="176" stroke="#F2EFE8" strokeOpacity="0.4" strokeWidth="1.5" />

          <rect x="328" y="92" width="108" height="58" rx="4" fill="#171E1A" stroke="#F2EFE8" strokeOpacity="0.22" />
          <text x="382" y="118" textAnchor="middle" fill="#F2EFE8" fontSize="11.5" fontFamily="DM Sans, sans-serif">Firebase Auth</text>
          <text x="382" y="135" textAnchor="middle" fill="#9EA59F" fontSize="9.5" fontFamily="DM Sans, sans-serif">+ Cloud Firestore</text>

          <rect x="328" y="158" width="108" height="58" rx="4" fill="#171E1A" stroke="#84C09C" strokeOpacity="0.42" />
          <text x="382" y="184" textAnchor="middle" fill="#F2EFE8" fontSize="11.5" fontFamily="DM Sans, sans-serif">NOWPayments</text>
          <text x="382" y="201" textAnchor="middle" fill="#9EA59F" fontSize="9.5" fontFamily="DM Sans, sans-serif">Subscription check</text>

          <text x="240" y="264" textAnchor="middle" fill="#8C938D" fontSize="10" fontFamily="JetBrains Mono, monospace">
            ARCHITECTURE OVERVIEW · NOT A LIVE SCREENSHOT
          </text>
        </svg>
      )}

      {project.visualKey === 'nexora' && (
        <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="NEXORA Agent Studio foundation architecture diagram">
          <rect width="480" height="300" fill="#111614" />
          <circle cx="240" cy="140" r="88" stroke="#84C09C" strokeOpacity="0.2" fill="none" />
          <circle cx="240" cy="140" r="56" stroke="#F2EFE8" strokeOpacity="0.16" strokeDasharray="4 5" fill="none" />
          <polygon points="240,86 286,113 286,167 240,194 194,167 194,113" fill="#18211C" stroke="#84C09C" strokeWidth="1.5" />
          <text x="240" y="137" textAnchor="middle" fill="#F2EFE8" fontSize="12" fontWeight="600" fontFamily="Bricolage Grotesque, sans-serif">NEXORA</text>
          <text x="240" y="154" textAnchor="middle" fill="#84C09C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">CORE STUDIO</text>

          {[
            { x: 100, y: 78, t: 'Provider Config' },
            { x: 380, y: 78, t: 'Runtime Key Guard' },
            { x: 100, y: 202, t: 'Agent Memory' },
            { x: 380, y: 202, t: 'Firestore Logs' },
          ].map((node) => (
            <g key={node.t}>
              <line x1={node.x < 240 ? node.x + 52 : node.x - 52} y1={node.y} x2={node.x < 240 ? 194 : 286} y2={node.y < 140 ? 116 : 164} stroke="#84C09C" strokeOpacity="0.35" />
              <rect x={node.x - 58} y={node.y - 18} width="116" height="36" rx="3" fill="#171D1A" stroke="#F2EFE8" strokeOpacity="0.2" />
              <text x={node.x} y={node.y + 4} textAnchor="middle" fill="#E6E2DA" fontSize="10.5" fontFamily="DM Sans, sans-serif">{node.t}</text>
            </g>
          ))}
          <text x="240" y="266" textAnchor="middle" fill="#8C938D" fontSize="10" fontFamily="JetBrains Mono, monospace">
            FOUNDATION SCHEMATIC · INFERENCE PIPELINE IN PROGRESS
          </text>
        </svg>
      )}

      {project.visualKey === 'one-pound' && (
        <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="ONE POUND AGENT website audit concept diagram">
          <rect width="480" height="300" fill="#121614" />
          <rect x="76" y="54" width="328" height="176" rx="4" fill="#171C19" stroke="#F2EFE8" strokeOpacity="0.18" />
          <line x1="76" y1="86" x2="404" y2="86" stroke="#F2EFE8" strokeOpacity="0.14" />
          <circle cx="96" cy="70" r="3.5" fill="#84C09C" fillOpacity="0.7" />
          <circle cx="110" cy="70" r="3.5" fill="#F2EFE8" fillOpacity="0.25" />
          <circle cx="124" cy="70" r="3.5" fill="#F2EFE8" fillOpacity="0.25" />
          <text x="240" y="74" textAnchor="middle" fill="#9EA59F" fontSize="9.5" fontFamily="JetBrains Mono, monospace">USER JOURNEY AUDIT CONCEPT</text>

          <rect x="102" y="108" width="122" height="20" rx="2" fill="#232B26" />
          <rect x="102" y="140" width="196" height="10" rx="2" fill="#232B26" />
          <rect x="102" y="160" width="160" height="10" rx="2" fill="#232B26" />
          <rect x="102" y="186" width="84" height="22" rx="2" fill="#84C09C" fillOpacity="0.22" stroke="#84C09C" strokeOpacity="0.6" />

          <path d="M 326 112 L 376 112 M 326 138 L 368 138 M 326 164 L 378 164 M 326 190 L 358 190" stroke="#84C09C" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.75" />
          <rect x="312" y="98" width="76" height="110" rx="2" fill="none" stroke="#84C09C" strokeOpacity="0.3" strokeDasharray="3 3" />

          <text x="240" y="266" textAnchor="middle" fill="#8C938D" fontSize="10" fontFamily="JetBrains Mono, monospace">
            EARLY-STAGE CONCEPT · AUDIT &amp; REPORT WORKFLOW
          </text>
        </svg>
      )}

      {project.visualKey === 'earth-atlas' && (
        <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="Earth Atlas geometric globe wireframe">
          <rect width="480" height="300" fill="#101513" />
          <g transform="translate(240, 138)">
            <circle r="86" fill="#141C18" stroke="#84C09C" strokeOpacity="0.55" strokeWidth="1.2" />
            <ellipse rx="36" ry="86" fill="none" stroke="#F2EFE8" strokeOpacity="0.2" />
            <ellipse rx="68" ry="86" fill="none" stroke="#F2EFE8" strokeOpacity="0.14" />
            <line x1="-86" y1="0" x2="86" y2="0" stroke="#84C09C" strokeOpacity="0.3" />
            <ellipse cy="-38" rx="76" ry="18" fill="none" stroke="#F2EFE8" strokeOpacity="0.18" />
            <ellipse cy="38" rx="76" ry="18" fill="none" stroke="#F2EFE8" strokeOpacity="0.18" />
            <circle cx="30" cy="-24" r="3.5" fill="#84C09C" />
            <circle cx="-42" cy="18" r="3" fill="#E8E4DA" />
            <circle cx="14" cy="40" r="2.5" fill="#84C09C" fillOpacity="0.7" />
          </g>
          <text x="240" y="266" textAnchor="middle" fill="#8C938D" fontSize="10" fontFamily="JetBrains Mono, monospace">
            EXPLORATORY WEB STUDY · EDITORIAL &amp; SPATIAL
          </text>
        </svg>
      )}

      {project.visualKey === 'godot-game' && (
        <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="Godot 2D pixel-art social-deduction grid motif">
          <rect width="480" height="300" fill="#111513" />
          <g transform="translate(132, 60)">
            {/* Subtle pixel-grid tile room motif */}
            <rect x="0" y="0" width="216" height="156" fill="#18201C" stroke="#F2EFE8" strokeOpacity="0.2" />
            {[0, 36, 72, 108, 144, 180].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="156" stroke="#F2EFE8" strokeOpacity="0.06" />
            ))}
            {[0, 39, 78, 117].map((y) => (
              <line key={y} x1="0" y1={y} x2="216" y2={y} stroke="#F2EFE8" strokeOpacity="0.06" />
            ))}
            {/* Pixel character blocks */}
            <rect x="44" y="52" width="20" height="20" fill="#84C09C" />
            <rect x="48" y="42" width="12" height="10" fill="#DCE9E0" />
            <rect x="116" y="88" width="20" height="20" fill="#D5CFC1" />
            <rect x="120" y="78" width="12" height="10" fill="#F2EFE8" />
            <rect x="158" y="40" width="20" height="20" fill="#4E6E5D" />
            <rect x="162" y="30" width="12" height="10" fill="#9BBBA8" />
            <line x1="64" y1="62" x2="116" y2="98" stroke="#84C09C" strokeDasharray="3 4" strokeOpacity="0.55" />
          </g>
          <text x="240" y="266" textAnchor="middle" fill="#8C938D" fontSize="10" fontFamily="JetBrains Mono, monospace">
            GODOT 2D PIXEL-ART CONCEPT · SOCIAL DEDUCTION
          </text>
        </svg>
      )}

      {project.visualKey === 'pushnest-ios' && (
        <svg viewBox="0 0 480 300" className="w-full h-full" role="img" aria-label="PushNest iOS SwiftUI wireframe frame">
          <rect width="480" height="300" fill="#121614" />
          <g transform="translate(184, 38)">
            <rect width="112" height="196" rx="18" fill="#181F1B" stroke="#D8D4C9" strokeOpacity="0.55" strokeWidth="1.5" />
            <rect x="38" y="9" width="36" height="8" rx="4" fill="#0B0D0C" />
            <rect x="14" y="32" width="84" height="28" rx="4" fill="#232D27" />
            <rect x="14" y="72" width="84" height="52" rx="4" fill="#1F2923" stroke="#84C09C" strokeOpacity="0.45" />
            <text x="56" y="96" textAnchor="middle" fill="#84C09C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SwiftUI</text>
            <text x="56" y="110" textAnchor="middle" fill="#F2EFE8" fontSize="8.5" fontFamily="DM Sans, sans-serif">iOS 17+</text>
            <rect x="14" y="136" width="84" height="12" rx="2" fill="#26302A" />
            <rect x="14" y="156" width="60" height="12" rx="2" fill="#26302A" />
            <rect x="34" y="182" width="44" height="3.5" rx="2" fill="#F2EFE8" fillOpacity="0.3" />
          </g>
          <text x="240" y="266" textAnchor="middle" fill="#8C938D" fontSize="10" fontFamily="JetBrains Mono, monospace">
            NATIVE SWIFTUI CLIENT · IN DEVELOPMENT
          </text>
        </svg>
      )}
    </div>
  );
}
