import { BrandId, HERO_VIDEO, IMAGES, InquiryTopic } from '../data/catalog';
import { CinemaVideoPlayer } from './CinemaVideoPlayer';
import { ResilientImage } from './ResilientImage';

interface HeroAndBrandDockProps {
  activeBrand: BrandId;
  onSelectBrand: (brand: BrandId) => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
}

export function HeroAndBrandDock({
  activeBrand,
  onSelectBrand,
  onOpenInquiry,
}: HeroAndBrandDockProps) {
  const handleDockClick = (brand: BrandId) => {
    onSelectBrand(brand);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Bright, Mouth-Watering Hero Section */}
      <section className="bg-peach-cream border-b border-light-outline-variant pb-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
              100% Vegetarian • Farm-Fresh Quality
            </span>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
              Bring Delicious, Restaurant-Style Flavors Straight to Your Kitchen
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              From crispy jalapenos, Spanish-style olives, and tender mushrooms to authentic North Indian Soya Tikka Chaap and sweet mango pulp—ready to use with zero peeling, chopping, or waiting.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-tomato-red-cta text-light-on-primary font-label text-label-lg hover:bg-light-secondary transition-colors whitespace-nowrap"
              >
                <span>Explore Our 27+ Products</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <button
                type="button"
                onClick={() => onOpenInquiry('bulk')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-fresh-leaf text-light-on-primary font-label text-label-lg hover:bg-botanical-emerald transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Inquire for Bulk / HoReCa Supply</span>
              </button>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-2">
              <span className="px-3 py-1.5 rounded-lg bg-vanilla-cream border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                Available in Home Packs (670g / 800g) &amp; Restaurant Packs (3.1kg) • Custom Bulk Pricing on Inquiry
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <CinemaVideoPlayer
              videoUrl={HERO_VIDEO.videoUrl}
              fallbackVideoUrl={HERO_VIDEO.fallbackVideoUrl}
              poster={HERO_VIDEO.poster}
              frames={HERO_VIDEO.frames}
              title={HERO_VIDEO.title}
              effect={HERO_VIDEO.effect}
              containerClassName="rounded-2xl border-2 border-fresh-leaf shadow-xl"
              mediaHeightClassName="h-[340px] sm:h-[420px]"
            />

            {/* Floating 3D Ingredient Cut-Outs */}
            <div className="hidden xl:flex float-cutout absolute -top-5 -left-6 z-20 w-16 h-16 rounded-full bg-vanilla-cream border-2 border-tomato-red-cta shadow-lg overflow-hidden p-1 pointer-events-none">
              <ResilientImage
                src={IMAGES.curriesTomato}
                alt="Fresh juicy red tomatoes"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="hidden xl:flex float-cutout absolute -bottom-5 -right-4 z-20 w-16 h-16 rounded-full bg-vanilla-cream border-2 border-fresh-leaf shadow-lg overflow-hidden p-1 pointer-events-none">
              <ResilientImage
                src={IMAGES.olivesPizza}
                alt="Glossy black olive rings and basil"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Floating Glassmorphic "3-Brand Dock" Overlapping Hero Banner */}
      <div className="relative z-20 -mt-9 mb-4 max-w-[1060px] mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-vanilla-cream/95 backdrop-blur-md border-2 border-fresh-leaf/30 shadow-xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <span className="font-label text-label-md text-light-on-surface">
            Proud Makers of 3 Trusted Culinary Brands:
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleDockClick('dolce')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-peach-cream border border-[#BE123C]/30 hover:border-[#BE123C] hover:shadow-md transition-all cursor-pointer ${
                activeBrand === 'dolce' ? 'ring-2 ring-alphonso-amber' : ''
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-[#16A34A] flex items-center justify-center">
                <span className="px-1 rounded bg-[#BE123C] text-white font-label text-[9px] leading-none">
                  D
                </span>
              </span>
              <span className="font-title text-title-sm text-[#BE123C]">DOLCE</span>
            </button>

            <button
              type="button"
              onClick={() => handleDockClick('divine')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-peach-cream border border-fresh-leaf/40 hover:border-fresh-leaf hover:shadow-md transition-all cursor-pointer ${
                activeBrand === 'divine' ? 'ring-2 ring-alphonso-amber' : ''
              }`}
            >
              <ResilientImage
                src={IMAGES.divineLogo}
                alt="DIVINE — The Power of Purity"
                className="h-6 w-auto object-contain"
                fallbackLabel="DIVINE"
              />
              <span className="font-label text-label-sm text-fresh-leaf">
                The Power of Purity
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleDockClick('foodkart')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-peach-cream border border-[#4D7C0F]/40 hover:border-[#4D7C0F] hover:shadow-md transition-all cursor-pointer ${
                activeBrand === 'foodkart' ? 'ring-2 ring-alphonso-amber' : ''
              }`}
            >
              <span className="w-5 h-5 rounded bg-[#4D7C0F] text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                  shopping_cart
                </span>
              </span>
              <span className="font-title text-title-sm text-[#3F6212]">Foodkart</span>
            </button>
          </div>
        </div>
      </div>

      {/* Friendly 4-Pillar Trust Banner (Fresh Leaf Green & Warm Vanilla Cards) */}
      <section id="why-divine" className="bg-fresh-leaf relative">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 rounded-xl bg-vanilla-cream text-light-on-surface border border-light-outline-variant">
            <span className="font-title text-title-md text-fresh-leaf block mb-1">
              Zero Prep Time
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              No peeling, chopping, or boiling needed
            </p>
          </div>
          <div className="p-5 rounded-xl bg-vanilla-cream text-light-on-surface border border-light-outline-variant">
            <span className="font-title text-title-md text-fresh-leaf block mb-1">
              27+ Everyday Favorites
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Fruits, Veggies, Olives &amp; Soya Chaap
            </p>
          </div>
          <div className="p-5 rounded-xl bg-vanilla-cream text-light-on-surface border border-light-outline-variant">
            <span className="font-title text-title-md text-fresh-leaf block mb-1">
              60+ Years Food Expertise
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Trusted by Indian families &amp; chefs
            </p>
          </div>
          <div className="p-5 rounded-xl bg-vanilla-cream text-light-on-surface border border-light-outline-variant">
            <span className="font-title text-title-md text-fresh-leaf block mb-1">
              100% Hygienic &amp; Fresh
            </span>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Locked-in natural taste for 24 months
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
