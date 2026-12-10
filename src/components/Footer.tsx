import { Globe, Lock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { CategorySlug } from '../types';

interface FooterProps {
  onSelectCategory: (cat: CategorySlug) => void;
  onOpenAdmin: () => void;
}

export function Footer({ onSelectCategory, onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-[#07132B] text-slate-200 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={BUSINESS_INFO.logoUrl}
                alt={BUSINESS_INFO.name}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border-2 border-white ring-2 ring-red-600"
              />
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {BUSINESS_INFO.name}
                </p>
                <p className="text-xs text-emerald-400 font-medium">
                  Since {BUSINESS_INFO.since} · English Edition
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm text-blue-100/80 leading-relaxed max-w-sm">
              Authorized supplier for Hikvision, Dahua, EZVIZ, and leading global brands—delivering CCTV systems, solar 4G &amp; Wi-Fi cameras, DVR/NVR kits, smartphones, all kinds of mobile phone repairs, and precision gem tools in Badulla.
            </p>

            <p className="mt-5 text-xs text-blue-200">
              {BUSINESS_INFO.hours}
            </p>
          </div>

          {/* 9 Categories Directory */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold text-white">
              Nine Product &amp; Service Divisions
            </h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(cat.slug);
                    }}
                    className="text-blue-200 hover:text-white transition-colors"
                  >
                    {cat.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold text-white">
              Badulla Showroom &amp; Support
            </h3>
            <ul className="mt-4 space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                <span className="text-white">{BUSINESS_INFO.address}</span>
              </li>

              <li className="flex items-center gap-2.5 font-mono tabular-nums">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a
                    href={BUSINESS_INFO.primaryPhoneTel}
                    className="text-white hover:text-emerald-300"
                  >
                    {BUSINESS_INFO.primaryPhoneDisplay}
                  </a>
                  <span className="text-blue-600">/</span>
                  <a
                    href={BUSINESS_INFO.secondaryPhoneTel}
                    className="text-white hover:text-emerald-300"
                  >
                    {BUSINESS_INFO.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={buildWhatsAppUrl('Hello Eagle Eye CCTV Network!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-emerald-200 font-mono tabular-nums font-semibold"
                >
                  WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="text-blue-100 hover:text-white break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={BUSINESS_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-emerald-300 font-mono"
                >
                  {BUSINESS_INFO.domain}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Admin Bar */}
        <div className="mt-12 pt-6 border-t border-blue-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-300">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} · {BUSINESS_INFO.domain}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 min-h-[36px] text-xs font-medium text-blue-200 hover:text-white transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Store Admin Console</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
