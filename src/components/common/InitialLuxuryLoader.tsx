import React, { useEffect, useState } from 'react';

interface InitialLuxuryLoaderProps {
  isLoading: boolean;
}

export const InitialLuxuryLoader: React.FC<InitialLuxuryLoaderProps> = ({ isLoading }) => {
  const [mounted, setMounted] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      setFading(true);
      const timer = setTimeout(() => {
        setMounted(false);
      }, 500); // Smooth 500ms cross-fade transition
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label="Loading Bandhanu luxury heritage collection"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#241E1C] text-[#F5EFE6] select-none transition-opacity duration-500 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient background warm vignette */}
      <div className="absolute inset-0 bg-radial from-[#4A121A]/30 via-transparent to-[#191514] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-sm">
        {/* Animated Bandhanu Brand Emblem */}
        <div className="relative flex items-center justify-center w-24 h-24 mb-6">
          {/* Subtle outer breathing ring */}
          <div className="absolute inset-0 rounded-full bg-[#C29D59]/15 animate-ping opacity-30" />
          <div className="absolute inset-1 rounded-full border border-[#C29D59]/40 animate-pulse" />

          <img
            src="/logo.png"
            alt="Bandhanu"
            className="relative w-20 h-20 rounded-full object-cover shadow-[0_0_24px_rgba(194,157,89,0.35)] ring-2 ring-[#C29D59]/50"
          />
        </div>

        {/* Brand Typographic Title */}
        <h2 className="font-serif font-bold text-2xl sm:text-3xl tracking-[0.22em] text-[#F5EFE6] uppercase mb-2">
          BANDHANU
        </h2>

        {/* Tagline */}
        <p className="text-[9.5px] sm:text-[10.5px] font-medium tracking-[0.28em] text-[#C29D59] uppercase mb-8">
          Every Knot, A Story
        </p>

        {/* Elegant Micro Progress Bar */}
        <div className="w-36 h-[2px] bg-[#380D13] rounded-full overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C29D59] to-transparent animate-[shimmer_1.8s_infinite] w-full" />
        </div>
      </div>
    </div>
  );
};
