import { useEffect } from 'react';
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { BUSINESS_INFO, buildWhatsAppUrl, formatLkr } from '../data/business';
import { Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onRequestQuote: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onRequestQuote,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const categoryName =
    CATEGORIES.find((c) => c.slug === product.category)?.title || product.category;

  const whatsappMsg = `Hello Eagle Eye CCTV Network,\nI would like to order / enquire about:\n• ${product.name}\n• SKU: ${product.sku}\n• Price: ${formatLkr(product.priceLkr)}\nPlease let me know stock & installation options.`;

  const emailHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Enquiry: ${product.name} (${product.sku})`
  )}&body=${encodeURIComponent(
    `Hello Eagle Eye CCTV Network,\n\nI would like more information about ${product.name} (SKU: ${product.sku}, Listed Price: ${formatLkr(product.priceLkr)}).\n\nName:\nPhone:`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#091734]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl my-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-11 h-11 rounded-full bg-white/95 border border-slate-200 text-[#091734] flex items-center justify-center hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#091734]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sticky Media Frame */}
          <div className="lg:col-span-6 bg-slate-100 flex flex-col justify-between">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden">
              <ResilientImage
                src={product.imageUrl}
                alt={product.name}
                fallbackTitle={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Contiguous Purchase & Enquiry Module */}
          <div className="lg:col-span-6 p-5 sm:p-8 flex flex-col">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-red-600">{categoryName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{product.sku}</span>
              <span aria-hidden="true">·</span>
              <span
                className={`font-semibold ${
                  product.availability === 'Low Stock' ||
                  product.availability === 'Out of Stock'
                    ? 'text-red-600'
                    : 'text-emerald-700'
                }`}
              >
                {product.availability}
              </span>
            </div>

            <h2
              id="pdp-title"
              className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#091734] leading-tight [text-wrap:balance]"
            >
              {product.name}
            </h2>

            <div className="mt-4 pb-4 border-b border-slate-200 flex flex-wrap items-baseline justify-between gap-3">
              <span className="font-mono tabular-nums text-2xl font-bold text-[#091734]">
                {formatLkr(product.priceLkr)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>{product.warranty}</span>
              </span>
            </div>

            <p className="mt-4 text-sm text-slate-700 leading-relaxed">
              {product.fullDescription}
            </p>

            {product.specs.length > 0 && (
              <div className="mt-5">
                <h3 className="text-xs font-semibold tracking-wide text-[#091734]">
                  Key Specifications
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {product.specs.map((spec, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Direct Multi-Channel Enquiry Actions */}
            <div className="mt-7 pt-5 border-t border-slate-200 space-y-3">
              <a
                href={buildWhatsAppUrl(whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enquire / Order on WhatsApp ({BUSINESS_INFO.whatsappDisplay})</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS_INFO.primaryPhoneTel}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#091734] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-red-600" />
                  <span>Call {BUSINESS_INFO.primaryPhoneDisplay}</span>
                </a>

                <a
                  href={BUSINESS_INFO.secondaryPhoneTel}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#091734] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-red-600" />
                  <span>Call {BUSINESS_INFO.secondaryPhoneDisplay}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={emailHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs font-semibold text-[#091734] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#091734]" />
                  <span>Email Enquiry</span>
                </a>

                <button
                  type="button"
                  onClick={() => onRequestQuote(product)}
                  className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] text-xs font-semibold text-white bg-[#091734] hover:bg-blue-900 rounded-lg transition-colors"
                >
                  Website Enquiry Form
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
