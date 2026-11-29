import React from 'react';
import { useStore, DEFAULT_PROCESS_PAGE } from '../../context/StoreContext';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ProcessStageItem } from '../../types';

export const OurProcessTeaser: React.FC = () => {
  const { setCurrentPage, siteContent } = useStore();

  const processData = siteContent?.processPage || DEFAULT_PROCESS_PAGE;
  const stages: ProcessStageItem[] =
    Array.isArray(processData.stages) && processData.stages.length > 0
      ? processData.stages
      : DEFAULT_PROCESS_PAGE.stages;

  const handleNavigateToProcess = () => {
    setCurrentPage('process');
    window.location.hash = '#/process';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div
        onClick={handleNavigateToProcess}
        className="group relative bg-[#FAF6F0] border border-[#E2D7C7] rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
      >
        {/* Decorative Kutchi Dotted Sun Watermark in Top-Left Corner */}
        <div className="absolute top-0 left-0 w-36 h-36 sm:w-48 sm:h-48 pointer-events-none opacity-20 select-none text-[#C29D59]">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="0.8">
            <circle cx="10" cy="10" r="14" strokeDasharray="1.5 1.5" />
            <circle cx="10" cy="10" r="28" />
            <circle cx="10" cy="10" r="44" strokeDasharray="2.5 2.5" />
            <circle cx="10" cy="10" r="62" />
          </svg>
        </div>

        {/* Decorative Traditional Watermark in Bottom-Right Corner */}
        <div className="absolute -bottom-8 -right-8 w-44 h-44 sm:w-60 sm:h-60 pointer-events-none opacity-15 select-none text-[#C29D59]">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current" strokeWidth="0.8">
            <circle cx="90" cy="90" r="20" strokeDasharray="2 2" />
            <circle cx="90" cy="90" r="40" />
            <circle cx="90" cy="90" r="60" strokeDasharray="3 3" />
          </svg>
        </div>

        {/* Header Block */}
        <div className="relative z-10 text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A121A]/10 text-[#4A121A] text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C29D59]" />
            <span>{processData.teaserBadge || 'The Heritage Craft'}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif text-[#241E1C] font-normal tracking-tight mb-3">
            {processData.teaserHeading || 'The Journey of Our Process'}
          </h2>

          {/* Diamond Center Divider */}
          <div className="flex items-center justify-center gap-2.5 w-28 sm:w-36 mx-auto mb-3.5">
            <div className="h-[1px] bg-[#9E8B7D]/60 flex-grow" />
            <div className="w-2 h-2 rotate-45 border border-[#9E8B7D] bg-transparent shrink-0" />
            <div className="h-[1px] bg-[#9E8B7D]/60 flex-grow" />
          </div>

          <p className="text-xs sm:text-sm text-[#6E6259] leading-relaxed max-w-lg mx-auto">
            {processData.teaserSubtitle ||
              'From a single hand-tied dot to a timeless heirloom masterpiece — explore the 5 sacred stages of authentic Bandhani.'}
          </p>
        </div>

        {/* Stages Preview Cards */}
        <div className="relative z-10 mb-8 sm:mb-10">
          {/* Subtle Connecting Line on Desktop */}
          <div className="hidden lg:block absolute top-[52px] left-[8%] right-[8%] h-[1.5px] border-t border-dashed border-[#C29D59]/50 -z-1" />

          {/* Cards: Horizontal swipe on small mobile, elegant grid on tablet/desktop */}
          <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-5 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-2 px-2 sm:mx-0 sm:px-0">
            {stages.map((step, idx) => (
              <div
                key={step.id || step.step || idx}
                className="relative shrink-0 w-36 sm:w-auto snap-center bg-white/95 backdrop-blur-xs rounded-2xl p-2.5 sm:p-3 border border-[#E2D7C7]/80 hover:border-[#4A121A]/40 transition-all duration-300 group/card shadow-2xs hover:shadow-md hover:-translate-y-1 flex flex-col"
              >
                {/* Step Thumbnail */}
                <div className="relative aspect-[16/11] rounded-xl overflow-hidden mb-2 bg-[#FAF6F0]">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover group-hover/card:scale-108 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLElement).setAttribute('src', '/images/process-hero-silk.jpg');
                    }}
                  />
                  {/* Step Number Badge */}
                  <span className="absolute top-1.5 left-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#4A121A] text-white text-[9px] sm:text-[10px] font-serif font-bold flex items-center justify-center shadow-xs">
                    {step.step || `0${idx + 1}`}
                  </span>
                </div>

                {/* Step Info */}
                <div className="text-left mt-auto">
                  <h4 className="text-xs sm:text-sm font-serif font-bold text-[#241E1C] group-hover/card:text-[#4A121A] transition-colors leading-tight mb-0.5">
                    {step.title}
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-[#6E6259] truncate">
                    {step.subtitle || step.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Call-To-Action Button */}
        <div className="relative z-10 text-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNavigateToProcess();
            }}
            className="inline-flex items-center gap-3 px-6 sm:px-8 py-3 rounded-full bg-[#4A121A] hover:bg-[#380D13] text-[#FAF6F0] text-xs sm:text-sm font-serif tracking-wider uppercase shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group-hover:scale-102"
          >
            <span>{processData.teaserBtnText || 'Explore Full 5-Stage Process'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
