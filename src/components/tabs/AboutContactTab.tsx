import { FormEvent, useState } from 'react';
import {
  FamilyMomentsSection,
  FarmToForkTimelineSection,
  ProudlyMadeInIndiaBanner,
  PurposeSocialImpactSection,
} from '../StorytellingSections';

interface AboutContactTabProps {
  onExploreProducts?: () => void;
}

export function AboutContactTab({ onExploreProducts }: AboutContactTabProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('General Product Enquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="flex flex-col">
      {/* 1. PROUD "MADE IN INDIA • GROWN & PACKED IN HARYANA" BANNER (Warm Ivory) */}
      <ProudlyMadeInIndiaBanner
        variant="about"
        surfaceClass="bg-[#FAF7F2] dark:bg-[#18212F]"
        onExploreProducts={onExploreProducts}
      />

      {/* 2. "OUR PURPOSE & SOCIAL IMPACT" — 3 DISTINCT STORY CARDS (Pure White) */}
      <PurposeSocialImpactSection surfaceClass="bg-white dark:bg-[#111827]" />

      {/* 3. "FROM FARM TO YOUR FORK" 4-STEP VISUAL TIMELINE (Warm Ivory) */}
      <FarmToForkTimelineSection surfaceClass="bg-[#FAF7F2] dark:bg-[#18212F]" />

      {/* 4. "LESS PREP TIME, MORE FAMILY MOMENTS" LIFESTYLE SECTION (Pure White) */}
      <FamilyMomentsSection surfaceClass="bg-white dark:bg-[#111827]" />

      {/* 5. DIRECT CONTACT DETAILS + CLEAN 4-FIELD MESSAGE FORM (Warm Ivory) */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] py-18 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div>
              <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
                Contact Divine Agro Foods
              </h2>
              <p className="font-body text-body-md text-[#475569] dark:text-slate-300 mt-2">
                Reach our Ambala Cantt office for retail packs, restaurant orders, or distributorships.
              </p>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-5 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-[#14532D] text-white flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  call
                </span>
              </span>
              <div>
                <span className="font-label text-label-sm text-[#475569] dark:text-slate-300 block">
                  Phone &amp; WhatsApp
                </span>
                <a
                  href="tel:+917206820759"
                  className="font-mono text-title-md text-[#1E293B] dark:text-white hover:text-[#14532D] dark:hover:text-[#34D399] transition-colors block mt-0.5 tabular-nums"
                >
                  +91-7206820759
                </a>
                <a
                  href="https://wa.me/917206820759"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-label-sm text-[#14532D] dark:text-[#34D399] mt-1 hover:underline"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-5 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-[#166534] text-white flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  mail
                </span>
              </span>
              <div>
                <span className="font-label text-label-sm text-[#475569] dark:text-slate-300 block">
                  Email
                </span>
                <a
                  href="mailto:info@divineagrofoods.com"
                  className="font-mono text-title-md text-[#1E293B] dark:text-white hover:text-[#14532D] dark:hover:text-[#34D399] transition-colors block mt-0.5 break-all"
                >
                  info@divineagrofoods.com
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-5 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl bg-[#1E293B] text-white flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  location_on
                </span>
              </span>
              <div>
                <span className="font-label text-label-sm text-[#475569] dark:text-slate-300 block">
                  Ambala Cantt Facility
                </span>
                <p className="font-body text-body-md text-[#1E293B] dark:text-white mt-0.5 leading-relaxed">
                  Khasra No.-15 &amp; 23, Patel Nagar, Ambala Cantt, Haryana- 133004
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-7 sm:p-9">
              <h3 className="font-headline text-headline-md text-[#1E293B] dark:text-white mb-1">
                Send Us a Message
              </h3>
              <p className="font-body text-body-sm text-[#475569] dark:text-slate-300 mb-6">
                Our team will get back to you promptly.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your Name"
                      className="rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] px-4 py-3 font-body text-body-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                      Phone / WhatsApp *
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91-XXXXXXXXXX"
                      className="rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] px-4 py-3 font-mono text-mono-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                    Topic
                  </span>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] px-4 py-3 font-body text-body-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                  >
                    <option>General Product Enquiry</option>
                    <option>Home Tin Availability (670g / 800g)</option>
                    <option>Restaurant / Catering Bulk Order (3.1kg)</option>
                    <option>Distributorship &amp; Retail Supply</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                    Your Message *
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you today?"
                    className="rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] px-4 py-3 font-body text-body-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                  />
                </label>

                {sent && (
                  <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#103220] border border-[#14532D]/30 text-[#14532D] dark:text-[#A7F3D0] font-body text-body-sm">
                    Thank you, <strong>{fullName}</strong>! Our Ambala Cantt team will reach out shortly.
                  </div>
                )}

                <button
                  type="submit"
                  className="self-start px-7 py-3 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
