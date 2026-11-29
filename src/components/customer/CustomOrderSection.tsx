import React from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Sparkles,
  MessageCircle,
  Send,
  ShieldCheck
} from 'lucide-react';
import { openWhatsAppDirect } from '../../utils/whatsapp';
import confetti from 'canvas-confetti';

export const CustomOrderSection: React.FC = () => {
  const { siteContent, profile } = useStore();

  const customOrder = siteContent?.customOrder;
  const toggles = siteContent?.toggles;

  // Check section visibility toggle
  if (toggles && toggles.showCustomOrders === false) {
    return null;
  }

  const badge = customOrder?.badge || 'Bespoke Atelier Service';
  const heading = customOrder?.heading || 'Custom Bandhani products';
  const subtitle = customOrder?.subtitle || 'Tailored Exclusively to Your Color, Fabric & Knot Density';
  const description =
    customOrder?.description ||
    'Have a specific theme, motif, or Colour in mind? We will make it for you !';
  const whatsappCtaText = customOrder?.whatsappCtaText || 'Discuss Custom Commission on WhatsApp';

  const handleWhatsAppEnquiry = () => {
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#25D366', '#D4AF37', '#9B111E']
    });

    const brandName = profile.businessName || 'Bandhanu';
    const message = `Hello ${brandName} Bespoke Concierge! 👋\n\nI would like to discuss a custom handcrafted Bandhani commission (custom colors, fabric, or design). Please connect me with a master artisan consultant. Thank you!`;

    openWhatsAppDirect(profile.whatsappNumber, message);
  };

  return (
    <section id="custom-order-section" className="py-12 sm:py-20 bg-[#F5EFE6]/60 dark:bg-heritage-darkCard/30 border-y border-heritage-gold/25 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-heritage-gold/15 text-heritage-crimson dark:text-heritage-gold text-xs font-bold uppercase tracking-wider mb-3 border border-heritage-gold/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#241E1C] dark:text-white">
            {heading}
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-[#6E6259] dark:text-gray-300 font-medium">
            {subtitle}
          </p>

          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        {/* Centered Bespoke Action Card */}
        <div className="max-w-xl mx-auto bg-white dark:bg-heritage-darkSurface p-6 sm:p-10 rounded-3xl border border-heritage-gold/30 shadow-md flex flex-col items-center text-center space-y-6">
          {/* WhatsApp Direct Action Button */}
          <button
            type="button"
            onClick={handleWhatsAppEnquiry}
            className="w-full sm:w-auto min-w-[280px] py-4 px-8 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2.5 cursor-pointer group"
          >
            <MessageCircle className="w-5 h-5 fill-white shrink-0" />
            <span>{whatsappCtaText}</span>
            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
          </button>

          {/* Trust Footnote */}
          <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 flex items-center justify-center gap-1.5 pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Direct 1-on-1 consultation with master artisan Khatri on WhatsApp</span>
          </p>
        </div>
      </div>
    </section>
  );
};
