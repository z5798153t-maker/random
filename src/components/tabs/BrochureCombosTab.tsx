import { FormEvent, useState } from 'react';
import {
  COMBO_BOXES,
  FULL_PRODUCT_CATALOG,
  InquiryTopic,
  ProductItem,
} from '../../data/catalog';
import { ResilientImage } from '../ResilientImage';

interface BrochureCombosTabProps {
  onSelectProduct: (product: ProductItem) => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
}

function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function downloadCataloguePdf() {
  const pageLines: string[][] = [];
  const linesPerPage = 38;

  const allLines: string[] = [
    'DIVINE AGRO FOODS - OFFICIAL PRODUCT CATALOGUE',
    'Brands: DIVINE (The Power of Purity) | DOLCE | Foodkart',
    'Address: Khasra No.-15 & 23, Patel Nagar, Ambala Cantt, Haryana- 133004',
    'Call / WhatsApp: +91-7206820759   |   Email: info@divineagrofoods.com',
    'Standard Pack Sizes: 670g / 800g Home & Cafe Tins  |  3.1 kg Catering Tins',
    '--------------------------------------------------------------------------------',
    '',
  ];

  FULL_PRODUCT_CATALOG.forEach((p) => {
    allLines.push(
      `${String(p.number).padStart(2, '0')}. [${p.brandLabel}] ${p.name}  (${p.categoryLabel})`
    );
    allLines.push(`    Best For: ${p.bestFor} | Packs: ${p.packs}`);
  });

  allLines.push('');
  allLines.push('--------------------------------------------------------------------------------');
  allLines.push('FESTIVE, PARTY & CATERING COMBO BOXES');
  COMBO_BOXES.forEach((combo, idx) => {
    allLines.push(`${idx + 1}. ${combo.title}`);
    allLines.push(`   Includes: ${combo.includes}`);
  });

  for (let i = 0; i < allLines.length; i += linesPerPage) {
    pageLines.push(allLines.slice(i, i + linesPerPage));
  }

  const objects: string[] = ['', '', '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'];
  const pageObjNums: number[] = [];
  let nextObjNum = 4;

  pageLines.forEach((lines, pageIdx) => {
    const pageNum = nextObjNum++;
    const contentNum = nextObjNum++;
    pageObjNums.push(pageNum);

    const streamOps: string[] = ['BT', '/F1 10 Tf', '42 780 Td', '16 TL'];
    lines.forEach((line, lineIdx) => {
      const escaped = escapePdfText(line);
      if (pageIdx === 0 && lineIdx === 0) {
        streamOps.push('/F1 14 Tf');
        streamOps.push(`(${escaped}) Tj`);
        streamOps.push('/F1 9.5 Tf');
      } else {
        streamOps.push(`T* (${escaped}) Tj`);
      }
    });
    streamOps.push('ET');
    const streamBody = streamOps.join('\n');

    objects.push(
      `${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentNum} 0 obj\n<< /Length ${streamBody.length} >>\nstream\n${streamBody}\nendstream\nendobj\n`
    );
  });

  objects[0] = '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n';
  objects[1] = `2 0 obj\n<< /Type /Pages /Kids [${pageObjNums
    .map((n) => `${n} 0 R`)
    .join(' ')}] /Count ${pageObjNums.length} >>\nendobj\n`;

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Divine-Agro-Foods-Product-Catalogue.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function BrochureCombosTab({
  onOpenInquiry,
}: BrochureCombosTabProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessOrCity, setBusinessOrCity] = useState('');
  const [packType, setPackType] = useState('Home & Café Tins (800g)');
  const [submitted, setSubmitted] = useState(false);

  const handleDownloadPdf = () => {
    downloadCataloguePdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 4500);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col">
      {/* 1. CLEAN WARM IVORY HERO */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] border-b border-light-outline-variant py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-white text-balance">
              Product Brochure &amp; Festive Combos
            </h1>
            <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-3">
              Download our complete 28-product PDF catalogue in one click or request a tailored
              combo box for your home, bakery, or café.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="px-7 py-3.5 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                download
              </span>
              <span>Download PDF Catalogue</span>
            </button>
            {downloaded && (
              <p className="font-body text-body-sm text-[#2E7D32] dark:text-emerald-400">
                Download started: Divine-Agro-Foods-Product-Catalogue.pdf
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. 3 CLEAN CURATED COMBO BOXES (Pure White) */}
      <section className="bg-white dark:bg-[#111827] border-b border-light-outline-variant py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
              Popular Party &amp; Kitchen Combos
            </h2>
            <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-2">
              Handpicked multi-tin boxes ready for family gatherings, cafés, and caterers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {COMBO_BOXES.map((combo) => (
              <article
                key={combo.title}
                className="rounded-2xl overflow-hidden bg-[#FAF7F2] dark:bg-[#1F2937] border border-light-outline-variant hover:border-[#14532D] dark:hover:border-[#34D399] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-56 overflow-hidden border-b border-light-outline-variant">
                    <ResilientImage
                      src={combo.image}
                      alt={combo.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2">
                    <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-white">
                      {combo.title}
                    </h3>
                    <p className="font-body text-body-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                      {combo.includes}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(combo.title)}
                    className="w-full py-2.5 px-4 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-sm transition-colors cursor-pointer"
                  >
                    Enquire Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SPACIOUS, EASY 4-FIELD BROCHURE & RATE SHEET FORM (Warm Ivory) */}
      <section className="bg-[#FAF7F2] dark:bg-[#18212F] py-16 sm:py-22">
        <div className="max-w-[780px] mx-auto px-4 sm:px-8">
          <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant p-8 sm:p-10 shadow-sm">
            <h2 className="font-display text-display-md text-[#1E293B] dark:text-white">
              Request Printed Brochure or Custom Quote
            </h2>
            <p className="font-body text-body-md text-[#475569] dark:text-slate-300 mt-2 mb-8">
              Share four quick details and we will send our latest catalogue &amp; custom carton pricing on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                    Your Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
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

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                    City or Business Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={businessOrCity}
                    onChange={(e) => setBusinessOrCity(e.target.value)}
                    placeholder="e.g. Delhi / Sunrise Café"
                    className="rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] px-4 py-3 font-body text-body-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-[#1E293B] dark:text-slate-200">
                    Preferred Pack Size *
                  </span>
                  <select
                    value={packType}
                    onChange={(e) => setPackType(e.target.value)}
                    className="rounded-lg border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#111827] px-4 py-3 font-body text-body-sm text-[#1E293B] dark:text-white focus:border-[#14532D] focus:outline-none"
                  >
                    <option>Home &amp; Café Tins (800g)</option>
                    <option>Restaurant &amp; Catering Bulk Tins (3.1 kg)</option>
                    <option>Both 800g &amp; 3.1 kg Packs</option>
                    <option>Festive &amp; Party Combo Boxes</option>
                  </select>
                </label>
              </div>

              {submitted && (
                <div className="p-4 rounded-xl bg-[#ECFDF5] dark:bg-[#103220] border border-[#14532D]/30 text-[#14532D] dark:text-[#A7F3D0] font-body text-body-sm">
                  Thank you, <strong>{name}</strong>! We will share our brochure and pricing for{' '}
                  <strong>{packType}</strong> on {phone} shortly.
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="px-7 py-3 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-md transition-colors cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
