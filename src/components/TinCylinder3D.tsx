import { PointerEvent, useEffect, useMemo, useRef, useState } from 'react';

interface SingleCylinderProps {
  tinImageUrl: string;
  label: string;
  weightText: string;
  subText: string;
  radius: number;
  height: number;
  angleY: number;
  accentColor?: string;
}

const SEGMENT_COUNT = 28;

/**
 * True CSS 3D multi-segment cylindrical tin renderer wrapping the real original
 * divineagrofoods.com tin photograph around a metallic 3D cylinder with brushed
 * gold top & bottom rims and a stationary studio specular sheen overlay.
 */
export function TinCylinder3D({
  tinImageUrl,
  label,
  weightText,
  subText,
  radius,
  height,
  angleY,
}: SingleCylinderProps) {
  const diameter = radius * 2;
  const circumference = 2 * Math.PI * radius;
  const segmentWidth = Math.ceil(circumference / SEGMENT_COUNT + 1.6);
  const stepDeg = 360 / SEGMENT_COUNT;

  const segments = useMemo(() => {
    // Wrap the original tin photograph seamlessly twice around the 360° cylinder
    // so front, sides, and back show crisp photographic artwork with zero gaps.
    const tileWidth = circumference / 2;
    return Array.from({ length: SEGMENT_COUNT }, (_, idx) => {
      const deg = idx * stepDeg;
      const offsetX = -(idx * (circumference / SEGMENT_COUNT));
      return { idx, deg, offsetX, tileWidth };
    });
  }, [circumference, stepDeg]);

  return (
    <div className="flex flex-col items-center select-none">
      {/* 3D Perspective Viewport */}
      <div
        className="relative flex items-center justify-center"
        style={{
          width: `${diameter + 34}px`,
          height: `${height + 44}px`,
          perspective: '960px',
        }}
      >
        {/* Grounded 3D Studio Contact Shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 rounded-full pointer-events-none"
          style={{
            width: `${diameter * 1.18}px`,
            height: `${Math.round(radius * 0.44)}px`,
            background:
              'radial-gradient(ellipse at center, rgba(15, 24, 18, 0.44) 0%, rgba(15, 24, 18, 0.16) 52%, rgba(15, 24, 18, 0) 76%)',
            filter: 'blur(3px)',
          }}
        />

        {/* Rotating 3D Cylinder Assembly */}
        <div
          style={{
            position: 'relative',
            width: `${diameter}px`,
            height: `${height}px`,
            transformStyle: 'preserve-3d',
            transform: `rotateX(-11deg) rotateY(${angleY}deg)`,
          }}
        >
          {/* Brushed Gold Metallic Top Lid */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: `${height / 2 - radius}px`,
              width: `${diameter}px`,
              height: `${diameter}px`,
              borderRadius: '9999px',
              transform: `rotateX(90deg) translateZ(${height / 2}px)`,
              background:
                'radial-gradient(circle at 38% 36%, #FEF3C7 0%, #F5D076 26%, #D4A017 52%, #B8860B 72%, #EAB308 86%, #854D0E 100%)',
              boxShadow:
                'inset 0 0 0 3px rgba(255,255,255,0.5), inset 0 0 0 7px rgba(120,53,15,0.35), inset 0 0 0 13px rgba(254,243,199,0.4), inset 0 0 0 19px rgba(146,64,14,0.28)',
            }}
          />

          {/* Brushed Gold Metallic Bottom Rim */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: `${height / 2 - radius}px`,
              width: `${diameter}px`,
              height: `${diameter}px`,
              borderRadius: '9999px',
              transform: `rotateX(-90deg) translateZ(${height / 2}px)`,
              background:
                'radial-gradient(circle at 50% 50%, #92400E 0%, #B45309 65%, #FCD34D 100%)',
              boxShadow: 'inset 0 0 0 3px rgba(254,243,199,0.45)',
            }}
          />

          {/* 28 Vertical Curved Cylindrical Label Facets Mapped to Real Tin Photo */}
          {segments.map((seg) => (
            <div
              key={seg.idx}
              style={{
                position: 'absolute',
                top: 0,
                left: `${(diameter - segmentWidth) / 2}px`,
                width: `${segmentWidth}px`,
                height: `${height}px`,
                transform: `rotateY(${seg.deg}deg) translateZ(${radius}px)`,
                backfaceVisibility: 'hidden',
                backgroundColor: '#FFFFFF',
                backgroundImage: `url("${tinImageUrl}")`,
                backgroundSize: `${seg.tileWidth}px ${height - 10}px`,
                backgroundPosition: `${seg.offsetX}px center`,
                backgroundRepeat: 'repeat-x',
                borderTop: '5px solid #D9A21B',
                borderBottom: '5px solid #A8760A',
                boxShadow:
                  'inset 0 2px 0 rgba(255,251,235,0.8), inset 0 -2px 0 rgba(120,53,15,0.65)',
              }}
            />
          ))}
        </div>

        {/* Stationary Studio Specular Sheen & Cylindrical Shading Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-xl"
          style={{
            width: `${diameter + 2}px`,
            height: `${height + 4}px`,
            background:
              'linear-gradient(90deg, rgba(12,18,14,0.34) 0%, rgba(255,255,255,0.32) 19%, rgba(255,255,255,0.06) 36%, rgba(0,0,0,0) 56%, rgba(255,255,255,0.2) 82%, rgba(12,18,14,0.38) 100%)',
            mixBlendMode: 'soft-light',
          }}
        />
      </div>

      {/* Pedestal Label */}
      <div className="mt-2 text-center">
        <span className="font-mono text-label-md text-[#14532D] dark:text-[#34D399] font-bold block tabular-nums">
          {weightText}
        </span>
        <span className="font-label text-label-sm text-light-on-surface block mt-0.5">
          {label}
        </span>
        <span className="font-mono text-[11px] text-light-on-surface-variant block">
          {subText}
        </span>
      </div>
    </div>
  );
}

interface TinComparator360Props {
  tinImageUrl: string;
  productName: string;
  brandLabel: string;
  smallWeightLabel: string;
  largeWeightLabel: string;
  smallSubLabel: string;
  largeSubLabel: string;
}

export function TinComparator360({
  tinImageUrl,
  productName,
  brandLabel,
  smallWeightLabel,
  largeWeightLabel,
  smallSubLabel,
  largeSubLabel,
}: TinComparator360Props) {
  const [angleY, setAngleY] = useState(18);
  const [autoSpin, setAutoSpin] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartXRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!autoSpin || isDragging) {
      lastFrameRef.current = null;
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current !== null) {
        const dt = (now - lastFrameRef.current) / 1000;
        setAngleY((prev) => (prev + dt * 36) % 360);
      }
      lastFrameRef.current = now;
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      lastFrameRef.current = null;
    };
  }, [autoSpin, isDragging]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartAngleRef.current = angleY;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartXRef.current;
    const nextAngle = (dragStartAngleRef.current + deltaX * 0.85) % 360;
    setAngleY(nextAngle < 0 ? nextAngle + 360 : nextAngle);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const normalizedDeg = Math.round(((angleY % 360) + 360) % 360);

  return (
    <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant shadow-[0_14px_34px_rgba(30,41,59,0.06)] overflow-hidden mb-8">
      {/* Studio Toolbar */}
      <div className="px-5 sm:px-7 py-3.5 bg-[#0F2418] text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="material-symbols-outlined text-title-lg text-[#4ADE80]" aria-hidden="true">
            360
          </span>
          <div>
            <span className="font-label text-label-md block leading-tight">
              Interactive 360° True-Scale 3D Tin Studio — {brandLabel} {productName}
            </span>
            <span className="font-body text-xs text-white/80">
              Click &amp; drag anywhere on the tins below to rotate horizontally 0°–360°
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-white/15 font-mono text-xs tabular-nums">
            {normalizedDeg}°
          </span>
          <button
            type="button"
            onClick={() => setAutoSpin((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#22C55E] text-[#0F2418] font-label text-label-sm hover:opacity-95 transition-opacity cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
              {autoSpin ? 'pause' : 'play_arrow'}
            </span>
            <span>{autoSpin ? 'Pause Spin' : 'Auto-Spin 360°'}</span>
          </button>
          <button
            type="button"
            onClick={() => setAngleY(0)}
            className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-label text-label-sm transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Interactive 3D Side-by-Side True-Scale Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="application"
        aria-label={`Interactive 360 degree 3D tin comparator for ${productName}. Drag horizontally to spin.`}
        className={`relative px-6 sm:px-10 py-10 bg-gradient-to-b from-[#FAF7F2] via-white to-[#FAF7F2] dark:from-[#18212F] dark:via-[#1F2937] dark:to-[#18212F] flex flex-col items-center touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Soft studio radial spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 55% at 50% 48%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 70%)',
          }}
        />

        {/* True-Relative-Scale Side-by-Side Cylinders */}
        <div className="relative z-10 w-full max-w-3xl flex flex-col sm:flex-row items-center sm:items-end justify-center gap-10 sm:gap-20">
          {/* 800g Home Tin (True Compact Scale) */}
          <TinCylinder3D
            tinImageUrl={tinImageUrl}
            label="Home, Family & Cafe Tin"
            weightText={smallWeightLabel}
            subText={smallSubLabel}
            radius={46}
            height={124}
            angleY={angleY}
          />

          {/* Scale Divider Callout */}
          <div className="hidden sm:flex flex-col items-center justify-center pb-14 text-center">
            <span className="font-mono text-xs text-light-on-surface-variant uppercase tracking-wider">
              True Scale
            </span>
            <span className="font-headline text-headline-md text-[#14532D] dark:text-[#34D399] font-bold">
              3.9×
            </span>
            <span className="font-body text-xs text-light-on-surface-variant">
              More Yield
            </span>
          </div>

          {/* 3.1kg Commercial Catering Tin (True Large Scale ~1.58x) */}
          <TinCylinder3D
            tinImageUrl={tinImageUrl}
            label="Restaurant & Catering Bulk Tin"
            weightText={largeWeightLabel}
            subText={largeSubLabel}
            radius={72}
            height={190}
            angleY={angleY}
          />
        </div>

        {/* Manual 0°-360° Scrubber Control */}
        <div
          className="relative z-10 mt-8 w-full max-w-md flex items-center gap-3"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">0°</span>
          <input
            type="range"
            min={0}
            max={360}
            value={normalizedDeg}
            aria-label="Rotate 3D tin can angle"
            onChange={(e) => {
              setAutoSpin(false);
              setAngleY(Number(e.target.value));
            }}
            className="flex-1 accent-[#14532D] cursor-pointer"
          />
          <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">360°</span>
        </div>
      </div>
    </div>
  );
}
