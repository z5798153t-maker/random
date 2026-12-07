import { useState } from 'react';
import {
  BrandId,
  CategoryId,
  FULL_PRODUCT_CATALOG,
  InquiryTopic,
  ORIGINAL_TINS,
  PRODUCT_CATEGORIES,
  ProductItem,
  TIN_PRODUCTS,
  TinKey,
} from '../../data/catalog';
import { ProductCard } from '../ProductCard';
import { ResilientImage } from '../ResilientImage';
import { TinComparator360 } from '../TinCylinder3D';

type InsideCanKey = 'mushrooms' | 'pineapple' | 'soya' | 'olives' | 'mango';

interface InsideCanProduct {
  key: InsideCanKey;
  tabLabel: string;
  brandLabel: string;
  canTitle: string;
  tinImageUrl: string;
  drainedImage: string;
  drainedAlt: string;
  drainedCaption: string;
  dishTitle: string;
  dishImage: string;
  dishAlt: string;
  dishCaption: string;
  inquiryTopic: string;
}

const INSIDE_CAN_SHOWCASE: InsideCanProduct[] = [
  {
    key: 'mushrooms',
    tabLabel: 'Button Mushrooms',
    brandLabel: 'Foodkart',
    canTitle: 'Button Mushrooms',
    tinImageUrl: ORIGINAL_TINS.buttonMushroom,
    drainedImage: '/src/assets/images/button_mushroom_whole_1796623341192.jpg',
    drainedAlt: 'Plump whole ivory-white button mushrooms freshly poured and rinsed clean',
    drainedCaption: 'Plump, whole farm-fresh white button mushrooms with zero bruising.',
    dishTitle: 'Garlic Butter Mushrooms',
    dishImage: '/src/assets/images/garlic_butter_mushrooms_1796623719733.jpg',
    dishAlt: 'Garlic Butter Mushroom Stir-Fry with fresh herbs',
    dishCaption: 'Sautéed in herb butter and garlic straight from the tin in 5 minutes.',
    inquiryTopic: 'Button Mushroom (Whole / Gold)',
  },
  {
    key: 'pineapple',
    tabLabel: 'Pineapple Slices',
    brandLabel: 'DOLCE',
    canTitle: 'Pineapple Slices',
    tinImageUrl: ORIGINAL_TINS.redCherry,
    drainedImage: '/src/assets/images/pineapple_slice_rings_1796623381907.jpg',
    drainedAlt: 'Golden circular tropical pineapple slices',
    drainedCaption: 'Sun-ripened, uniformly cored golden pineapple rings in light syrup.',
    dishTitle: 'Pineapple Upside-Down Cake',
    dishImage: '/src/assets/images/pineapple_upside_cake_1796623721342.jpg',
    dishAlt: 'Caramelized golden Pineapple Upside-Down Cake',
    dishCaption: 'Bake caramelized cakes with zero peeling or coring.',
    inquiryTopic: 'Pineapple Slice',
  },
  {
    key: 'soya',
    tabLabel: 'Soya Tikka Chaap',
    brandLabel: 'DIVINE',
    canTitle: 'Soya Tikka Achari',
    tinImageUrl: ORIGINAL_TINS.soyaTikkaAchari,
    drainedImage: '/src/assets/images/soya_tikka_achari_1796623319551.jpg',
    drainedAlt: 'Spiced, juicy marinated Soya Tikka Chaap chunks',
    drainedCaption: 'Juicy, protein-rich soya tikka chunks pre-marinated in rich spices.',
    dishTitle: 'Smoky Tandoori Soya Platter',
    dishImage: '/src/assets/images/tandoori_soya_platter_1796623722214.jpg',
    dishAlt: 'Smoky Tandoori Soya Platter with mint chutney and onion rings',
    dishCaption: 'Air-fry or pan-sear for 5 minutes and serve with mint chutney.',
    inquiryTopic: 'Soya Tikka Achari',
  },
  {
    key: 'olives',
    tabLabel: 'Black Olives',
    brandLabel: 'DOLCE',
    canTitle: 'Black Olive Slices',
    tinImageUrl: ORIGINAL_TINS.blackOlives,
    drainedImage: '/src/assets/images/black_olive_slices_1796623362289.jpg',
    drainedAlt: 'Glossy Spanish-style uniform sliced black olive rings',
    drainedCaption: 'Glossy, pit-free black olive rings cut to crisp, even thickness.',
    dishTitle: 'Loaded Olive Pizza',
    dishImage: '/src/assets/images/loaded_olive_pizza_1796623722163.jpg',
    dishAlt: 'Hot bubbling Loaded Olive Pizza',
    dishCaption: 'Drain and scatter straight over bubbling mozzarella.',
    inquiryTopic: 'Black Olive Slices',
  },
  {
    key: 'mango',
    tabLabel: 'Alphonso Mango Pulp',
    brandLabel: 'DOLCE',
    canTitle: 'Alphonso Mango Pulp',
    tinImageUrl: ORIGINAL_TINS.mangoPulp,
    drainedImage: '/src/assets/images/alphonso_mango_pulp_1796623363500.jpg',
    drainedAlt: 'Thick golden Alphonso mango puree',
    drainedCaption: 'Thick, velvety Alphonso mango puree sealed at peak sweetness.',
    dishTitle: 'Fresh Mango Shake',
    dishImage: '/src/assets/images/fresh_mango_shake_1796623721923.jpg',
    dishAlt: 'Chilled glass of thick Alphonso Mango Shake',
    dishCaption: 'Blend with chilled milk for rich mango shakes all year.',
    inquiryTopic: 'Mango Pulp',
  },
];

interface ProductsTabProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  activeBrand: BrandId;
  onSelectBrand: (brand: BrandId) => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
  onOpenProductDetails: (product: ProductItem) => void;
}

export function ProductsTab({
  activeCategory,
  onSelectCategory,
  activeBrand,
  onSelectBrand,
  onOpenInquiry,
  onOpenProductDetails,
}: ProductsTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [canPreview, setCanPreview] = useState<InsideCanKey>('mushrooms');
  const [selectedTin, setSelectedTin] = useState<TinKey>('olives');
  const [tinRotated, setTinRotated] = useState(false);

  const visibleProducts = FULL_PRODUCT_CATALOG.filter((p) => {
    const matchesBrand = activeBrand === 'all' || p.brand === activeBrand;
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.brandLabel.toLowerCase().includes(q);
    return matchesBrand && matchesCategory && matchesSearch;
  });

  const activeCanStage =
    INSIDE_CAN_SHOWCASE.find((item) => item.key === canPreview) || INSIDE_CAN_SHOWCASE[0];
  const currentTin = TIN_PRODUCTS[selectedTin];

  return (
    <div className="flex flex-col">
      {/* 1. COMPLETE 28-PRODUCT CATALOG (Warm Ivory) */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] border-b border-light-outline-variant py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <h1 className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-white">
              Our 28 Canned Products
            </h1>
            <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-2">
              Browse by category, brand, or search to inspect details and request custom trade pricing.
            </p>
          </div>

          {/* Clean Category & Brand Filters + Search */}
          <div className="flex flex-col gap-4 mb-10 pb-6 border-b border-light-outline-variant">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by category">
              {PRODUCT_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectCategory(cat.id)}
                    className={`px-4 py-2 rounded-lg font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap border ${
                      active
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-white dark:bg-[#111827] border-light-outline-variant text-[#1E293B] dark:text-slate-200 hover:border-[#14532D] dark:hover:border-[#34D399]'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by brand">
                {(
                  [
                    ['all', 'All Brands'],
                    ['divine', 'DIVINE'],
                    ['dolce', 'DOLCE'],
                    ['foodkart', 'Foodkart'],
                  ] as [BrandId, string][]
                ).map(([id, label]) => {
                  const active = activeBrand === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onSelectBrand(id)}
                      className={`px-4 py-2 rounded-lg border font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-white dark:bg-[#111827] border-light-outline-variant text-[#1E293B] dark:text-slate-200 hover:border-[#14532D] dark:hover:border-[#34D399]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-72">
                <span
                  className="material-symbols-outlined text-title-md text-[#475569] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  aria-label="Search Divine Agro Foods products"
                  className="w-full rounded-lg border border-light-outline-variant bg-white dark:bg-[#111827] pl-9 pr-3 py-2 font-body text-body-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-12 text-center flex flex-col items-center gap-4">
              <p className="font-headline text-headline-md text-[#1E293B] dark:text-white">
                No products match your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('all');
                  onSelectBrand('all');
                  setSearchQuery('');
                }}
                className="px-6 py-2.5 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenDetails={onOpenProductDetails}
                  onOpenInquiry={onOpenInquiry}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. 3-STAGE "INSIDE THE CAN" VISUAL SHOWCASE (Pure White) */}
      <section className="bg-white dark:bg-[#111827] border-b border-light-outline-variant py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 flex flex-col gap-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
              See What’s Inside Every Can
            </h2>
            <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-2">
              Pick a product to see the sealed tin, pure drained contents, and finished dish.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5" role="tablist">
            {INSIDE_CAN_SHOWCASE.map((item) => {
              const active = canPreview === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCanPreview(item.key)}
                  className={`px-4 py-2 rounded-lg border font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#14532D] text-white border-[#14532D]'
                      : 'bg-[#FAF7F2] dark:bg-[#1F2937] border-light-outline-variant text-[#1E293B] dark:text-slate-200 hover:border-[#14532D] dark:hover:border-[#34D399]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-5 items-stretch">
            {/* Stage 1 */}
            <article className="rounded-2xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant overflow-hidden flex flex-col justify-between">
              <div className="bg-white dark:bg-[#18212F] p-6 h-64 flex items-center justify-center border-b border-light-outline-variant">
                <ResilientImage
                  src={activeCanStage.tinImageUrl}
                  fallbackSrc={activeCanStage.drainedImage}
                  alt={`Original ${activeCanStage.canTitle} Tin`}
                  className="w-full h-52 object-contain drop-shadow-[0_16px_26px_rgba(30,41,59,0.16)]"
                  fallbackLabel={activeCanStage.canTitle}
                />
              </div>
              <div className="p-6 flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-[#14532D] dark:text-[#34D399]">1. Sealed Tin</span>
                <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-white">
                  {activeCanStage.brandLabel} {activeCanStage.canTitle}
                </h3>
                <p className="font-body text-body-sm text-[#475569] dark:text-slate-300">
                  Sealed fresh for 24 months in 800g home and 3.1kg bulk tins.
                </p>
              </div>
            </article>

            <div className="flex items-center justify-center" aria-hidden="true">
              <span className="material-symbols-outlined text-headline-sm text-[#14532D] dark:text-[#34D399] rotate-90 lg:rotate-0">
                arrow_forward
              </span>
            </div>

            {/* Stage 2 */}
            <article className="rounded-2xl bg-[#FAF7F2] dark:bg-[#1F2937] border-2 border-[#14532D] dark:border-[#34D399] overflow-hidden flex flex-col justify-between">
              <div className="h-64 overflow-hidden border-b border-light-outline-variant">
                <ResilientImage
                  src={activeCanStage.drainedImage}
                  alt={activeCanStage.drainedAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-[#14532D] dark:text-[#34D399]">2. Pure Contents</span>
                <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-white">
                  Clean, Uniform &amp; Ready
                </h3>
                <p className="font-body text-body-sm text-[#475569] dark:text-slate-300">
                  {activeCanStage.drainedCaption}
                </p>
              </div>
            </article>

            <div className="flex items-center justify-center" aria-hidden="true">
              <span className="material-symbols-outlined text-headline-sm text-[#14532D] dark:text-[#34D399] rotate-90 lg:rotate-0">
                arrow_forward
              </span>
            </div>

            {/* Stage 3 */}
            <article className="rounded-2xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant overflow-hidden flex flex-col justify-between">
              <div className="h-64 overflow-hidden border-b border-light-outline-variant">
                <ResilientImage
                  src={activeCanStage.dishImage}
                  alt={activeCanStage.dishAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#14532D] dark:text-[#34D399]">3. Ready to Serve</span>
                  <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-white">
                    {activeCanStage.dishTitle}
                  </h3>
                  <p className="font-body text-body-sm text-[#475569] dark:text-slate-300">
                    {activeCanStage.dishCaption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(activeCanStage.inquiryTopic)}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-sm transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. 360° ROTATING ORIGINAL TIN VIEWER (Warm Ivory) */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] py-20 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
                Compare Home (800g) &amp; Catering (3.1kg) Tins in 360°
              </h2>
              <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-2">
                Drag to rotate our original tins side by side and compare pack sizes.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setTinRotated((prev) => !prev)}
              className="px-5 py-2.5 rounded-lg border border-light-outline-variant bg-white dark:bg-[#111827] text-[#1E293B] dark:text-white hover:border-[#14532D] dark:hover:border-[#34D399] font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              {tinRotated ? 'Showing Drained Weights' : 'Show Drained Weights'}
            </button>
          </div>

          <div role="tablist" className="flex flex-wrap gap-2 mb-8">
            {(Object.keys(TIN_PRODUCTS) as TinKey[]).map((key) => {
              const active = key === selectedTin;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTin(key)}
                  className={`px-4 py-2 rounded-lg border font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#14532D] text-white border-[#14532D]'
                      : 'bg-white dark:bg-[#111827] border-light-outline-variant text-[#1E293B] dark:text-slate-200 hover:border-[#14532D] dark:hover:border-[#34D399]'
                  }`}
                >
                  {TIN_PRODUCTS[key].tabLabel}
                </button>
              );
            })}
          </div>

          <TinComparator360
            tinImageUrl={currentTin.tinImageUrl}
            productName={currentTin.name}
            brandLabel={currentTin.brandLabel}
            smallWeightLabel={tinRotated ? currentTin.smallDrained : currentTin.smallSide}
            largeWeightLabel={tinRotated ? currentTin.largeDrained : currentTin.largeSide}
            smallSubLabel={`${currentTin.brandLabel} · ${currentTin.name}`}
            largeSubLabel={`${currentTin.brandLabel} · ${currentTin.name}`}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <article className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-md text-[#1E293B] dark:text-white">
                  Home &amp; Café Tin (670g / 800g)
                </h3>
                <p className="font-body text-body-md text-[#475569] dark:text-slate-300">
                  {currentTin.s1} Easy to store in any home pantry or retail shelf.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenInquiry('retail')}
                className="w-full py-3 rounded-lg border border-slate-300 dark:border-slate-600 text-[#1E293B] dark:text-white hover:border-[#14532D] hover:text-[#14532D] dark:hover:border-[#34D399] dark:hover:text-[#34D399] font-label text-label-md transition-colors cursor-pointer"
              >
                Enquire for Retail Supply
              </button>
            </article>

            <article className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-md text-[#1E293B] dark:text-white">
                  Restaurant &amp; Catering Tin (3.1 kg)
                </h3>
                <p className="font-body text-body-md text-[#475569] dark:text-slate-300">
                  {currentTin.l1} Saves hours of washing and chopping for busy kitchens.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenInquiry('bulk')}
                className="w-full py-3 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer"
              >
                Request Bulk Quote
              </button>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
