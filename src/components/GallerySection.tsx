import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/business';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeImage, setActiveImage] = useState<(typeof GALLERY_ITEMS)[number] | null>(
    null
  );

  return (
    <section
      id="gallery"
      className="py-16 lg:py-24 bg-[#091734] text-white border-b border-blue-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wide text-emerald-400 uppercase">
            Showroom &amp; Hardware Showcase
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            Precision Hardware Across Every Division
          </h2>
          <p className="mt-3 text-base text-blue-100 leading-relaxed">
            Inspect our Hikvision, Dahua, and EZVIZ 4K camera systems, off-grid solar 4G PTZ units, NVR backbones, smartphones, mobile repair equipment, and gemological testing kits.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveImage(item)}
              className="group relative text-left bg-[#07132B] border border-blue-900 rounded-xl overflow-hidden hover:border-red-600/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#091734]/90 via-[#091734]/20 to-transparent"
                />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#091734]/85 border border-blue-800 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5">
                <p className="text-xs font-semibold text-red-400">{item.category}</p>
                <h3 className="mt-1 font-display text-base font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-blue-200 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-[#091734]/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.title}
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#07132B] border border-blue-900 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              aria-label="Close gallery preview"
              className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-[#091734]/90 border border-blue-700 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#07132B]">
              <ResilientImage
                src={activeImage.imageUrl}
                alt={activeImage.title}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="p-6 border-t border-blue-900">
              <p className="text-xs font-semibold text-emerald-400">
                {activeImage.category}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-white">
                {activeImage.title}
              </h3>
              <p className="mt-1.5 text-sm text-blue-100">{activeImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
