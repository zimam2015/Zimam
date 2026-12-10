import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  Smartphone,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export function ServicesSection() {
  const workflowSteps = [
    {
      num: '01',
      title: 'CCTV Site Survey & System Design',
      description:
        'Our Badulla technicians inspect entry points, lighting angles, and perimeter distances before specifying Hikvision, Dahua, EZVIZ, or multi-brand cameras.',
      points: [
        'Residential homes & tea estates',
        'Jewellery, gem & retail counters',
        'Factories & commercial sites',
      ],
    },
    {
      num: '02',
      title: 'Professional CCTV Cabling & DVR/NVR Setup',
      description:
        'Weather-sealed junction boxes, pure copper Cat6 or RG59 cabling inside neat conduits, surge-protected power boxes, and mobile remote viewing setup.',
      points: [
        'H.265+ retention & HDD tuning',
        'Solar 4G & off-grid PTZ setup',
        'Android, iOS & PC live viewing',
      ],
    },
    {
      num: '03',
      title: 'All Kinds of Mobile Phone Repairs',
      description:
        'Fast, clean-bench hardware and software repairs for Apple iPhone, Samsung, Xiaomi, Vivo, Oppo, Huawei, and all other smartphone brands.',
      points: [
        'Original LCD, OLED & AMOLED displays',
        'Genuine batteries & charging ports',
        'Back glass & speaker/mic repairs',
      ],
    },
    {
      num: '04',
      title: 'Motherboard Micro-Soldering & Software',
      description:
        'Advanced IC diagnostics, water-damage recovery, network/country unlock, firmware flashing, plus CCTV maintenance and gem tool calibration.',
      points: [
        'Board-level IC & power repair',
        'Water damage & data recovery',
        'Same-day Badulla workshop support',
      ],
    },
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-wide text-red-600 uppercase">
              CCTV Engineering &amp; Mobile Repair Lab
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#091734] [text-wrap:balance]">
              CCTV Installation &amp; All Kinds of Mobile Phone Repairs
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              From complete Hikvision, Dahua, and EZVIZ surveillance deployments across Uva Province to precision hardware and software repairs for every smartphone brand at our {BUSINESS_INFO.shortAddress} service desk.
            </p>

            {/* Mobile Phone Repair Quick Service Callout */}
            <div className="mt-6 bg-white border border-slate-200 rounded-xl p-5">
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-5 h-5 text-red-600 shrink-0" />
                <h3 className="font-display text-sm font-bold text-[#091734]">
                  Express Mobile Repair Services
                </h3>
              </div>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Broken screen, fast-draining battery, charging fault, liquid spill, dead motherboard, or software lock? Bring your iPhone, Samsung, Xiaomi, Redmi, Vivo, Oppo, or Huawei phone to 30, Post Office Road, Badulla.
              </p>
            </div>

            <div className="mt-6 bg-[#091734] text-white rounded-xl p-6 border border-blue-900">
              <p className="text-xs font-semibold text-emerald-400">
                Book CCTV Inspection or Mobile Repair
              </p>
              <p className="mt-1 font-display text-lg font-bold">
                Direct Badulla Technical &amp; Repair Desk
              </p>
              <p className="mt-2 text-sm text-blue-100 leading-relaxed">
                Send your property layout or phone model and issue on WhatsApp for a fast estimate.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Eagle Eye CCTV Network, I would like to book a CCTV site inspection or enquire about a mobile phone repair.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
                </a>
                <a
                  href={BUSINESS_INFO.secondaryPhoneTel}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{BUSINESS_INFO.secondaryPhoneDisplay}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Editorial Numbered Workflow Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {workflowSteps.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-red-600">
                    {step.num}.
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#091734] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                  {step.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
