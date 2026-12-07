import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { ResilientImage } from './ResilientImage';

export type CinemaEffect = 'steam' | 'shimmer' | 'none';

export interface CinemaVideoPlayerProps {
  videoUrl: string;
  fallbackVideoUrl?: string;
  poster: string;
  frames: string[];
  title: string;
  effect?: CinemaEffect;
  badgeLabel?: string;
  highlightLabel?: string;
  containerClassName?: string;
  mediaHeightClassName?: string;
  compact?: boolean;
  autoPlay?: boolean;
  allowUpload?: boolean;
  onCardClick?: () => void;
}

function formatClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function CinemaVideoPlayer({
  videoUrl,
  fallbackVideoUrl,
  poster,
  frames,
  title,
  effect = 'steam',
  badgeLabel,
  highlightLabel,
  containerClassName = '',
  mediaHeightClassName = 'h-[340px] sm:h-[420px]',
  compact = false,
  autoPlay = true,
  allowUpload = true,
}: CinemaVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Custom uploaded local MP4
  const [customUrl, setCustomUrl] = useState<string | null>(null);
  const [customName, setCustomName] = useState<string | null>(null);

  // Multi-frame Cinema Engine fallback state
  const safeFrames = frames.length > 0 ? frames : [poster];
  const [frameIndex, setFrameIndex] = useState(0);
  const [fallbackElapsed, setFallbackElapsed] = useState(0);
  const FALLBACK_DURATION = 30;

  const activeSource = customUrl || videoUrl;

  // Reset video state when switching chapters / sources
  useEffect(() => {
    setIsVideoReady(false);
    setHasVideoError(false);
    setCurrentTime(0);
    setDuration(0);
    setFrameIndex(0);
    setFallbackElapsed(0);

    const video = videoRef.current;
    if (!video) return;

    video.load();
    if (autoPlay) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay might be blocked by browser policy; keep Cinema Engine active
          });
      }
    }
  }, [activeSource, autoPlay]);

  // Revoke object URL on unmount or replacement
  useEffect(() => {
    return () => {
      if (customUrl) {
        URL.revokeObjectURL(customUrl);
      }
    };
  }, [customUrl]);

  // Multi-frame Cinema Engine timer (runs while buffering or if stream fails)
  useEffect(() => {
    if (!isPlaying) return;
    const frameTimer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % safeFrames.length);
    }, 4200);
    return () => window.clearInterval(frameTimer);
  }, [isPlaying, safeFrames.length]);

  useEffect(() => {
    if (!isPlaying || (isVideoReady && !hasVideoError && duration > 0)) return;
    const tick = window.setInterval(() => {
      setFallbackElapsed((prev) => (prev + 0.25 >= FALLBACK_DURATION ? 0 : prev + 0.25));
    }, 250);
    return () => window.clearInterval(tick);
  }, [isPlaying, isVideoReady, hasVideoError, duration]);

  // Live HTML5 Canvas Atmospheric Particle Engine (Rising Steam or Sparkling Droplets / Liquid Shimmer)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || effect === 'none' || customUrl) return;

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

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      life: number;
      maxLife: number;
      phase: number;
    }

    const count = compact ? 18 : 30;
    const particles: Particle[] = [];

    const spawnParticle = (initial = false): Particle => {
      const w = canvas.width || 640;
      const h = canvas.height || 360;
      if (effect === 'steam') {
        const maxLife = 130 + Math.random() * 110;
        return {
          x: w * (0.12 + Math.random() * 0.76),
          y: initial ? h * (0.35 + Math.random() * 0.6) : h * (0.82 + Math.random() * 0.18),
          vx: (Math.random() - 0.5) * 0.35,
          vy: -(0.45 + Math.random() * 0.75),
          radius: (compact ? 14 : 22) + Math.random() * (compact ? 18 : 30),
          alpha: 0.08 + Math.random() * 0.14,
          life: initial ? Math.random() * maxLife : 0,
          maxLife,
          phase: Math.random() * Math.PI * 2,
        };
      }
      // shimmer / sparkling droplets
      const maxLife = 90 + Math.random() * 100;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : Math.random() * h * 0.85,
        vx: (Math.random() - 0.5) * 0.25,
        vy: 0.2 + Math.random() * 0.55,
        radius: 1.8 + Math.random() * (compact ? 2.6 : 4),
        alpha: 0.35 + Math.random() * 0.5,
        life: initial ? Math.random() * maxLife : 0,
        maxLife,
        phase: Math.random() * Math.PI * 2,
      };
    };

    for (let i = 0; i < count; i++) {
      particles.push(spawnParticle(true));
    }

    let shimmerSweep = -0.3;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (w === 0 || h === 0) {
        animId = window.requestAnimationFrame(render);
        return;
      }

      if (effect === 'shimmer') {
        // Subtle diagonal liquid-shimmer light sweep
        if (isPlaying) {
          shimmerSweep += 0.0045;
          if (shimmerSweep > 1.4) shimmerSweep = -0.4;
        }
        const gradX = shimmerSweep * w;
        const grad = ctx.createLinearGradient(gradX - 120, 0, gradX + 120, h);
        grad.addColorStop(0, 'rgba(255, 248, 220, 0)');
        grad.addColorStop(0.5, 'rgba(255, 224, 130, 0.11)');
        grad.addColorStop(1, 'rgba(255, 248, 220, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (isPlaying) {
          p.life += 1;
          p.phase += 0.035;
          p.x += p.vx + Math.sin(p.phase) * (effect === 'steam' ? 0.38 : 0.18);
          p.y += p.vy;
          if (effect === 'steam') {
            p.radius += 0.14;
          }
          if (p.life >= p.maxLife || p.y < -60 || p.y > h + 30) {
            particles[i] = spawnParticle(false);
            continue;
          }
        }

        const progress = p.life / p.maxLife;
        const fade = Math.sin(progress * Math.PI);

        if (effect === 'steam') {
          const radGrad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, p.radius);
          radGrad.addColorStop(0, `rgba(255, 250, 240, ${(p.alpha * fade).toFixed(3)})`);
          radGrad.addColorStop(0.55, `rgba(255, 242, 220, ${(p.alpha * 0.45 * fade).toFixed(3)})`);
          radGrad.addColorStop(1, 'rgba(255, 250, 240, 0)');
          ctx.fillStyle = radGrad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Sparkling water droplet + crisp specular star glint
          const sparkle = (0.55 + 0.45 * Math.sin(p.phase * 2.2)) * fade;
          const op = Math.max(0, Math.min(0.85, p.alpha * sparkle));

          const dropGrad = ctx.createRadialGradient(
            p.x - p.radius * 0.3,
            p.y - p.radius * 0.3,
            0.3,
            p.x,
            p.y,
            p.radius * 1.6
          );
          dropGrad.addColorStop(0, `rgba(255, 255, 255, ${op.toFixed(3)})`);
          dropGrad.addColorStop(0.55, `rgba(255, 232, 163, ${(op * 0.55).toFixed(3)})`);
          dropGrad.addColorStop(1, 'rgba(255, 232, 163, 0)');
          ctx.fillStyle = dropGrad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 1.6, 0, Math.PI * 2);
          ctx.fill();

          if (p.radius > 3 && sparkle > 0.65) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${(op * 0.85).toFixed(3)})`;
            ctx.lineWidth = 1;
            const arm = p.radius * 2.1;
            ctx.beginPath();
            ctx.moveTo(p.x - arm, p.y);
            ctx.lineTo(p.x + arm, p.y);
            ctx.moveTo(p.x, p.y - arm);
            ctx.lineTo(p.x, p.y + arm);
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [effect, isPlaying, compact, customUrl]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (video && isVideoReady && !hasVideoError) {
      if (video.paused) {
        video
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(true));
      } else {
        video.pause();
        setIsPlaying(false);
      }
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
  };

  const handleScrub = (pct: number) => {
    const video = videoRef.current;
    if (video && isVideoReady && !hasVideoError && Number.isFinite(video.duration) && video.duration > 0) {
      const target = (pct / 100) * video.duration;
      video.currentTime = target;
      setCurrentTime(target);
    } else {
      const target = (pct / 100) * FALLBACK_DURATION;
      setFallbackElapsed(target);
      const nextFrame = Math.floor((pct / 100) * safeFrames.length) % safeFrames.length;
      setFrameIndex(nextFrame);
    }
  };

  const handleUploadFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customUrl) {
      URL.revokeObjectURL(customUrl);
    }
    const objUrl = URL.createObjectURL(file);
    setCustomUrl(objUrl);
    setCustomName(file.name);
    setIsVideoReady(false);
    setHasVideoError(false);
    setIsPlaying(true);
    e.target.value = '';
  };

  const handleResetCustom = () => {
    if (customUrl) {
      URL.revokeObjectURL(customUrl);
    }
    setCustomUrl(null);
    setCustomName(null);
  };

  const usingRealTime = isVideoReady && !hasVideoError && duration > 0;
  const effectiveCurrent = usingRealTime ? currentTime : fallbackElapsed;
  const effectiveDuration = usingRealTime ? duration : FALLBACK_DURATION;
  const progressPct =
    effectiveDuration > 0 ? Math.min(100, (effectiveCurrent / effectiveDuration) * 100) : 0;

  const badgeText =
    customName
      ? `Custom MP4 • ${formatClock(effectiveDuration)}`
      : badgeLabel || `HD Video • ${formatClock(effectiveDuration)}`;

  return (
    <div
      className={`group/player relative overflow-hidden bg-rich-charcoal select-none ${containerClassName}`}
    >
      {/* Hidden File Input for Custom Local MP4 Upload */}
      {allowUpload && (
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/webm,video/quicktime,video/*"
          onChange={handleUploadFile}
          className="hidden"
          aria-label={`Upload custom MP4 video for ${title}`}
        />
      )}

      {/* Media Viewport */}
      <div className={`relative w-full overflow-hidden ${mediaHeightClassName}`}>
        {/* Layer 1: Multi-Frame CSS Keyframe Cinema Engine (always moving while buffering or as fallback) */}
        <div className="absolute inset-0 overflow-hidden">
          {safeFrames.map((src, idx) => {
            const isCurrent = idx === frameIndex;
            const panClass = idx % 2 === 0 ? 'cinema-pan-a' : 'cinema-pan-b';
            return (
              <div
                key={`${src}-${idx}`}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isCurrent ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <ResilientImage
                  src={src}
                  alt={title}
                  className={`w-full h-full object-cover ${panClass} ${
                    !isPlaying ? 'cinema-paused' : ''
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Layer 2: Real HTML5 <video> Element with Working MP4 Streams */}
        <video
          ref={videoRef}
          key={activeSource}
          autoPlay={autoPlay}
          loop
          muted={isMuted}
          playsInline
          preload="metadata"
          poster={poster}
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            if (Number.isFinite(v.duration) && v.duration > 0) {
              setDuration(v.duration);
            }
          }}
          onCanPlay={(e) => {
            setIsVideoReady(true);
            setHasVideoError(false);
            if (isPlaying && e.currentTarget.paused) {
              e.currentTarget.play().catch(() => {});
            }
          }}
          onPlaying={() => {
            setIsVideoReady(true);
            setHasVideoError(false);
            setIsPlaying(true);
          }}
          onPause={() => {
            if (isVideoReady && !hasVideoError) {
              setIsPlaying(false);
            }
          }}
          onTimeUpdate={(e) => {
            setCurrentTime(e.currentTarget.currentTime);
          }}
          onError={() => {
            setHasVideoError(true);
            setIsVideoReady(false);
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            isVideoReady && !hasVideoError ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <source src={activeSource} type="video/mp4" />
          {!customUrl && fallbackVideoUrl && <source src={fallbackVideoUrl} type="video/mp4" />}
        </video>

        {/* Layer 3: Live HTML5 Canvas Atmospheric Overlay (Rising Steam or Sparkling Droplets & Shimmer) */}
        {effect !== 'none' && !customUrl && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500 ${
              isVideoReady && !hasVideoError ? 'opacity-75' : 'opacity-100'
            }`}
          />
        )}

        {/* Measured Contrast Scrim for top badges & bottom controls */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35 pointer-events-none" />

        {/* Click surface to toggle Play/Pause */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
          className="absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-alphonso-amber"
        />
      </div>

      {/* Top-Left Badge */}
      <span
        className={`absolute ${
          compact ? 'top-2.5 left-2.5 px-2.5 py-0.5 text-[11px]' : 'top-3.5 left-3.5 px-3 py-1 text-mono-sm'
        } rounded-full bg-rich-charcoal/85 text-vanilla-cream font-mono tabular-nums pointer-events-none backdrop-blur-xs`}
      >
        {badgeText}
      </span>

      {/* Top-Right Controls: Optional Highlight + Subtle Upload Custom MP4 Button */}
      <div
        className={`absolute ${
          compact ? 'top-2.5 right-2.5 gap-1.5' : 'top-3.5 right-3.5 gap-2'
        } z-10 flex items-center`}
      >
        {highlightLabel && !compact && !customName && (
          <span className="hidden lg:inline-block px-3 py-1 rounded-full bg-botanical-emerald/85 text-vanilla-cream font-body text-body-sm backdrop-blur-xs pointer-events-none">
            {highlightLabel}
          </span>
        )}

        {allowUpload && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
              title="Load a local .mp4 video from your computer"
              className={`inline-flex items-center gap-1 rounded-full bg-rich-charcoal/80 hover:bg-rich-charcoal text-vanilla-cream border border-vanilla-cream/25 backdrop-blur-xs transition-colors cursor-pointer whitespace-nowrap ${
                compact ? 'px-2.5 py-1 text-[11px] font-label' : 'px-3 py-1 font-label text-label-sm'
              }`}
            >
              <span className="material-symbols-outlined text-[15px] text-alphonso-amber" aria-hidden="true">
                upload_file
              </span>
              <span>{compact ? 'Upload MP4' : 'Upload Custom MP4'}</span>
            </button>

            {customName && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleResetCustom();
                }}
                title="Reset to default culinary video"
                className="w-7 h-7 rounded-full bg-tomato-red-cta/90 hover:bg-tomato-red-cta text-vanilla-cream flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Reset custom video"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  restart_alt
                </span>
              </button>
            )}
          </>
        )}
      </div>

      {/* Center Orange Play/Pause Circle: Auto-Hides when Playing; Shows on Hover or When Paused */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleTogglePlay();
        }}
        aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 rounded-full bg-tomato-red-cta/90 text-light-on-primary ring-4 ring-alphonso-amber flex items-center justify-center shadow-xl hover:bg-tomato-red-cta transition-all duration-200 cursor-pointer ${
          compact ? 'w-12 h-12' : 'w-16 h-16'
        } ${
          isPlaying
            ? 'opacity-0 scale-90 pointer-events-none group-hover/player:opacity-100 group-hover/player:scale-100 group-hover/player:pointer-events-auto focus-visible:opacity-100 focus-visible:scale-100 focus-visible:pointer-events-auto'
            : 'opacity-100 scale-100 pointer-events-auto'
        }`}
      >
        <span
          className={`material-symbols-outlined ${compact ? 'text-headline-md' : 'text-headline-lg'}`}
          aria-hidden="true"
        >
          {isPlaying ? 'pause' : 'play_arrow'}
        </span>
      </button>

      {/* Bottom Interactive Timeline Scrub Bar + Play/Mute Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`absolute bottom-0 inset-x-0 z-10 bg-rich-charcoal/92 backdrop-blur-xs flex items-center ${
          compact ? 'px-3 py-2 gap-2.5' : 'px-4 py-2.5 gap-3'
        }`}
      >
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="text-vanilla-cream hover:text-alphonso-amber transition-colors flex items-center justify-center shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {isPlaying ? 'pause' : 'play_arrow'}
          </span>
        </button>

        <span className="font-mono text-mono-sm text-alphonso-amber shrink-0 tabular-nums">
          {formatClock(effectiveCurrent)}
          <span className="text-vanilla-cream/85"> / {formatClock(effectiveDuration)}</span>
        </span>

        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={progressPct}
          onChange={(e) => handleScrub(Number(e.target.value))}
          aria-label={`${title} video progress`}
          className="flex-1 accent-alphonso-amber h-1.5 cursor-pointer"
        />

        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          className="text-vanilla-cream/90 hover:text-alphonso-amber transition-colors flex items-center justify-center shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {isMuted ? 'volume_off' : 'volume_up'}
          </span>
        </button>
      </div>
    </div>
  );
}
