import { FormEvent, useState } from 'react';
import { IMAGES } from '../../data/catalog';
import { ResilientImage } from '../ResilientImage';

export function DistributorTab() {
  const [name, setName] = useState('');
  const [businessCity, setBusinessCity] = useState('');
  const [partnerType, setPartnerType] = useState('Regional Distributor / Stockist');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Divine Agro Foods, I would like to become a ${partnerType} (${
      businessCity || 'India'
    }). Please share distributor details.`
  );

  return (
    <div className="flex flex-col">
      {/* 1. CLEAN WHITE / WARM IVORY HERO BANNER */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] border-b border-light-outline-variant py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h1 className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-white text-balance">
              Grow With Divine Agro Foods — Become a Distribution Partner
            </h1>
            <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 max-w-xl leading-relaxed">
              Partner directly with our Ambala Cantt facility to supply DIVINE, DOLCE, and Foodkart
              canned foods to stores, cafés, and restaurants in your region.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-light-outline-variant bg-white dark:bg-[#1F2937] p-3">
              <ResilientImage
                src={IMAGES.distributorShowcase}
                alt="Divine Agro Foods distribution and trade supply"
                className="w-full h-64 sm:h-72 rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPACIOUS, EASY-TO-FILL 4-FIELD DISTRIBUTOR FORM (Pure White) */}
      <section className="bg-white dark:bg-[#111827] py-16 sm:py-24">
        <div className="max-w-[780px] mx-auto px-4 sm:px-8">
          <div className="rounded-2xl bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant p-8 sm:p-12">
            <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
              Apply in 30 Seconds
            </h2>
            <p className="font-body text-body-md text-[#475569] dark:text-slate-300 mt-2 mb-8">
              Fill in four quick fields and our Ambala trade desk will call you with margins and sample tins.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                    Your Full Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Sharma"
                    className="rounded-lg border border-light-outline-variant bg-white dark:bg-[#111827] px-4 py-3 font-body text-body-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                    Business Name &amp; City *
                  </span>
                  <input
                    type="text"
                    required
                    value={businessCity}
                    onChange={(e) => setBusinessCity(e.target.value)}
                    placeholder="e.g. Sharma Foods, Chandigarh"
                    className="rounded-lg border border-light-outline-variant bg-white dark:bg-[#111827] px-4 py-3 font-body text-body-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                    Business Type *
                  </span>
                  <select
                    value={partnerType}
                    onChange={(e) => setPartnerType(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-white dark:bg-[#111827] px-4 py-3 font-body text-body-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                  >
                    <option>Regional Distributor / Stockist</option>
                    <option>Supermarket / Retail Store</option>
                    <option>Café / Pizzeria / Bakery</option>
                    <option>Restaurant / Hotel / Caterer</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                    Phone / WhatsApp Number *
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91-XXXXXXXXXX"
                    className="rounded-lg border border-light-outline-variant bg-white dark:bg-[#111827] px-4 py-3 font-mono text-mono-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                  />
                </label>
              </div>

              {submitted && (
                <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#103220] border border-[#14532D]/30 text-[#14532D] dark:text-[#A7F3D0] font-body text-body-sm">
                  Thank you, <strong>{name}</strong>! Our trade desk will call you on{' '}
                  <strong>{phone}</strong> within 24 hours.
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="submit"
                  className="px-7 py-3 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
                <a
                  href={`https://wa.me/917206820759?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] text-[#1E293B] dark:text-white hover:border-[#14532D] dark:hover:border-[#34D399] font-label text-label-md transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md text-[#15803D] dark:text-[#4ADE80]" aria-hidden="true">
                    chat
                  </span>
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
