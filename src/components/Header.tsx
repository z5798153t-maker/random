import { useState } from 'react';
import { IMAGES, InquiryTopic } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

export type NavTabId =
  | 'home'
  | 'products'
  | 'brands'
  | 'recipes'
  | 'brochure'
  | 'distributor'
  | 'contact';

export const NAV_TABS: { id: NavTabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'brands', label: 'Our Brands' },
  { id: 'recipes', label: 'Recipes' },
  { id: 'brochure', label: 'Brochure' },
  { id: 'distributor', label: 'Distributor' },
  { id: 'contact', label: 'About & Contact' },
];

interface HeaderProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
}

export function Header({
  activeTab,
  onSelectTab,
  darkMode,
  onToggleDarkMode,
  onOpenInquiry,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleTabClick = (tab: NavTabId) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-light-outline-variant">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-5">
        {/* Left: Original Divine Logo */}
        <button
          type="button"
          onClick={() => handleTabClick('home')}
          className="flex items-center shrink-0 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-[#14532D]"
          aria-label="Go to Divine Agro Foods Home"
        >
          <div className="bg-white rounded-lg px-2 py-1 border border-slate-200/80">
            <ResilientImage
              src={IMAGES.divineLogo}
              fallbackSrc={IMAGES.divineLogoFallback}
              alt="Divine Agro Foods — The Power of Purity"
              className="h-9 sm:h-10 w-auto object-contain shrink-0"
              fallbackLabel="Divine Agro Foods"
            />
          </div>
        </button>

        {/* Center: Clean 1-Line 7-Tab Navigation with Bold Forest Green Underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6"
          role="tablist"
        >
          {NAV_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleTabClick(tab.id)}
                className={`relative py-2 font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#14532D] dark:text-[#34D399]'
                    : 'text-[#475569] dark:text-slate-300 hover:text-[#14532D] dark:hover:text-[#34D399]'
                }`}
              >
                <span>{tab.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[3px] rounded-full bg-[#14532D] dark:bg-[#34D399]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Light/Dark Switch + Single Bold Forest Green Enquire Now Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-10 h-10 rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#1F2937] text-[#14532D] dark:text-[#34D399] hover:border-[#14532D] dark:hover:border-[#34D399] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenInquiry('retail')}
            className="px-5 py-2.5 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire Now
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden w-10 h-10 rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#1F2937] text-[#1E293B] dark:text-white flex items-center justify-center cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-light-outline-variant bg-white dark:bg-[#111827] px-4 sm:px-8 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="tablist">
            {NAV_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTabClick(tab.id)}
                  className={`text-left px-4 py-2.5 rounded-lg font-label text-label-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#14532D] text-white border border-[#14532D]'
                      : 'bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant text-[#1E293B] dark:text-slate-100 hover:border-[#14532D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
