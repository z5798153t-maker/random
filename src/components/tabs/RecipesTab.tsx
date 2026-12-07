import { useEffect, useRef, useState } from 'react';
import {
  DISHES,
  DishKey,
  IMAGES,
  InquiryTopic,
  LOCAL_VIDEOS,
  RECIPES,
  RecipeItem,
} from '../../data/catalog';
import { ResilientImage } from '../ResilientImage';

interface RecipesTabProps {
  onOpenRecipe: (recipe: RecipeItem) => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
  onGoToProducts: () => void;
}

interface HighlightClip {
  id: string;
  shortLabel: string;
  label: string;
  subtitle: string;
  videoUrl: string;
  poster: string;
  frames: string[];
  canvasTone: 'mango' | 'olives' | 'jalapeno';
}

const HIGHLIGHT_CLIPS: HighlightClip[] = [
  {
    id: 'mango',
    shortLabel: 'Alphonso Mango',
    label: 'Golden Alphonso Mango Pulp & Shake',
    subtitle: 'DOLCE Alphonso Mango Pulp — Pour thick golden mango puree for shakes & desserts all year.',
    videoUrl: LOCAL_VIDEOS.mango,
    poster: IMAGES.mangoVideoHero,
    frames: [
      IMAGES.mangoVideoHero,
      IMAGES.mangoPulpPour,
      IMAGES.mangoShake,
      IMAGES.mangoLadle,
    ],
    canvasTone: 'mango',
  },
  {
    id: 'olives',
    shortLabel: 'Black & Green Olives',
    label: 'Authentic Sliced Black & Green Olives',
    subtitle: 'DOLCE Spanish Olive Slices — Glossy, uniform black & green rings ready for pizzas, pastas & salads.',
    videoUrl: LOCAL_VIDEOS.olives,
    poster: IMAGES.olivesVideoHero,
    frames: [
      IMAGES.olivesVideoHero,
      IMAGES.olivesRings,
      IMAGES.blackOliveSlices,
      IMAGES.greenOliveSlices,
    ],
    canvasTone: 'olives',
  },
  {
    id: 'jalapeno',
    shortLabel: 'Pickled Jalapeños',
    label: 'Pickled Sliced Green Jalapeño Rings',
    subtitle: 'Foodkart Crisp Jalapeño Slices — Zesty pickled green pepper rings for nachos, burgers & wraps.',
    videoUrl: LOCAL_VIDEOS.jalapeno,
    poster: IMAGES.jalapenoVideoHero,
    frames: [IMAGES.jalapenoVideoHero, IMAGES.jalapenoSplash],
    canvasTone: 'jalapeno',
  },
];

const CLIP_DURATION_MS = 7500;

function ShortCulinaryHighlight() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const currentClip = HIGHLIGHT_CLIPS[activeIndex];

  useEffect(() => {
    setVideoReady(false);
    setVideoError(false);
    setProgress(0);
    setFrameIndex(0);
    const startTime = Date.now();

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / CLIP_DURATION_MS) * 100);
      setProgress(pct);
      if (elapsed >= CLIP_DURATION_MS) {
        setActiveIndex((prev) => (prev + 1) % HIGHLIGHT_CLIPS.length);
      }
    }, 60);

    return () => window.clearInterval(interval);
  }, [activeIndex]);

  // Accurate multi-frame fallback cinema animation while video buffers
  useEffect(() => {
    if (currentClip.frames.length <= 1) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % currentClip.frames.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, [currentClip.frames.length, activeIndex]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.load();
    const playPromise = v.play();
    if (playPromise) {
      playPromise.catch(() => {});
    }
  }, [activeIndex]);

  // Live HTML5 Canvas atmospheric shimmer & brine droplet overlay tailored per ingredient
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        canvas.width = Math.round(rect.width);
        canvas.height = Math.round(rect.height);
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const palette =
      currentClip.canvasTone === 'mango'
        ? { glow: 'rgba(255, 224, 130, 0.14)', core: 'rgba(255, 248, 220, 0.72)' }
        : currentClip.canvasTone === 'olives'
        ? { glow: 'rgba(226, 238, 220, 0.12)', core: 'rgba(255, 255, 255, 0.68)' }
        : { glow: 'rgba(187, 247, 208, 0.14)', core: 'rgba(240, 253, 244, 0.72)' };

    const particles = Array.from({ length: 22 }, () => ({
      x: Math.random() * (canvas.width || 960),
      y: Math.random() * (canvas.height || 360),
      r: 1.5 + Math.random() * 2.8,
      vy: 0.25 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    let sweep = -0.35;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (w > 0 && h > 0) {
        sweep += 0.004;
        if (sweep > 1.35) sweep = -0.35;
        const gx = sweep * w;
        const grad = ctx.createLinearGradient(gx - 120, 0, gx + 120, h);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.5, palette.glow);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += 0.04;
          p.y += p.vy;
          p.x += Math.sin(p.phase) * 0.2;
          if (p.y > h + 10) {
            p.y = -10;
            p.x = Math.random() * w;
          }
          const alpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(p.phase * 1.8));
          ctx.beginPath();
          ctx.fillStyle = palette.core;
          ctx.globalAlpha = alpha;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [currentClip.canvasTone]);

  return (
    <div className="rounded-2xl overflow-hidden border border-light-outline-variant bg-[#0F2418]">
      <div className="relative aspect-[16/9] sm:aspect-[21/9] max-h-[380px] w-full overflow-hidden">
        {/* Layer 1: Authentic Multi-Frame Fallback Cinema Reel */}
        {currentClip.frames.map((frameSrc, idx) => (
          <div
            key={`${currentClip.id}-${frameSrc}`}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === frameIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <ResilientImage
              src={frameSrc}
              alt={currentClip.label}
              className={`w-full h-full object-cover ${
                idx % 2 === 0 ? 'cinema-pan-a' : 'cinema-pan-b'
              }`}
            />
          </div>
        ))}

        {/* Layer 2: Real Local HD HTML5 <video> MP4 Stream */}
        <video
          ref={videoRef}
          key={currentClip.videoUrl}
          poster={currentClip.poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={() => {
            setVideoReady(true);
            setVideoError(false);
          }}
          onPlaying={() => {
            setVideoReady(true);
            setVideoError(false);
          }}
          onError={() => {
            setVideoError(true);
            setVideoReady(false);
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            videoReady && !videoError ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={currentClip.videoUrl} type="video/mp4" />
        </video>

        {/* Layer 3: Live HTML5 Canvas Shimmer & Droplet Overlay */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-75"
        />

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F2418]/92 via-[#0F2418]/45 to-transparent px-6 pt-14 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h3 className="font-headline text-headline-md text-white">
              {currentClip.label}
            </h3>
            <p className="font-body text-body-sm text-slate-200 mt-0.5">{currentClip.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {HIGHLIGHT_CLIPS.map((clip, idx) => (
              <button
                key={clip.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Play clip: ${clip.label}`}
                className={`px-3 py-1.5 rounded-lg font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                  idx === activeIndex
                    ? 'bg-[#22C55E] text-[#0F2418]'
                    : 'bg-white/20 text-white hover:bg-white/35'
                }`}
              >
                {clip.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-1 bg-white/25">
          <div
            className="h-full bg-[#22C55E] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

const SIMPLE_COOK_STEPS = [
  {
    step: '01',
    title: 'Open & Drain',
    desc: 'Open your sealed tin and pour out clear brine or rich fruit puree.',
  },
  {
    step: '02',
    title: 'Cook in 5 Minutes',
    desc: 'Air-fry chaap, top a pizza with olives, or warm saag with zero chopping.',
  },
  {
    step: '03',
    title: 'Store Unused Portions Safely',
    desc: 'Move any leftovers into a clean glass bowl and refrigerate for 2–3 days.',
  },
];

export function RecipesTab({
  onOpenRecipe,
  onOpenInquiry,
  onGoToProducts,
}: RecipesTabProps) {
  const [activeDish, setActiveDish] = useState<DishKey>('pizza');
  const dish = DISHES[activeDish];

  return (
    <div className="flex flex-col">
      {/* 1. CLEAN HERO (Warm Ivory) */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] border-b border-light-outline-variant py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-white">
              Quick Kitchen Recipes &amp; Ideas
            </h1>
            <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-2">
              Match your meal to the right zero-prep tins and get dinner on the table in minutes.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToProducts}
            className="self-start lg:self-auto px-6 py-3 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer whitespace-nowrap"
          >
            Explore Products
          </button>
        </div>
      </section>

      {/* 2. DISH MATCHER & 6-SECOND HIGHLIGHT (Pure White) */}
      <section className="bg-white dark:bg-[#111827] border-b border-light-outline-variant py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 flex flex-col gap-12">
          <ShortCulinaryHighlight />

          <div>
            <div className="max-w-2xl mb-6">
              <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
                What Are You Cooking Today?
              </h2>
              <p className="font-body text-body-md text-[#475569] dark:text-slate-300 mt-1.5">
                Pick a meal to see the exact tins that make cooking effortless.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 mb-8">
              {(Object.keys(DISHES) as DishKey[]).map((key) => {
                const item = DISHES[key];
                const selected = activeDish === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveDish(key)}
                    className={`px-4 py-2.5 rounded-lg font-label text-label-sm border transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-[#14532D] text-white border-[#14532D]'
                        : 'bg-[#FAF7F2] dark:bg-[#1F2937] text-[#1E293B] dark:text-slate-200 border-light-outline-variant hover:border-[#14532D] dark:hover:border-[#34D399]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-2xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant p-6 sm:p-8">
              <div className="lg:col-span-5 rounded-xl overflow-hidden min-h-[260px]">
                <ResilientImage
                  src={dish.img}
                  alt={dish.alt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-headline text-headline-md text-[#1E293B] dark:text-white mb-4">
                    Best Tins for {dish.label}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {dish.cans.map((can) => (
                      <div
                        key={can.title}
                        className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-[#111827] border border-light-outline-variant"
                      >
                        <ResilientImage
                          src={can.img}
                          alt={can.title}
                          className="w-14 h-14 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="font-title text-title-sm text-[#1E293B] dark:text-white leading-snug">
                            {can.title}
                          </h4>
                          <p className="font-body text-body-sm text-[#475569] dark:text-slate-300 mt-1">
                            {can.tip}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(`${dish.label} Bundle`)}
                    className="px-6 py-3 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer"
                  >
                    Enquire for This Bundle
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE 5-MINUTE RECIPES (Warm Ivory) */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] border-b border-light-outline-variant py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
              3 Easy Kitchen Recipes
            </h2>
            <p className="font-body text-body-md text-[#475569] dark:text-slate-300 mt-1.5">
              Tap any card for the ingredients and simple 3-step method.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {RECIPES.map((recipe) => (
              <article
                key={recipe.id}
                onClick={() => onOpenRecipe(recipe)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-[#1F2937] border border-light-outline-variant hover:border-[#14532D] dark:hover:border-[#34D399] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-56 overflow-hidden">
                    <ResilientImage
                      src={recipe.image}
                      alt={recipe.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span className="font-label text-label-sm text-[#14532D] dark:text-[#34D399] block mb-1">
                      {recipe.duration}
                    </span>
                    <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-white group-hover:text-[#14532D] dark:group-hover:text-[#34D399] transition-colors">
                      {recipe.title}
                    </h3>
                    <p className="font-body text-body-sm text-[#475569] dark:text-slate-300 mt-2">
                      {recipe.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-[#14532D] dark:text-[#34D399]">
                    <span>View Recipe</span>
                    <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIMPLE 3-STEP COOK & STORAGE GUIDE (Pure White) */}
      <section className="bg-white dark:bg-[#111827] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
              Simple Kitchen &amp; Storage Guide
            </h2>
            <p className="font-body text-body-md text-[#475569] dark:text-slate-300 mt-1.5">
              Three easy habits to get fresh taste from every tin.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {SIMPLE_COOK_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant p-7 flex flex-col gap-3"
              >
                <span className="font-mono text-headline-sm text-[#14532D] dark:text-[#34D399] font-bold">
                  {item.step}
                </span>
                <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-white">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
