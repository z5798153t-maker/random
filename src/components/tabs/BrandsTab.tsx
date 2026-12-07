import { useState } from 'react';
import {
  BrandId,
  FULL_PRODUCT_CATALOG,
  IMAGES,
  InquiryTopic,
  ORIGINAL_TINS,
  ProductItem,
} from '../../data/catalog';
import { ProductCard } from '../ProductCard';
import { ResilientImage } from '../ResilientImage';

interface BrandsTabProps {
  onNavigateToBrandProducts: (brand: BrandId) => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
  onOpenProductDetails: (product: ProductItem) => void;
}

type OfficialBrandKey = Exclude<BrandId, 'all'>;

interface BrandIdentitySpec {
  id: OfficialBrandKey;
  name: string;
  subtitle: string;
  story: string;
  heroTinUrl: string;
  heroTinAlt: string;
  topAccentBar: string;
}

const HERITAGE_KITCHEN_IMAGE =
  '/src/assets/images/brands_heritage_kitchen_1796626545444.jpg';

const BRAND_IDENTITIES: BrandIdentitySpec[] = [
  {
    id: 'divine',
    name: 'DIVINE',
    subtitle: 'The Power of Purity',
    story:
      'Our flagship heritage label bringing pristine, farm-fresh ingredients to Indian homes.',
    heroTinUrl: ORIGINAL_TINS.soyaTikkaAchari,
    heroTinAlt: 'Original DIVINE Soya Tikka Achari Tin',
    topAccentBar: 'bg-[#14532D]',
  },
  {
    id: 'dolce',
    name: 'DOLCE',
    subtitle: 'Orchard & Patisserie',
    story:
      'Premium orchard fruits, sweet pulps, and café-grade garnishes crafted for bakeries and dessert artisans.',
    heroTinUrl: ORIGINAL_TINS.mangoPulp,
    heroTinAlt: 'Original DOLCE Alphonso Mango Pulp Tin',
    topAccentBar: 'bg-[#166534]',
  },
  {
    id: 'foodkart',
    name: 'Foodkart',
    subtitle: 'Fast Kitchen & HoReCa',
    story:
      'High-yield, bulk-grade ingredients engineered for restaurants, cloud kitchens, and catering professionals.',
    heroTinUrl: ORIGINAL_TINS.buttonMushroom,
    heroTinAlt: 'Original Foodkart Button Mushroom Tin',
    topAccentBar: 'bg-[#1E293B]',
  },
];

function BrandLogoLockup({ brandId }: { brandId: OfficialBrandKey }) {
  if (brandId === 'divine') {
    return (
      <div className="h-16 px-5 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
        <ResilientImage
          src={IMAGES.divineLogo}
          fallbackSrc={IMAGES.divineLogoFallback}
          alt="DIVINE Official Brand Logo"
          className="h-10 w-auto object-contain"
          fallbackLabel="DIVINE"
        />
      </div>
    );
  }

  if (brandId === 'dolce') {
    return (
      <div className="h-16 px-6 rounded-xl bg-[#FAF7F2] dark:bg-[#111827] border border-light-outline-variant flex items-center justify-center">
        <span className="font-display italic font-semibold text-3xl text-[#14532D] dark:text-[#34D399] leading-none">
          Dolce
        </span>
      </div>
    );
  }

  return (
    <div className="h-16 px-6 rounded-xl bg-[#FAF7F2] dark:bg-[#111827] border border-light-outline-variant flex items-center justify-center">
      <span className="font-title font-extrabold text-2xl tracking-tight text-[#1E293B] dark:text-white leading-none">
        Food<span className="text-[#14532D] dark:text-[#34D399]">kart</span>
      </span>
    </div>
  );
}

const THREE_PROMISES = [
  {
    title: '100% Traceable Sourcing',
    body: 'Direct seasonal procurement from trusted Indian farms, hand-graded for natural aroma and uniform size.',
  },
  {
    title: 'Zero-Touch Canning in Ambala',
    body: 'Cleaned, blanched, and sealed at our Ambala Cantt facility for 24 months of natural freshness.',
  },
  {
    title: 'Built for Every Kitchen',
    body: 'Available in 670g / 800g family tins and 3.1kg commercial packs for homes, cafés, and caterers.',
  },
];

export function BrandsTab({
  onOpenInquiry,
  onOpenProductDetails,
}: BrandsTabProps) {
  const [revealedBrand, setRevealedBrand] = useState<OfficialBrandKey | null>(null);

  const handleRevealBrand = (brandId: OfficialBrandKey) => {
    setRevealedBrand(brandId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToBrands = () => {
    setRevealedBrand(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (revealedBrand) {
    const activeBrandSpec =
      BRAND_IDENTITIES.find((b) => b.id === revealedBrand) || BRAND_IDENTITIES[0];
    const filteredProducts = FULL_PRODUCT_CATALOG.filter(
      (p) => p.brand === revealedBrand
    );

    return (
      <div className="flex flex-col bg-[#FAF7F2] dark:bg-[#18212F] min-h-[75vh]">
        {/* Top Back Navigation & Brand Switcher */}
        <section className="bg-white dark:bg-[#111827] border-b border-light-outline-variant py-5">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handleBackToBrands}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#1F2937] text-[#1E293B] dark:text-white hover:border-[#14532D] dark:hover:border-[#34D399] font-label text-label-sm transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to All Brands</span>
            </button>

            <div className="flex flex-wrap items-center gap-2" role="tablist">
              {BRAND_IDENTITIES.map((b) => {
                const active = b.id === revealedBrand;
                return (
                  <button
                    key={b.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleRevealBrand(b.id)}
                    className={`px-4 py-1.5 rounded-lg border font-label text-label-sm transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-white dark:bg-[#111827] border-light-outline-variant text-[#1E293B] dark:text-slate-200 hover:border-[#14532D] dark:hover:border-[#34D399]'
                    }`}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Clean White Brand Header */}
        <section className="bg-white dark:bg-[#111827] border-b border-light-outline-variant py-12">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-8 flex flex-wrap items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 max-w-3xl">
              <BrandLogoLockup brandId={activeBrandSpec.id} />
              <div>
                <h1 className="font-display text-display-md text-[#1E293B] dark:text-white">
                  {activeBrandSpec.name} — {activeBrandSpec.subtitle}
                </h1>
                <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-1.5">
                  {activeBrandSpec.story}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenInquiry(`${activeBrandSpec.name} Brand Supply`)}
              className="px-6 py-3 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Enquire for {activeBrandSpec.name}
            </button>
          </div>
        </section>

        {/* Filtered Brand Products */}
        <section className="py-16">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
              {filteredProducts.map((product) => (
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
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* 1. CLEAN BRAND PORTFOLIO SHOWCASE (Warm Ivory — Zero Green Banners) */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] border-b border-light-outline-variant py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-14">
            <h1 className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-white text-balance">
              Our Three Official Brands
            </h1>
            <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-3">
              Select any brand below to explore its dedicated range of farm-fresh canned foods.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {BRAND_IDENTITIES.map((brand) => (
              <article
                key={brand.id}
                className="group rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant hover:border-[#14532D] dark:hover:border-[#34D399] overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(20,83,45,0.1)] transition-all duration-200"
              >
                <div>
                  <div className={`h-1.5 w-full ${brand.topAccentBar}`} aria-hidden="true" />

                  <div className="p-7 flex flex-col items-center text-center gap-5">
                    <BrandLogoLockup brandId={brand.id} />

                    <div className="w-full h-48 rounded-xl bg-[#FAF7F2] dark:bg-[#111827] p-4 flex items-center justify-center">
                      <ResilientImage
                        src={brand.heroTinUrl}
                        alt={brand.heroTinAlt}
                        className="w-full h-40 object-contain drop-shadow-[0_12px_20px_rgba(30,41,59,0.16)] group-hover:-translate-y-1 transition-transform duration-300"
                        fallbackLabel={brand.name}
                      />
                    </div>

                    <div>
                      <h2 className="font-headline text-headline-md text-[#1E293B] dark:text-white">
                        {brand.name}
                      </h2>
                      <p className="font-label text-label-sm text-[#14532D] dark:text-[#34D399] mt-1">
                        {brand.subtitle}
                      </p>
                      <p className="font-body text-body-md text-[#475569] dark:text-slate-300 mt-3 leading-relaxed">
                        {brand.story}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-0">
                  <button
                    type="button"
                    onClick={() => handleRevealBrand(brand.id)}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer"
                  >
                    <span>Explore {brand.name} Products</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ONE HERITAGE, THREE PROMISES (Pure White) */}
      <section className="bg-white dark:bg-[#111827] py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
              One Heritage, Three Promises
            </h2>
            <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-2">
              Every tin across DIVINE, DOLCE, and Foodkart is packed under the same strict Ambala Cantt standards.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-light-outline-variant mb-12">
            <div className="aspect-[16/8] w-full overflow-hidden">
              <ResilientImage
                src={HERITAGE_KITCHEN_IMAGE}
                alt="Warm Indian family cooking together in a sunlit kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {THREE_PROMISES.map((promise) => (
              <div
                key={promise.title}
                className="rounded-2xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant p-7 flex flex-col gap-2.5"
              >
                <span className="material-symbols-outlined text-headline-sm text-[#2E7D32]" aria-hidden="true">
                  check_circle
                </span>
                <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-white">
                  {promise.title}
                </h3>
                <p className="font-body text-body-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {promise.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
