import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[calc(100vh-4rem)] pt-28 pb-16 md:pt-32 md:pb-20 flex flex-col justify-center overflow-hidden"
    >
      {/* Subtle architectural grid backdrop */}
      <div aria-hidden="true" className="subtle-grid pointer-events-none absolute inset-0" />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typographic hierarchy */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <h1 className="font-display font-bold tracking-tight text-white leading-[1.06] text-[clamp(2.5rem,5vw,4.25rem)] mb-4">
              <span className="text-gradient">{PROFILE.name}</span>
            </h1>

            <p className="font-display text-lg sm:text-xl md:text-2xl text-slate-100 font-medium leading-snug max-w-2xl mx-auto lg:mx-0 mb-2.5">
              {PROFILE.primaryRole}
            </p>

            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {PROFILE.secondaryRoles}
            </p>
          </div>

          {/* Right Column: Prominent circular uploaded portrait with glowing blue-purple-cyan ring */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative portrait-float">
              {/* Soft outer ambient halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-violet-600/35 blur-3xl opacity-80"
              />

              {/* Rotating gradient ring border */}
              <div className="relative w-64 h-64 sm:w-76 sm:h-76 md:w-80 md:h-80 rounded-full p-[4px] shadow-[0_0_55px_-12px_rgba(34,211,238,0.45),0_0_90px_-20px_rgba(139,92,246,0.4)]">
                <div
                  aria-hidden="true"
                  className="portrait-ring-spin absolute inset-0 rounded-full"
                />

                {/* Inner dark separator hairline */}
                <div className="relative w-full h-full rounded-full p-[5px] bg-[#050914]">
                  {/* Exact circle crop eliminating the source image's outer matte without distorting face */}
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-[#1b1e23]">
                    {!imgError ? (
                      <img
                        src={PROFILE.photoPath}
                        alt="Portrait photograph of Sandhiya B"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="absolute max-w-none w-[139.54%] h-[113.57%] -left-[19.77%] -top-[9.17%] select-none pointer-events-none"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900 via-slate-900 to-violet-900 text-3xl font-display font-semibold text-cyan-200">
                        SB
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll down anchor */}
        <div className="mt-14 lg:mt-20 flex justify-center lg:justify-start">
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-slate-400 hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded px-2 py-1"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            Scroll to explore
          </a>
        </div>
      </div>

      {/* Subtle full-width editorial marquee divider */}
      <div
        aria-hidden="true"
        className="mt-14 border-y border-slate-800/60 bg-[#070d1d]/60 py-3.5 overflow-hidden select-none"
      >
        <div className="marquee-track text-xs tracking-[0.14em] text-slate-400/90 font-medium">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10 pr-10 whitespace-nowrap">
              <span>Computer Science &amp; Engineering</span>
              <span className="text-cyan-400/60">·</span>
              <span>Web Development</span>
              <span className="text-blue-400/60">·</span>
              <span>Machine Learning</span>
              <span className="text-purple-400/60">·</span>
              <span>Artificial Intelligence</span>
              <span className="text-cyan-400/60">·</span>
              <span>Cybersecurity</span>
              <span className="text-blue-400/60">·</span>
              <span>Problem Solving</span>
              <span className="text-purple-400/60">·</span>
              <span>KPR Institute of Engineering and Technology</span>
              <span className="text-cyan-400/60">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
