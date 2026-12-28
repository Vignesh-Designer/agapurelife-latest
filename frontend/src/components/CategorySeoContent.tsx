import React from 'react';
import { CategoryDefinition, BenefitIconKey } from '@/lib/categories';
import {
  Flame,
  Heart,
  Sparkles,
  ShieldCheck,
  Leaf,
  Award,
  Droplets,
  Sun,
  CheckCircle2,
} from 'lucide-react';

interface CategorySeoContentProps {
  category: CategoryDefinition;
}

const iconMap: Record<BenefitIconKey, React.ComponentType<{ className?: string }>> = {
  flame: Flame,
  heart: Heart,
  sparkles: Sparkles,
  shield: ShieldCheck,
  leaf: Leaf,
  award: Award,
  droplets: Droplets,
  sun: Sun,
};

export const CategorySeoContent: React.FC<CategorySeoContentProps> = ({ category }) => {
  return (
    <>
      {/* 1. Category SEO Overview Section (H2 + 903-char paragraph) */}
      <section className="py-12 sm:py-16 bg-[#FAF7F2] border-t border-[#EAE3D4]/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-white rounded-3xl border border-[#EAE3D4] shadow-sm p-7 sm:p-10 lg:p-12 overflow-hidden">
            {/* Subtle Gold Top Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#143828] via-[#C5A059] to-[#143828]" />

            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#E5DFC9] text-[#99752D] text-[11px] font-bold uppercase tracking-widest mb-3">
                <Sparkles className="w-3 h-3" />
                <span>{category.badge}</span>
              </span>

              <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F281E] leading-tight">
                {category.seoContentHeading}
              </h2>
            </div>

            <div className="w-16 h-0.5 bg-[#C5A059]/60 mx-auto my-6 rounded-full" />

            <p className="text-sm sm:text-[15px] text-[#554E43] leading-[1.9] text-left sm:text-center max-w-4xl mx-auto">
              {category.seoContentParagraph}
            </p>
          </div>
        </div>
      </section>

      {/* 2. "Why <Product Name> is Best?" Section */}
      <section className="py-16 sm:py-24 bg-[#0D1F17] text-white relative overflow-hidden">
        {/* Background radial gradient glow matching TrustSection */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#1B4D3E]/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest block mb-2">
              Quality &amp; Culinary Benefits
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {category.whyBestHeading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#D5CEBF] leading-relaxed font-light">
              {category.whyBestSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {category.whyBestPoints.map((point, idx) => {
              const Icon = iconMap[point.icon];
              return (
                <div
                  key={idx}
                  className="bg-white/95 text-[#1A1A1A] rounded-2xl p-6 sm:p-7 shadow-xl border border-[#C5A059]/40 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#FAF7F2] border border-[#E5DFC9] text-[#143828] flex items-center justify-center mb-5 shadow-xs">
                      <Icon className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <h3 className="font-serif-luxury font-bold text-lg text-[#0F281E] leading-snug">
                      {point.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#6B6357] mt-3 leading-relaxed">
                      {point.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#F2ECE1] text-[11px] font-bold text-[#99752D] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#143828]" />
                    <span>{point.tag}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
