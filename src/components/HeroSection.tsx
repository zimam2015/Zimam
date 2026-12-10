import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import {
  AUTHORIZED_BRANDS,
  BUSINESS_INFO,
  buildWhatsAppUrl,
} from '../data/business';
import { TranslationPack } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  t: TranslationPack;
  onExploreProducts: () => void;
}

export function HeroSection({ t, onExploreProducts }: HeroSectionProps) {
  const highlights = [
    { title: t.highlights.yearsTitle, sub: t.highlights.yearsSub },
    { title: t.highlights.categoriesTitle, sub: t.highlights.categoriesSub },
    { title: t.highlights.installTitle, sub: t.highlights.installSub },
    { title: t.highlights.warrantyTitle, sub: t.highlights.warrantySub },
  ];

  return (
    <section
      id="home"
      className="relative bg-[#091734] text-white overflow-hidden border-b border-blue-950"
    >
      {/* Subtle Navy-Blue Radial Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.22),transparent_55%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-14 lg:pb-16">
        {/* Top Utility Strip inside Hero: Address & Direct Hotlines */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-blue-900/70 text-xs text-slate-200">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" aria-hidden="true" />
            <span className="font-medium text-white">{t.hero.kicker}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={BUSINESS_INFO.primaryPhoneTel}
              className="inline-flex items-center gap-1.5 font-mono tabular-nums text-white hover:text-emerald-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-red-500" />
              <span>{BUSINESS_INFO.primaryPhoneDisplay}</span>
            </a>
            <span className="text-blue-700" aria-hidden="true">
              /
            </span>
            <a
              href={BUSINESS_INFO.secondaryPhoneTel}
              className="inline-flex items-center gap-1.5 font-mono tabular-nums text-white hover:text-emerald-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-red-500 sm:hidden" />
              <span>{BUSINESS_INFO.secondaryPhoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Two-Column Balanced Split Hero */}
        <div className="mt-8 lg:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="Eagle Eye CCTV Network Official Logo"
                referrerPolicy="no-referrer"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-white ring-2 ring-red-600 shadow-lg shrink-0"
              />
              <div>
                <p className="text-sm sm:text-base font-bold tracking-wide text-white">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-blue-200 mt-0.5">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2rem,4vw,3.4rem)] font-bold tracking-tight leading-[1.1] text-white [text-wrap:balance]">
              {t.hero.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-blue-100/90 max-w-xl">
              {t.hero.subheadline}
            </p>

            {/* Primary CTA Buttons (White, Green WhatsApp, Red Call) */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#091734] bg-white rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 text-red-600" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  'Hello Eagle Eye CCTV Network! I am interested in CCTV / mobile products or repairs and would like pricing.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.hero.ctaSecondary}</span>
              </a>

              <a
                href={BUSINESS_INFO.secondaryPhoneTel}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-sm font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                <Phone className="w-4 h-4" />
                <span className="font-mono tabular-nums">
                  {BUSINESS_INFO.secondaryPhoneDisplay}
                </span>
              </a>
            </div>

            {/* Authorized Brands Strip */}
            <div className="mt-7 pt-5 border-t border-blue-900/70">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                Authorized Brands &amp; Systems
              </p>
              <p className="mt-1.5 text-xs sm:text-sm font-medium text-white leading-relaxed">
                {AUTHORIZED_BRANDS.join('  ·  ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[260px] sm:min-h-[360px] lg:min-h-[430px] rounded-xl overflow-hidden border border-blue-800/80 bg-[#07132B]">
              <ResilientImage
                src={BUSINESS_INFO.heroImage}
                alt="Eagle Eye CCTV Network 4K Surveillance Camera Showroom Wall"
                className="w-full h-full object-cover lg:h-full"
                fallbackTitle="Eagle Eye CCTV Network — Badulla Showroom"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#091734]/90 via-[#091734]/25 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-emerald-400">
                    Showroom, CCTV &amp; Mobile Repair Center
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
                <span className="font-mono tabular-nums text-xs text-white bg-red-600/95 px-3 py-1.5 rounded-md whitespace-nowrap">
                  Hikvision · Dahua · EZVIZ · Mobile Repair
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Business Highlights Strip */}
        <div className="mt-10 pt-8 border-t border-blue-900/70 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="bg-[#07132B]/90 border border-blue-900/80 rounded-xl p-5"
            >
              <p className="font-display text-lg font-bold text-white tabular-nums">
                {item.title}
              </p>
              <p className="mt-1 text-sm text-blue-200 leading-snug">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
