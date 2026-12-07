import { IMAGES } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface MadeInIndiaShowcaseProps {
  onReadStory: () => void;
  onExploreProducts: () => void;
}

const HERITAGE_FACTS = [
  {
    label: 'Origin & Facility',
    value: 'Ambala Cantt, Haryana',
  },
  {
    label: 'Agricultural Craft',
    value: '60+ Years Direct Farm Sourcing',
  },
  {
    label: 'Official House Labels',
    value: 'DIVINE · DOLCE · Foodkart',
  },
  {
    label: 'Kitchen & HoReCa Formats',
    value: '670g / 800g & 3.1 kg Tins',
  },
];

const FARM_TO_KITCHEN_CHAPTERS = [
  {
    number: '01',
    title: 'Direct Indian Farm Sourcing',
    body: 'Seasonal harvests sourced from trusted growers across Punjab, Haryana, Himachal, and Konkan orchards—selected at peak ripeness, natural aroma, and honest texture.',
  },
  {
    number: '02',
    title: 'Hygienic Canning in Ambala Cantt',
    body: 'Cleaned, graded, and retort-sterilized within hours at our Ambala Cantt plant in Haryana, preserving 24-month shelf stability without artificial colors.',
  },
  {
    number: '03',
    title: 'Supporting Local Farmers & Trade',
    body: 'Every sealed tin sustains regional Indian farming communities, local Ambala craftsmanship, neighbourhood grocers, and distributors across the country.',
  },
  {
    number: '04',
    title: 'Versatile for Every Indian Kitchen',
    body: 'Engineered for zero-waste speed across everyday family dining tables, artisan bakeries, specialty cafés, cloud kitchens, and wedding banquets.',
  },
];

export function MadeInIndiaShowcase({
  onReadStory,
  onExploreProducts,
}: MadeInIndiaShowcaseProps) {
  return (
    <section className="bg-white dark:bg-[#0F172A] py-20 sm:py-28 border-b border-light-outline-variant">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        {/* Refined "Made in India • Ambala Cantt Heritage" Editorial Strip */}
        <div className="mb-14 pb-6 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="w-5 h-[2px] bg-[#C85A17] block" />
              <span className="w-5 h-[2px] bg-[#CBD5E1] block" />
              <span className="w-5 h-[2px] bg-[#1B5E3A] block" />
            </div>
            <span className="font-mono text-mono-sm text-[#1E293B] dark:text-slate-200 tracking-wide">
              Made in India · Ambala Cantt Heritage
            </span>
          </div>
          <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
            Farm to Kitchen · Haryana Agricultural Canning Since the 1960s
          </span>
        </div>

        {/* Clean Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-14">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="font-headline text-display-md sm:text-display-lg text-[#1E293B] dark:text-slate-100 text-balance">
              Indian Agricultural Sourcing, Hygienically Sealed in Haryana.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <p className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
              From fertile North Indian fields and coastal orchards to our Ambala Cantt cannery,
              Divine Agro Foods turns fresh seasonal harvests into dependable, ready-to-use
              ingredients for Indian homes, cafés, bakeries, and caterers.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-1">
              <button
                type="button"
                onClick={onReadStory}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-[#B85C38] hover:underline cursor-pointer"
              >
                <span>Our Ambala Cantt Story</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-[#1E293B] dark:text-slate-200 hover:text-[#C85A17] transition-colors cursor-pointer"
              >
                <span>Browse All 28 Products</span>
              </button>
            </div>
          </div>
        </div>

        {/* Clean Agricultural Editorial Visual + Heritage Fact Bar */}
        <div className="rounded-2xl overflow-hidden border border-light-outline-variant bg-peach-cream mb-14">
          <div className="aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden">
            <ResilientImage
              src={IMAGES.madeInIndiaHarvest}
              alt="Fresh Indian farm harvest of tomatoes, green peas, sweet corn, and mangoes in golden Haryana morning light"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant bg-vanilla-cream border-t border-light-outline-variant">
            {HERITAGE_FACTS.map((fact) => (
              <div key={fact.label} className="px-6 py-4 flex flex-col gap-1">
                <span className="font-mono text-[11px] text-light-on-surface-variant">
                  {fact.label}
                </span>
                <span className="font-title text-title-sm text-light-on-surface tabular-nums">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Airy Numbered Agricultural Storytelling Pillars (Unboxed Editorial Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {FARM_TO_KITCHEN_CHAPTERS.map((chapter) => (
            <div
              key={chapter.number}
              className="pt-6 border-t border-light-outline-variant flex flex-col gap-3"
            >
              <span className="font-mono text-mono-sm text-[#B68938] tabular-nums">
                {chapter.number}.
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface leading-snug">
                {chapter.title}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                {chapter.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
