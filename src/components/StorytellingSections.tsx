import { IMAGES } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

const STORY_IMAGES = {
  familyDining: '/src/assets/images/family_dining_moments_1796627160607.jpg',
  farmersHarvest: '/src/assets/images/indian_farmers_harvest_1796627161320.jpg',
  ambalaPacking: '/src/assets/images/hygienic_ambala_packing_1796627162476.jpg',
  pureVegNutrition: '/src/assets/images/pure_veg_nutrition_table_1796627162876.jpg',
};

/**
 * High-trust "Proudly Made in India" emblem with subtle saffron, white,
 * and emerald-green accents.
 */
function ProudlyMadeInIndiaEmblem() {
  return (
    <div className="inline-flex items-center gap-3.5">
      <div className="relative w-12 h-12 rounded-xl bg-white dark:bg-[#1F2937] border border-light-outline-variant shadow-[0_6px_18px_rgba(30,41,59,0.08)] flex items-center justify-center shrink-0 overflow-hidden">
        <div
          className="absolute top-0 inset-x-0 h-1.5 flex"
          aria-hidden="true"
        >
          <span className="flex-1 bg-[#F97316]" />
          <span className="flex-1 bg-white" />
          <span className="flex-1 bg-[#2E7D32]" />
        </div>
        <svg
          viewBox="0 0 40 40"
          className="w-8 h-8 mt-1"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="13" stroke="#1E3A8A" strokeWidth="1.5" opacity="0.9" />
          <circle cx="20" cy="20" r="3" fill="#1E3A8A" />
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x2 = 20 + Math.cos(angle) * 12;
            const y2 = 20 + Math.sin(angle) * 12;
            return (
              <line
                key={i}
                x1="20"
                y1="20"
                x2={x2}
                y2={y2}
                stroke="#1E3A8A"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="font-title text-title-sm text-[#1E293B] dark:text-slate-100 leading-tight">
            Proudly Made in India
          </span>
          <span className="inline-flex items-center gap-0.5" aria-hidden="true">
            <span className="w-3 h-1 rounded-full bg-[#F97316]" />
            <span className="w-3 h-1 rounded-full bg-[#CBD5E1]" />
            <span className="w-3 h-1 rounded-full bg-[#2E7D32]" />
          </span>
        </div>
        <span className="font-mono text-xs text-light-on-surface-variant">
          Grown &amp; Packed in Haryana · Ambala Cantt
        </span>
      </div>
    </div>
  );
}

interface ProudlyMadeInIndiaBannerProps {
  variant?: 'home' | 'about';
  surfaceClass?: string;
  onReadStory?: () => void;
  onExploreProducts?: () => void;
}

export function ProudlyMadeInIndiaBanner({
  variant = 'home',
  surfaceClass = 'bg-[#FAF7F2] dark:bg-[#18212F]',
  onReadStory,
  onExploreProducts,
}: ProudlyMadeInIndiaBannerProps) {
  const HeadingTag = variant === 'about' ? 'h1' : 'h2';

  return (
    <section
      className={`${surfaceClass} border-b border-light-outline-variant py-16 sm:py-22`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant overflow-hidden shadow-[0_18px_44px_rgba(30,41,59,0.06)]">
          {/* Subtle Tricolor Top Accent Bar */}
          <div className="h-1.5 w-full flex" aria-hidden="true">
            <div className="flex-1 bg-[#F97316]" />
            <div className="flex-1 bg-[#F8FAFC] dark:bg-slate-200" />
            <div className="flex-1 bg-[#2E7D32]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-7 sm:p-10 lg:p-12 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <ProudlyMadeInIndiaEmblem />

              <HeadingTag className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-slate-100 text-balance leading-[1.12]">
                Harvested on Indian Farms. Packed with Automated Hygiene in Ambala Cantt.
              </HeadingTag>

              <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed max-w-2xl">
                From rich North Indian classics like Sarson Da Saag and Soya Chaap to world-class
                Olives, Mushrooms, and Mango Pulp—crafted with pride in India for homes, cafes,
                and restaurants.
              </p>

              {/* Official Three House Labels + Clear Action Row */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-5 border-t border-light-outline-variant">
                <div className="flex items-center gap-2.5">
                  <ResilientImage
                    src={IMAGES.divineLogo}
                    fallbackSrc={IMAGES.divineLogoFallback}
                    alt="DIVINE Official Logo"
                    className="h-8 w-auto object-contain"
                    fallbackLabel="DIVINE"
                  />
                  <span className="font-mono text-xs text-light-outline" aria-hidden="true">·</span>
                  <span className="font-display italic font-semibold text-base text-[#14532D] dark:text-[#34D399]">
                    Dolce
                  </span>
                  <span className="font-mono text-xs text-light-outline" aria-hidden="true">·</span>
                  <span className="font-title font-bold text-sm text-[#1E293B] dark:text-slate-100">
                    Food<span className="text-[#14532D] dark:text-[#34D399]">kart</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {variant === 'home' && onReadStory && (
                    <button
                      type="button"
                      onClick={onReadStory}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#14532D] text-white font-label text-label-sm hover:bg-[#0F3D21] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Our Story &amp; Farm-to-Fork</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  )}
                  {onExploreProducts && (
                    <button
                      type="button"
                      onClick={onExploreProducts}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] text-[#1E293B] dark:text-slate-100 font-label text-label-sm hover:border-[#14532D] hover:text-[#14532D] dark:hover:border-[#34D399] dark:hover:text-[#34D399] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Explore All 28 Products</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Sunlit Haryana Harvest Visual + Clean Proof Metrics */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant aspect-[4/3] bg-[#FAF7F2] dark:bg-[#111827]">
                <ResilientImage
                  src={IMAGES.madeInIndiaHarvest}
                  alt="Fresh Indian farm harvest of seasonal produce in golden Haryana morning sunlight"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#18212F] border border-light-outline-variant py-3 px-2">
                  <span className="font-mono text-title-md font-semibold text-[#14532D] dark:text-[#34D399] block tabular-nums">
                    60+ Yrs
                  </span>
                  <span className="font-body text-[11px] text-light-on-surface-variant">
                    Food Leadership
                  </span>
                </div>
                <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#18212F] border border-light-outline-variant py-3 px-2">
                  <span className="inline-flex items-center justify-center gap-1.5 font-mono text-title-md font-semibold text-[#1E293B] dark:text-slate-100 tabular-nums">
                    <span
                      aria-hidden="true"
                      className="w-2.5 h-2.5 rounded-[2px] border border-[#2E7D32] flex items-center justify-center shrink-0"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2E7D32]" />
                    </span>
                    100% Veg
                  </span>
                  <span className="font-body text-[11px] text-light-on-surface-variant block">
                    Zero Artificial Color
                  </span>
                </div>
                <div className="rounded-xl bg-[#FAF7F2] dark:bg-[#18212F] border border-light-outline-variant py-3 px-2">
                  <span className="font-mono text-title-md font-semibold text-[#14532D] dark:text-[#34D399] block tabular-nums">
                    24 Mos
                  </span>
                  <span className="font-body text-[11px] text-light-on-surface-variant">
                    Sealed Freshness
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const PURPOSE_CARDS = [
  {
    id: 'farmers',
    emoji: '🌾',
    kicker: 'Fair Farm Partnerships',
    title: 'Empowering Indian Farmers',
    body: 'We partner directly with local growers so fruits and vegetables are bought fairly at peak harvest—supporting farmer incomes and rural communities.',
    image: STORY_IMAGES.farmersHarvest,
    imageAlt: 'Smiling Indian farmers in sunny Haryana fields holding baskets of fresh sweet corn and green peas',
    accentText: 'text-[#14532D] dark:text-[#34D399]',
    iconBg: 'bg-[#14532D]',
  },
  {
    id: 'sustainable',
    emoji: '🌱',
    kicker: 'Zero Post-Harvest Waste',
    title: 'Sustainable & Zero-Waste Sourcing',
    body: 'By sealing farm-fresh produce within hours of picking, we prevent post-harvest spoilage and deliver 100% usable food with a 24-month shelf life.',
    image: STORY_IMAGES.ambalaPacking,
    imageAlt: 'Spotless automated stainless-steel washing and sorting line rinsing farm-fresh button mushrooms and vegetables',
    accentText: 'text-[#166534] dark:text-[#34D399]',
    iconBg: 'bg-[#166534]',
  },
  {
    id: 'nutrition',
    emoji: '🤝',
    kicker: 'Clean Vegetarian Care',
    title: 'Giving Back & Pure Nutrition',
    body: 'Committed to clean, 100% vegetarian nutrition—zero artificial colors, strict food-safety checks, and community food-care initiatives.',
    image: STORY_IMAGES.pureVegNutrition,
    imageAlt: 'Sunlit Indian kitchen table spread with pure vegetarian Alphonso mangoes, plump button mushrooms, sweet corn, and fresh greens',
    accentText: 'text-[#1E293B] dark:text-slate-200',
    iconBg: 'bg-[#0F2418]',
  },
];

interface PurposeSocialImpactSectionProps {
  surfaceClass?: string;
}

export function PurposeSocialImpactSection({
  surfaceClass = 'bg-white dark:bg-[#111827]',
}: PurposeSocialImpactSectionProps) {
  return (
    <section
      className={`${surfaceClass} border-b border-light-outline-variant py-18 sm:py-24`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <span className="font-mono text-mono-sm text-[#14532D] dark:text-[#34D399] block mb-2">
            Heart Behind Every Harvest
          </span>
          <h2 className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-slate-100 text-balance">
            Our Purpose &amp; Social Impact
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant mt-3 leading-relaxed">
            Good food starts with doing right by the farmers who grow it and the families who bring it to their table.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PURPOSE_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className="rounded-2xl border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#1F2937] overflow-hidden flex flex-col justify-between shadow-[0_10px_28px_rgba(30,41,59,0.05)] hover:-translate-y-1 hover:border-[#14532D] dark:hover:border-[#34D399] transition-all duration-300"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden border-b border-light-outline-variant bg-white dark:bg-[#18212F]">
                  <ResilientImage
                    src={card.image}
                    alt={card.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute bottom-3.5 left-4 w-11 h-11 rounded-xl ${card.iconBg} text-white shadow-lg flex items-center justify-center text-xl`}
                    aria-hidden="true"
                  >
                    {card.emoji}
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className={`font-semibold ${card.accentText}`}>
                      {card.kicker}
                    </span>
                    <span className="text-light-on-surface-variant tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-md text-[#1E293B] dark:text-slate-100 leading-snug">
                    {card.title}
                  </h3>

                  <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                    {card.body}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Colorful layered 3D-style dimensional SVG icons for the 3 Family Moments brand pillars
 */
function PillarIcon3D({ kind }: { kind: 'taste' | 'ingredients' | 'leadership' }) {
  if (kind === 'taste') {
    return (
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#DCFCE7] via-[#BBF7D0] to-[#86EFAC] dark:from-[#052E16] dark:to-[#14532D] border border-[#86EFAC]/80 dark:border-[#166534] shadow-[0_10px_22px_rgba(20,83,45,0.18),inset_0_2px_0_rgba(255,255,255,0.8)] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 44 44" className="w-9 h-9 drop-shadow-sm" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="tasteBowlGrad" x1="6" y1="18" x2="38" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#166534" />
              <stop offset="1" stopColor="#0F3D21" />
            </linearGradient>
            <linearGradient id="tasteRimGrad" x1="8" y1="18" x2="36" y2="23" gradientUnits="userSpaceOnUse">
              <stop stopColor="#86EFAC" />
              <stop offset="1" stopColor="#22C55E" />
            </linearGradient>
          </defs>
          <path d="M16 14C16 11.5 18 10.5 18 8" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22 13C22 10.2 24 9.2 24 6.5" stroke="#14532D" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M28 14C28 11.5 30 10.5 30 8" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8 21C8 30.5 14 36 22 36C30 36 36 30.5 36 21H8Z" fill="url(#tasteBowlGrad)" />
          <ellipse cx="22" cy="21" rx="14" ry="4" fill="url(#tasteRimGrad)" />
          <path d="M15 35.5H29" stroke="#052E16" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (kind === 'ingredients') {
    return (
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D1FAE5] via-[#A7F3D0] to-[#6EE7B7] dark:from-[#064E3B] dark:to-[#047857] border border-[#6EE7B7]/80 dark:border-[#059669]/60 shadow-[0_10px_22px_rgba(5,150,105,0.2),inset_0_2px_0_rgba(255,255,255,0.85)] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 44 44" className="w-9 h-9 drop-shadow-sm" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="leaf3dGrad" x1="10" y1="8" x2="34" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22C55E" />
              <stop offset="1" stopColor="#14532D" />
            </linearGradient>
            <linearGradient id="emeraldBadgeGrad" x1="25" y1="22" x2="38" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#166534" />
              <stop offset="1" stopColor="#0F2418" />
            </linearGradient>
          </defs>
          <path d="M9 34C9 19 18 9 34 8C33 23 24 34 9 34Z" fill="url(#leaf3dGrad)" />
          <path d="M10 33L25 18" stroke="#DCFCE7" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="31" cy="30" r="7.5" fill="url(#emeraldBadgeGrad)" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M28 30L30.2 32.2L34.5 27.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E2E8F0] via-[#CBD5E1] to-[#94A3B8] dark:from-[#1E293B] dark:to-[#334155] border border-[#CBD5E1]/80 dark:border-slate-600 shadow-[0_10px_22px_rgba(30,41,59,0.2),inset_0_2px_0_rgba(255,255,255,0.8)] flex items-center justify-center shrink-0">
      <svg viewBox="0 0 44 44" className="w-9 h-9 drop-shadow-sm" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="medal3dGrad" x1="12" y1="6" x2="32" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#166534" />
            <stop offset="1" stopColor="#14532D" />
          </linearGradient>
        </defs>
        <path d="M16 25L12 38L18.5 34.5L22 38V26" fill="#0F2418" />
        <path d="M28 25L32 38L25.5 34.5L22 38V26" fill="#1E293B" />
        <circle cx="22" cy="18" r="11" fill="url(#medal3dGrad)" stroke="#ECFDF5" strokeWidth="1.6" />
        <path
          d="M22 11.5L24 15.6L28.5 16.2L25.2 19.4L26 23.8L22 21.7L18 23.8L18.8 19.4L15.5 16.2L20 15.6L22 11.5Z"
          fill="#ECFDF5"
        />
      </svg>
    </div>
  );
}

const FAMILY_PILLARS: {
  kind: 'taste' | 'ingredients' | 'leadership';
  title: string;
  body: string;
}[] = [
  {
    kind: 'taste',
    title: 'We Are All About Taste',
    body: 'Authentic, delicious flavor in every single spoonful.',
  },
  {
    kind: 'ingredients',
    title: 'Only the Finest Ingredients',
    body: 'Handpicked produce passing strict hygiene & safety checks.',
  },
  {
    kind: 'leadership',
    title: '60+ Years of Food Leadership',
    body: 'Backed by seasoned professionals who have built India’s most loved food brands.',
  },
];

interface FamilyMomentsSectionProps {
  surfaceClass?: string;
}

export function FamilyMomentsSection({
  surfaceClass = 'bg-white dark:bg-[#111827]',
}: FamilyMomentsSectionProps) {
  return (
    <section
      className={`${surfaceClass} border-b border-light-outline-variant py-18 sm:py-24`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Joyful Indian Family & Friends Dining Photograph */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-light-outline-variant bg-white dark:bg-[#1F2937] p-3 shadow-[0_20px_50px_rgba(30,41,59,0.08)]">
              <div className="rounded-xl overflow-hidden aspect-[16/11] bg-[#FAF7F2] dark:bg-[#18212F]">
                <ResilientImage
                  src={STORY_IMAGES.familyDining}
                  alt="Joyful Indian family and friends sharing homemade olive pizza, smoky tandoori chaap platter, and golden Alphonso mango desserts around a sunlit dining table"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-3 pt-3.5 pb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-label text-[#1E293B] dark:text-slate-100">
                  Olive Pizza · Tandoori Chaap · Alphonso Mango Dessert
                </span>
                <span className="font-mono text-[#14532D] dark:text-[#34D399]">
                  Ready in Minutes
                </span>
              </div>
            </div>
          </div>

          {/* Right: Warm Headline + 3 Simple Brand Pillars with Colorful 3D Icons */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-[#14532D] dark:text-[#34D399] block">
                Less Prep Time, More Family Moments
              </span>
              <h2 className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-slate-100 text-balance leading-[1.14]">
                We Believe Every Minute Saved in the Kitchen Means More Moments With Family
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                Skip hours of peeling, chopping, and soaking. Open a tin, cook with joy, and spend
                your evening laughing around the dining table with the people you love.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {FAMILY_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant p-5 flex items-center gap-4 hover:border-[#14532D] dark:hover:border-[#34D399] transition-colors"
                >
                  <PillarIcon3D kind={pillar.kind} />
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-slate-100 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FARM_TO_FORK_STEPS = [
  {
    step: '01',
    icon: 'agriculture',
    title: 'Peak-Harvest Farm Picking',
    body: 'Handpicked at peak ripeness from partner Indian farms & orchards across Haryana, Punjab, Himachal, and Konkan.',
    badgeBg: 'bg-[#14532D]',
    accentText: 'text-[#14532D] dark:text-[#34D399]',
  },
  {
    step: '02',
    icon: 'water_drop',
    title: 'Automated Washing & Grading',
    body: 'Multi-stage purified water rinses and gentle optical grading ensure uniform sizes, crisp cuts, and spotless cleanliness.',
    badgeBg: 'bg-[#166534]',
    accentText: 'text-[#166534] dark:text-[#34D399]',
  },
  {
    step: '03',
    icon: 'verified_user',
    title: 'Hygienic Sterile Packing',
    body: 'Sealed within hours inside food-grade double-seamed tins at Ambala Cantt using automated thermal sterilization.',
    badgeBg: 'bg-[#1E293B]',
    accentText: 'text-[#1E293B] dark:text-slate-200',
  },
  {
    step: '04',
    icon: 'local_shipping',
    title: 'Delivered Fresh Across India',
    body: 'Fast factory dispatch from Ambala Cantt serving Haryana, Punjab, Delhi NCR, UP, Rajasthan, HP, J&K, Uttarakhand & Pan-India.',
    badgeBg: 'bg-[#0F3D21]',
    accentText: 'text-[#14532D] dark:text-[#34D399]',
  },
];

const DELIVERY_REGIONS = [
  'Haryana',
  'Punjab',
  'Delhi NCR',
  'Uttar Pradesh',
  'Rajasthan',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Uttarakhand',
  'Pan-India Dispatch',
];

interface FarmToForkTimelineSectionProps {
  surfaceClass?: string;
}

export function FarmToForkTimelineSection({
  surfaceClass = 'bg-[#FAF7F2] dark:bg-[#18212F]',
}: FarmToForkTimelineSectionProps) {
  return (
    <section
      className={`${surfaceClass} border-b border-light-outline-variant py-18 sm:py-24`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-mono-sm text-[#14532D] dark:text-[#34D399] block mb-2">
              Transparent Quality Journey
            </span>
            <h2 className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-slate-100 text-balance">
              From Farm to Your Fork in 4 Hygienic Steps
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md leading-relaxed">
            Every tin is tracked from harvest basket to kitchen shelf so you always know how your food was picked, washed, and sealed.
          </p>
        </div>

        {/* 4-Step Connected Visual Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-[#14532D] via-[#166534] to-[#1E293B] opacity-35"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {FARM_TO_FORK_STEPS.map((item) => (
              <article
                key={item.step}
                className="rounded-2xl border border-light-outline-variant bg-white dark:bg-[#1F2937] p-6 sm:p-7 flex flex-col gap-4 shadow-[0_8px_24px_rgba(30,41,59,0.04)] hover:border-[#14532D] dark:hover:border-[#34D399] transition-colors"
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-xl ${item.badgeBg} text-white shadow-md flex items-center justify-center`}
                  >
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <span className={`font-mono text-title-md font-bold tabular-nums ${item.accentText}`}>
                    Step {item.step}
                  </span>
                </div>

                <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-slate-100 leading-snug">
                  {item.title}
                </h3>

                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Clean Unboxed India Distribution Strip */}
        <div className="mt-10 rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-title-lg text-[#14532D] dark:text-[#34D399]" aria-hidden="true">
              public
            </span>
            <span className="font-title text-title-sm text-[#1E293B] dark:text-slate-100">
              Delivering Fresh From Ambala Cantt Across:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-light-on-surface-variant">
            {DELIVERY_REGIONS.map((region, index) => (
              <span key={region} className="inline-flex items-center gap-2.5">
                <span className={region === 'Pan-India Dispatch' ? 'text-[#14532D] dark:text-[#34D399] font-semibold' : ''}>
                  {region}
                </span>
                {index < DELIVERY_REGIONS.length - 1 && (
                  <span className="text-light-outline" aria-hidden="true">·</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
