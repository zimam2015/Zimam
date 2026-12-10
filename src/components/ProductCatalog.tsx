import { useMemo } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  MessageCircle,
  Search,
  AlertCircle,
  XCircle,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import {
  AUTHORIZED_BRANDS,
  buildWhatsAppUrl,
  formatLkr,
} from '../data/business';
import { TranslationPack } from '../i18n/translations';
import { AvailabilityStatus, CategorySlug, Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogProps {
  products: Product[];
  selectedCategory: CategorySlug | 'all';
  onSelectCategory: (cat: CategorySlug | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  availabilityFilter: AvailabilityStatus | 'all';
  onAvailabilityChange: (avail: AvailabilityStatus | 'all') => void;
  onViewProduct: (product: Product) => void;
  t: TranslationPack;
}

function AvailabilityIndicator({ status }: { status: AvailabilityStatus }) {
  if (status === 'In Stock' || status === 'Available for Booking') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }
  if (status === 'Low Stock') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }
  if (status === 'Pre-Order') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#091734]">
        <Clock className="w-3.5 h-3.5 shrink-0" />
        <span>{status}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700">
      <XCircle className="w-3.5 h-3.5 shrink-0" />
      <span>{status}</span>
    </span>
  );
}

export function ProductCatalog({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  availabilityFilter,
  onAvailabilityChange,
  onViewProduct,
  t,
}: ProductCatalogProps) {
  const publishedProducts = useMemo(
    () => products.filter((p) => p.isPublished),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedProducts.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (availabilityFilter !== 'all' && product.availability !== availabilityFilter) {
        return false;
      }
      if (q) {
        const hay =
          `${product.name} ${product.sku} ${product.shortDescription} ${product.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [publishedProducts, selectedCategory, availabilityFilter, searchQuery]);

  const categoriesToDisplay = useMemo(() => {
    if (selectedCategory === 'all') {
      return CATEGORIES;
    }
    return CATEGORIES.filter((c) => c.slug === selectedCategory);
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of publishedProducts) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, [publishedProducts]);

  return (
    <section id="products" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-red-600 uppercase">
              Complete Catalog · 9 Specialized Divisions
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#091734] [text-wrap:balance]">
              {t.catalog.heading}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {t.catalog.subheading}
            </p>
            <p className="mt-2 text-xs font-medium text-[#091734]">
              Brands in stock: {AUTHORIZED_BRANDS.join(' · ')}
            </p>
          </div>

          {/* Search & Availability Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                aria-label="Search products"
                className="w-full pl-10 pr-4 py-2.5 min-h-[44px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#091734] focus:bg-white transition-colors"
              />
            </div>

            <select
              value={availabilityFilter}
              onChange={(e) =>
                onAvailabilityChange(e.target.value as AvailabilityStatus | 'all')
              }
              aria-label="Filter by availability"
              className="px-3.5 py-2.5 min-h-[44px] text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#091734]"
            >
              <option value="all">All Availability</option>
              <option value="In Stock">In Stock</option>
              <option value="Available for Booking">Available for Booking</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Pre-Order">Pre-Order</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
        </div>

        {/* Interactive 9-Category Filter Tabs */}
        <div
          className="mt-8 p-2 bg-slate-100 border border-slate-200 rounded-xl flex overflow-x-auto sm:flex-wrap gap-1.5"
          role="tablist"
          aria-label="Product Categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`px-3.5 py-2.5 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              selectedCategory === 'all'
                ? 'bg-[#091734] text-white border-red-600 shadow-sm'
                : 'text-slate-700 border-transparent hover:text-[#091734] hover:bg-white'
            }`}
          >
            {t.catalog.allCategories} ({publishedProducts.length})
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.slug}
              onClick={() => onSelectCategory(cat.slug)}
              className={`px-3.5 py-2.5 min-h-[40px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                selectedCategory === cat.slug
                  ? 'bg-[#091734] text-white border-red-600 shadow-sm'
                  : 'text-slate-700 border-transparent hover:text-[#091734] hover:bg-white'
              }`}
            >
              {cat.title} ({categoryCounts[cat.slug] || 0})
            </button>
          ))}
        </div>

        {/* Category Sections */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 bg-slate-50 border border-slate-200 rounded-xl p-12 text-center">
            <p className="text-base font-semibold text-[#091734]">
              {t.catalog.noResults}
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onSearchChange('');
                onAvailabilityChange('all');
              }}
              className="mt-4 px-5 py-2.5 min-h-[44px] text-xs font-semibold text-white bg-[#091734] rounded-lg hover:bg-blue-900 transition-colors"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-16">
            {categoriesToDisplay.map((category, idx) => {
              const items = filteredProducts.filter(
                (p) => p.category === category.slug
              );
              if (items.length === 0) return null;

              const sectionNum = String(
                CATEGORIES.findIndex((c) => c.slug === category.slug) + 1
              ).padStart(2, '0');

              return (
                <div
                  key={category.slug}
                  id={`category-${category.slug}`}
                  className={idx > 0 ? 'pt-12 border-t border-slate-200/80' : ''}
                >
                  {/* Category Header */}
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
                    <div>
                      <p className="text-xs font-mono text-red-600 font-semibold">
                        {sectionNum}. Category Division
                      </p>
                      <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#091734]">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="text-xs font-mono tabular-nums text-slate-500 whitespace-nowrap">
                      {items.length} {items.length === 1 ? 'Model / Package' : 'Models / Packages'}
                    </span>
                  </div>

                  {/* 3-Column Product Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {items.map((product) => (
                      <article
                        key={product.id}
                        className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-blue-900/30"
                      >
                        <button
                          type="button"
                          onClick={() => onViewProduct(product)}
                          className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#091734]"
                        >
                          <ResilientImage
                            src={product.imageUrl}
                            alt={product.name}
                            fallbackTitle={product.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </button>

                        <div className="p-5 flex-1 flex flex-col">
                          {/* Unboxed Metadata Line (Zero-Pill Rule) */}
                          <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                            <span className="font-mono uppercase tracking-wide truncate">
                              {product.sku}
                            </span>
                            <AvailabilityIndicator status={product.availability} />
                          </div>

                          <h4 className="mt-2 font-display text-base font-semibold text-[#091734] leading-snug">
                            <button
                              type="button"
                              onClick={() => onViewProduct(product)}
                              className="text-left hover:text-red-600 transition-colors focus-visible:outline-none focus-visible:underline"
                            >
                              {product.name}
                            </button>
                          </h4>

                          <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
                            {product.shortDescription}
                          </p>

                          {/* Price & Actions Footer */}
                          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <span className="block text-[11px] text-slate-500">
                                {product.warranty}
                              </span>
                              <span className="font-mono tabular-nums text-base font-bold text-[#091734]">
                                {formatLkr(product.priceLkr)}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => onViewProduct(product)}
                                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold text-[#091734] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>{t.catalog.viewDetails}</span>
                              </button>

                              <a
                                href={buildWhatsAppUrl(
                                  `Hello Eagle Eye CCTV Network, I am interested in:\n• Product: ${product.name}\n• SKU: ${product.sku}\n• Listed Price: ${formatLkr(product.priceLkr)}\nPlease confirm availability.`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>{t.catalog.whatsappEnquire}</span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
