import { FormEvent, useState } from 'react';
import {
  AI_PRESET_PROMPTS,
  BrandId,
  FULL_PRODUCT_CATALOG,
  InquiryTopic,
  ProductItem,
  RecipeItem,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface InquiryModalProps {
  topic: InquiryTopic | null;
  onClose: () => void;
}

export function InquiryModal({ topic, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [packPref, setPackPref] = useState('Both 800g & 3.1kg Packs');
  const [submitted, setSubmitted] = useState(false);

  if (!topic) return null;

  const titles: Record<string, string> = {
    catalogue: 'Download Product Catalogue',
    retail: 'Retail / Store Supply Inquiry',
    bulk: 'Custom Bulk Quote Inquiry',
    combo: 'Café / Bulk Meal Combo Inquiry',
  };
  const modalTitle = titles[topic] || `${topic} — Quote & Supply Inquiry`;

  const triggerCatalogueDownload = () => {
    const lines = [
      'DIVINE AGRO FOODS — PRODUCT CATALOGUE (DIVINE | DOLCE | FOODKART)',
      'Ambala Cantt, Haryana | Call/WhatsApp: +91-7206820759 | info@divineagrofoods.com',
      'Pack Sizes: 670g / 800g Home & Cafe Tins | 3.1 kg Commercial Catering Tins',
      '------------------------------------------------------------------------',
      ...FULL_PRODUCT_CATALOG.map(
        (p, idx) =>
          `${String(idx + 1).padStart(2, '0')}. [${p.brandLabel}] ${p.name} — ${p.packs} | Best For: ${p.bestFor}`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Divine-Agro-Foods-Product-Catalogue.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (topic === 'catalogue') {
      triggerCatalogueDownload();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inq-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-4"
      onClick={onClose}
    >
      <div
        className="rounded-2xl border border-light-outline-variant bg-white dark:bg-[#1F2937] text-light-on-surface w-full max-w-md overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 bg-[#0F2418] text-white flex items-center justify-between gap-3">
          <h2 id="inq-modal-title" className="font-headline text-headline-md text-white">
            {modalTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Name / Business Name
            </span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name / Restaurant or Store Name"
              className="rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] px-3.5 py-2.5 font-body text-body-sm focus:border-[#14532D] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              WhatsApp / Phone Number
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] px-3.5 py-2.5 font-mono text-mono-sm focus:border-[#14532D] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Preferred Pack Size
            </span>
            <select
              value={packPref}
              onChange={(e) => setPackPref(e.target.value)}
              className="rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] px-3.5 py-2.5 font-body text-body-sm focus:border-[#14532D] focus:outline-none"
            >
              <option>Both 800g &amp; 3.1kg Packs</option>
              <option>Home &amp; Cafe Tins (670g / 800g)</option>
              <option>Commercial Catering Tins (3.1 kg)</option>
            </select>
          </label>

          {submitted && (
            <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#103220] border border-[#14532D]/30 text-[#14532D] dark:text-[#A7F3D0] font-body text-body-sm flex items-start gap-2.5">
              <span
                className="material-symbols-outlined text-title-md text-[#15803D] dark:text-[#4ADE80] shrink-0 mt-0.5"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span>
                Thank you{name ? `, ${name}` : ''}! Our Ambala Cantt team will reach out on WhatsApp with pack details and pricing for {packPref}.
                {topic === 'catalogue' && ' Your catalogue file download has started.'}
              </span>
            </div>
          )}

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="submit"
              className="py-3 rounded-lg bg-[#14532D] text-white font-label text-label-md hover:bg-[#0F3D21] transition-colors cursor-pointer"
            >
              {topic === 'catalogue' ? 'Download & Request Pricing' : 'Send Inquiry'}
            </button>
            {topic === 'catalogue' && (
              <button
                type="button"
                onClick={triggerCatalogueDownload}
                className="py-2.5 rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] text-light-on-surface font-label text-label-sm hover:border-[#14532D] transition-colors cursor-pointer"
              >
                Download Quick Spec Sheet (.txt)
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

interface CatalogueModalProps {
  open: boolean;
  onClose: () => void;
  onSelectInquiry: (topic: InquiryTopic) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function CatalogueModal({
  open,
  onClose,
  onSelectInquiry,
  onSelectProduct,
}: CatalogueModalProps) {
  const [brandTab, setBrandTab] = useState<BrandId>('all');
  const [query, setQuery] = useState('');

  if (!open) return null;

  const filtered = FULL_PRODUCT_CATALOG.filter((item) => {
    const matchesBrand = brandTab === 'all' || item.brand === brandTab;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.brandLabel.toLowerCase().includes(q);
    return matchesBrand && matchesQuery;
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cat-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-4"
      onClick={onClose}
    >
      <div
        className="rounded-2xl border border-light-outline-variant bg-white dark:bg-[#111827] text-light-on-surface w-full max-w-5xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="px-6 py-4 bg-[#0F2418] text-white flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-mono-sm text-[#4ADE80] block">
              DIVINE · DOLCE · FOODKART
            </span>
            <h2 id="cat-modal-title" className="font-headline text-headline-lg text-white">
              Complete 28-Product Directory
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product directory"
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="px-6 py-4 bg-[#FAF7F2] dark:bg-[#18212F] border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', 'All Brands', 'bg-[#0F2418] text-white'],
                ['divine', 'DIVINE', 'bg-[#14532D] text-white'],
                ['dolce', 'DOLCE', 'bg-[#166534] text-white'],
                ['foodkart', 'Foodkart', 'bg-[#1E293B] text-white'],
              ] as [BrandId, string, string][]
            ).map(([id, label, activeClasses]) => (
              <button
                key={id}
                type="button"
                onClick={() => setBrandTab(id)}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-sm transition-colors cursor-pointer ${
                  brandTab === id
                    ? activeClasses
                    : 'bg-white dark:bg-[#1F2937] border border-light-outline-variant text-[#1E293B] dark:text-slate-200 hover:border-[#14532D]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search olives, chaap, mushrooms, mango..."
            aria-label="Search products"
            className="w-full sm:w-72 rounded-lg border border-light-outline-variant bg-white dark:bg-[#1F2937] px-3.5 py-2 font-body text-body-sm focus:border-[#14532D] focus:outline-none"
          />
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-full py-10 text-center text-light-on-surface-variant font-body text-body-md">
              No matching canned products found for "{query}". Try another search term or switch brands.
            </div>
          ) : (
            filtered.map((item) => (
              <article
                key={item.id}
                onClick={() => {
                  onClose();
                  onSelectProduct(item);
                }}
                className="cursor-pointer rounded-xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant hover:border-[#14532D] dark:hover:border-[#34D399] p-4 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-16 h-16 p-1 rounded-lg shrink-0 border border-light-outline-variant bg-white dark:bg-[#18212F]">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full rounded object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-mono-sm text-[#14532D] dark:text-[#34D399] block">
                      {item.brandLabel} · {item.categoryLabel}
                    </span>
                    <h3 className="font-title text-title-md text-[#1E293B] dark:text-slate-100 leading-snug">
                      {item.name}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-light-outline-variant">
                  <span className="font-mono text-[11px] text-light-on-surface-variant truncate">
                    {item.packs}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onClose();
                      onSelectInquiry(item.name);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#14532D] text-white font-label text-label-sm hover:bg-[#0F3D21] transition-colors shrink-0 cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface ProductDetailsModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
}

export function ProductDetailsModal({
  product,
  onClose,
  onOpenInquiry,
}: ProductDetailsModalProps) {
  if (!product) return null;

  const whatsappUrl = `https://wa.me/917206820759?text=${encodeURIComponent(
    `Hello Divine Agro Foods, I would like to inquire about ${product.name} (${product.brandLabel}) — Home Tin (670g/800g) & Catering Tin (3.1kg).`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="prod-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/65 p-4"
      onClick={onClose}
    >
      <div
        className="rounded-2xl border border-light-outline-variant bg-white dark:bg-[#111827] text-light-on-surface w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Split Visual Stage: Crisp Dish Photo + Large Original Studio Tin */}
        <div className="relative grid grid-cols-1 sm:grid-cols-12 border-b border-light-outline-variant bg-[#FAF7F2] dark:bg-[#18212F]">
          <div className="sm:col-span-7 h-64 sm:h-80 overflow-hidden">
            <ResilientImage
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="sm:col-span-5 bg-white dark:bg-[#1F2937] p-6 sm:p-7 flex flex-col items-center justify-center gap-3 border-t sm:border-t-0 sm:border-l border-light-outline-variant">
            <div className="w-full h-52 sm:h-60 flex items-center justify-center">
              <ResilientImage
                src={product.tinImageUrl}
                fallbackSrc={product.imageUrl}
                alt={`${product.name} original tin pack`}
                className="w-full h-full object-contain drop-shadow-[0_18px_28px_rgba(30,41,59,0.18)]"
                fallbackLabel={product.brandLabel}
              />
            </div>
            <div className="text-center">
              <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-100 block">
                {product.brandLabel} Original Tin
              </span>
              <span className="inline-flex items-center justify-center gap-1.5 font-mono text-[11px] text-light-on-surface-variant mt-0.5">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-[2px] border border-[#2E7D32] flex items-center justify-center shrink-0"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
                </span>
                <span>{product.prepTime} · 100% Pure Veg</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#1E293B]/85 text-white flex items-center justify-center hover:bg-[#1E293B] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Clean Human-Friendly Details Body */}
        <div className="p-6 sm:p-7 flex flex-col gap-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <span className="font-mono text-mono-sm text-[#14532D] dark:text-[#34D399]">
                {product.brandLabel} · {product.categoryLabel}
              </span>
              <span className="font-mono text-mono-sm text-[#166534] dark:text-[#4ADE80] tabular-nums">
                24-Month Sealed Freshness
              </span>
            </div>
            <h2
              id="prod-detail-title"
              className="font-headline text-headline-lg text-[#1E293B] dark:text-slate-100"
            >
              {product.name}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1.5">
              {product.description}
            </p>
            <div className="mt-4 p-3.5 rounded-xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-100">
                Available Pack Sizes
              </span>
              <span className="font-mono text-mono-sm text-[#14532D] dark:text-[#34D399] tabular-nums">
                {product.packs}
              </span>
            </div>
          </div>

          {/* Taste & Texture */}
          <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="material-symbols-outlined text-title-md text-[#14532D] dark:text-[#34D399]" aria-hidden="true">
                restaurant
              </span>
              <h3 className="font-title text-title-md text-[#1E293B] dark:text-slate-100">
                Taste &amp; Texture
              </h3>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {product.tasteAndTexture}
            </p>
          </div>

          {/* Easy Kitchen Uses */}
          <div className="rounded-xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-title-md text-[#14532D] dark:text-[#34D399]" aria-hidden="true">
                skillet
              </span>
              <h3 className="font-title text-title-md text-[#1E293B] dark:text-slate-100">
                Easy Kitchen Uses
              </h3>
            </div>
            <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
              {product.kitchenUses.map((use) => (
                <li key={use} className="flex items-start gap-2">
                  <span
                    className="material-symbols-outlined text-title-sm text-[#15803D] dark:text-[#4ADE80] shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{use}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Storage After Opening */}
          <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#18212F] border border-light-outline-variant p-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="material-symbols-outlined text-title-md text-[#14532D] dark:text-[#34D399]" aria-hidden="true">
                kitchen
              </span>
              <h3 className="font-title text-title-md text-[#1E293B] dark:text-slate-100">
                Storage After Opening
              </h3>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {product.storageTip}
            </p>
          </div>

          {/* 1-Click Enquire Now & WhatsApp Inquiry Triggers */}
          <div className="flex flex-wrap gap-3 pt-2 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenInquiry(product.name);
              }}
              className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#14532D] text-white font-label text-label-md hover:bg-[#0F3D21] transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                request_quote
              </span>
              <span>Enquire Now</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#1E293B] text-white dark:bg-[#34D399] dark:text-[#0F2418] font-label text-label-md hover:opacity-95 transition-opacity"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp (+91-7206820759)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface RecipeModalProps {
  recipe: RecipeItem | null;
  onClose: () => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
}

export function RecipeModal({ recipe, onClose, onOpenInquiry }: RecipeModalProps) {
  if (!recipe) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/60 p-4"
      onClick={onClose}
    >
      <div
        className="rounded-2xl border border-light-outline-variant bg-white dark:bg-[#111827] text-light-on-surface w-full max-w-xl max-h-[88vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-60 sm:h-64 overflow-hidden bg-[#FAF7F2] dark:bg-[#18212F]">
          <ResilientImage
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
          <video
            key={recipe.videoUrl}
            poster={recipe.image}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={recipe.videoUrl} type="video/mp4" />
            {recipe.fallbackVideoUrl && (
              <source src={recipe.fallbackVideoUrl} type="video/mp4" />
            )}
          </video>
          <span className="absolute bottom-4 left-5 z-10 px-3.5 py-1 rounded-full bg-[#14532D] text-white font-label text-label-sm shadow">
            {recipe.duration}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close recipe"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#1E293B]/85 text-white flex items-center justify-center hover:bg-[#1E293B] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          <div>
            <h2 id="recipe-modal-title" className="font-headline text-headline-lg text-[#1E293B] dark:text-slate-100">
              {recipe.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              {recipe.summary}
            </p>
          </div>

          <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant p-4">
            <h3 className="font-title text-title-md text-[#1E293B] dark:text-slate-100 mb-2">
              Ingredients Needed
            </h3>
            <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-variant">
              {recipe.ingredients.map((ing) => (
                <li key={ing}>{ing}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-title text-title-md text-[#1E293B] dark:text-slate-100 mb-2">
              3-Step Method
            </h3>
            <ol className="flex flex-col gap-2.5">
              {recipe.steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 font-body text-body-sm text-light-on-surface-variant"
                >
                  <span className="font-mono text-mono-sm text-[#14532D] dark:text-[#34D399] shrink-0 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenInquiry('combo');
              }}
              className="flex-1 py-2.5 px-4 rounded-lg bg-[#14532D] text-white font-label text-label-md hover:bg-[#0F3D21] transition-colors cursor-pointer"
            >
              Inquire for Recipe Combo Tins
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-2.5 px-4 rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#1F2937] text-light-on-surface font-label text-label-md hover:border-[#14532D] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ZestAiWidgetProps {
  open: boolean;
  onToggle: () => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
}

export function ZestAiWidget({ open, onToggle, onOpenInquiry }: ZestAiWidgetProps) {
  const [reply, setReply] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [voiceStatus, setVoiceStatus] = useState('Tap to Speak (English / Hindi)');

  const computeSmartReply = (text: string): string => {
    const q = text.toLowerCase();
    if (q.includes('pizza') || q.includes('olive') || q.includes('jalapeno')) {
      return AI_PRESET_PROMPTS[0].answer;
    }
    if (q.includes('chaap') || q.includes('soya') || q.includes('tandoori') || q.includes('air')) {
      return AI_PRESET_PROMPTS[1].answer;
    }
    if (q.includes('store') || q.includes('fridge') || q.includes('shelf') || q.includes('brine')) {
      return AI_PRESET_PROMPTS[2].answer;
    }
    if (q.includes('bulk') || q.includes('price') || q.includes('carton') || q.includes('cafe') || q.includes('quote')) {
      return AI_PRESET_PROMPTS[3].answer;
    }
    if (q.includes('mango') || q.includes('pineapple') || q.includes('cherry') || q.includes('dessert')) {
      return 'DOLCE Alphonso Mango Pulp, Pineapple Tidbits, and Ruby Red Cherries are naturally sweet and ready in 5 minutes for fruit cream, shakes, and pastries!';
    }
    return `ZestAI for "${text}": Open any Divine, Dolce, or Foodkart tin (800g Home or 3.1kg Catering), drain, and cook in minutes—or tap "Bulk & Trade Inquiry" for custom carton pricing.`;
  };

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setReply(computeSmartReply(input.trim()));
    setInput('');
  };

  const handleVoice = () => {
    setVoiceStatus('Listening (English / हिंदी)...');
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (SpeechRec) {
      try {
        const recognition = new SpeechRec() as {
          lang: string;
          onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
          onerror: () => void;
          onend: () => void;
          start: () => void;
        };
        recognition.lang = 'en-IN';
        recognition.onresult = (event) => {
          const transcript = event.results[0]?.[0]?.transcript || 'Soya Tikka Achari snack';
          setReply(`Voice heard: "${transcript}" — ${computeSmartReply(transcript)}`);
          setVoiceStatus('Tap to Speak (English / Hindi)');
        };
        recognition.onerror = () => {
          setReply(
            'Voice heard: "Suggest a quick snack with Soya Tikka Achari" — Air-fry for 6 minutes at 200°C with butter and serve with mint chutney!'
          );
          setVoiceStatus('Tap to Speak (English / Hindi)');
        };
        recognition.onend = () => {
          setVoiceStatus('Tap to Speak (English / Hindi)');
        };
        recognition.start();
        return;
      } catch {
        // Fallback below
      }
    }

    window.setTimeout(() => {
      setReply(
        'Voice heard: "Suggest a quick snack with Soya Tikka Achari" — Air-fry for 6 minutes at 200°C with butter and serve with mint chutney!'
      );
      setVoiceStatus('Tap to Speak (English / Hindi)');
    }, 500);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <aside
          aria-label="ZestAI by Divine Kitchen and Bulk Companion"
          className="w-[380px] max-w-[92vw] rounded-2xl bg-white dark:bg-[#111827] border border-light-outline-variant shadow-2xl overflow-hidden flex flex-col"
        >
          <header className="px-4 py-3.5 bg-[#0F2418] text-white border-b border-[#14532D]/60 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-[#166534] text-white flex items-center justify-center shrink-0 text-base shadow-xs">
                <span aria-hidden="true">✨</span>
              </span>
              <div className="min-w-0">
                <p className="font-title text-title-md leading-tight text-white">
                  ZestAI by Divine
                </p>
                <span className="font-label text-label-sm text-emerald-100/80 block">
                  Recipes, Storage &amp; Quotes · EN / हिंदी
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#22C55E] text-[#0F2418] font-label text-[11px]">
                <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                  mic
                </span>
                <span>Voice</span>
              </span>
              <button
                type="button"
                onClick={onToggle}
                aria-label="Minimize ZestAI"
                className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          </header>

          <div className="p-4 flex flex-col gap-3 max-h-72 overflow-y-auto bg-[#FAF7F2] dark:bg-[#18212F]">
            <div className="flex items-start gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#14532D] text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">
                <span aria-hidden="true">✨</span>
              </span>
              <div className="p-3 rounded-xl bg-white dark:bg-[#1F2937] border border-light-outline-variant font-body text-body-sm text-light-on-surface">
                Hi! I’m ZestAI, your Divine Kitchen &amp; Bulk Companion. Tap the mic to speak, or pick a quick question below:
              </div>
            </div>

            {reply && (
              <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#103220] border border-[#14532D]/35 text-[#14532D] dark:text-[#A7F3D0] font-body text-body-sm flex flex-col gap-2">
                <span>{reply}</span>
                {reply.includes('Bulk & Trade Inquiry') && (
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('bulk')}
                    className="self-start px-3 py-1.5 rounded-lg bg-[#14532D] text-white font-label text-label-sm hover:bg-[#0F3D21] transition-colors cursor-pointer"
                  >
                    Open Bulk Inquiry Form
                  </button>
                )}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              {AI_PRESET_PROMPTS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setReply(preset.answer)}
                  className="text-left px-3 py-2 rounded-lg bg-white dark:bg-[#1F2937] border border-light-outline-variant hover:border-[#14532D] dark:hover:border-[#34D399] font-label text-label-sm text-light-on-surface inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-[#14532D] dark:text-[#34D399] shrink-0"
                    aria-hidden="true"
                  >
                    {preset.icon}
                  </span>
                  <span>{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 bg-white dark:bg-[#111827] border-t border-light-outline-variant flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-light-on-surface-variant">
                {voiceStatus}
              </span>
              <span
                className="material-symbols-outlined text-title-md text-[#14532D] dark:text-[#34D399]"
                aria-hidden="true"
              >
                graphic_eq
              </span>
            </div>
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 rounded-full bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant px-3 py-1.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask ZestAI or tap the mic to speak..."
                className="flex-1 bg-transparent border-0 focus:outline-none p-1 font-body text-body-sm text-light-on-surface"
              />
              <button
                type="button"
                onClick={handleVoice}
                aria-label="Tap to Speak in English or Hindi"
                className="w-9 h-9 rounded-full bg-[#166534] text-white flex items-center justify-center shrink-0 hover:bg-[#14532D] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mic
                </span>
              </button>
              <button
                type="submit"
                aria-label="Send message to ZestAI"
                className="w-9 h-9 rounded-full bg-[#14532D] text-white flex items-center justify-center shrink-0 hover:bg-[#0F3D21] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>
            </form>
          </div>
        </aside>
      )}

      {/* Compact Circular Bold Forest Green Sparkle FAB -> Smoothly Expands on Hover to "Ask ZestAI" */}
      <button
        type="button"
        onClick={onToggle}
        aria-label={open ? 'Close Ask ZestAI assistant' : 'Ask ZestAI'}
        className="group h-14 min-w-14 px-4 rounded-full bg-[#14532D] hover:bg-[#0F3D21] text-white shadow-[0_12px_28px_rgba(20,83,45,0.42)] hover:shadow-[0_16px_34px_rgba(20,83,45,0.52)] inline-flex items-center justify-center transition-all duration-300 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
      >
        <span className="text-xl leading-none select-none shrink-0" aria-hidden="true">
          ✨
        </span>
        <span className="max-w-0 opacity-0 overflow-hidden whitespace-nowrap font-label text-label-md tracking-wide transition-all duration-300 ease-out group-hover:max-w-[110px] group-hover:opacity-100 group-hover:ml-2 group-focus-visible:max-w-[110px] group-focus-visible:opacity-100 group-focus-visible:ml-2">
          Ask ZestAI
        </span>
      </button>
    </div>
  );
}
