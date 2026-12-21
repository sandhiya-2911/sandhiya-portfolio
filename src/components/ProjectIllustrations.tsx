import type { ProjectItem } from '../data/portfolioData';

interface ProjectIllustrationProps {
  projectId: ProjectItem['id'];
}

export function ProjectIllustration({ projectId }: ProjectIllustrationProps) {
  if (projectId === 'phishing-detection') {
    return (
      <div
        aria-hidden="true"
        className="relative w-full aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#071126] via-[#0b1834] to-[#131434] border-b border-slate-800/70 flex items-center justify-center p-6"
      >
        <div className="absolute -top-12 -right-10 w-44 h-44 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute -bottom-12 -left-10 w-44 h-44 rounded-full bg-violet-500/15 blur-3xl" />

        <svg
          viewBox="0 0 420 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full max-w-[400px]"
        >
          {/* App frame */}
          <rect
            x="16"
            y="14"
            width="388"
            height="192"
            rx="12"
            fill="#0a1329"
            stroke="#1e355c"
            strokeWidth="1.2"
          />
          <rect x="16" y="14" width="388" height="28" rx="12" fill="#0f1d3a" />
          <rect x="16" y="32" width="388" height="10" fill="#0f1d3a" />
          <circle cx="34" cy="28" r="3" fill="#334155" />
          <circle cx="46" cy="28" r="3" fill="#334155" />
          <circle cx="58" cy="28" r="3" fill="#334155" />
          <rect x="82" y="22" width="220" height="12" rx="4" fill="#081022" />
          <text
            x="92"
            y="31"
            fill="#7dd3fc"
            fontSize="7.5"
            fontFamily="JetBrains Mono, monospace"
          >
            url-feature-analyzer
          </text>

          {/* Left panel: URL signals */}
          <rect
            x="32"
            y="56"
            width="174"
            height="132"
            rx="8"
            fill="#0d1933"
            stroke="#1b2f52"
            strokeWidth="1"
          />
          <text
            x="46"
            y="75"
            fill="#cbd5e1"
            fontSize="8.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
          >
            URL Feature Extraction
          </text>

          {/* Input bar */}
          <rect
            x="46"
            y="84"
            width="146"
            height="20"
            rx="5"
            fill="#071024"
            stroke="#22d3ee"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <rect x="54" y="92" width="96" height="4" rx="2" fill="#38bdf8" fillOpacity="0.55" />
          <circle cx="179" cy="94" r="4" stroke="#22d3ee" strokeWidth="1.2" />

          {/* Feature signal bars (conceptual, no fake numbers) */}
          <text x="46" y="122" fill="#94a3b8" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">
            Link length
          </text>
          <rect x="116" y="116" width="76" height="5" rx="2.5" fill="#17284a" />
          <rect x="116" y="116" width="46" height="5" rx="2.5" fill="url(#phishGrad1)" />

          <text x="46" y="139" fill="#94a3b8" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">
            Subdomains
          </text>
          <rect x="116" y="133" width="76" height="5" rx="2.5" fill="#17284a" />
          <rect x="116" y="133" width="32" height="5" rx="2.5" fill="url(#phishGrad1)" />

          <text x="46" y="156" fill="#94a3b8" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">
            Keywords
          </text>
          <rect x="116" y="150" width="76" height="5" rx="2.5" fill="#17284a" />
          <rect x="116" y="150" width="58" height="5" rx="2.5" fill="url(#phishGrad2)" />

          <text x="46" y="173" fill="#94a3b8" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">
            Symbols &amp; digits
          </text>
          <rect x="116" y="167" width="76" height="5" rx="2.5" fill="#17284a" />
          <rect x="116" y="167" width="40" height="5" rx="2.5" fill="url(#phishGrad1)" />

          {/* Right panel: Logistic regression curve + matrix */}
          <rect
            x="220"
            y="56"
            width="168"
            height="68"
            rx="8"
            fill="#0d1933"
            stroke="#1b2f52"
            strokeWidth="1"
          />
          <text
            x="234"
            y="74"
            fill="#cbd5e1"
            fontSize="8.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
          >
            Logistic Regression
          </text>
          <line x1="234" y1="110" x2="372" y2="110" stroke="#1e355c" strokeWidth="1" />
          <line x1="234" y1="95" x2="372" y2="95" stroke="#1e355c" strokeWidth="0.8" strokeDasharray="3 3" />
          <path
            d="M236 109 C268 109, 286 108, 303 94 C320 80, 338 80, 370 80"
            stroke="url(#phishGrad1)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="303" cy="94" r="3.5" fill="#22d3ee" />

          {/* Confusion matrix schematic */}
          <rect
            x="220"
            y="134"
            width="168"
            height="54"
            rx="8"
            fill="#0d1933"
            stroke="#1b2f52"
            strokeWidth="1"
          />
          <text
            x="234"
            y="151"
            fill="#cbd5e1"
            fontSize="8"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="600"
          >
            Confusion Matrix
          </text>
          <rect x="234" y="159" width="30" height="19" rx="3" fill="#0ea5e9" fillOpacity="0.32" stroke="#38bdf8" strokeOpacity="0.4" />
          <rect x="268" y="159" width="30" height="19" rx="3" fill="#1e293b" />
          <rect x="302" y="159" width="30" height="19" rx="3" fill="#1e293b" />
          <rect x="336" y="159" width="30" height="19" rx="3" fill="#8b5cf6" fillOpacity="0.35" stroke="#a78bfa" strokeOpacity="0.4" />
          <text x="249" y="171" fill="#e0f2fe" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">TN</text>
          <text x="283" y="171" fill="#64748b" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">FP</text>
          <text x="317" y="171" fill="#64748b" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">FN</text>
          <text x="351" y="171" fill="#ede9fe" fontSize="6.5" textAnchor="middle" fontFamily="JetBrains Mono, monospace">TP</text>

          <defs>
            <linearGradient id="phishGrad1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="phishGrad2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full aspect-[16/9] overflow-hidden bg-gradient-to-br from-[#091026] via-[#0d1730] to-[#111538] border-b border-slate-800/70 flex items-center justify-center p-6"
    >
      <div className="absolute -top-12 -left-10 w-44 h-44 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="absolute -bottom-12 -right-10 w-44 h-44 rounded-full bg-purple-500/15 blur-3xl" />

      <svg
        viewBox="0 0 420 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full max-w-[400px]"
      >
        {/* App window */}
        <rect
          x="16"
          y="14"
          width="388"
          height="192"
          rx="12"
          fill="#0a1329"
          stroke="#1e355c"
          strokeWidth="1.2"
        />
        <rect x="16" y="14" width="388" height="28" rx="12" fill="#0f1d3a" />
        <rect x="16" y="32" width="388" height="10" fill="#0f1d3a" />
        <circle cx="34" cy="28" r="3" fill="#334155" />
        <circle cx="46" cy="28" r="3" fill="#334155" />
        <circle cx="58" cy="28" r="3" fill="#334155" />
        <text
          x="82"
          y="31"
          fill="#c4b5fd"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
        >
          daily-task-planner
        </text>

        {/* Summary row */}
        <rect x="34" y="54" width="110" height="34" rx="7" fill="#0d1933" stroke="#1b2f52" />
        <text x="46" y="69" fill="#94a3b8" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">Total Tasks</text>
        <rect x="46" y="75" width="36" height="5" rx="2.5" fill="#3b82f6" />

        <rect x="155" y="54" width="110" height="34" rx="7" fill="#0d1933" stroke="#1b2f52" />
        <text x="167" y="69" fill="#94a3b8" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">Pending</text>
        <rect x="167" y="75" width="28" height="5" rx="2.5" fill="#a78bfa" />

        <rect x="276" y="54" width="110" height="34" rx="7" fill="#0d1933" stroke="#1b2f52" />
        <text x="288" y="69" fill="#94a3b8" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">Completed</text>
        <rect x="288" y="75" width="42" height="5" rx="2.5" fill="#22d3ee" />

        {/* Filter bar */}
        <rect x="34" y="99" width="42" height="14" rx="4" fill="#1e3a5f" />
        <text x="55" y="108.5" fill="#e0f2fe" fontSize="6.5" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif">All</text>
        <text x="98" y="108.5" fill="#64748b" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">Pending</text>
        <text x="142" y="108.5" fill="#64748b" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">Completed</text>
        <text x="386" y="108.5" fill="#64748b" fontSize="6.5" textAnchor="end" fontFamily="JetBrains Mono, monospace">localStorage</text>

        {/* Task rows */}
        <rect x="34" y="122" width="352" height="20" rx="5" fill="#0d1933" stroke="#1b2f52" />
        <rect x="44" y="128" width="8" height="8" rx="2" stroke="#38bdf8" strokeWidth="1.2" />
        <rect x="60" y="130" width="140" height="4" rx="2" fill="#e2e8f0" fillOpacity="0.8" />
        <text x="328" y="135" fill="#c4b5fd" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">High</text>
        <rect x="358" y="129.5" width="18" height="5" rx="2.5" fill="#8b5cf6" fillOpacity="0.65" />

        <rect x="34" y="147" width="352" height="20" rx="5" fill="#0d1933" stroke="#1b2f52" />
        <rect x="44" y="153" width="8" height="8" rx="2" fill="#22d3ee" fillOpacity="0.25" stroke="#22d3ee" strokeWidth="1.2" />
        <path d="M46 157 L47.5 158.5 L50.5 155" stroke="#67e8f9" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="60" y="155" width="118" height="4" rx="2" fill="#64748b" fillOpacity="0.7" />
        <text x="318" y="160" fill="#7dd3fc" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">Medium</text>
        <rect x="358" y="154.5" width="18" height="5" rx="2.5" fill="#22d3ee" fillOpacity="0.65" />

        <rect x="34" y="172" width="352" height="20" rx="5" fill="#0d1933" stroke="#1b2f52" />
        <rect x="44" y="178" width="8" height="8" rx="2" stroke="#60a5fa" strokeWidth="1.2" />
        <rect x="60" y="180" width="156" height="4" rx="2" fill="#cbd5e1" fillOpacity="0.7" />
        <text x="330" y="185" fill="#93c5fd" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">Low</text>
        <rect x="358" y="179.5" width="18" height="5" rx="2.5" fill="#3b82f6" fillOpacity="0.65" />
      </svg>
    </div>
  );
}
