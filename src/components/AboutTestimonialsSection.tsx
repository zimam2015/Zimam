import { Award, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIALS } from '../data/business';

export function AboutTestimonialsSection() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Established Since 2015',
      detail: 'Over a decade serving homes, tea estates, and retail businesses across Uva.',
    },
    {
      icon: Award,
      title: 'Hikvision, Dahua & EZVIZ',
      detail: 'Genuine hardware across Hikvision, Dahua, EZVIZ, Imou, and other trusted brands.',
    },
    {
      icon: Wrench,
      title: 'Mobile Repair & Service Lab',
      detail: 'All kinds of mobile phone repairs alongside CCTV installation and gem tools.',
    },
    {
      icon: MapPin,
      title: 'Central Badulla Showroom',
      detail: 'Walk into 30, Post Office Road to test 4K cameras, phones, and tools in person.',
    },
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="bg-[#091734] rounded-2xl p-8 sm:p-10 text-center border border-blue-900 shadow-lg">
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="Eagle Eye CCTV Network Official Logo Since 2015"
                referrerPolicy="no-referrer"
                className="w-44 h-44 sm:w-52 sm:h-52 mx-auto rounded-full object-cover border-2 border-white ring-2 ring-red-600 shadow-xl"
              />
              <h3 className="mt-6 font-display text-xl font-bold text-white">
                {BUSINESS_INFO.name}
              </h3>
              <p className="mt-1 text-sm text-emerald-400 font-medium">
                Badulla’s Security &amp; Technology Hub · Est. {BUSINESS_INFO.since}
              </p>
              <p className="mt-4 text-xs text-blue-200 font-mono">
                {BUSINESS_INFO.address}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-wide text-red-600 uppercase">
              About Eagle Eye CCTV Network
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#091734] [text-wrap:balance]">
              Built on Reliable Hardware, Honest Advice &amp; Local Accountability.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Founded in 2015 at {BUSINESS_INFO.address}, Eagle Eye CCTV Network began with a simple mission: bring authentic Hikvision, Dahua, EZVIZ, and multi-brand surveillance technology to homes and commercial enterprises in the Uva Province with dependable after-sales support.
            </p>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Today, our showroom serves security contractors, estate superintendents, retail owners, smartphone users, and gem merchants—combining 4K CCTV, solar 4G &amp; Wi-Fi cameras, DVR/NVR systems, smartphones, all kinds of mobile phone repairs, mobile accessories, and precision gemological tools under one roof.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-red-600 shrink-0" />
                      <h3 className="font-display text-sm font-bold text-[#091734]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Attributable Customer Testimonials */}
        <div className="mt-16 pt-14 border-t border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-red-600 uppercase">
              Client Proof Across Badulla &amp; Uva
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#091734] [text-wrap:balance]">
              Trusted by Local Businesses, Estates &amp; Gem Merchants
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-mono font-semibold text-emerald-700">
                    {item.outcome}
                  </p>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="mt-6 pt-4 border-t border-slate-200/80">
                  <p className="font-display text-sm font-bold text-[#091734]">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-600">
                    {item.role} · {item.organization}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
