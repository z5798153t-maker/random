import { useState } from 'react';
import {
  BrandId,
  CategoryId,
  FULL_PRODUCT_CATALOG,
  IMAGES,
  InquiryTopic,
  ORIGINAL_TINS,
  ProductItem,
} from '../../data/catalog';
import { EditorialRangeGrid } from '../EditorialRangeGrid';
import { NavTabId } from '../Header';
import { ProductCard } from '../ProductCard';
import { ResilientImage } from '../ResilientImage';
import { FamilyMomentsSection, ProudlyMadeInIndiaBanner } from '../StorytellingSections';

interface HomeTabProps {
  onNavigateToProducts: (category?: CategoryId, brand?: BrandId) => void;
  onNavigateTab: (tab: NavTabId) => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
  onOpenProductDetails: (product: ProductItem) => void;
}

const SPOTLIGHT_PRODUCT_IDS = [
  'soya-tikka-achari',
  'black-olive-slices',
  'mango-pulp',
  'button-mushroom-whole-gold',
];

const UNIQUE_REVIEWS = [
  {
    name: 'Chef Rohan Malhotra',
    role: 'Café Owner, New Delhi',
    quote:
      'DOLCE sliced black olives and Foodkart jalapenos save our kitchen over 90 minutes every morning with crisp, even slices.',
  },
  {
    name: 'Meera Kapoor',
    role: 'Home Baker, Chandigarh',
    quote:
      'Alphonso Mango Pulp and Pineapple Slices taste like peak summer fruit all year. Desserts come together in five minutes.',
  },
  {
    name: 'Harpreet Singh Gill',
    role: 'Caterer, Ambala & Ludhiana',
    quote:
      'Switching to DIVINE 3.1kg Soya Tikka Achari removed raw spoilage and keeps every single wedding batch consistent.',
  },
  {
    name: 'Ananya Rao',
    role: 'Cloud Kitchen Founder, Bengaluru',
    quote:
      'Every tin of Foodkart Button Mushrooms and Sweet Corn has plump pieces and honest drained weight.',
  },
];

export function HomeTab({
  onNavigateToProducts,
  onNavigateTab,
  onOpenInquiry,
  onOpenProductDetails,
}: HomeTabProps) {
  const [reviewIdx, setReviewIdx] = useState(0);

  const spotlightProducts = SPOTLIGHT_PRODUCT_IDS.map((id) =>
    FULL_PRODUCT_CATALOG.find((p) => p.id === id)
  ).filter((p): p is ProductItem => Boolean(p));

  const activeReview = UNIQUE_REVIEWS[reviewIdx];

  return (
    <div className="flex flex-col">
      {/* 1. CLEAN WELCOMING HERO (Warm Ivory) — 1 Headline + 2-Line Description + 2 Clean Buttons + Hero Tin Visual */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] border-b border-light-outline-variant py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-[#1E293B] dark:text-white text-balance">
              Farm-Fresh Taste, Ready in Minutes.
            </h1>

            <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 max-w-xl leading-relaxed">
              Wholesome mushrooms, olives, Alphonso mango pulp, and ready-to-cook soya chaap—packed
              hygienically in Ambala Cantt for everyday home kitchens and restaurants.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigateToProducts('all', 'all')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Products</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenInquiry('retail')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] text-[#1E293B] dark:text-white hover:border-[#14532D] hover:text-[#14532D] dark:hover:border-[#34D399] dark:hover:text-[#34D399] font-label text-label-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Enquire Now</span>
              </button>
            </div>
          </div>

          {/* Right: Clean Bright Visual of Food & Original Tins */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white dark:bg-[#1F2937] p-4 border border-light-outline-variant shadow-[0_18px_46px_rgba(30,41,59,0.08)] flex flex-col gap-4">
              <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#FAF7F2]">
                <ResilientImage
                  src={IMAGES.heroFlatlay}
                  alt="Divine Agro Foods fresh dishes including olives, mushrooms, mango pulp, and soya chaap"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1">
                {[
                  { url: ORIGINAL_TINS.soyaTikkaAchari, name: 'DIVINE Soya Chaap' },
                  { url: ORIGINAL_TINS.mangoPulp, name: 'DOLCE Mango Pulp' },
                  { url: ORIGINAL_TINS.buttonMushroom, name: 'Foodkart Mushrooms' },
                ].map((tin) => (
                  <div
                    key={tin.name}
                    className="rounded-xl bg-[#FAF7F2] dark:bg-[#111827] border border-light-outline-variant p-3 flex flex-col items-center justify-center gap-1.5"
                  >
                    <ResilientImage
                      src={tin.url}
                      alt={tin.name}
                      className="h-20 w-auto object-contain drop-shadow-[0_8px_14px_rgba(30,41,59,0.16)]"
                      fallbackLabel={tin.name}
                    />
                    <span className="font-body text-xs text-[#475569] dark:text-slate-300 text-center">
                      {tin.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP OUR 5 EVERYDAY RANGES (Pure White) */}
      <EditorialRangeGrid onSelectCategory={(cat) => onNavigateToProducts(cat, 'all')} />

      {/* 3. FOUR FAVORITES ACROSS INDIAN KITCHENS (Warm Ivory) */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] py-20 sm:py-24 border-b border-light-outline-variant">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
                Customer Favorites
              </h2>
              <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-2">
                Four everyday tins loved by home cooks, bakers, and chefs across India.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigateToProducts('all', 'all')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>View All 28 Products</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {spotlightProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenDetails={onOpenProductDetails}
                onOpenInquiry={onOpenInquiry}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. LESS PREP TIME, MORE FAMILY MOMENTS (Pure White) */}
      <FamilyMomentsSection surfaceClass="bg-white dark:bg-[#111827]" />

      {/* 5. PROUDLY MADE IN INDIA BANNER (Warm Ivory) */}
      <ProudlyMadeInIndiaBanner
        variant="home"
        surfaceClass="bg-[#FAF7F2] dark:bg-[#18212F]"
        onReadStory={() => onNavigateTab('contact')}
        onExploreProducts={() => onNavigateToProducts('all', 'all')}
      />

      {/* 6. SIMPLE CUSTOMER REVIEWS WITH GOLDEN SAFFRON STARS (Pure White) */}
      <section className="bg-white dark:bg-[#111827] py-20 sm:py-24 border-b border-light-outline-variant">
        <div className="max-w-[820px] mx-auto px-4 sm:px-8 text-center">
          <h2 className="font-display text-display-md text-[#1E293B] dark:text-white mb-3">
            Trusted by Home Cooks &amp; Chefs
          </h2>
          <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mb-10">
            Real feedback from kitchens across India.
          </p>

          <div className="rounded-2xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant p-8 sm:p-12 flex flex-col items-center gap-6">
            <div className="flex items-center gap-1 text-[#15803D] dark:text-[#4ADE80]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  star
                </span>
              ))}
            </div>

            <blockquote className="font-headline text-headline-md text-[#1E293B] dark:text-white max-w-xl leading-relaxed">
              “{activeReview.quote}”
            </blockquote>

            <div>
              <p className="font-title text-title-md text-[#1E293B] dark:text-white">
                {activeReview.name}
              </p>
              <p className="font-body text-body-sm text-[#475569] dark:text-slate-300">
                {activeReview.role}
              </p>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() =>
                  setReviewIdx((prev) => (prev - 1 + UNIQUE_REVIEWS.length) % UNIQUE_REVIEWS.length)
                }
                aria-label="Previous review"
                className="w-10 h-10 rounded-full border border-light-outline-variant bg-white dark:bg-[#111827] hover:border-[#14532D] dark:hover:border-[#34D399] text-[#1E293B] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
              </button>

              <div className="flex items-center gap-2">
                {UNIQUE_REVIEWS.map((r, idx) => (
                  <button
                    key={r.name}
                    type="button"
                    aria-label={`Review by ${r.name}`}
                    onClick={() => setReviewIdx(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === reviewIdx
                        ? 'w-7 bg-[#14532D] dark:bg-[#34D399]'
                        : 'w-2 bg-slate-300 dark:bg-slate-600 hover:bg-[#14532D]/60'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setReviewIdx((prev) => (prev + 1) % UNIQUE_REVIEWS.length)}
                aria-label="Next review"
                className="w-10 h-10 rounded-full border border-light-outline-variant bg-white dark:bg-[#111827] hover:border-[#14532D] dark:hover:border-[#34D399] text-[#1E293B] dark:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SIMPLE PARTNER CTA (Warm Ivory) */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-10 sm:p-14 flex flex-wrap items-center justify-between gap-8">
            <div className="max-w-xl flex flex-col gap-2.5">
              <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
                Partner With Divine Agro Foods
              </h2>
              <p className="font-body text-body-lg text-[#475569] dark:text-slate-300">
                Direct factory supply for supermarkets, cafés, restaurants, and regional distributors.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigateTab('distributor')}
                className="px-7 py-3.5 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Become a Distributor
              </button>
              <button
                type="button"
                onClick={() => onOpenInquiry('bulk')}
                className="px-7 py-3.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-[#1E293B] dark:text-white hover:border-[#14532D] hover:text-[#14532D] dark:hover:border-[#34D399] dark:hover:text-[#34D399] font-label text-label-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
