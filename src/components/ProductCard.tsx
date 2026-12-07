import { InquiryTopic, ProductItem } from '../data/catalog';
import { getEditorialVisual } from '../data/editorialVisuals';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: ProductItem;
  onOpenDetails: (product: ProductItem) => void;
  onOpenInquiry: (topic: InquiryTopic) => void;
  className?: string;
}

/**
 * Clean, zero-clutter Product Card:
 * ONLY crisp Food + Original Tin photo, Product Title (with tiny 100% Veg mark),
 * 1 short appetizing line, and 2 clean buttons ("Full Details" & "Enquire Now").
 */
export function ProductCard({
  product,
  onOpenDetails,
  onOpenInquiry,
  className = '',
}: ProductCardProps) {
  const editorial = getEditorialVisual(product.id);
  const tinOnLeft = product.number % 2 === 0;

  return (
    <article
      onClick={() => onOpenDetails(product)}
      className={`group cursor-pointer rounded-2xl bg-white dark:bg-[#1F2937] border border-light-outline-variant hover:border-[#14532D] dark:hover:border-[#34D399] overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(20,83,45,0.1)] transition-all duration-200 ${className}`}
    >
      <div>
        {/* Crisp Side-by-Side Food + Original Tin Visual Stage */}
        <div className="grid grid-cols-12 h-64 overflow-hidden border-b border-light-outline-variant">
          <div
            className={`col-span-7 h-full overflow-hidden bg-[#FAF7F2] dark:bg-[#111827] ${
              tinOnLeft ? 'order-2 border-l border-light-outline-variant' : 'border-r border-light-outline-variant'
            }`}
          >
            <ResilientImage
              src={product.imageUrl}
              alt={product.name}
              className={`w-full h-full object-cover ${editorial.imageFocusClass} group-hover:scale-[1.03] transition-transform duration-500`}
            />
          </div>

          <div
            className={`col-span-5 h-full bg-white dark:bg-[#18212F] p-4 flex items-center justify-center ${
              tinOnLeft ? 'order-1' : ''
            }`}
          >
            <ResilientImage
              src={product.tinImageUrl}
              fallbackSrc={product.imageUrl}
              alt={`${product.name} original tin`}
              className="w-full h-48 object-contain drop-shadow-[0_14px_22px_rgba(30,41,59,0.16)] group-hover:-translate-y-1 transition-transform duration-300"
              fallbackLabel={product.brandLabel}
            />
          </div>
        </div>

        {/* Clean Title + 1 Short Appetizing Line */}
        <div className="p-6 flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-white leading-snug">
              {product.name}
            </h3>
            {/* Tiny subtle 100% Veg symbol (#2E7D32) */}
            <span
              title="100% Pure Vegetarian"
              aria-label="100% Pure Vegetarian"
              className="mt-1 w-4 h-4 rounded-[3px] border border-[#2E7D32] flex items-center justify-center shrink-0"
            >
              <span className="w-2 h-2 rounded-full bg-[#2E7D32]" />
            </span>
          </div>

          <p className="font-body text-body-sm text-[#475569] dark:text-slate-300 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      {/* 2 Clean Buttons: Full Details + Tomato Red Enquire Now */}
      <div className="px-6 pb-6 pt-0 flex items-center gap-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetails(product);
          }}
          className="flex-1 py-2.5 px-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-[#1E293B] dark:text-slate-100 hover:border-[#14532D] hover:text-[#14532D] dark:hover:border-[#34D399] dark:hover:text-[#34D399] font-label text-label-sm transition-colors whitespace-nowrap cursor-pointer"
        >
          Full Details
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenInquiry(product.name);
          }}
          className="flex-1 py-2.5 px-3 rounded-lg bg-[#14532D] hover:bg-[#0F3D21] text-white font-label text-label-sm transition-colors whitespace-nowrap cursor-pointer"
        >
          Enquire Now
        </button>
      </div>
    </article>
  );
}
