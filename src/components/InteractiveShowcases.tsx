import { useRef, useState } from 'react';
import {
  BrandId,
  DISHES,
  DishKey,
  IMAGES,
  InquiryTopic,
  SHOWCASE_CATEGORIES,
  TIN_PRODUCTS,
  TinKey,
  VIDEO_CHAPTERS,
} from '../data/catalog';
import { CinemaVideoPlayer } from './CinemaVideoPlayer';
import { ResilientImage } from './ResilientImage';

interface HoverSizzleCardProps {
  item: (typeof SHOWCASE_CATEGORIES)[number];
  onSelect: () => void;
}

function HoverSizzleCard({ item, onSelect }: HoverSizzleCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  const handleEnter = () => {
    setHovered(true);
    const v = videoRef.current;
    if (v) {
      v.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
    }
  };

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      className="group text-left rounded-xl bg-peach-cream border border-light-outline-variant overflow-hidden hover:border-fresh-leaf transition-colors flex flex-col cursor-pointer"
    >
      <div className="relative h-44 w-full overflow-hidden bg-rich-charcoal">
        <ResilientImage
          src={item.image}
          alt={item.alt}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            hovered ? 'scale-110' : 'scale-100'
          }`}
        />
        <video
          ref={videoRef}
          loop
          muted
          playsInline
          preload="none"
          poster={item.image}
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            hovered && videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={item.videoUrl} type="video/mp4" />
        </video>
        <span
          className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rich-charcoal/85 text-vanilla-cream font-label text-label-sm transition-opacity duration-200 ${
            hovered && videoReady ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span
            className="material-symbols-outlined text-label-md text-alphonso-amber"
            aria-hidden="true"
          >
            play_circle
          </span>
          <span>Hover to Play Video</span>
        </span>
        <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-tomato-red-cta text-light-on-primary font-mono text-mono-sm tabular-nums">
          {hovered && videoReady ? 'LIVE' : item.duration}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h3 className="font-label text-label-sm text-light-on-surface">{item.title}</h3>
        <p className="font-body text-body-sm text-light-on-surface-variant">{item.description}</p>
      </div>
    </button>
  );
}

interface InteractiveShowcasesProps {
  onSelectBrand: (brand: BrandId) => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
  onOpenCatalogue: () => void;
}

export function InteractiveShowcases({
  onSelectBrand,
  onOpenInquiry,
  onOpenCatalogue,
}: InteractiveShowcasesProps) {
  const [activeChapter, setActiveChapter] = useState(0);

  const [selectedTin, setSelectedTin] = useState<TinKey>('olives');
  const [tinRotated, setTinRotated] = useState(false);

  const [selectedDish, setSelectedDish] = useState<DishKey>('pizza');

  const currentChapter = VIDEO_CHAPTERS[activeChapter];
  const currentTin = TIN_PRODUCTS[selectedTin];
  const currentDish = DISHES[selectedDish];

  const handleCategoryClick = (brand: BrandId) => {
    onSelectBrand(brand);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* "Watch How We Pack Freshness" 16:9 Real HTML5 Video Reel Player + 4 Clickable Chapters */}
      <section className="relative bg-peach-cream border-b border-light-outline-variant py-14 overflow-hidden">
        {/* Floating 3D Cut-Outs on Left & Right Margins */}
        <div className="hidden 2xl:block float-cutout absolute top-1/2 -translate-y-1/2 left-3 w-16 h-16 rounded-full bg-vanilla-cream border-2 border-alphonso-amber shadow-lg overflow-hidden p-1 pointer-events-none">
          <ResilientImage
            src={IMAGES.fruitsBakery}
            alt="Bright red cherries and golden mango"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div className="hidden 2xl:block float-cutout absolute bottom-8 right-3 w-16 h-16 rounded-full bg-vanilla-cream border-2 border-fresh-leaf shadow-lg overflow-hidden p-1 pointer-events-none">
          <ResilientImage
            src={IMAGES.jalapenoPaprika}
            alt="Crispy sliced jalapenos and paprika"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-label text-label-md uppercase text-tomato-red-cta block mb-1">
                Kitchen &amp; Packing Reel • 4 Chapters
              </span>
              <h2 className="font-headline text-display-md text-light-on-surface">
                Watch How We Pack Freshness
              </h2>
            </div>
            <span className="font-body text-body-md text-light-on-surface-variant">
              {currentChapter.caption}
            </span>
          </div>

          {/* 16:9 Real HTML5 Video + Canvas Cinema Engine Player */}
          <CinemaVideoPlayer
            key={currentChapter.id}
            videoUrl={currentChapter.videoUrl}
            fallbackVideoUrl={currentChapter.fallbackVideoUrl}
            poster={currentChapter.poster}
            frames={currentChapter.frames}
            title={currentChapter.title}
            effect={currentChapter.effect}
            highlightLabel={currentChapter.highlight}
            containerClassName="rounded-2xl border-2 border-fresh-leaf shadow-xl mb-6"
            mediaHeightClassName="aspect-video max-h-[460px]"
          />

          {/* 4 Clickable Video Chapter Thumbnails */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VIDEO_CHAPTERS.map((chapter, idx) => {
              const isSelected = idx === activeChapter;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveChapter(idx)}
                  className={`text-left rounded-xl bg-vanilla-cream p-3 flex items-center gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-2 border-fresh-leaf shadow-sm'
                      : 'border border-light-outline-variant hover:border-fresh-leaf'
                  }`}
                >
                  <ResilientImage
                    src={chapter.poster}
                    alt={chapter.title}
                    className="w-20 h-14 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <span
                      className={`font-mono text-mono-sm block ${
                        isSelected ? 'text-tomato-red-cta' : 'text-fresh-leaf'
                      }`}
                    >
                      {chapter.label}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface line-clamp-2">
                      {chapter.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1. "HOVER-TO-SIZZLE" MICRO-VIDEO CATEGORY SHOWCASE (5 Interactive Real Video Cards) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-label text-label-md uppercase text-tomato-red-cta block mb-1">
              Live Kitchen Previews · 6s Clips
            </span>
            <h2 className="font-headline text-display-md text-light-on-surface">
              Hover-to-Sizzle Category Showcase
            </h2>
          </div>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Hover or tap any category card to preview ingredients in motion
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
          {SHOWCASE_CATEGORIES.map((item) => (
            <HoverSizzleCard
              key={item.id}
              item={item}
              onSelect={() => handleCategoryClick(item.brand)}
            />
          ))}
        </div>
      </section>

      {/* 2. 360° PACK-SIZE & SERVING-YIELD VISUAL COMPARATOR */}
      <section className="bg-vanilla-cream border-t border-light-outline-variant py-14">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-label text-label-md uppercase text-fresh-leaf block mb-1">
                360° Pack-Size &amp; Serving-Yield Visual Comparator
              </span>
              <h2 className="font-headline text-display-md text-light-on-surface">
                Pick the Right Tin Size for Your Kitchen
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setTinRotated((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-alphonso-amber text-rich-charcoal font-label text-label-md hover:bg-light-tertiary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                360
              </span>
              <span>
                {tinRotated
                  ? '360° Rotate Tin View: Nutrition & Yield'
                  : '360° Rotate Tin View: Front Label'}
              </span>
            </button>
          </div>

          {/* Product Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select product for tin comparison"
            className="flex flex-wrap gap-2 mb-8"
          >
            {(Object.keys(TIN_PRODUCTS) as TinKey[]).map((key) => {
              const active = key === selectedTin;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTin(key)}
                  className={`px-4 py-2 rounded-lg font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-fresh-leaf text-light-on-primary'
                      : 'bg-peach-cream border border-light-outline-variant text-light-on-surface hover:border-fresh-leaf'
                  }`}
                >
                  {TIN_PRODUCTS[key].tabLabel}
                </button>
              );
            })}
          </div>

          {/* Side-by-Side Scale Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* LEFT: Smaller Tin Illustration to Scale (670g / 800g) */}
            <article className="lg:col-span-5 rounded-2xl bg-peach-cream border border-light-outline-variant p-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">
                    Perfect for Home Kitchens, Small Parties &amp; Cafes
                  </span>
                </div>

                {/* Scaled Small Tin Visual */}
                <div
                  className="h-56 rounded-xl bg-vanilla-cream border border-light-outline-variant flex items-end justify-center p-5"
                  style={{ perspective: '700px' }}
                >
                  <div
                    className="w-28 h-36 rounded-xl border-2 border-fresh-leaf bg-light-surface-container-lowest shadow-md flex flex-col items-center justify-between p-2.5 transition-transform duration-500"
                    style={{
                      transform: tinRotated ? 'rotateY(18deg) scale(1.03)' : 'rotateY(0deg) scale(1)',
                    }}
                  >
                    <div className="w-full h-2.5 rounded-full bg-light-outline-variant" />
                    <ResilientImage
                      src={IMAGES.divineLogo}
                      alt="Divine Agro Foods Tin Label"
                      className="h-9 w-auto object-contain"
                      fallbackLabel="DIVINE"
                    />
                    <div className="text-center">
                      <span className="font-label text-label-sm text-light-on-surface block leading-tight">
                        {currentTin.name}
                      </span>
                      <span className="font-mono text-mono-sm text-fresh-leaf">
                        {tinRotated ? currentTin.smallDrained : currentTin.smallSide}
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="font-headline text-headline-lg text-light-on-surface">
                  Home, Family &amp; Cafe Tin (670g / 800g)
                </h3>

                <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant">
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-title-md text-tomato-red-cta shrink-0"
                      aria-hidden="true"
                    >
                      local_pizza
                    </span>
                    <span>{currentTin.s1}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-title-md text-fresh-leaf shrink-0"
                      aria-hidden="true"
                    >
                      groups
                    </span>
                    <span>{currentTin.s2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-title-md text-fresh-leaf shrink-0"
                      aria-hidden="true"
                    >
                      kitchen
                    </span>
                    <span>
                      Fits Easily in Any Home Pantry or Fridge (After Transferring to a Bowl)
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
                <p className="font-mono text-mono-sm text-fresh-leaf tabular-nums">
                  Available in 12 × 670g or 24 × 800g Master Boxes
                </p>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('retail')}
                  className="w-full py-3 rounded-lg bg-fresh-leaf text-light-on-primary font-label text-label-md hover:bg-botanical-emerald transition-colors cursor-pointer"
                >
                  Inquire for Retail / Store Supply
                </button>
              </div>
            </article>

            {/* RIGHT: Large Commercial Tin Illustration to Scale (3.1 kg) */}
            <article className="lg:col-span-7 rounded-2xl bg-peach-cream border-2 border-fresh-leaf p-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-alphonso-amber text-rich-charcoal font-label text-label-sm">
                    Built for High-Volume Restaurants, Pizzerias, Banquets &amp; Cloud Kitchens
                  </span>
                </div>

                {/* Scaled Large Tin Visual */}
                <div
                  className="h-56 rounded-xl bg-vanilla-cream border border-light-outline-variant flex items-end justify-center gap-6 p-5"
                  style={{ perspective: '700px' }}
                >
                  <div className="hidden sm:flex flex-col items-center gap-1">
                    <div className="w-20 h-24 rounded-lg border border-light-outline-variant bg-peach-cream flex items-center justify-center">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        800g
                      </span>
                    </div>
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Home Size
                    </span>
                  </div>

                  <div
                    className="w-40 h-48 rounded-xl border-2 border-tomato-red-cta bg-light-surface-container-lowest shadow-lg flex flex-col items-center justify-between p-3.5 transition-transform duration-500"
                    style={{
                      transform: tinRotated
                        ? 'rotateY(-18deg) scale(1.03)'
                        : 'rotateY(0deg) scale(1)',
                    }}
                  >
                    <div className="w-full h-3 rounded-full bg-light-outline-variant" />
                    <ResilientImage
                      src={IMAGES.divineLogo}
                      alt="Divine Agro Foods Catering Tin Label"
                      className="h-12 w-auto object-contain"
                      fallbackLabel="DIVINE"
                    />
                    <div className="text-center">
                      <span className="font-label text-label-md text-light-on-surface block leading-tight">
                        {currentTin.name}
                      </span>
                      <span className="font-mono text-mono-sm text-tomato-red-cta">
                        {tinRotated ? currentTin.largeDrained : currentTin.largeSide}
                      </span>
                    </div>
                  </div>
                </div>

                <h3 className="font-headline text-headline-lg text-light-on-surface">
                  Restaurant, Hotel &amp; Catering Tin (3.1 kg Bulk Pack)
                </h3>

                <ul className="flex flex-col gap-2.5 font-body text-body-sm text-light-on-surface-variant">
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-title-md text-tomato-red-cta shrink-0"
                      aria-hidden="true"
                    >
                      restaurant
                    </span>
                    <span>{currentTin.l1}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-title-md text-fresh-leaf shrink-0"
                      aria-hidden="true"
                    >
                      dinner_dining
                    </span>
                    <span>{currentTin.l2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-title-md text-fresh-leaf shrink-0"
                      aria-hidden="true"
                    >
                      schedule
                    </span>
                    <span>Saves 2+ Hours of Kitchen Peeling, Chopping &amp; Prep Labor per Tin</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
                <p className="font-mono text-mono-sm text-tomato-red-cta tabular-nums">
                  Packed in 6 × 3.1 kg Heavy-Duty Master Cartons
                </p>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('bulk')}
                  className="w-full py-3 rounded-lg bg-tomato-red-cta text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  Request Custom Bulk Quote (No Minimum Hassle)
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* "What Are You Cooking Today?" Interactive Dish Selector & 4-Can Showcase */}
      <section id="cook-today" className="bg-vanilla-cream border-t border-light-outline-variant py-14">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="mb-6">
            <span className="font-label text-label-md uppercase text-tomato-red-cta block mb-1">
              Instant Meal Builder · Zero Chopping
            </span>
            <h2 className="font-headline text-display-md text-light-on-surface text-balance">
              What Are You Cooking Today? Pick a Dish &amp; See Your Instant Ingredients
            </h2>
          </div>

          {/* Top Interactive Dish Selector Pills */}
          <div role="tablist" aria-label="Pick a dish to cook today" className="flex flex-wrap gap-2.5 mb-8">
            {(Object.keys(DISHES) as DishKey[]).map((key) => {
              const dish = DISHES[key];
              const active = key === selectedDish;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDish(key)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-label text-label-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-fresh-leaf text-light-on-primary'
                      : 'bg-peach-cream border border-light-outline-variant text-light-on-surface hover:border-fresh-leaf'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-title-md ${
                      active ? 'text-light-on-primary' : dish.iconColorClass
                    }`}
                    aria-hidden="true"
                  >
                    {dish.icon}
                  </span>
                  <span>{dish.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Visual Showcase Card (Split Layout) */}
          <div className="rounded-2xl bg-peach-cream border border-light-outline-variant p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-light-outline-variant min-h-[340px]">
              <ResilientImage
                src={currentDish.img}
                alt={currentDish.alt}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-alphonso-amber text-rich-charcoal font-label text-label-sm shadow">
                {currentDish.badge}
              </span>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              <div>
                <span className="font-label text-label-sm uppercase text-fresh-leaf block mb-1">
                  Home &amp; Cafe Favorites
                </span>
                <h3 className="font-headline text-headline-lg text-light-on-surface">
                  The 4 Divine Cans That Make This Meal
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {currentDish.cans.map((can) => (
                  <article
                    key={can.title}
                    className="rounded-xl bg-vanilla-cream border border-light-outline-variant p-3.5 flex items-start gap-3"
                  >
                    <ResilientImage
                      src={can.img}
                      alt={can.title}
                      className="w-16 h-16 rounded-lg object-cover shrink-0 border border-light-outline-variant"
                    />
                    <div className="flex flex-col gap-1">
                      <h4 className="font-title text-title-md text-light-on-surface leading-snug">
                        {can.title}
                      </h4>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {can.tip}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenCatalogue}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-fresh-leaf text-light-on-primary font-label text-label-md hover:bg-botanical-emerald transition-colors cursor-pointer"
                >
                  <span>Explore All 27+ Products</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('combo')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-tomato-red-cta text-light-on-primary font-label text-label-md hover:bg-light-secondary transition-colors cursor-pointer"
                >
                  <span>Inquire for Café / Bulk Combo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
