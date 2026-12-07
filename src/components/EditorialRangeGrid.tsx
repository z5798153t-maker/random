import { CategoryId, ORIGINAL_TINS } from '../data/catalog';
import { ResilientImage } from './ResilientImage';

interface EditorialRangeGridProps {
  onSelectCategory: (category: CategoryId) => void;
}

interface RangeCardConfig {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  title: string;
  subtitle: string;
  dishImage: string;
  dishAlt: string;
  tinImage: string;
  tinAlt: string;
}

const RANGE_COLLECTIONS: RangeCardConfig[] = [
  {
    id: 'soya-millet-chaap',
    category: 'soya-chaap',
    title: 'Soya & Millet Chaap',
    subtitle: 'Tender, protein-rich chaap in Achari, Punjabi Masala, Peri Peri & Millet varieties.',
    dishImage: '/src/assets/images/soya_punjabi_masala_1796623320144.jpg',
    dishAlt: 'Punjabi Masala Soya Tikka platter with fresh coriander',
    tinImage: ORIGINAL_TINS.soyaTikkaAchari,
    tinAlt: 'Original DIVINE Soya Tikka Achari Tin',
  },
  {
    id: 'canned-fruits-pulp',
    category: 'canned-fruits',
    title: 'Mango Pulp & Orchard Fruits',
    subtitle: 'Alphonso Mango Pulp, Pineapple Slices, Red Cherries & Fruit Cocktail sealed sweet.',
    dishImage: '/src/assets/images/alphonso_mango_pulp_1796623363500.jpg',
    dishAlt: 'Golden Alphonso Mango Pulp pouring smoothly into a bowl',
    tinImage: ORIGINAL_TINS.mangoPulp,
    tinAlt: 'Original DOLCE Alphonso Mango Pulp Tin',
  },
  {
    id: 'mushrooms-veg',
    category: 'mushrooms-veg',
    title: 'Mushrooms & Farm Vegetables',
    subtitle: 'Button Mushrooms, Tandoor Mushrooms, Baby Corn, Sweet Corn & Garden Peas.',
    dishImage: '/src/assets/images/editorial_tandoor_mushroom_1796625021465.jpg',
    dishAlt: 'Grilled Tandoor Mushrooms on a skewer',
    tinImage: ORIGINAL_TINS.buttonMushroom,
    tinAlt: 'Original Foodkart Button Mushroom Tin',
  },
  {
    id: 'olives-peppers',
    category: 'olives-peppers',
    title: 'Olives, Jalapenos & Peppers',
    subtitle: 'Crisp Spanish Black & Green Olives, Jalapeno slices & Red Paprika for pizzas.',
    dishImage: '/src/assets/images/olives_green_black_rings_1796622801177.jpg',
    dishAlt: 'Glossy Spanish Black and Green Olive slices',
    tinImage: ORIGINAL_TINS.redPaprika,
    tinAlt: 'Original Sliced Red Paprika Tin',
  },
  {
    id: 'north-indian-classics',
    category: 'north-indian',
    title: 'Sarson Da Saag & Dahi Bhalla',
    subtitle: 'Authentic Punjabi Sarson Da Saag and soft Dahi Bhalla ready to warm and serve.',
    dishImage: '/src/assets/images/editorial_sarson_saag_1796625020252.jpg',
    dishAlt: 'Punjabi Sarson Da Saag topped with white butter',
    tinImage: ORIGINAL_TINS.dahiBhalla,
    tinAlt: 'Original DIVINE Dahi Bhalla Tin',
  },
];

export function EditorialRangeGrid({ onSelectCategory }: EditorialRangeGridProps) {
  const topTwo = RANGE_COLLECTIONS.slice(0, 2);
  const bottomThree = RANGE_COLLECTIONS.slice(2);

  return (
    <section className="bg-white dark:bg-[#111827] py-20 sm:py-24 border-b border-light-outline-variant">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-display-md sm:text-display-lg text-[#1E293B] dark:text-white text-balance">
            Shop Our 5 Everyday Ranges
          </h2>
          <p className="font-body text-body-lg text-[#475569] dark:text-slate-300 mt-3">
            Pick any category below to browse ready-to-cook tins for home kitchens and cafés.
          </p>
        </div>

        {/* Top 2 Featured Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-7">
          {topTwo.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectCategory(card.category)}
              className="group text-left rounded-2xl border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#1F2937] overflow-hidden flex flex-col justify-between hover:border-[#14532D] dark:hover:border-[#34D399] hover:shadow-[0_16px_36px_rgba(20,83,45,0.1)] transition-all duration-200 cursor-pointer"
            >
              <div className="grid grid-cols-12 h-64 border-b border-light-outline-variant">
                <div className="col-span-7 overflow-hidden bg-[#FAF7F2]">
                  <ResilientImage
                    src={card.dishImage}
                    alt={card.dishAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="col-span-5 bg-white dark:bg-[#18212F] p-5 flex items-center justify-center border-l border-light-outline-variant">
                  <ResilientImage
                    src={card.tinImage}
                    alt={card.tinAlt}
                    className="w-full h-52 object-contain drop-shadow-[0_14px_24px_rgba(30,41,59,0.16)] group-hover:-translate-y-1 transition-transform duration-300"
                    fallbackLabel={card.title}
                  />
                </div>
              </div>

              <div className="p-7 flex flex-col gap-3">
                <h3 className="font-headline text-headline-md text-[#1E293B] dark:text-white group-hover:text-[#14532D] dark:group-hover:text-[#34D399] transition-colors">
                  {card.title}
                </h3>
                <p className="font-body text-body-md text-[#475569] dark:text-slate-300 leading-relaxed">
                  {card.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 font-label text-label-md text-[#14532D] dark:text-[#34D399] pt-1">
                  <span>Explore Range</span>
                  <span
                    className="material-symbols-outlined text-title-md group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom 3 Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {bottomThree.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectCategory(card.category)}
              className="group text-left rounded-2xl border border-light-outline-variant bg-[#FAF7F2] dark:bg-[#1F2937] overflow-hidden flex flex-col justify-between hover:border-[#14532D] dark:hover:border-[#34D399] hover:shadow-[0_14px_32px_rgba(20,83,45,0.1)] transition-all duration-200 cursor-pointer"
            >
              <div className="grid grid-cols-12 h-56 border-b border-light-outline-variant">
                <div className="col-span-7 overflow-hidden">
                  <ResilientImage
                    src={card.dishImage}
                    alt={card.dishAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="col-span-5 bg-white dark:bg-[#18212F] p-4 flex items-center justify-center border-l border-light-outline-variant">
                  <ResilientImage
                    src={card.tinImage}
                    alt={card.tinAlt}
                    className="w-full h-44 object-contain drop-shadow-[0_12px_20px_rgba(30,41,59,0.16)] group-hover:-translate-y-1 transition-transform duration-300"
                    fallbackLabel={card.title}
                  />
                </div>
              </div>

              <div className="p-6 flex flex-col gap-2.5 flex-1 justify-between">
                <div>
                  <h3 className="font-headline text-headline-sm text-[#1E293B] dark:text-white group-hover:text-[#14532D] dark:group-hover:text-[#34D399] transition-colors">
                    {card.title}
                  </h3>
                  <p className="font-body text-body-sm text-[#475569] dark:text-slate-300 mt-1.5 leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-[#14532D] dark:text-[#34D399] pt-2">
                  <span>Explore Range</span>
                  <span
                    className="material-symbols-outlined text-title-sm group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
