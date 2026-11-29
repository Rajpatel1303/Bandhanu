import React from 'react';
import { useStore } from '../../context/StoreContext';
import {
  MapPin,
  Mail,
  Clock,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { getWhatsAppDirectUrl } from '../../utils/whatsapp';

export const ContactSection: React.FC = () => {
  const { profile } = useStore();

  return (
    <section id="contact-section" className="py-16 sm:py-20 bg-heritage-sand/20 dark:bg-heritage-darkCard/30 border-b border-heritage-gold/20 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-heritage-gold/15 text-heritage-crimson dark:text-heritage-gold text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Artisan Studio Concierge</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-heritage-charcoal dark:text-white">
            Connect With Our Bandhanu's Studio
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-heritage-charcoal/75 dark:text-gray-300">
            We are here to assist you with inquiries, custom creations, and styling advice.
          </p>
        </div>

        {/* Centered Studio Details Card */}
        <div className="max-w-xl sm:max-w-2xl mx-auto p-6 sm:p-9 rounded-3xl bg-white dark:bg-heritage-darkSurface border border-heritage-gold/30 shadow-lg space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-heritage-gold/20">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-heritage-charcoal dark:text-white">
              {profile.businessName || 'Bandhanu'}
            </h3>
            <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-heritage-crimson dark:text-heritage-gold uppercase bg-heritage-crimson/5 dark:bg-heritage-gold/10 px-3 py-1 rounded-full">
              Heritage Atelier
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs sm:text-sm">
            {/* Atelier Address */}
            <div className="flex items-start gap-3 sm:col-span-2">
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-heritage-crimson shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <strong className="block text-heritage-charcoal dark:text-white font-medium mb-0.5">
                  Studio Atelier:
                </strong>
                <span className="text-heritage-charcoal/70 dark:text-gray-400 leading-relaxed text-xs sm:text-sm">
                  {profile.address}
                </span>
              </div>
            </div>

            {/* WhatsApp Hotline */}
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <strong className="block text-heritage-charcoal dark:text-white font-medium mb-0.5">
                  WhatsApp Hotline:
                </strong>
                <a
                  href={getWhatsAppDirectUrl(profile.whatsappNumber, 'Hello! I am reaching out from your website.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline block text-xs sm:text-sm"
                >
                  {profile.displayPhone || `+${profile.whatsappNumber}`}
                </a>
              </div>
            </div>

            {/* Email Inquiries */}
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <strong className="block text-heritage-charcoal dark:text-white font-medium mb-0.5">
                  Email Inquiries:
                </strong>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-heritage-charcoal/70 dark:text-gray-400 hover:text-heritage-crimson dark:hover:text-heritage-gold transition-colors font-mono text-xs sm:text-sm break-all"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            {/* Studio Timings */}
            <div className="flex items-start gap-3 sm:col-span-2">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <strong className="block text-heritage-charcoal dark:text-white font-medium mb-0.5">
                  Studio Timings:
                </strong>
                <span className="text-heritage-charcoal/70 dark:text-gray-400 text-xs sm:text-sm">
                  Monday – Saturday: 10:30 AM – 7:30 PM IST
                </span>
              </div>
            </div>
          </div>

          {/* Book Virtual Video Walkthrough Button */}
          <div className="pt-3 border-t border-heritage-gold/20">
            <a
              href={getWhatsAppDirectUrl(profile.whatsappNumber, 'Hello! I would like to schedule a virtual video walkthrough of your Bandhani catalogue.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Book Virtual Video Walkthrough</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
