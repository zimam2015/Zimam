import { FormEvent, useEffect, useState } from 'react';
import {
  User,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  CheckCircle2,
  Edit3,
  Inbox,
  LogOut,
  MessageCircle,
  Package,
  Plus,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES, INITIAL_PRODUCTS } from '../data/catalog';
import { IMAGE_PRESETS, buildWhatsAppUrl, formatLkr } from '../data/business';
import {
  ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../firebase';
import { AvailabilityStatus, CategorySlug, EnquiryRecord, Product } from '../types';

interface AdminPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  products: Product[];
  onRefreshCatalog: () => Promise<void>;
}

const AVAILABILITY_OPTIONS: AvailabilityStatus[] = [
  'In Stock',
  'Low Stock',
  'Available for Booking',
  'Pre-Order',
  'Out of Stock',
];

function sanitizeSku(raw: string): string {
  return raw
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 48);
}

function sanitizeId(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

export function AdminPortalModal({
  isOpen,
  onClose,
  user,
  products,
  onRefreshCatalog,
}: AdminPortalModalProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'enquiries'>('products');
  const [isAdminVerified, setIsAdminVerified] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Product editor state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<CategorySlug>('cctv-camera-models');
  const [sku, setSku] = useState('');
  const [priceLkr, setPriceLkr] = useState('0');
  const [availability, setAvailability] = useState<AvailabilityStatus>('In Stock');
  const [imageUrl, setImageUrl] = useState(IMAGE_PRESETS[0].url);
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [specsText, setSpecsText] = useState('');
  const [warranty, setWarranty] = useState('1-Year Hardware Warranty');
  const [featured, setFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);

  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [filterCat, setFilterCat] = useState<CategorySlug | 'all'>('all');

  useEffect(() => {
    if (!isOpen || !user) {
      setIsAdminVerified(false);
      return;
    }

    let cancelled = false;
    setCheckingAdmin(true);
    setAuthError(null);

    const checkRole = async () => {
      if (user.email === ADMIN_EMAIL && user.emailVerified) {
        if (!cancelled) {
          setIsAdminVerified(true);
          setCheckingAdmin(false);
        }
        return;
      }
      try {
        const snap = await getDoc(doc(db, 'admins', user.uid));
        if (!cancelled) {
          setIsAdminVerified(snap.exists() && user.emailVerified);
        }
      } catch {
        if (!cancelled) setIsAdminVerified(false);
      } finally {
        if (!cancelled) setCheckingAdmin(false);
      }
    };

    void checkRole();
    return () => {
      cancelled = true;
    };
  }, [isOpen, user]);

  const loadEnquiries = async () => {
    if (!isAdminVerified) return;
    setLoadingEnquiries(true);
    const path = 'enquiries';
    try {
      const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
      const snap = await getDocs(q);
      const list: EnquiryRecord[] = snap.docs.map((d) => {
        const data = d.data();
        const ts = data.createdAt?.toDate ? data.createdAt.toDate() : null;
        return {
          id: d.id,
          name: String(data.name || ''),
          phone: String(data.phone || ''),
          email: String(data.email || ''),
          subject: String(data.subject || ''),
          message: String(data.message || ''),
          status: (data.status as EnquiryRecord['status']) || 'new',
          createdAtLabel: ts
            ? ts.toLocaleString('en-LK', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })
            : 'Just now',
        };
      });
      setEnquiries(list);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    } finally {
      setLoadingEnquiries(false);
    }
  };

  useEffect(() => {
    if (isOpen && isAdminVerified && activeTab === 'enquiries') {
      void loadEnquiries();
    }
  }, [isOpen, isAdminVerified, activeTab]);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Google Sign-In failed. Please try again.'
      );
    }
  };

  const openEditorForProduct = (prod: Product) => {
    setIsCreating(false);
    setEditingProduct(prod);
    setName(prod.name);
    setCategory(prod.category);
    setSku(prod.sku);
    setPriceLkr(String(prod.priceLkr));
    setAvailability(prod.availability);
    setImageUrl(prod.imageUrl);
    setShortDescription(prod.shortDescription);
    setFullDescription(prod.fullDescription);
    setSpecsText(prod.specs.join('\n'));
    setWarranty(prod.warranty);
    setFeatured(prod.featured);
    setIsPublished(prod.isPublished);
    setFormError(null);
    setStatusMessage(null);
  };

  const openNewProductForm = () => {
    setIsCreating(true);
    setEditingProduct(null);
    setName('');
    setCategory('cctv-camera-models');
    setSku('EE-NEW-01');
    setPriceLkr('12500');
    setAvailability('In Stock');
    setImageUrl(IMAGE_PRESETS[0].url);
    setShortDescription('');
    setFullDescription('');
    setSpecsText('');
    setWarranty('1-Year Hardware Warranty');
    setFeatured(false);
    setIsPublished(true);
    setFormError(null);
    setStatusMessage(null);
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setIsCreating(false);
    setFormError(null);
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !isAdminVerified) return;
    setFormError(null);
    setStatusMessage(null);

    const cleanName = name.trim().slice(0, 140);
    const cleanSku = sanitizeSku(sku);
    const parsedPrice = Number(priceLkr);
    const cleanImage = imageUrl.trim().slice(0, 600);
    const cleanShort = shortDescription.trim().slice(0, 280);
    const cleanFull = (fullDescription.trim() || cleanShort).slice(0, 2000);
    const cleanWarranty = warranty.trim().slice(0, 80);
    const cleanSpecs = specsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 8);

    if (cleanName.length < 2) {
      setFormError('Product name must be at least 2 characters.');
      return;
    }
    if (cleanSku.length < 2) {
      setFormError('SKU must be at least 2 alphanumeric characters.');
      return;
    }
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      setFormError('Please enter a valid LKR price.');
      return;
    }
    if (cleanShort.length < 4) {
      setFormError('Short description must be at least 4 characters.');
      return;
    }
    if (!cleanImage) {
      setFormError('Please provide an image path or select a studio preset.');
      return;
    }

    const docId = editingProduct
      ? editingProduct.id
      : sanitizeId(`ee-${cleanSku}-${Date.now().toString(36)}`);

    setSaving(true);
    const docPath = `products/${docId}`;
    try {
      const existingSnap = await getDoc(doc(db, 'products', docId));
      if (existingSnap.exists()) {
        await updateDoc(doc(db, 'products', docId), {
          name: cleanName,
          category,
          sku: cleanSku,
          priceLkr: parsedPrice,
          availability,
          shortDescription: cleanShort,
          fullDescription: cleanFull,
          specs: cleanSpecs,
          imageUrl: cleanImage,
          warranty: cleanWarranty,
          featured,
          isPublished,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(doc(db, 'products', docId), {
          name: cleanName,
          category,
          sku: cleanSku,
          priceLkr: parsedPrice,
          availability,
          shortDescription: cleanShort,
          fullDescription: cleanFull,
          specs: cleanSpecs,
          imageUrl: cleanImage,
          warranty: cleanWarranty,
          featured,
          isPublished,
          updatedBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await onRefreshCatalog();
      setStatusMessage(`Saved "${cleanName}" to live cloud catalog.`);
      setEditingProduct(null);
      setIsCreating(false);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    } finally {
      setSaving(false);
    }
  };

  const handleQuickAvailabilityChange = async (
    prod: Product,
    nextAvailability: AvailabilityStatus
  ) => {
    if (!user || !isAdminVerified) return;
    setSaving(true);
    const docPath = `products/${prod.id}`;
    try {
      const existingSnap = await getDoc(doc(db, 'products', prod.id));
      if (existingSnap.exists()) {
        await updateDoc(doc(db, 'products', prod.id), {
          availability: nextAvailability,
          updatedBy: user.uid,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(doc(db, 'products', prod.id), {
          name: prod.name.slice(0, 140),
          category: prod.category,
          sku: sanitizeSku(prod.sku),
          priceLkr: prod.priceLkr,
          availability: nextAvailability,
          shortDescription: prod.shortDescription.slice(0, 280),
          fullDescription: prod.fullDescription.slice(0, 2000),
          specs: prod.specs.slice(0, 8),
          imageUrl: prod.imageUrl.slice(0, 600),
          warranty: prod.warranty.slice(0, 80),
          featured: prod.featured,
          isPublished: prod.isPublished,
          updatedBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await onRefreshCatalog();
      setStatusMessage(`Updated "${prod.name}" to ${nextAvailability}.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (prod: Product) => {
    if (!user || !isAdminVerified || !prod.isCloudSynced) return;
    setSaving(true);
    const docPath = `products/${prod.id}`;
    try {
      await deleteDoc(doc(db, 'products', prod.id));
      await onRefreshCatalog();
      setStatusMessage(
        INITIAL_PRODUCTS.some((p) => p.id === prod.id)
          ? `Reset "${prod.name}" back to default catalog state.`
          : `Removed "${prod.name}" from cloud catalog.`
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, docPath);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateEnquiryStatus = async (
    enquiryId: string,
    nextStatus: EnquiryRecord['status']
  ) => {
    if (!isAdminVerified) return;
    const docPath = `enquiries/${enquiryId}`;
    try {
      await updateDoc(doc(db, 'enquiries', enquiryId), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      await loadEnquiries();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    }
  };

  const displayedProducts =
    filterCat === 'all'
      ? products
      : products.filter((p) => p.category === filterCat);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Store Admin Console"
    >
      <div className="relative w-full max-w-5xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col">
        {/* Top Modal Bar */}
        <div className="px-6 py-4 bg-[#070B14] text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <h2 className="font-display text-lg font-bold">
              Eagle Eye Store Admin Console
            </h2>
            <p className="text-xs text-slate-400">
              Update products, prices, images, availability, and customer enquiries
            </p>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <button
                type="button"
                onClick={() => void signOut(auth)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-slate-700 rounded-lg"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin console"
              className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!user ? (
            <div className="max-w-md mx-auto py-12 text-center">
              <h3 className="font-display text-xl font-bold text-slate-950">
                Administrator Sign-In Required
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Sign in with the authorized store Google account to edit live catalog pricing, images, and availability.
              </p>
              {authError && (
                <p className="mt-4 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={handleSignIn}
                className="mt-6 px-6 py-3 text-sm font-semibold text-white bg-blue-900 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Continue with Google
              </button>
            </div>
          ) : checkingAdmin ? (
            <div className="py-16 text-center text-sm text-slate-600">
              Verifying administrator permissions...
            </div>
          ) : !isAdminVerified ? (
            <div className="max-w-md mx-auto py-12 text-center">
              <h3 className="font-display text-xl font-bold text-slate-950">
                Access Restricted
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Signed in as <span className="font-mono">{user.email}</span>. This account is not registered as a store administrator.
              </p>
              <button
                type="button"
                onClick={() => void signOut(auth)}
                className="mt-6 px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800"
              >
                Sign Out &amp; Switch Account
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Admin Navigation Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
                <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setActiveTab('products')}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                      activeTab === 'products'
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    <Package className="w-3.5 h-3.5" />
                    <span>Catalog Manager ({products.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('enquiries')}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                      activeTab === 'enquiries'
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    <Inbox className="w-3.5 h-3.5" />
                    <span>Customer Enquiries</span>
                  </button>
                </div>

                {activeTab === 'products' && !editingProduct && !isCreating && (
                  <button
                    type="button"
                    onClick={openNewProductForm}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-900 rounded-lg hover:bg-blue-800 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Product</span>
                  </button>
                )}
              </div>

              {statusMessage && (
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2 text-xs font-medium text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* PRODUCTS TAB */}
              {activeTab === 'products' && (
                <>
                  {editingProduct || isCreating ? (
                    <form
                      onSubmit={handleSaveProduct}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4"
                    >
                      <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
                        <h3 className="font-display text-base font-bold text-slate-950">
                          {isCreating
                            ? 'Add New Product / Service'
                            : `Editing: ${editingProduct?.name}`}
                        </h3>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="text-xs font-semibold text-slate-600 hover:text-slate-950"
                        >
                          Cancel
                        </button>
                      </div>

                      {formError && (
                        <p className="p-3 text-xs font-medium text-rose-800 bg-rose-50 border border-rose-200 rounded-lg">
                          {formError}
                        </p>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-800 mb-1">
                            Product Name *
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={140}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-800 mb-1">
                            Category *
                          </label>
                          <select
                            value={category}
                            onChange={(e) =>
                              setCategory(e.target.value as CategorySlug)
                            }
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                          >
                            {CATEGORIES.map((c) => (
                              <option key={c.slug} value={c.slug}>
                                {c.title}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-800 mb-1">
                            SKU Code *
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={48}
                            value={sku}
                            onChange={(e) => setSku(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-800 mb-1">
                            Price (LKR) *
                          </label>
                          <input
                            type="number"
                            min={0}
                            step={50}
                            required
                            value={priceLkr}
                            onChange={(e) => setPriceLkr(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-800 mb-1">
                            Availability Status *
                          </label>
                          <select
                            value={availability}
                            onChange={(e) =>
                              setAvailability(e.target.value as AvailabilityStatus)
                            }
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                          >
                            {AVAILABILITY_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-800 mb-1">
                            Warranty Label
                          </label>
                          <input
                            type="text"
                            maxLength={80}
                            value={warranty}
                            onChange={(e) => setWarranty(e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1">
                          Product Image URL or Studio Preset *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={600}
                          value={imageUrl}
                          onChange={(e) => setImageUrl(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
                        />
                        <div className="mt-2 flex flex-wrap gap-2">
                          {IMAGE_PRESETS.map((preset) => (
                            <button
                              key={preset.url + preset.label}
                              type="button"
                              onClick={() => setImageUrl(preset.url)}
                              className={`px-2.5 py-1 text-[11px] font-medium rounded border transition-colors ${
                                imageUrl === preset.url
                                  ? 'bg-blue-900 text-white border-blue-900'
                                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                              }`}
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1">
                          Short Summary (Card Text) *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={280}
                          value={shortDescription}
                          onChange={(e) => setShortDescription(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1">
                          Full Technical Description
                        </label>
                        <textarea
                          rows={3}
                          maxLength={2000}
                          value={fullDescription}
                          onChange={(e) => setFullDescription(e.target.value)}
                          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-800 mb-1">
                          Key Specifications (One per line, max 8)
                        </label>
                        <textarea
                          rows={4}
                          value={specsText}
                          onChange={(e) => setSpecsText(e.target.value)}
                          placeholder="5MP ColorVu sensor&#10;IP67 metal housing&#10;40m night vision"
                          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg font-mono"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-6 pt-2">
                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800">
                          <input
                            type="checkbox"
                            checked={isPublished}
                            onChange={(e) => setIsPublished(e.target.checked)}
                            className="rounded border-slate-300 text-blue-900"
                          />
                          <span>Published on Storefront</span>
                        </label>

                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800">
                          <input
                            type="checkbox"
                            checked={featured}
                            onChange={(e) => setFeatured(e.target.checked)}
                            className="rounded border-slate-300 text-blue-900"
                          />
                          <span>Featured Item</span>
                        </label>
                      </div>

                      <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={saving}
                          className="px-5 py-2 text-xs font-semibold text-white bg-blue-900 rounded-lg hover:bg-blue-800 disabled:opacity-60"
                        >
                          {saving ? 'Saving...' : 'Save Product Changes'}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <select
                          value={filterCat}
                          onChange={(e) =>
                            setFilterCat(e.target.value as CategorySlug | 'all')
                          }
                          className="px-3 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg"
                        >
                          <option value="all">
                            All 9 Categories ({products.length})
                          </option>
                          {CATEGORIES.map((c) => (
                            <option key={c.slug} value={c.slug}>
                              {c.title}
                            </option>
                          ))}
                        </select>

                        <span className="text-xs text-slate-500">
                          Edit any item or change availability inline to publish instantly.
                        </span>
                      </div>

                      <div className="border border-slate-200 rounded-xl overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                              <th className="py-3 px-4">Product</th>
                              <th className="py-3 px-4">Category</th>
                              <th className="py-3 px-4">Price</th>
                              <th className="py-3 px-4">Availability</th>
                              <th className="py-3 px-4 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {displayedProducts.map((prod) => (
                              <tr key={prod.id} className="hover:bg-slate-50/60">
                                <td className="py-3 px-4">
                                  <div className="font-semibold text-slate-950">
                                    {prod.name}
                                  </div>
                                  <div className="font-mono text-[11px] text-slate-500">
                                    {prod.sku}
                                    {!prod.isPublished && ' · Hidden'}
                                  </div>
                                </td>
                                <td className="py-3 px-4 text-xs text-slate-600">
                                  {CATEGORIES.find((c) => c.slug === prod.category)
                                    ?.shortTitle || prod.category}
                                </td>
                                <td className="py-3 px-4 font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                                  {formatLkr(prod.priceLkr)}
                                </td>
                                <td className="py-3 px-4">
                                  <select
                                    value={prod.availability}
                                    disabled={saving}
                                    onChange={(e) =>
                                      void handleQuickAvailabilityChange(
                                        prod,
                                        e.target.value as AvailabilityStatus
                                      )
                                    }
                                    aria-label={`Availability for ${prod.name}`}
                                    className="px-2.5 py-1 text-xs bg-white border border-slate-300 rounded-md"
                                  >
                                    {AVAILABILITY_OPTIONS.map((opt) => (
                                      <option key={opt} value={opt}>
                                        {opt}
                                      </option>
                                    ))}
                                  </select>
                                </td>
                                <td className="py-3 px-4 text-right whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => openEditorForProduct(prod)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-blue-900 bg-blue-50 hover:bg-blue-100 rounded-md mr-1.5"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" />
                                    <span>Edit</span>
                                  </button>
                                  {prod.isCloudSynced && (
                                    <button
                                      type="button"
                                      onClick={() => void handleDeleteProduct(prod)}
                                      aria-label={`Delete or reset ${prod.name}`}
                                      className="inline-flex items-center p-1.5 text-rose-700 hover:bg-rose-50 rounded-md"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* ENQUIRIES TAB */}
              {activeTab === 'enquiries' && (
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h3 className="font-display text-base font-bold text-slate-950">
                      Recent Website Enquiries
                    </h3>
                    <button
                      type="button"
                      onClick={() => void loadEnquiries()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {loadingEnquiries ? (
                    <div className="py-12 text-center text-sm text-slate-500">
                      Loading customer enquiries...
                    </div>
                  ) : enquiries.length === 0 ? (
                    <div className="py-12 text-center bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600">
                      No website enquiries received yet.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {enquiries.map((enq) => (
                        <div
                          key={enq.id}
                          className="p-4 bg-white border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                              <span className="font-semibold text-slate-950 text-sm">
                                {enq.name}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono">{enq.phone}</span>
                              <span aria-hidden="true">·</span>
                              <span>{enq.email}</span>
                              <span aria-hidden="true">·</span>
                              <span>{enq.createdAtLabel}</span>
                            </div>
                            <p className="text-xs font-semibold text-blue-900">
                              {enq.subject}
                            </p>
                            <p className="text-sm text-slate-700">{enq.message}</p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              value={enq.status}
                              onChange={(e) =>
                                void handleUpdateEnquiryStatus(
                                  enq.id,
                                  e.target.value as EnquiryRecord['status']
                                )
                              }
                              aria-label={`Status for enquiry from ${enq.name}`}
                              className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="resolved">Resolved</option>
                            </select>

                            <a
                              href={buildWhatsAppUrl(
                                `Hello ${enq.name}, following up on your Eagle Eye CCTV Network enquiry regarding "${enq.subject}".`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-blue-900 hover:bg-blue-800 rounded-lg"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>Reply</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
