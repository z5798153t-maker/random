import { IMAGES } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export function Footer() {
  return (
    <footer className="bg-[#0F2418] text-white border-t border-[#14532D]/60 mt-auto">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 text-center md:text-left">
          {/* Left: Original Divine Logo + Ambala Cantt Contact */}
          <div className="flex flex-col items-center md:items-start gap-3.5 max-w-md">
            <div className="bg-white rounded-lg px-3 py-1.5 inline-flex items-center">
              <ResilientImage
                src={IMAGES.divineLogo}
                fallbackSrc={IMAGES.divineLogoFallback}
                alt="Divine Agro Foods"
                className="h-9 w-auto object-contain"
                fallbackLabel="Divine Agro Foods"
              />
            </div>
            <p className="font-body text-body-sm text-emerald-100/80 leading-relaxed">
              Khasra No.-15 &amp; 23, Patel Nagar, Ambala Cantt, Haryana- 133004
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 font-mono text-xs text-emerald-50 tabular-nums">
              <a href="tel:+917206820759" className="hover:text-[#4ADE80] transition-colors">
                +91-7206820759
              </a>
              <span className="text-[#4ADE80]" aria-hidden="true">|</span>
              <a
                href="mailto:info@divineagrofoods.com"
                className="hover:text-[#4ADE80] transition-colors"
              >
                info@divineagrofoods.com
              </a>
            </div>
          </div>

          {/* Right: Follow Us Social Icons */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <span className="font-label text-label-sm tracking-wider text-[#4ADE80]">
              Follow Us
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Divine Agro Foods on Facebook"
                className="w-10 h-10 rounded-full bg-white/12 hover:bg-[#166534] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Divine Agro Foods on Instagram"
                className="w-10 h-10 rounded-full bg-white/12 hover:bg-[#166534] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.2 1.4C1.2 2.7.8 3.4.5 4.2.2 5 .1 5.9 0 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.2.2 2.1.6 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.7.5 2.9.6 1.2.1 1.6.1 4.8.1s3.7 0 4.9-.1c1.2-.1 2.1-.2 2.9-.6.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.7.6-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.2-.2-2.1-.6-2.9-.3-.8-.7-1.5-1.4-2.2-.7-.7-1.4-1.1-2.2-1.4-.8-.3-1.7-.5-2.9-.6C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />
                </svg>
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Divine Agro Foods on Twitter"
                className="w-10 h-10 rounded-full bg-white/12 hover:bg-[#166534] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.04 4.8a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.29 4.29 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.54a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/15 text-center">
          <p className="font-body text-body-sm text-emerald-100/75">
            © 2023 Divine Agro Foods | All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
