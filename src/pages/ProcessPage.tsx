import React, { useState } from 'react';
import { useStore, DEFAULT_PROCESS_PAGE } from '../context/StoreContext';
import { Sparkles, ArrowRight } from 'lucide-react';
import { ProcessStageItem } from '../types';

export const ProcessPage: React.FC = () => {
  const { setCurrentPage, setSelectedCategory, siteContent } = useStore();
  const [focusedStep, setFocusedStep] = useState<number | null>(null);

  const processData = siteContent?.processPage || DEFAULT_PROCESS_PAGE;
  const stages: ProcessStageItem[] =
    Array.isArray(processData.stages) && processData.stages.length > 0
      ? processData.stages
      : DEFAULT_PROCESS_PAGE.stages;

  const handleDiscoverCraft = () => {
    const el = document.getElementById('process-timeline-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreCollection = () => {
    setSelectedCategory(null);
    setCurrentPage('catalogue');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#241E1C] animate-fade-in overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full bg-[#FAF6F0] overflow-hidden">
        {/* Authentic Traditional Kutchi Dotted Sun/Mandala Watermark in Top-Left Corner */}
        <div className="absolute top-0 left-0 w-36 h-36 sm:w-56 sm:h-56 pointer-events-none opacity-25 select-none text-[#C29D59]">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="0.8">
            <circle cx="10" cy="10" r="14" strokeDasharray="1.5 1.5" />
            <circle cx="10" cy="10" r="28" />
            <circle cx="10" cy="10" r="44" strokeDasharray="2.5 2.5" />
            <circle cx="10" cy="10" r="62" />
            {Array.from({ length: 16 }).map((_, i) => (
              <circle
                key={i}
                cx={10 + 36 * Math.cos((i * 22.5 * Math.PI) / 180)}
                cy={10 + 36 * Math.sin((i * 22.5 * Math.PI) / 180)}
                r="1"
                fill="currentColor"
                stroke="none"
              />
            ))}
          </svg>
        </div>

        {/* Top-Right Corner Traditional Mandala Watermark */}
        <div className="absolute top-2 right-0 w-36 h-36 sm:w-56 sm:h-56 pointer-events-none opacity-25 select-none text-[#C29D59]">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="0.8">
            <circle cx="90" cy="10" r="14" strokeDasharray="1.5 1.5" />
            <circle cx="90" cy="10" r="28" />
            <circle cx="90" cy="10" r="44" strokeDasharray="2.5 2.5" />
            <circle cx="90" cy="10" r="62" />
            {Array.from({ length: 16 }).map((_, i) => (
              <circle
                key={i}
                cx={90 + 36 * Math.cos((i * 22.5 * Math.PI) / 180)}
                cy={10 + 36 * Math.sin((i * 22.5 * Math.PI) / 180)}
                r="1"
                fill="currentColor"
                stroke="none"
              />
            ))}
          </svg>
        </div>

        {/* DESKTOP HERO VIEW (md:): Exact Left Text + Right Curved Draped Silk Frame matching Mockup */}
        <div className="hidden md:block max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Column: Typographic Narrative */}
            <div className="col-span-5 text-left flex flex-col items-start z-10">
              <span className="text-xs font-sans font-semibold tracking-[0.26em] text-[#6E6259] uppercase block mb-2">
                {processData.heroEyebrow || 'THE JOURNEY OF'}
              </span>

              <h1 className="text-5xl lg:text-6xl font-serif text-[#241E1C] font-normal tracking-tight mb-3.5 leading-[1.12]">
                {processData.heroTitle || 'Our Process'}
              </h1>

              <div className="flex items-center gap-2.5 w-28 sm:w-32 mb-4">
                <div className="h-[1px] bg-[#9E8B7D]/70 flex-grow" />
                <div className="w-2 h-2 rotate-45 border border-[#9E8B7D] bg-transparent shrink-0" />
                <div className="h-[1px] bg-[#9E8B7D]/70 flex-grow" />
              </div>

              <p className="text-sm text-[#6E6259] leading-relaxed max-w-sm mb-6 font-normal whitespace-pre-line">
                {processData.heroDescription || 'From a simple dot to a timeless piece — explore the beautiful journey of Bandhani.'}
              </p>

              <button
                type="button"
                onClick={handleDiscoverCraft}
                className="inline-flex items-center gap-3 px-6 py-2.5 border border-[#4A3E39] hover:bg-[#4A3E39] hover:text-[#FAF6F0] text-[#241E1C] text-xs font-serif tracking-wider uppercase transition-all duration-300 cursor-pointer group shadow-2xs"
              >
                <span>{processData.heroCtaText || 'Discover the Craft'}</span>
                <span className="font-sans text-sm group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>

            {/* Right Column: Organic Curved Draped Silk Frame with Authentic Crimson Bandhani */}
            <div className="col-span-7 flex justify-end">
              <div className="relative w-full h-[320px] lg:h-[390px] overflow-hidden rounded-tl-[12rem] lg:rounded-tl-[16rem] rounded-bl-[5rem] lg:rounded-bl-[6rem] shadow-xl group border border-[#D8C7B5]/60 bg-[#FAF6F0]">
                <img
                  src={processData.heroImage || '/images/process-hero-silk.jpg'}
                  alt={processData.heroTitle || 'Rich maroon Bandhani silk'}
                  className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

          </div>
        </div>

        {/* MOBILE HERO VIEW (< md): Top Image + Centered Text (Matching Phone Mockup) */}
        <div className="md:hidden max-w-md mx-auto pt-4 pb-6 px-4 flex flex-col items-center text-center relative z-10">
          {/* Top Silk Image */}
          <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-md border border-[#E2D7C7]/70 bg-white mb-4">
            <img
              src={processData.heroImage || '/images/process-hero-silk.jpg'}
              alt={processData.heroTitle || 'Rich maroon Bandhani silk'}
              className="w-full h-full object-cover object-[center_35%]"
            />
          </div>

          {/* Eyebrow */}
          <span className="text-[10px] sm:text-xs font-sans font-semibold tracking-[0.25em] text-[#6E6259] uppercase block mb-1">
            {processData.heroEyebrow || 'THE JOURNEY OF'}
          </span>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl font-serif text-[#241E1C] font-normal tracking-tight mb-2 leading-[1.1]">
            {processData.heroTitle || 'Our Process'}
          </h1>

          {/* Diamond Center Divider */}
          <div className="flex items-center justify-center gap-2 w-24 mb-2.5">
            <div className="h-[1px] bg-[#9E8B7D]/70 flex-grow" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#9E8B7D] bg-transparent shrink-0" />
            <div className="h-[1px] bg-[#9E8B7D]/70 flex-grow" />
          </div>

          {/* Description */}
          <p className="text-[11px] sm:text-xs text-[#6E6259] leading-relaxed max-w-xs mx-auto mb-3.5 font-normal">
            {processData.heroDescription || 'From a simple dot to a timeless piece — explore the beautiful journey of Bandhani.'}
          </p>

          {/* Button */}
          <button
            type="button"
            onClick={handleDiscoverCraft}
            className="inline-flex items-center gap-2 px-4 py-1.5 border border-[#4A3E39] hover:bg-[#4A3E39] hover:text-[#FAF6F0] text-[#241E1C] text-[10px] font-serif uppercase tracking-wider transition-all duration-300 cursor-pointer group shadow-2xs"
          >
            <span>{processData.heroCtaText || 'Discover the Craft'}</span>
            <span className="font-sans text-xs group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </section>

      {/* 2. THE 5 PROCESS STAGES (2-Column Alternating Zig-Zag on ALL Screens matching Mockup) */}
      <section
        id="process-timeline-section"
        className="relative py-6 sm:py-10 lg:py-14 px-3 sm:px-6 lg:px-8 max-w-3xl sm:max-w-4xl lg:max-w-5xl mx-auto scroll-mt-6"
      >
        {/* UNIFIED CONTINUOUS CURVED DOTTED SVG PATH WITH TRAVELING GOLDEN KNOT DOT */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <svg
            className="w-full h-full"
            viewBox="0 0 1000 1500"
            fill="none"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="craftKnotGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Dotted Curved Connecting Path Flowing between all 5 stages */}
            <path
              id="craftJourneyPath"
              d="M 500,60 
                 C 540,160 460,260 500,340 
                 C 540,440 460,540 500,640 
                 C 540,740 460,840 500,940 
                 C 540,1040 470,1160 500,1260"
              stroke="#D4AF37"
              strokeWidth="1.75"
              strokeDasharray="4 6"
              strokeOpacity="0.45"
            />

            {/* Continuously Traveling Animated Golden Bandhani Knot Dot */}
            <circle r="5.5" fill="#C29D59" filter="url(#craftKnotGlow)">
              <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                <mpath href="#craftJourneyPath" />
              </animateMotion>
            </circle>

            {/* Inner ivory core of the traveling knot */}
            <circle r="2" fill="#FFFDF9">
              <animateMotion dur="8s" repeatCount="indefinite" rotate="auto">
                <mpath href="#craftJourneyPath" />
              </animateMotion>
            </circle>
          </svg>
        </div>

        {/* THE PROCESS STEPS (2-Column Alternating Rows on Both Mobile and Desktop) */}
        <div className="space-y-5 sm:space-y-8 lg:space-y-12 relative z-10">
          {stages.map((step, idx) => {
            const isHovered = focusedStep === idx;
            const isOtherHovered = focusedStep !== null && !isHovered;

            return (
              <div
                key={step.id || step.step || idx}
                onMouseEnter={() => setFocusedStep(idx)}
                onMouseLeave={() => setFocusedStep(null)}
                onClick={() => setFocusedStep(focusedStep === idx ? null : idx)}
                className={`transition-all duration-400 ease-out cursor-pointer ${
                  isHovered
                    ? 'scale-[1.02] sm:scale-105 z-30'
                    : isOtherHovered
                    ? 'opacity-55 filter blur-[0.2px] scale-[0.99]'
                    : 'opacity-100 scale-100'
                }`}
              >
                {/* 2-Column Grid: Left (5 cols) | Center Badge (2 cols) | Right (5 cols) */}
                <div className="grid grid-cols-12 gap-2 sm:gap-4 lg:gap-6 items-center">
                  
                  {/* LEFT COLUMN: Image if imageOnLeft, else Text */}
                  <div className="col-span-5">
                    {step.imageOnLeft ? (
                      /* Compact Rounded Image */
                      <div
                        className={`relative rounded-xl sm:rounded-2xl overflow-hidden bg-white border border-[#E2D7C7] transition-all duration-400 ${
                          isHovered
                            ? 'shadow-xl ring-2 ring-[#4A121A]/20 border-[#4A121A]/40'
                            : 'shadow-2xs'
                        }`}
                      >
                        <div className="aspect-[16/11] sm:aspect-[16/10] overflow-hidden">
                          <img
                            src={step.image}
                            alt={step.alt}
                            className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                              isHovered ? 'scale-108' : 'scale-100'
                            }`}
                          />
                        </div>
                      </div>
                    ) : (
                      /* Text Block (Right-aligned or Natural Left) */
                      <div className="text-right sm:text-right">
                        <h3
                          className={`text-xs sm:text-base lg:text-xl font-serif font-bold tracking-tight mb-0.5 sm:mb-1 transition-colors duration-300 ${
                            isHovered ? 'text-[#4A121A]' : 'text-[#241E1C]'
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="text-[8.5px] sm:text-xs text-[#6E6259] leading-tight sm:leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* CENTER COLUMN: Number Badge (Sitting directly on the curved dotted path) */}
                  <div className="col-span-2 flex items-center justify-center">
                    <div
                      className={`relative flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full font-serif font-bold text-[9.5px] sm:text-xs tracking-wide transition-all duration-300 shadow-sm shrink-0 ${
                        isHovered
                          ? 'bg-[#4A121A] text-white scale-125 shadow-md ring-2 ring-[#C29D59]/50'
                          : 'bg-[#4A121A] text-white hover:bg-[#380D13]'
                      }`}
                    >
                      <span>{step.step}</span>
                      {isHovered && (
                        <div className="absolute inset-0 rounded-full border border-[#C29D59] animate-ping opacity-35" />
                      )}
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Text if imageOnLeft, else Image */}
                  <div className="col-span-5">
                    {step.imageOnLeft ? (
                      /* Text Block (Left-aligned) */
                      <div className="text-left">
                        <h3
                          className={`text-xs sm:text-base lg:text-xl font-serif font-bold tracking-tight mb-0.5 sm:mb-1 transition-colors duration-300 ${
                            isHovered ? 'text-[#4A121A]' : 'text-[#241E1C]'
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="text-[8.5px] sm:text-xs text-[#6E6259] leading-tight sm:leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    ) : (
                      /* Compact Rounded Image */
                      <div
                        className={`relative rounded-xl sm:rounded-2xl overflow-hidden bg-white border border-[#E2D7C7] transition-all duration-400 ${
                          isHovered
                            ? 'shadow-xl ring-2 ring-[#4A121A]/20 border-[#4A121A]/40'
                            : 'shadow-2xs'
                        }`}
                      >
                        <div className="aspect-[16/11] sm:aspect-[16/10] overflow-hidden">
                          <img
                            src={step.image}
                            alt={step.alt}
                            className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                              isHovered ? 'scale-108' : 'scale-100'
                            }`}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. CRAFT FOOTER BANNER: "A Craft Rooted in Tradition" (Exact Match) */}
      <footer className="relative bg-[#242A1D] text-[#F5EFE6] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden select-none border-t border-[#3A4030]">
        
        {/* Top-Left Corner Golden Mandala Motif */}
        <div className="absolute top-2 left-2 sm:top-4 sm:left-6 pointer-events-none opacity-70">
          <svg viewBox="0 0 100 100" className="w-14 h-14 sm:w-20 sm:h-20 text-[#8C7D54] stroke-current fill-none" strokeWidth="0.8">
            <circle cx="50" cy="50" r="8" />
            <circle cx="50" cy="50" r="18" strokeDasharray="2 2" />
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="44" strokeDasharray="3 3" />
            {Array.from({ length: 12 }).map((_, i) => (
              <circle
                key={i}
                cx={50 + 24 * Math.cos((i * 30 * Math.PI) / 180)}
                cy={50 + 24 * Math.sin((i * 30 * Math.PI) / 180)}
                r="1.2"
                fill="currentColor"
                stroke="none"
              />
            ))}
          </svg>
        </div>

        {/* Top-Right Corner Golden Mandala Motif */}
        <div className="absolute top-2 right-2 sm:top-4 sm:right-6 pointer-events-none opacity-70">
          <svg viewBox="0 0 100 100" className="w-14 h-14 sm:w-20 sm:h-20 text-[#8C7D54] stroke-current fill-none" strokeWidth="0.8">
            <circle cx="50" cy="50" r="8" />
            <circle cx="50" cy="50" r="18" strokeDasharray="2 2" />
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="44" strokeDasharray="3 3" />
            {Array.from({ length: 12 }).map((_, i) => (
              <circle
                key={i}
                cx={50 + 24 * Math.cos((i * 30 * Math.PI) / 180)}
                cy={50 + 24 * Math.sin((i * 30 * Math.PI) / 180)}
                r="1.2"
                fill="currentColor"
                stroke="none"
              />
            ))}
          </svg>
        </div>

        {/* Bottom Horizon Line with Camel & Kutchi Bhunga Huts Line-Art */}
        <div className="absolute inset-x-0 bottom-0 pointer-events-none opacity-80 h-14 sm:h-18">
          <svg
            viewBox="0 0 1200 80"
            className="w-full h-full text-[#8C7D54] stroke-current fill-none"
            preserveAspectRatio="none"
            strokeWidth="1.2"
          >
            {/* Dune Ground Line */}
            <path d="M 0,65 Q 250,58 550,65 T 1200,62" />

            {/* Left: Walking Camel Line Art */}
            <g transform="translate(100, 22) scale(0.65)" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 45,5 Q 40,8 35,6 Q 30,12 33,25 Q 36,35 48,36" />
              <path d="M 48,36 Q 58,20 72,22 Q 80,35 88,38" />
              <path d="M 88,38 Q 92,45 90,52" />
              <path d="M 48,36 Q 55,48 78,46 L 88,38" />
              <path d="M 50,46 L 47,66" />
              <path d="M 54,46 L 56,66" />
              <path d="M 82,44 L 80,66" />
              <path d="M 86,42 L 89,66" />
            </g>

            {/* Right: Kutchi Thatched Bhunga Huts & Acacia Tree */}
            <g transform="translate(890, 16) scale(0.7)" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 20,68 L 20,45 Q 10,38 8,28 Q 18,22 20,38 Q 24,25 32,32 Q 26,42 20,45" />
              <circle cx="14" cy="28" r="4" strokeDasharray="1 1" />
              <circle cx="28" cy="28" r="5" strokeDasharray="1 1" />
              <path d="M 55,30 L 75,10 L 95,30 Z" />
              <path d="M 75,10 L 75,6" />
              <path d="M 58,30 L 58,68 L 92,68 L 92,30" />
              <path d="M 70,68 L 70,52 L 80,52 L 80,68" />
              <line x1="60" y1="36" x2="90" y2="36" strokeDasharray="2 2" />
              <path d="M 100,38 L 115,20 L 130,38 Z" />
              <path d="M 115,20 L 115,16" />
              <path d="M 102,38 L 102,68 L 128,68 L 128,38" />
              <path d="M 111,68 L 111,55 L 119,55 L 119,68" />
              <path d="M 155,68 L 155,42 Q 142,32 140,20 Q 155,18 155,35 Q 165,18 175,25 Q 168,36 155,42" />
              <circle cx="145" cy="22" r="5" strokeDasharray="1 1" />
              <circle cx="170" cy="22" r="6" strokeDasharray="1 1" />
            </g>
          </svg>
        </div>

        {/* Center Content */}
        <div className="max-w-xl mx-auto text-center relative z-10 flex flex-col items-center">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif text-[#F5EFE6] font-normal tracking-wide mb-1">
            {processData.bannerTitle || 'A Craft Rooted in Tradition'}
          </h2>

          <p className="font-serif italic text-[11px] sm:text-xs text-[#C29D59] font-normal mb-3.5">
            {processData.bannerSubtitle || 'Handmade with love, for you.'}
          </p>

          <button
            type="button"
            onClick={handleExploreCollection}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 border border-[#8C7D54] hover:bg-[#8C7D54] hover:text-[#242A1D] text-[#D8C7B5] text-[9.5px] sm:text-[11px] font-serif uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer group shadow-xs"
          >
            <span>{processData.bannerBtnText || 'Explore Our Collection'}</span>
            <span className="font-sans text-xs group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ProcessPage;
