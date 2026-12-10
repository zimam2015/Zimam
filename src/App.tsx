import { useCallback, useEffect, useState } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import { INITIAL_PRODUCTS } from './data/catalog';
import { EN_COPY } from './i18n/translations';
import { OperationType, auth, db, handleFirestoreError } from './firebase';
import { AvailabilityStatus, CategorySlug, Product } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCatalog } from './components/ProductCatalog';
import { ServicesSection } from './components/ServicesSection';
import { AboutTestimonialsSection } from './components/AboutTestimonialsSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { AdminPortalModal } from './components/AdminPortalModal';

export default function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState<
    AvailabilityStatus | 'all'
  >('all');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const t = EN_COPY;

  // Listen for Google Maps Platform Demo Key quota events
  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Track Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  // Load published Firestore catalog items and merge with starter catalog
  const refreshCatalog = useCallback(async () => {
    const path = 'products';
    try {
      const q = adminOpen
        ? query(collection(db, path), limit(100))
        : query(collection(db, path), where('isPublished', '==', true), limit(100));
      const snap = await getDocs(q);
      if (snap.empty) {
        setProducts(INITIAL_PRODUCTS);
        return;
      }

      const cloudMap = new globalThis.Map<string, Product>();
      for (const docSnap of snap.docs) {
        const d = docSnap.data();
        cloudMap.set(docSnap.id, {
          id: docSnap.id,
          name: String(d.name || ''),
          category: d.category as CategorySlug,
          sku: String(d.sku || ''),
          priceLkr: Number(d.priceLkr || 0),
          availability: d.availability as AvailabilityStatus,
          shortDescription: String(d.shortDescription || ''),
          fullDescription: String(d.fullDescription || ''),
          specs: Array.isArray(d.specs) ? d.specs.map(String) : [],
          imageUrl: String(d.imageUrl || ''),
          warranty: String(d.warranty || ''),
          featured: Boolean(d.featured),
          isPublished: Boolean(d.isPublished),
          isCloudSynced: true,
        });
      }

      const merged: Product[] = INITIAL_PRODUCTS.map((starter) =>
        cloudMap.has(starter.id) ? cloudMap.get(starter.id)! : starter
      );

      for (const [id, cloudProd] of cloudMap.entries()) {
        if (!INITIAL_PRODUCTS.some((s) => s.id === id)) {
          merged.unshift(cloudProd);
        }
      }

      setProducts(merged);
    } catch (error) {
      // Surface structured permission errors if admin fetch fails; fall back cleanly for public view
      if (adminOpen) {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  }, [adminOpen]);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFooterSelectCategory = (cat: CategorySlug) => {
    setSelectedCategory(cat);
    scrollToSection('products');
  };

  const handleRequestQuoteFromProduct = (product: Product) => {
    setActiveProduct(null);
    setPrefilledSubject(`Quote Request: ${product.name} (${product.sku})`);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden">
      {mapsQuotaExceeded && (
        <div className="bg-red-50 border-b border-red-200 text-red-950 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-red-900 hover:text-red-700"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar t={t} onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          t={t}
          onExploreProducts={() => scrollToSection('products')}
        />

        <ProductCatalog
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          availabilityFilter={availabilityFilter}
          onAvailabilityChange={setAvailabilityFilter}
          onViewProduct={setActiveProduct}
          t={t}
        />

        <ServicesSection />

        <AboutTestimonialsSection />

        <GallerySection />

        <ContactSection t={t} prefilledSubject={prefilledSubject} />
      </main>

      <Footer
        onSelectCategory={handleFooterSelectCategory}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onRequestQuote={handleRequestQuoteFromProduct}
      />

      <AdminPortalModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        user={user}
        products={products}
        onRefreshCatalog={refreshCatalog}
      />
    </div>
  );
}
