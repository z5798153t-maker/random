export type BrandId = 'all' | 'divine' | 'dolce' | 'foodkart';
export type CategoryId =
  | 'all'
  | 'soya-chaap'
  | 'north-indian'
  | 'mushrooms-veg'
  | 'olives-peppers'
  | 'canned-fruits'
  | 'tomato-bases';
export type InquiryTopic = 'catalogue' | 'retail' | 'bulk' | 'combo' | string;

export const ORIGINAL_TINS = {
  redPaprika:
    'https://divineagrofoods.com/wp-content/uploads/2023/09/Red-Paprika-Slices-1-800x800.jpg',
  peppers:
    'https://divineagrofoods.com/wp-content/uploads/2024/02/Peppers.webp',
  buttonMushroom:
    'https://divineagrofoods.com/wp-content/uploads/2021/10/Button-Mushroom-1.jpg',
  tandoorMushroom:
    'https://divineagrofoods.com/wp-content/uploads/2023/09/Tandoor-Mushroom-1.jpg',
  tomatoPuree:
    'https://divineagrofoods.com/wp-content/uploads/2023/09/Tomato-Puree-1-800x800.jpg',
  redCherry:
    'https://divineagrofoods.com/wp-content/uploads/2023/09/Red-Cherry-1-800x800.jpg',
  blackOlives:
    'https://divineagrofoods.com/wp-content/uploads/2021/10/Black-Olive-Slices-1-800x800.jpg',
  mangoPulp:
    'https://divineagrofoods.com/wp-content/uploads/2024/02/Mango-Pulp-800x800.jpg',
  soyaTikkaAchari:
    'https://divineagrofoods.com/wp-content/uploads/2024/02/Soya-Tikka-achari.jpg',
  dahiBhalla:
    'https://divineagrofoods.com/wp-content/uploads/2024/02/Dahi-Bhalla.jpg',
  officialLogo:
    'https://divineagrofoods.com/wp-content/uploads/2023/07/logo-website.png',
} as const;

export const LOCAL_VIDEOS = {
  mango: '/videos/alphonso-mango-pulp.mp4',
  olives: '/videos/sliced-black-green-olives.mp4',
  jalapeno: '/videos/pickled-jalapeno-rings.mp4',
} as const;

export const IMAGES = {
  heroFlatlay: '/src/assets/images/hero_studio_flatlay_1796598094539.jpg',
  madeInIndiaHarvest: '/src/assets/images/made_in_india_farm_harvest_1796625443214.jpg',
  saagBhalla: '/src/assets/images/dish_sarson_saag_bhalla_1796622799517.jpg',
  babySweetCorn: '/src/assets/images/veg_baby_corn_sweet_corn_1796622799876.jpg',
  olivesRings: '/src/assets/images/olives_green_black_rings_1796622801177.jpg',
  olivesVideoHero: '/src/assets/images/video_frame_sliced_olives_1796629338677.jpg',
  blackOliveSlices: '/src/assets/images/black_olive_slices_1796623362289.jpg',
  greenOliveSlices: '/src/assets/images/green_olive_slices_1796623361638.jpg',
  jalapenoVideoHero: '/src/assets/images/video_frame_pickled_jalapenos_1796629339368.jpg',
  jalapenoSplash: '/src/assets/images/jalapeno_slices_splash_1796623361297.jpg',
  mangoVideoHero: '/src/assets/images/video_frame_alphonso_mango_1796629336883.jpg',
  mangoPulpPour: '/src/assets/images/editorial_mango_pulp_pour_1796625022929.jpg',
  mangoShake: '/src/assets/images/fresh_mango_shake_1796623721923.jpg',
  mangoLadle: '/src/assets/images/alphonso_mango_pulp_1796623363500.jpg',
  pineappleCocktail: '/src/assets/images/fruit_pineapple_rings_cocktail_1796622801092.jpg',
  redCherries: '/src/assets/images/fruit_red_cherries_stemmed_1796622801864.jpg',
  tomatoPeeled: '/src/assets/images/tomato_puree_peeled_whole_1796622802478.jpg',
  divineLogo:
    'https://divineagrofoods.com/wp-content/uploads/2023/07/logo-website.png',
  divineLogoFallback:
    'https://lh3.googleusercontent.com/aida/ALJJyrAMQxAHtvnmMFRIgdZ4-13nB92MkyGqF76W8drx4wcmQKW2kcAXOx1GyChuNeX2-Zc5tBH-Oyn796CucU_bZSOaFCnOz5BXoK3hX_Ew5E3RXmNxH5cReh8BTcowJMQIy7rT7oi8l_6SojBRFSlIGi8b7rN7fm9avJLZaod2-td_cii9QX9Kojymgu1bYK3UVklhGqt_9Jp14gTELu5pTn0UABF_G15CD9pyr1Jr6lWVdeyFJQbW',
  soyaChaap: '/src/assets/images/tandoori_soya_platter_1796623722214.jpg',
  farmToTin: '/src/assets/images/hygienic_ambala_packing_1796627162476.jpg',
  peasCorn: '/src/assets/images/editorial_green_peas_dew_1796625461562.jpg',
  curriesTomato: '/src/assets/images/editorial_sarson_saag_1796625020252.jpg',
  olivesPizza: '/src/assets/images/loaded_olive_pizza_1796623722163.jpg',
  fruitsBakery: '/src/assets/images/video_frame_alphonso_mango_1796629336883.jpg',
  jalapenoPaprika: '/src/assets/images/video_frame_pickled_jalapenos_1796629339368.jpg',
  mangoPulp: '/src/assets/images/video_frame_alphonso_mango_1796629336883.jpg',
  distributorShowcase: '/src/assets/images/hygienic_ambala_packing_1796627162476.jpg',
  mushrooms: '/src/assets/images/garlic_butter_mushrooms_1796623719733.jpg',
} as const;

export const HERO_VIDEO = {
  title: 'Divine Agro Foods Kitchen Showcase',
  videoUrl: LOCAL_VIDEOS.mango,
  fallbackVideoUrl: LOCAL_VIDEOS.olives,
  poster: IMAGES.heroFlatlay,
  frames: [
    IMAGES.heroFlatlay,
    IMAGES.mangoVideoHero,
    IMAGES.olivesVideoHero,
    IMAGES.jalapenoVideoHero,
  ],
  effect: 'shimmer' as const,
};

export const VIDEO_CHAPTERS = [
  {
    id: 0,
    label: 'VIDEO 1',
    title: 'Golden Alphonso Mango Pulp & Chilled Mango Shake',
    caption: 'Now Playing: Golden Alphonso Mango Pulp & Chilled Mango Shake',
    poster: IMAGES.mangoVideoHero,
    videoUrl: LOCAL_VIDEOS.mango,
    fallbackVideoUrl: LOCAL_VIDEOS.mango,
    frames: [
      IMAGES.mangoVideoHero,
      IMAGES.mangoPulpPour,
      IMAGES.mangoShake,
      IMAGES.mangoLadle,
    ],
    effect: 'shimmer' as const,
    duration: '0:08',
    highlight: 'Thick golden Alphonso mango sweetness sealed without artificial colors',
  },
  {
    id: 1,
    label: 'VIDEO 2',
    title: 'Authentic Sliced Black & Green Spanish Olives',
    caption: 'Now Playing: Authentic Sliced Black & Green Spanish Olives',
    poster: IMAGES.olivesVideoHero,
    videoUrl: LOCAL_VIDEOS.olives,
    fallbackVideoUrl: LOCAL_VIDEOS.olives,
    frames: [
      IMAGES.olivesVideoHero,
      IMAGES.olivesRings,
      IMAGES.blackOliveSlices,
      IMAGES.greenOliveSlices,
    ],
    effect: 'shimmer' as const,
    duration: '0:08',
    highlight: 'Crisp uniform black & green olive rings ready for pizzas, pastas & salads',
  },
  {
    id: 2,
    label: 'VIDEO 3',
    title: 'Pickled Sliced Green Jalapeño Pepper Rings',
    caption: 'Now Playing: Pickled Sliced Green Jalapeño Pepper Rings',
    poster: IMAGES.jalapenoVideoHero,
    videoUrl: LOCAL_VIDEOS.jalapeno,
    fallbackVideoUrl: LOCAL_VIDEOS.jalapeno,
    frames: [IMAGES.jalapenoVideoHero, IMAGES.jalapenoSplash],
    effect: 'shimmer' as const,
    duration: '0:08',
    highlight: 'Crunchy pickled green jalapeño rings in clear tangy brine—zero slicing',
  },
  {
    id: 3,
    label: 'VIDEO 4',
    title: 'Sizzling Tandoori Soya Tikka & Millet Chaap',
    caption: 'Now Playing: Sizzling Tandoori Soya Tikka & Millet Chaap',
    poster: IMAGES.soyaChaap,
    videoUrl: 'https://assets.mixkit.co/videos/47555/47555-720.mp4',
    fallbackVideoUrl: 'https://assets.mixkit.co/videos/2777/2777-720.mp4',
    frames: [IMAGES.soyaChaap, IMAGES.heroFlatlay, IMAGES.mushrooms, IMAGES.curriesTomato],
    effect: 'steam' as const,
    duration: '0:12',
    highlight: 'Pre-marinated high-protein skewers ready in 6 minutes',
  },
];

export const SHOWCASE_CATEGORIES = [
  {
    id: 'soya',
    brand: 'divine' as BrandId,
    title: 'Soya & Millet Chaap Delicacies',
    description: 'Ready-to-Cook Tandoori & Curry Chaap — Soft, Juicy & High Protein',
    image: IMAGES.soyaChaap,
    videoUrl: 'https://assets.mixkit.co/videos/47555/47555-720.mp4',
    alt: 'Smoky Soya Tikka Achari and Millet Chaap sizzling on charcoal grill',
    duration: '0:06',
  },
  {
    id: 'olives',
    brand: 'dolce' as BrandId,
    title: 'Sliced Black & Green Olives',
    description: 'Cafe-Style Pizza, Pasta & Salad Toppings — Pre-Sliced & Glossy',
    image: IMAGES.olivesVideoHero,
    videoUrl: LOCAL_VIDEOS.olives,
    alt: 'Authentic sliced Spanish black and green olive rings in ceramic bowls',
    duration: '0:08',
  },
  {
    id: 'jalapeno',
    brand: 'foodkart' as BrandId,
    title: 'Pickled Sliced Jalapeño Rings',
    description: 'Crisp Pickled Green Jalapeños for Loaded Nachos, Burgers & Wraps',
    image: IMAGES.jalapenoVideoHero,
    videoUrl: LOCAL_VIDEOS.jalapeno,
    alt: 'Crisp pickled sliced green jalapeno pepper rings in clear tangy brine',
    duration: '0:08',
  },
  {
    id: 'fruits',
    brand: 'dolce' as BrandId,
    title: 'Golden Alphonso Mango Pulp & Fruits',
    description: 'Year-Round Alphonso Mango Shakes, Purees & Desserts — Naturally Sweet',
    image: IMAGES.mangoVideoHero,
    videoUrl: LOCAL_VIDEOS.mango,
    alt: 'Thick golden Alphonso mango pulp pouring into a chilled mango shake glass',
    duration: '0:08',
  },
  {
    id: 'mushrooms',
    brand: 'foodkart' as BrandId,
    title: 'Farm-Fresh Mushrooms & Corn',
    description: 'Zero-Prep Everyday Veggies — No Peeling, Boiling, or Chopping',
    image: IMAGES.mushrooms,
    videoUrl: 'https://assets.mixkit.co/videos/49231/49231-720.mp4',
    alt: 'Button Mushrooms, Tandoor Mushrooms, and Sweet Corn in clear brine',
    duration: '0:06',
  },
];

export type TinKey = 'olives' | 'mushrooms' | 'soya' | 'fruits' | 'tomato';

export const TIN_PRODUCTS: Record<
  TinKey,
  {
    tabLabel: string;
    name: string;
    brandLabel: 'DIVINE' | 'DOLCE' | 'Foodkart';
    tinImageUrl: string;
    accentColor: string;
    s1: string;
    s2: string;
    l1: string;
    l2: string;
    smallSide: string;
    largeSide: string;
    smallDrained: string;
    largeDrained: string;
  }
> = {
  olives: {
    tabLabel: 'Black Olives',
    name: 'Black Olives',
    brandLabel: 'DOLCE',
    tinImageUrl: ORIGINAL_TINS.blackOlives,
    accentColor: '#334155',
    s1: 'Makes 6 to 8 Loaded Homemade Pizzas or Pasta Bowls',
    s2: 'Serves a Family of 4 to 6 for Curries, Starters, or Desserts',
    l1: 'Tops 40 to 45 Large Commercial Pizzas or 80+ Cafe Sandwiches',
    l2: 'Serves 35 to 40 Full Restaurant Portions of Chaap, Mushroom, or Gravy',
    smallSide: '800g Tin',
    largeSide: '3.1 kg Bulk Pack',
    smallDrained: 'Drained 450g · Veg',
    largeDrained: 'Drained 1.85kg · Veg',
  },
  mushrooms: {
    tabLabel: 'Mushrooms',
    name: 'Button Mushrooms',
    brandLabel: 'Foodkart',
    tinImageUrl: ORIGINAL_TINS.buttonMushroom,
    accentColor: '#4F46E5',
    s1: 'Makes 6 to 8 Mushroom Pizzas, Stir-Fries, or Soup Bowls',
    s2: 'Serves a Family of 4 to 6 for Kadhai Mushroom or Pulao',
    l1: 'Tops 40 to 45 Large Commercial Pizzas or 50+ Soup Bowls',
    l2: 'Serves 35 to 40 Full Restaurant Portions of Kadhai or Tandoor Mushroom',
    smallSide: '800g Tin',
    largeSide: '3.1 kg Bulk Pack',
    smallDrained: 'Drained 450g · Veg',
    largeDrained: 'Drained 1.85kg · Veg',
  },
  soya: {
    tabLabel: 'Soya Tikka Chaap',
    name: 'Soya Tikka Achari',
    brandLabel: 'DIVINE',
    tinImageUrl: ORIGINAL_TINS.soyaTikkaAchari,
    accentColor: '#D97706',
    s1: 'Makes 4 to 6 Smoky Starter Skewers or Kathi Rolls',
    s2: 'Serves a Family of 4 to 6 for Creamy Chaap Masala',
    l1: 'Plates 20 to 25 Generous Tandoori Starter Platters',
    l2: 'Serves 35 to 40 Full Restaurant Portions of Achari or Malai Chaap',
    smallSide: '800g Tin',
    largeSide: '3.1 kg Bulk Pack',
    smallDrained: 'Drained 500g · Veg',
    largeDrained: 'Drained 2.0kg · Veg',
  },
  fruits: {
    tabLabel: 'Pineapple & Mango Pulp',
    name: 'Alphonso Mango Pulp',
    brandLabel: 'DOLCE',
    tinImageUrl: ORIGINAL_TINS.mangoPulp,
    accentColor: '#F59E0B',
    s1: 'Makes 8 to 10 Thick Mango Shakes or Fruit Cream Bowls',
    s2: 'Serves a Family of 4 to 6 for Cakes, Custards, or Smoothies',
    l1: 'Pours 45+ Cafe Mango Smoothies, Lassis, or Mocktails',
    l2: 'Serves 35 to 40 Full Banquet Dessert Portions or Bakery Batches',
    smallSide: '850g Tin',
    largeSide: '3.1 kg Bulk Pack',
    smallDrained: '100% Pure · Veg',
    largeDrained: 'Net 3.1kg · Veg',
  },
  tomato: {
    tabLabel: 'Tomato Puree',
    name: 'Tomato Puree',
    brandLabel: 'DIVINE',
    tinImageUrl: ORIGINAL_TINS.tomatoPuree,
    accentColor: '#DC2626',
    s1: 'Prepares 6 to 8 Home-Style Makhani Gravies or Pasta Sauces',
    s2: 'Serves a Family of 4 to 6 with Rich, Thick Tomato Base',
    l1: 'Simmers 40+ Liters of Restaurant Makhani or Arrabbiata Sauce',
    l2: 'Serves 35 to 40 Full Restaurant Portions with Zero Blanching',
    smallSide: '800g Tin',
    largeSide: '3.1 kg Bulk Pack',
    smallDrained: 'Thick Concentrate · Veg',
    largeDrained: 'Net 3.1kg · Veg',
  },
};

export type DishKey = 'pizza' | 'chaap' | 'punjabi' | 'dessert' | 'mexican';

export const DISHES: Record<
  DishKey,
  {
    label: string;
    icon: string;
    iconColorClass: string;
    img: string;
    alt: string;
    badge: string;
    cans: { img: string; title: string; tip: string }[];
  }
> = {
  pizza: {
    label: 'Loaded Cafe Pizza & Pasta',
    icon: 'local_pizza',
    iconColorClass: '',
    img: IMAGES.olivesPizza,
    alt: 'Freshly baked gourmet pizza and creamy pasta surrounded by fresh herbs',
    badge: 'Ready in 10 Minutes • Zero Chopping Needed',
    cans: [
      {
        img: IMAGES.olivesPizza,
        title: 'Sliced Black & Green Olives',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
      {
        img: IMAGES.jalapenoPaprika,
        title: 'Crisp Sliced Jalapenos',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
      {
        img: IMAGES.jalapenoPaprika,
        title: 'Bright Red Paprika Slices',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
      {
        img: IMAGES.mushrooms,
        title: 'Sliced Button Mushrooms & Rich Tomato Puree',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
    ],
  },
  chaap: {
    label: 'Tandoori Chaap & Party Starters',
    icon: 'outdoor_grill',
    iconColorClass: 'text-tomato-red-cta',
    img: IMAGES.soyaChaap,
    alt: 'Smoky Tandoori Soya Tikka Achari and Millet Chaap platter',
    badge: 'Ready in 8 Minutes • Zero Marination Needed',
    cans: [
      {
        img: IMAGES.soyaChaap,
        title: 'Soya Tikka Achari',
        tip: 'Pre-marinated in tangy spices — just grill or pan-sear!',
      },
      {
        img: IMAGES.soyaChaap,
        title: 'Millet’s Chaap',
        tip: 'Wholesome, protein-rich & tender — ready to skewer!',
      },
      {
        img: IMAGES.mushrooms,
        title: 'Tandoor Button Mushrooms',
        tip: 'Whole firm mushrooms ready for smoky skewers!',
      },
      {
        img: IMAGES.curriesTomato,
        title: 'Rich Tomato Puree',
        tip: 'Velvety gravy base for creamy makhani dips!',
      },
    ],
  },
  punjabi: {
    label: 'Authentic Punjabi Dinner',
    icon: 'soup_kitchen',
    iconColorClass: 'text-fresh-leaf',
    img: IMAGES.curriesTomato,
    alt: 'Authentic Punjabi dinner with Sarson Da Saag and rich tomato curry',
    badge: 'Ready in 12 Minutes • Home-Style Taste',
    cans: [
      {
        img: IMAGES.curriesTomato,
        title: 'Traditional Sarson Da Saag',
        tip: 'Slow-cooked winter greens — just add tadka & butter!',
      },
      {
        img: IMAGES.curriesTomato,
        title: 'Soft Dahi Bhalla',
        tip: 'Light, spongy lentil dumplings ready to soak & serve!',
      },
      {
        img: IMAGES.curriesTomato,
        title: 'Velvety Tomato Puree',
        tip: 'Zero blanching or blending — instant rich gravy base!',
      },
      {
        img: IMAGES.soyaChaap,
        title: 'Curry Soya Chaap',
        tip: 'Soft, juicy chunks that soak up masala effortlessly!',
      },
    ],
  },
  dessert: {
    label: 'Fruit Cream, Cakes & Shakes',
    icon: 'cake',
    iconColorClass: 'text-tomato-red-cta',
    img: IMAGES.fruitsBakery,
    alt: 'Fruit cream, mango cakes, and thick tropical shakes',
    badge: 'Ready in 5 Minutes • Naturally Sweet',
    cans: [
      {
        img: IMAGES.mangoPulp,
        title: 'Alphonso Mango Pulp',
        tip: 'Thick, golden & naturally sweet — pour & blend!',
      },
      {
        img: IMAGES.fruitsBakery,
        title: 'Pineapple Slices & Tidbits',
        tip: 'Juicy golden rings for cakes, tarts & fruit cream!',
      },
      {
        img: IMAGES.fruitsBakery,
        title: 'Bright Red Cherries',
        tip: 'Glossy, whole cherries for instant bakery topping!',
      },
      {
        img: IMAGES.fruitsBakery,
        title: 'Tropical Fruit Cocktail',
        tip: 'Evenly diced fruits in light syrup — chill & serve!',
      },
    ],
  },
  mexican: {
    label: 'Mexican Nachos, Burgers & Wraps',
    icon: 'lunch_dining',
    iconColorClass: 'text-fresh-leaf',
    img: IMAGES.jalapenoPaprika,
    alt: 'Mexican nachos, loaded burgers, and spicy wraps',
    badge: 'Ready in 7 Minutes • Crunch & Tang',
    cans: [
      {
        img: IMAGES.jalapenoPaprika,
        title: 'Crisp Sliced Jalapenos',
        tip: 'Pre-sliced & evenly cut — just open, drain, and sprinkle!',
      },
      {
        img: IMAGES.olivesPizza,
        title: 'Sliced Black Olives',
        tip: 'Firm, savory rings for nachos, tacos & wraps!',
      },
      {
        img: IMAGES.peasCorn,
        title: 'Golden Sweet Corn',
        tip: 'Plump, crunchy kernels — zero boiling required!',
      },
      {
        img: IMAGES.jalapenoPaprika,
        title: 'Red Paprika Slices',
        tip: 'Sweet, mild crunch that brightens every burger!',
      },
    ],
  },
};

export const PRODUCT_CATEGORIES: { id: CategoryId; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'All 27 Products', shortLabel: 'All 27 Products' },
  {
    id: 'soya-chaap',
    label: 'Ready-to-Eat Soya & Millet Chaap',
    shortLabel: 'Soya & Millet Chaap',
  },
  {
    id: 'north-indian',
    label: 'North Indian Regional Classics',
    shortLabel: 'North Indian Classics',
  },
  {
    id: 'mushrooms-veg',
    label: 'Farm-Fresh Mushrooms & Canned Vegetables',
    shortLabel: 'Mushrooms & Veggies',
  },
  {
    id: 'olives-peppers',
    label: 'Olives, Jalapenos & Sliced Peppers',
    shortLabel: 'Olives & Peppers',
  },
  {
    id: 'canned-fruits',
    label: 'Canned Fruits & Alphonso Mango Pulp',
    shortLabel: 'Canned Fruits & Pulp',
  },
  {
    id: 'tomato-bases',
    label: 'Tomato Puree & Culinary Bases',
    shortLabel: 'Tomato & Bases',
  },
];

export interface ProductItem {
  id: string;
  number: number;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  brand: 'divine' | 'dolce' | 'foodkart';
  brandLabel: 'DIVINE' | 'DOLCE' | 'Foodkart';
  tag: string;
  tagStyle: 'tertiary' | 'primary';
  name: string;
  description: string;
  bestFor: string;
  packs: string;
  imageUrl: string;
  tinImageUrl: string;
  accentColor: string;
  pastelBg: string;
  tasteAndTexture: string;
  kitchenUses: string[];
  storageTip: string;
  prepTime: string;
  quickViewKey?: 'olives' | 'soya' | 'mushrooms' | 'mango';
}

const STANDARD_PACKS = '670g / 800g Home Tin • 3.1kg Catering Tin';

const PRODUCT_TIN_URLS: Record<string, string> = {
  'soya-tikka-achari': ORIGINAL_TINS.soyaTikkaAchari,
  'soya-tikka-punjabi-masala': ORIGINAL_TINS.soyaTikkaAchari,
  'soya-tikka-peri-peri': ORIGINAL_TINS.soyaTikkaAchari,
  'soya-tikka-italian': ORIGINAL_TINS.soyaTikkaAchari,
  'millets-chaap': ORIGINAL_TINS.soyaTikkaAchari,
  'soya-chaap': ORIGINAL_TINS.soyaTikkaAchari,
  'sarson-da-saag': ORIGINAL_TINS.dahiBhalla,
  'dahi-bhalla': ORIGINAL_TINS.dahiBhalla,
  'tandoor-mushroom': ORIGINAL_TINS.tandoorMushroom,
  'button-mushroom-whole-gold': ORIGINAL_TINS.buttonMushroom,
  'slices-mushroom': ORIGINAL_TINS.buttonMushroom,
  'baby-corn': ORIGINAL_TINS.buttonMushroom,
  'american-corn-kernels': ORIGINAL_TINS.buttonMushroom,
  'sweet-corn-cream-style': ORIGINAL_TINS.buttonMushroom,
  'green-peas': ORIGINAL_TINS.buttonMushroom,
  'peprika-whole-specialty-pepper': ORIGINAL_TINS.peppers,
  'black-olive-slices': ORIGINAL_TINS.blackOlives,
  'green-olive-slices': ORIGINAL_TINS.blackOlives,
  'jalapeno-slices': ORIGINAL_TINS.peppers,
  'red-paprika-slices': ORIGINAL_TINS.redPaprika,
  'mango-pulp': ORIGINAL_TINS.mangoPulp,
  'pineapple-slice': ORIGINAL_TINS.mangoPulp,
  'pineapple-tidbits': ORIGINAL_TINS.mangoPulp,
  'red-cherry': ORIGINAL_TINS.redCherry,
  'stemmed-red-cherry': ORIGINAL_TINS.redCherry,
  'fruit-cocktail': ORIGINAL_TINS.redCherry,
  'tomato-puree': ORIGINAL_TINS.tomatoPuree,
  'peeled-tomato': ORIGINAL_TINS.tomatoPuree,
};

const RAW_PRODUCT_CATALOG: Omit<ProductItem, 'tinImageUrl'>[] = [
  // CATEGORY 1: READY-TO-EAT SOYA & MILLET CHAAP (6 Products)
  {
    id: 'soya-tikka-achari',
    number: 1,
    category: 'soya-chaap',
    categoryLabel: 'Soya & Millet Chaap',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'Tangy & Smoky',
    tagStyle: 'tertiary',
    name: 'Soya Tikka Achari',
    description:
      'Tangy, pickled North Indian achari spices marinated into juicy, high-protein soya chunks. Ready to grill, pan-sear, or air-fry in 6 minutes.',
    bestFor: 'Tandoori Starters, Wraps & Curries',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_soya_achari_1796625018908.jpg',
    accentColor: '#D97706',
    pastelBg: '#FEF3C7',
    tasteAndTexture:
      'Juicy, fibrous high-protein soya bites bursting with tangy fennel, mustard seed, and red chilli pickle notes—no dryness or chewiness.',
    kitchenUses: [
      'Air-fry at 200°C for 6 minutes with brushed butter for sizzling party tikka',
      'Thread onto skewers with bell peppers and onions for tandoori platters',
      'Roll into hot rumali roti with mint chutney and pickled onions for kathi rolls',
    ],
    storageTip:
      'Transfer unused marinated chaap from the metal tin into a clean airtight glass or food-grade bowl. Refrigerate and enjoy within 2 to 3 days.',
    prepTime: 'Ready in 6 Mins',
    quickViewKey: 'soya',
  },
  {
    id: 'soya-tikka-punjabi-masala',
    number: 2,
    category: 'soya-chaap',
    categoryLabel: 'Soya & Millet Chaap',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'Dhaba Masala',
    tagStyle: 'tertiary',
    name: 'Soya Tikka Punjabi Masala',
    description:
      'Bold, aromatic Punjabi dhaba-style masala soya tikka with rich herbs and spices for instant starters and curries.',
    bestFor: 'Dhaba Starters, Masala Curries & Rolls',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/soya_punjabi_masala_1796623320144.jpg',
    accentColor: '#EA580C',
    pastelBg: '#FFEDD5',
    tasteAndTexture:
      'Deeply aromatic roasted coriander, garam masala, and ginger-garlic notes locked inside succulent, meaty vegetarian soya chunks.',
    kitchenUses: [
      'Pan-sear in a cast-iron skillet with butter and cream for instant Tawa Chaap',
      'Simmer directly in DIVINE Tomato Puree for restaurant-style Chaap Butter Masala',
      'Serve sizzling on cocktail platters with mint yogurt dip',
    ],
    storageTip:
      'Move any leftover soya tikka and marinade into a clean, covered glass container and store in the refrigerator for up to 2–3 days.',
    prepTime: 'Ready in 6 Mins',
  },
  {
    id: 'soya-tikka-peri-peri',
    number: 3,
    category: 'soya-chaap',
    categoryLabel: 'Soya & Millet Chaap',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'Fiery & Zesty',
    tagStyle: 'tertiary',
    name: 'Soya Tikka Peri Peri',
    description:
      'Fiery, zesty café-style Peri Peri spiced soya tikka chunks—perfect for fusion platters, wraps, and party starters.',
    bestFor: 'Fusion Platters, Café Wraps & Air-Fryer Snacks',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_soya_periperi_1796625019989.jpg',
    accentColor: '#DC2626',
    pastelBg: '#FEE2E2',
    tasteAndTexture:
      'Vibrant bird’s-eye chilli heat balanced with citrusy lemon-herb zing and a tender, crisp-edged bite when grilled or air-fried.',
    kitchenUses: [
      'Roast in an oven or air-fryer for café-style Peri Peri protein bowls',
      'Toss into loaded grilled paninis, tortilla wraps, and toasted subs',
      'Pair with garlic mayo dip as a crowd-pleasing house party starter',
    ],
    storageTip:
      'Empty remaining contents into a clean food-grade container with lid, refrigerate promptly, and consume within 2–3 days.',
    prepTime: 'Ready in 6 Mins',
  },
  {
    id: 'soya-tikka-italian',
    number: 4,
    category: 'soya-chaap',
    categoryLabel: 'Soya & Millet Chaap',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'Herbed & Mild',
    tagStyle: 'primary',
    name: 'Soya Tikka Italian',
    description:
      'Infused with Mediterranean oregano, basil, and garlic herbs for gourmet salads, pasta bowls, and grilled skewers.',
    bestFor: 'Gourmet Salads, Pasta Bowls & Skewers',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/soya_tikka_italian_1796623321280.jpg',
    accentColor: '#16A34A',
    pastelBg: '#DCFCE7',
    tasteAndTexture:
      'Fragrant oregano, sweet basil, crushed garlic, and gentle black pepper folded into soft, succulent high-protein chunks.',
    kitchenUses: [
      'Sauté lightly in olive oil and toss over creamy Alfredo or Arrabbiata pasta',
      'Top warm Mediterranean grain bowls and Caesar salads for protein',
      'Grill on wooden skewers with cherry tomatoes and DOLCE olives',
    ],
    storageTip:
      'Transfer unused Italian soya tikka to a clean glass jar or sealed bowl in the fridge and use within 2–3 days.',
    prepTime: 'Ready in 5 Mins',
  },
  {
    id: 'millets-chaap',
    number: 5,
    category: 'soya-chaap',
    categoryLabel: 'Soya & Millet Chaap',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'High-Fiber Millet',
    tagStyle: 'primary',
    name: "Millet's Chaap",
    description:
      'Nutrient-rich, high-fiber multi-millet and soya chaap sticks crafted for healthy, guilt-free tandoori starters and gravies.',
    bestFor: 'Healthy Tandoori, Malai Chaap & Fitness Bowls',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/millets_chaap_sticks_1796623321731.jpg',
    accentColor: '#CA8A04',
    pastelBg: '#FEF9C3',
    tasteAndTexture:
      'Wholesome, lightly nutty multi-millet goodness with a tender, layered bite that stays firm on skewers and absorbs creamy marinades effortlessly.',
    kitchenUses: [
      'Marinate in hung curd, cardamom, and cream for guilt-free Afghani Malai Chaap',
      'Slice into medallions for high-protein millet chaap stir-fries and wraps',
      'Simmer in rich tomato-cashew gravy for nutritious family dinners',
    ],
    storageTip:
      'Keep leftover millet chaap immersed in a little of its brine inside a clean covered glass container in the fridge for 2–3 days.',
    prepTime: 'Ready in 8 Mins',
  },
  {
    id: 'soya-chaap',
    number: 6,
    category: 'soya-chaap',
    categoryLabel: 'Soya & Millet Chaap',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'Classic Brine',
    tagStyle: 'primary',
    name: 'Soya Chaap',
    description:
      'Classic tender, unflavored raw-style soya chaap in brine—ready to absorb your favorite homemade marinades, malai tikka, or kadhai gravy.',
    bestFor: 'Custom Marinades, Malai Tikka & Kadhai Gravy',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/soya_chaap_brine_1796623322258.jpg',
    accentColor: '#0D9488',
    pastelBg: '#CCFBF1',
    tasteAndTexture:
      'Clean, neutral, pillowy-layered soy protein sticks in light sterilized brine—zero soaking or boiling needed before cooking.',
    kitchenUses: [
      'Drain, slice, and crisp lightly before tossing into homemade Kadhai Chaap',
      'Marinate in your restaurant’s signature tandoori or hariyali masala',
      'Use in North Indian wedding buffet gravies and dum chaap biryani',
    ],
    storageTip:
      'Store unused chaap sticks submerged in their original brine inside a clean glass or food-grade plastic container in the refrigerator for 2–3 days.',
    prepTime: '0 Mins Prep',
  },

  // CATEGORY 2: NORTH INDIAN REGIONAL CLASSICS (2 Products)
  {
    id: 'sarson-da-saag',
    number: 7,
    category: 'north-indian',
    categoryLabel: 'North Indian Classics',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'Slow-Cooked',
    tagStyle: 'primary',
    name: 'Sarson Da Saag',
    description:
      'Authentic, slow-cooked Punjabi mustard greens puree with traditional spices—just heat, top with white butter, and serve with makki ki roti.',
    bestFor: 'Makki Ki Roti Dinners, Thalis & Winter Buffets',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_sarson_saag_1796625020252.jpg',
    accentColor: '#15803D',
    pastelBg: '#DCFCE7',
    tasteAndTexture:
      'Velvety yet rustic hand-churned texture of tender winter mustard greens, spinach, ginger, and green chilli—authentic Punjabi home taste all 365 days.',
    kitchenUses: [
      'Temper with ghee, sliced garlic, and whole red chillies for a 5-minute dhaba tadka',
      'Crown generously with homemade white makkhan and serve with makki ki roti',
      'Serve on festive North Indian thalis and banquet catering counters year-round',
    ],
    storageTip:
      'Move remaining saag into a clean airtight glass bowl after opening, refrigerate promptly, and consume within 2–3 days.',
    prepTime: 'Heat & Serve (5 Mins)',
  },
  {
    id: 'dahi-bhalla',
    number: 8,
    category: 'north-indian',
    categoryLabel: 'North Indian Classics',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'Soft & Spongy',
    tagStyle: 'tertiary',
    name: 'Dahi Bhalla',
    description:
      'Soft, spongy lentil dumplings ready to soak in chilled spiced yogurt and chutneys for instant festive chaat and catering counters.',
    bestFor: 'Festive Chaat, Dahi Vada Bowls & Catering Counters',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_dahi_bhalla_thali_1796625443632.jpg',
    accentColor: '#E11D48',
    pastelBg: '#FFE4E6',
    tasteAndTexture:
      'Feather-light, melt-in-the-mouth urad dal dumplings that soak up chilled sweetened dahi evenly without turning dense or soggy.',
    kitchenUses: [
      'Gently press out liquid, plate in chilled whisked yogurt, and drizzle tamarind & mint chutneys',
      'Finish with roasted cumin powder, black salt, pomegranate seeds, and crisp sev',
      'Scale effortlessly for wedding chaat stalls, Holi parties, and Diwali spreads',
    ],
    storageTip:
      'Transfer unused bhallas with their packing liquid into a clean sealed container in the fridge and use within 2–3 days.',
    prepTime: 'Ready in 3 Mins',
  },

  // CATEGORY 3: FARM-FRESH MUSHROOMS & CANNED VEGETABLES (8 Products)
  {
    id: 'tandoor-mushroom',
    number: 9,
    category: 'mushrooms-veg',
    categoryLabel: 'Mushrooms & Veggies',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Graded Whole',
    tagStyle: 'primary',
    name: 'Tandoor Mushroom',
    description:
      'Whole, meaty button mushrooms specially graded for skewering, marinating, and roasting in tandoors, ovens, or air-fryers.',
    bestFor: 'Tandoori Mushroom Tikka, Skewers & Kadhai',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_tandoor_mushroom_1796625021465.jpg',
    accentColor: '#C2410C',
    pastelBg: '#FFEDD5',
    tasteAndTexture:
      'Firm, plump, uniform whole caps that hold tightly onto metal skewers without cracking, delivering a juicy bite after high-heat roasting.',
    kitchenUses: [
      'Coat in spiced yogurt-besan marinade and grill for smoky Mushroom Tikka',
      'Stuff caps with spiced paneer and cheese for gourmet party appetizers',
      'Simmer whole in rich Matar Mushroom and Kadhai Mushroom gravies',
    ],
    storageTip:
      'Transfer unused mushrooms along with their crystal-clear brine into a clean glass container, refrigerate, and use within 2–3 days.',
    prepTime: '0 Mins Prep',
  },
  {
    id: 'button-mushroom-whole-gold',
    number: 10,
    category: 'mushrooms-veg',
    categoryLabel: 'Mushrooms & Veggies',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Tender & Juicy',
    tagStyle: 'primary',
    name: 'Button Mushroom (Whole / Gold)',
    description:
      'Plump, farm-fresh whole button mushrooms packed in crystal-clear sterilized brine for curries, pulao, and stir-fries.',
    bestFor: 'Curries, Pulao, Stir-Fries & Soups',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/button_mushroom_whole_1796623341192.jpg',
    accentColor: '#4F46E5',
    pastelBg: '#E0E7FF',
    tasteAndTexture:
      'Clean, earthy, delicately sweet farm-fresh button mushrooms with uniform ivory-gold color and firm, unbroken caps.',
    kitchenUses: [
      'Drain and toss straight into Matar Mushroom, Garlic Butter Mushrooms, or Pulao',
      'Halve or quarter effortlessly for Indo-Chinese Chilli Mushroom',
      'Simmer into creamy café-style Cream of Mushroom soup',
    ],
    storageTip:
      'Keep leftover mushrooms covered in their original brine inside a clean covered glass bowl in the fridge for up to 2–3 days.',
    prepTime: '0 Mins Prep',
    quickViewKey: 'mushrooms',
  },
  {
    id: 'slices-mushroom',
    number: 11,
    category: 'mushrooms-veg',
    categoryLabel: 'Mushrooms & Veggies',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Pre-Sliced',
    tagStyle: 'primary',
    name: 'Slices Mushroom',
    description:
      'Evenly pre-sliced fresh button mushrooms that save 100% chopping time for pizzas, pastas, soups, noodles, and omelettes.',
    bestFor: 'Pizzas, Creamy Pastas, Noodles & Omelettes',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/slices_mushroom_pan_1796623341645.jpg',
    accentColor: '#0284C7',
    pastelBg: '#E0F2FE',
    tasteAndTexture:
      'Consistent, café-grade sliced mushroom pieces that stay tender and juicy even under high-temperature pizza ovens.',
    kitchenUses: [
      'Scatter straight onto pizzas with DOLCE Black Olives and mozzarella',
      'Fold into white-sauce penne pasta, risotto, and hakka noodles',
      'Sauté with butter, garlic, and herbs for 3-minute breakfast omelettes',
    ],
    storageTip:
      'Store remaining slices submerged in their original brine in a clean sealed glass container in the refrigerator for 2–3 days.',
    prepTime: '0 Mins Chopping',
  },
  {
    id: 'baby-corn',
    number: 12,
    category: 'mushrooms-veg',
    categoryLabel: 'Mushrooms & Veggies',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Crisp Spears',
    tagStyle: 'tertiary',
    name: 'Baby Corn',
    description:
      'Crisp, tender, naturally sweet whole baby corn fingers—ideal for Indo-Chinese chilli baby corn, Thai curries, salads, and crispy snacks.',
    bestFor: 'Chilli Baby Corn, Thai Curries & Crispy Snacks',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/baby_corn_spears_1796623342032.jpg',
    accentColor: '#EAB308',
    pastelBg: '#FEF9C3',
    tasteAndTexture:
      'Delicately sweet, snappy-crisp whole golden baby corn spears with zero woody stems—100% edible from tip to base.',
    kitchenUses: [
      'Batter-fry and toss in garlic-chilli sauce for Crispy Chilli Baby Corn',
      'Simmer whole or halved in fragrant Thai Green and Red Coconut Curries',
      'Toss into sizzling Indo-Chinese Manchurian, stir-fries, and warm salads',
    ],
    storageTip:
      'Move leftover baby corn fingers with their clear brine into a clean glass jar, refrigerate, and enjoy within 2–3 days.',
    prepTime: '0 Mins Peeling',
  },
  {
    id: 'american-corn-kernels',
    number: 13,
    category: 'mushrooms-veg',
    categoryLabel: 'Mushrooms & Veggies',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Plump & Sweet',
    tagStyle: 'tertiary',
    name: 'American Corn Kernels',
    description:
      'Plump, juicy golden sweet corn kernels harvested at peak sweetness for soups, pizzas, sandwiches, chaat, and salads.',
    bestFor: 'Pizzas, Corn Chaat, Sandwiches & Salads',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/american_corn_kernels_1796623342215.jpg',
    accentColor: '#F59E0B',
    pastelBg: '#FEF3C7',
    tasteAndTexture:
      'Bright golden, crisp-popping kernels bursting with natural garden sweetness—zero shucking, steaming, or boiling required.',
    kitchenUses: [
      'Toss with butter, lime, and chaat masala for 2-minute mall-style Masala Corn',
      'Mix with mayo and cheese for café-style grilled Corn & Cheese Sandwiches',
      'Top gourmet pizzas, Mexican salsa bowls, and vegetable fried rice',
    ],
    storageTip:
      'Transfer unused corn kernels and packing brine into a clean covered bowl in the fridge and consume within 2–3 days.',
    prepTime: '0 Mins Boiling',
  },
  {
    id: 'sweet-corn-cream-style',
    number: 14,
    category: 'mushrooms-veg',
    categoryLabel: 'Mushrooms & Veggies',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Velvety Base',
    tagStyle: 'tertiary',
    name: 'Sweet Corn Cream Style',
    description:
      'Velvety, creamy crushed sweet corn base that makes restaurant-style sweet corn soup, baked corn, and creamy fillings in 3 minutes.',
    bestFor: 'Sweet Corn Soup, Baked Corn & Creamy Fillings',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/sweet_corn_cream_1796623343751.jpg',
    accentColor: '#D97706',
    pastelBg: '#FFFBEB',
    tasteAndTexture:
      'Naturally luscious, rich crushed sweet corn combined with tender whole kernels for authentic restaurant body and silky sweetness.',
    kitchenUses: [
      'Whisk with vegetable stock and diced carrots for authentic Indo-Chinese Sweet Corn Soup in 3 minutes',
      'Layer with cheese and herbs for bubbling Baked Corn Florentine',
      'Use as a rich creamy filling for crispy corn-cheese croquettes and vol-au-vents',
    ],
    storageTip:
      'Scoop any unused cream-style corn into a clean airtight glass container, refrigerate immediately, and use within 2–3 days.',
    prepTime: 'Ready in 3 Mins',
  },
  {
    id: 'green-peas',
    number: 15,
    category: 'mushrooms-veg',
    categoryLabel: 'Mushrooms & Veggies',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Garden Fresh',
    tagStyle: 'primary',
    name: 'Green Peas',
    description:
      'Bright emerald-green, tender garden peas packed fresh from the harvest for matar paneer, aloo matar, pulao, and cutlets all year round.',
    bestFor: 'Matar Paneer, Veg Pulao, Aloo Matar & Cutlets',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_green_peas_dew_1796625461562.jpg',
    accentColor: '#16A34A',
    pastelBg: '#D1FAE5',
    tasteAndTexture:
      'Plump, vibrant emerald peas with natural sweet tenderness—zero pod shelling or freezer burn, ready straight from the tin.',
    kitchenUses: [
      'Fold straight into simmering Matar Paneer, Methi Matar Malai, and Aloo Matar',
      'Toss into fragrant Jeera Matar Pulao, veg biryani, and poha',
      'Mash gently for crispy Hara Bhara Kabab, samosa stuffing, and veg cutlets',
    ],
    storageTip:
      'Transfer unused green peas with their brine into a clean glass or food-grade container in the fridge and use within 2–3 days.',
    prepTime: '0 Mins Shelling',
  },
  {
    id: 'peprika-whole-specialty-pepper',
    number: 16,
    category: 'mushrooms-veg',
    categoryLabel: 'Mushrooms & Veggies',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Vibrant & Tangy',
    tagStyle: 'tertiary',
    name: 'Peprika (Whole / Specialty Pepper)',
    description:
      'Vibrant, mildly sweet and tangy specialty peppers packed in brine to add bright color and crunch to continental platters.',
    bestFor: 'Continental Platters, Antipasti & Gourmet Bowls',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/peprika_whole_peppers_1796623361775.jpg',
    accentColor: '#E11D48',
    pastelBg: '#FFE4E6',
    tasteAndTexture:
      'Glossy, crisp-tender whole peppers with a pleasant sweet-tangy lift and bright crimson color that elevates any plate.',
    kitchenUses: [
      'Arrange whole on gourmet grazing boards, mezze trays, and salad bars',
      'Stuff with herbed cream cheese or spiced feta for upscale catering starters',
      'Slice or dice to add vibrant crunch to continental wraps and grain bowls',
    ],
    storageTip:
      'Keep leftover specialty peppers completely submerged in their original brine inside a clean glass jar in the fridge for 2–3 days.',
    prepTime: '0 Mins Prep',
  },

  // CATEGORY 4: OLIVES, JALAPENOS & SLICED PEPPERS (4 Products)
  {
    id: 'black-olive-slices',
    number: 17,
    category: 'olives-peppers',
    categoryLabel: 'Olives & Peppers',
    brand: 'dolce',
    brandLabel: 'DOLCE',
    tag: 'Crisp & Tangy',
    tagStyle: 'primary',
    name: 'Black Olive Slices',
    description:
      'Glossy, Spanish-style uniform black olive rings preserved in balanced brine—the essential topping for pizzas, pastas, sub sandwiches, and Greek salads.',
    bestFor: 'Pizzas, Pastas, Sub Sandwiches & Greek Salads',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_black_olives_pizza_1796625022905.jpg',
    accentColor: '#334155',
    pastelBg: '#F1F5F9',
    tasteAndTexture:
      'Rich, smooth, mildly savory Spanish black olive rings with firm, even slicing and zero pit fragments.',
    kitchenUses: [
      'Dab on a kitchen towel for 5 seconds and scatter over pizzas for crisp café toppings',
      'Toss into Greek feta salads, pesto pasta, and Mediterranean wraps',
      'Layer generously inside toasted sub sandwiches and garlic focaccia',
    ],
    storageTip:
      'Keep unused olive slices covered in their original brine in a clean glass jar inside the refrigerator and enjoy within 2–3 days.',
    prepTime: '0 Mins Slicing',
    quickViewKey: 'olives',
  },
  {
    id: 'green-olive-slices',
    number: 18,
    category: 'olives-peppers',
    categoryLabel: 'Olives & Peppers',
    brand: 'dolce',
    brandLabel: 'DOLCE',
    tag: 'Zesty Spanish',
    tagStyle: 'primary',
    name: 'Green Olive Slices',
    description:
      'Tangy, savory Mediterranean sliced green olives that bring zesty café flavor to pizzas, focaccia, pasta salads, and mezze platters.',
    bestFor: 'Focaccia, Pizzas, Pasta Salads & Mezze',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/green_olive_slices_1796623361638.jpg',
    accentColor: '#65A30D',
    pastelBg: '#ECFCCB',
    tasteAndTexture:
      'Bright, crisp-textured Spanish green olive rings with a lively tangy-briny punch that cuts beautifully through rich cheese.',
    kitchenUses: [
      'Press into rosemary focaccia dough before baking for artisan bakery flavor',
      'Pair with cherry tomatoes and basil in cold Mediterranean pasta salads',
      'Serve on hummus & mezze platters or fold into loaded café sandwiches',
    ],
    storageTip:
      'Store remaining green olive slices submerged in their original brine inside a clean covered glass bowl in the fridge for 2–3 days.',
    prepTime: '0 Mins Slicing',
  },
  {
    id: 'jalapeno-slices',
    number: 19,
    category: 'olives-peppers',
    categoryLabel: 'Olives & Peppers',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Crisp & Fiery',
    tagStyle: 'primary',
    name: 'Jalapeno Slices',
    description:
      'Crisp, fiery green jalapeno rings with a bold crunch and balanced tang—perfect for loaded nachos, burgers, tacos, pizzas, and wraps.',
    bestFor: 'Loaded Nachos, Burgers, Tacos & Pizzas',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/jalapeno_slices_splash_1796623361297.jpg',
    accentColor: '#15803D',
    pastelBg: '#DCFCE7',
    tasteAndTexture:
      'Snappy, crunchy bright-green jalapeno slices pickled in zesty vinegar brine for balanced heat without mushiness.',
    kitchenUses: [
      'Pile high over warm tortilla chips with melted cheese sauce for Loaded Nachos',
      'Tuck inside gourmet veggie burgers, quesadillas, and Mexican burritos',
      'Combine with DOLCE Black Olives and sweet corn on spicy farmhouse pizzas',
    ],
    storageTip:
      'Keep leftover jalapenos immersed in their tangy brine in a clean glass jar in the fridge; stays crunchy for 2–3 days.',
    prepTime: '0 Mins Slicing',
  },
  {
    id: 'red-paprika-slices',
    number: 20,
    category: 'olives-peppers',
    categoryLabel: 'Olives & Peppers',
    brand: 'foodkart',
    brandLabel: 'Foodkart',
    tag: 'Sweet-Spicy Crunch',
    tagStyle: 'tertiary',
    name: 'Red Paprika Slices',
    description:
      'Bright ruby-red sliced paprika peppers that deliver a sweet-spicy kick and vibrant color to gourmet pizzas, sandwiches, and Mexican bowls.',
    bestFor: 'Gourmet Pizzas, Sandwiches & Mexican Bowls',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/red_paprika_slices_1796623362552.jpg',
    accentColor: '#DC2626',
    pastelBg: '#FEE2E2',
    tasteAndTexture:
      'Jewel-bright crimson pepper rings offering crisp bite, gentle fruity sweetness, and a warm, family-friendly chili tingle.',
    kitchenUses: [
      'Pair with paneer tikka and mozzarella for signature Peppy Paneer Pizza',
      'Brighten toasted café paninis, club sandwiches, and burrito bowls',
      'Garnish creamy pastas and cheesy garlic bread straight from the tin',
    ],
    storageTip:
      'Transfer unused red paprika slices with their brine to a clean sealed glass container in the refrigerator and use within 2–3 days.',
    prepTime: '0 Mins Slicing',
  },

  // CATEGORY 5: CANNED FRUITS & ALPHONSO MANGO PULP (6 Products)
  {
    id: 'mango-pulp',
    number: 21,
    category: 'canned-fruits',
    categoryLabel: 'Canned Fruits & Pulp',
    brand: 'dolce',
    brandLabel: 'DOLCE',
    tag: 'Alphonso Gold',
    tagStyle: 'tertiary',
    name: 'Mango Pulp',
    description:
      'Thick, golden, naturally sweet Alphonso mango puree—enjoy real summer mango shakes, ice creams, cheesecakes, lassi, and desserts 365 days a year.',
    bestFor: 'Mango Shakes, Cheesecakes, Lassi & Ice Creams',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_mango_pulp_pour_1796625022929.jpg',
    accentColor: '#F59E0B',
    pastelBg: '#FEF08A',
    tasteAndTexture:
      'Lush, sun-ripened Alphonso aroma and silky, spoon-coating richness with zero artificial colors—pure orchard sweetness in every pour.',
    kitchenUses: [
      'Blend with chilled milk or yogurt for thick café-style Mango Shakes and Mango Lassi',
      'Swirl into whipped cream cheesecakes, panna cotta, and no-churn ice cream',
      'Serve chilled as festive Aamras alongside warm puris any season of the year',
    ],
    storageTip:
      'Pour leftover mango pulp into a clean airtight glass jar or food-grade bowl, refrigerate, and enjoy within 2–3 days.',
    prepTime: 'Ready to Pour',
    quickViewKey: 'mango',
  },
  {
    id: 'pineapple-slice',
    number: 22,
    category: 'canned-fruits',
    categoryLabel: 'Canned Fruits & Pulp',
    brand: 'dolce',
    brandLabel: 'DOLCE',
    tag: 'Sun-Ripened Rings',
    tagStyle: 'tertiary',
    name: 'Pineapple Slice',
    description:
      'Juicy, sun-ripened tropical pineapple rings in light sugar syrup—ideal for upside-down cakes, grilled BBQ pineapple, pastries, and desserts.',
    bestFor: 'Upside-Down Cakes, BBQ Grill & Bakery Pastries',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/pineapple_slice_rings_1796623381907.jpg',
    accentColor: '#EAB308',
    pastelBg: '#FEF9C3',
    tasteAndTexture:
      'Uniform, tender golden pineapple rings bursting with sweet-tart tropical juice—completely cored, peeled, and sliced.',
    kitchenUses: [
      'Arrange rings in caramelized butter for classic Pineapple Upside-Down Cake',
      'Char lightly on a barbecue grill with cinnamon or chaat masala for smoky skewers',
      'Drizzle the sweet tin syrup over sponge layers or mix with soda & mint for mocktails',
    ],
    storageTip:
      'Transfer leftover pineapple rings and their light syrup into a clean glass container, refrigerate, and consume within 2–3 days.',
    prepTime: '0 Mins Peeling',
  },
  {
    id: 'pineapple-tidbits',
    number: 23,
    category: 'canned-fruits',
    categoryLabel: 'Canned Fruits & Pulp',
    brand: 'dolce',
    brandLabel: 'DOLCE',
    tag: 'Bite-Sized Cubes',
    tagStyle: 'tertiary',
    name: 'Pineapple Tidbits',
    description:
      'Bite-sized, sweet pineapple cubes ready to toss straight into fruit cream, raita, fruit salads, muffins, pizzas, and mocktails.',
    bestFor: 'Fruit Cream, Pineapple Raita, Muffins & Pizzas',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/pineapple_tidbits_cup_1796623383006.jpg',
    accentColor: '#CA8A04',
    pastelBg: '#FEF3C7',
    tasteAndTexture:
      'Evenly cut, juicy golden pineapple chunks in light syrup that add refreshing tropical bursts to both sweet and savory dishes.',
    kitchenUses: [
      'Fold into whisked curd with roasted cumin for refreshing Pineapple Raita',
      'Layer inside classic Indian bakery pineapple pastry and chilled fruit cream',
      'Bake into Hawaiian-style pizzas, muffins, or muddle into tropical mocktails',
    ],
    storageTip:
      'Keep unused tidbits submerged in their light syrup inside a clean covered glass bowl in the fridge for 2–3 days.',
    prepTime: '0 Mins Dicing',
  },
  {
    id: 'red-cherry',
    number: 24,
    category: 'canned-fruits',
    categoryLabel: 'Canned Fruits & Pulp',
    brand: 'dolce',
    brandLabel: 'DOLCE',
    tag: 'Pitted & Sweet',
    tagStyle: 'tertiary',
    name: 'Red Cherry',
    description:
      'Bright, sweet-juicy pitted red cherries preserved in light syrup for bakery cakes, Black Forest pastries, ice cream sundaes, and festive fruit creams.',
    bestFor: 'Black Forest Cakes, Sundaes & Fruit Creams',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_red_cherry_slate_1796625452669.jpg',
    accentColor: '#E11D48',
    pastelBg: '#FFE4E6',
    tasteAndTexture:
      'Plump, ruby-bright pitted whole cherries with a tender snap and sweet bakery glaze—ready to fold or top with zero pitting mess.',
    kitchenUses: [
      'Layer generously inside classic Black Forest cakes and chocolate pastries',
      'Scatter over chilled fruit cream, custard bowls, and ice cream sundaes',
      'Simmer with a splash of syrup for quick cherry compote over waffles and pancakes',
    ],
    storageTip:
      'Move remaining cherries along with their syrup into a clean sealed glass jar, refrigerate, and enjoy within 2–3 days.',
    prepTime: '0 Mins Pitting',
  },
  {
    id: 'stemmed-red-cherry',
    number: 25,
    category: 'canned-fruits',
    categoryLabel: 'Canned Fruits & Pulp',
    brand: 'dolce',
    brandLabel: 'DOLCE',
    tag: 'Cocktail Garnish',
    tagStyle: 'tertiary',
    name: 'Stemmed Red Cherry',
    description:
      'Classic whole cocktail cherries with stems attached—the signature garnish for mocktails, milkshakes, cupcakes, and gourmet dessert plating.',
    bestFor: 'Mocktails, Milkshakes, Cupcakes & Plating',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/stemmed_red_cherry_1796623383590.jpg',
    accentColor: '#BE123C',
    pastelBg: '#FCE7F3',
    tasteAndTexture:
      'Glossy, jewel-red whole cherries with intact stems and sweet-crisp flesh crafted specifically for picture-perfect café and bar presentation.',
    kitchenUses: [
      'Crown thick milkshakes, ice cream floats, and whipped-cream sundaes',
      'Perch atop cupcakes, celebration cakes, and bakery pastry showcases',
      'Garnish Shirley Temples, virgin mojitos, and signature party mocktails',
    ],
    storageTip:
      'Transfer unused stemmed cherries and syrup to a clean airtight glass jar in the refrigerator and use within 2–3 days.',
    prepTime: 'Ready to Garnish',
  },
  {
    id: 'fruit-cocktail',
    number: 26,
    category: 'canned-fruits',
    categoryLabel: 'Canned Fruits & Pulp',
    brand: 'dolce',
    brandLabel: 'DOLCE',
    tag: 'Tropical Medley',
    tagStyle: 'tertiary',
    name: 'Fruit Cocktail',
    description:
      'A colorful medley of diced pineapple, papaya, cherries, and tropical fruits in light syrup—just chill and mix with cream or custard for instant party desserts.',
    bestFor: 'Fruit Custard, Trifle Pudding & Party Desserts',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/fruit_cocktail_bowl_1796623384202.jpg',
    accentColor: '#EA580C',
    pastelBg: '#FFEDD5',
    tasteAndTexture:
      'Vibrant, uniform cubes of sweet tropical fruits and ruby cherries suspended in delicately sweet syrup—zero peeling or chopping.',
    kitchenUses: [
      'Drain and fold into chilled vanilla custard or whipped cream in 3 minutes',
      'Layer with sponge cake and jelly for classic festive Fruit Trifle Pudding',
      'Use the sweet fruit syrup as a cake soak or refreshing iced mocktail base',
    ],
    storageTip:
      'Empty remaining fruit cocktail and syrup into a clean glass container, refrigerate promptly, and enjoy within 2–3 days.',
    prepTime: 'Ready in 3 Mins',
  },

  // CATEGORY 6: TOMATO PUREE & CULINARY BASES (2 Products)
  {
    id: 'tomato-puree',
    number: 27,
    category: 'tomato-bases',
    categoryLabel: 'Tomato & Bases',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'Double Concentrated',
    tagStyle: 'tertiary',
    name: 'Tomato Puree',
    description:
      'Rich, velvety, double-concentrated puree made from vine-ripened red tomatoes—gives instant thickness, bright color, and tang to makhani gravies, curries, and soups.',
    bestFor: 'Makhani Gravies, Curries, Soups & Pizza Sauce',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_tomato_puree_terracotta_1796625445096.jpg',
    accentColor: '#DC2626',
    pastelBg: '#FEE2E2',
    tasteAndTexture:
      'Deep ruby-red, silky smooth, naturally sweet-tangy tomato concentration with zero skins or seeds—eliminates blanching and blending.',
    kitchenUses: [
      'Simmer with butter, cream, and kasuri methi for rich Paneer Butter Masala or Dal Makhani',
      'Season with garlic, olive oil, and oregano for an instant 2-minute pizza base sauce',
      'Whisk into comforting velvety Tomato Basil Soup and everyday Indian sabzis',
    ],
    storageTip:
      'Transfer unused tomato puree into a clean airtight glass jar, refrigerate promptly, and use within 2–3 days.',
    prepTime: '0 Mins Blending',
  },
  {
    id: 'peeled-tomato',
    number: 28,
    category: 'tomato-bases',
    categoryLabel: 'Tomato & Bases',
    brand: 'divine',
    brandLabel: 'DIVINE',
    tag: 'Whole & Peeled',
    tagStyle: 'tertiary',
    name: 'Peeled Tomato',
    description:
      'Whole, plump sun-ripened tomatoes already peeled and packed in rich tomato juice—ideal for authentic Italian pasta sauces, pizza bases, and slow-cooked curries.',
    bestFor: 'Italian Pasta Sauces, Neapolitan Pizza & Curries',
    packs: STANDARD_PACKS,
    imageUrl: '/src/assets/images/editorial_peeled_tomato_1796625441727.jpg',
    accentColor: '#B91C1C',
    pastelBg: '#FFE4E6',
    tasteAndTexture:
      'Tender, juicy whole red tomatoes steeped in natural tomato juice that crush effortlessly by hand or spoon for rustic artisan sauces.',
    kitchenUses: [
      'Hand-crush with sea salt and fresh basil for authentic Neapolitan pizza sauce',
      'Slow-simmer with garlic and olive oil for chunky Marinara and Arrabbiata pasta',
      'Use as a rich, skin-free base for shakshuka, stews, and restaurant curries',
    ],
    storageTip:
      'Move leftover peeled tomatoes and juice into a clean covered glass bowl in the refrigerator and consume within 2–3 days.',
    prepTime: '0 Mins Peeling',
  },
];

export const FULL_PRODUCT_CATALOG: ProductItem[] = RAW_PRODUCT_CATALOG.map((item) => ({
  ...item,
  tinImageUrl: PRODUCT_TIN_URLS[item.id] || ORIGINAL_TINS.buttonMushroom,
}));

export const FLAGSHIP_PRODUCTS: ProductItem[] = FULL_PRODUCT_CATALOG;

export const QUICK_VIEW_DATA: Record<
  'olives' | 'soya' | 'mushrooms' | 'mango',
  {
    title: string;
    img: string;
    bestFor: string;
    packs: string;
    recipeId: string;
  }
> = {
  olives: {
    title: 'Sliced Black Olives',
    img: IMAGES.olivesPizza,
    bestFor: 'Pizzas, Pastas & Salads',
    packs: '800g Home Tin & 3.1kg Catering Tin',
    recipeId: 'loaded-pizza',
  },
  soya: {
    title: 'Soya Tikka Achari',
    img: IMAGES.soyaChaap,
    bestFor: 'Tandoori Starters, Wraps & Curries',
    packs: '800g Home Tin & 3.1kg Catering Tin',
    recipeId: 'tandoori-chaap',
  },
  mushrooms: {
    title: 'Tender Button Mushrooms',
    img: IMAGES.mushrooms,
    bestFor: 'Pizzas, Soups, Stir-Fries & Tikkas',
    packs: '800g Home Tin & 3.1kg Catering Tin',
    recipeId: 'loaded-pizza',
  },
  mango: {
    title: 'Alphonso Mango Pulp',
    img: IMAGES.mangoPulp,
    bestFor: 'Shakes, Ice Creams, Cakes & Desserts',
    packs: '850g Home Tin & 3.1kg Catering Tin',
    recipeId: 'mango-fruit-cream',
  },
};

export interface RecipeItem {
  id: string;
  duration: string;
  title: string;
  summary: string;
  image: string;
  videoUrl: string;
  fallbackVideoUrl: string;
  frames: string[];
  effect: 'steam' | 'shimmer';
  ingredients: string[];
  steps: string[];
}

export const RECIPES: RecipeItem[] = [
  {
    id: 'loaded-pizza',
    duration: '10 Min Recipe',
    title: 'Home-Style Loaded Olive & Jalapeño Pizza',
    summary: 'Topped with DOLCE Sliced Black & Green Olives and Foodkart Pickled Jalapeños.',
    image: IMAGES.olivesVideoHero,
    videoUrl: LOCAL_VIDEOS.olives,
    fallbackVideoUrl: LOCAL_VIDEOS.jalapeno,
    frames: [
      IMAGES.olivesVideoHero,
      IMAGES.olivesRings,
      IMAGES.jalapenoVideoHero,
      IMAGES.jalapenoSplash,
    ],
    effect: 'shimmer',
    ingredients: [
      'DOLCE Sliced Black & Green Olives (drained & patted dry for 5 seconds)',
      'Foodkart Crisp Pickled Sliced Jalapeños & Red Paprika',
      'DIVINE Rich Tomato Puree seasoned with oregano & garlic',
      'Artisan pizza crust & shredded mozzarella cheese',
    ],
    steps: [
      'Spread seasoned DIVINE Tomato Puree evenly over the pizza base and layer with mozzarella.',
      'Scatter drained Black & Green Olive slices, Pickled Jalapeño rings, and sliced Button Mushrooms.',
      'Bake at 230°C for 8–10 minutes until golden and bubbling; slice and serve hot.',
    ],
  },
  {
    id: 'spicy-jalapeno-nachos',
    duration: '7 Min Snack',
    title: 'Crisp Pickled Jalapeño & Olive Nachos',
    summary: 'Crunchy pickled green jalapeño rings layered over cheesy tortilla chips.',
    image: IMAGES.jalapenoVideoHero,
    videoUrl: LOCAL_VIDEOS.jalapeno,
    fallbackVideoUrl: LOCAL_VIDEOS.olives,
    frames: [IMAGES.jalapenoVideoHero, IMAGES.jalapenoSplash, IMAGES.olivesVideoHero],
    effect: 'shimmer',
    ingredients: [
      'Foodkart Pickled Sliced Green Jalapeño Rings (drained)',
      'DOLCE Sliced Black Olives & Foodkart Sweet Corn Kernels',
      'Crispy salted tortilla chips & warm melted cheddar sauce',
      'Diced fresh tomatoes & coriander leaves',
    ],
    steps: [
      'Arrange crispy tortilla chips on a warm platter and drizzle generously with melted cheese sauce.',
      'Pile high with Foodkart Pickled Sliced Jalapeño Rings, DOLCE Black Olives, and sweet corn.',
      'Garnish with fresh coriander and serve immediately while warm and crunchy.',
    ],
  },
  {
    id: 'mango-fruit-cream',
    duration: '5 Min Dessert',
    title: 'Golden Alphonso Mango Shake & Fruit Cream',
    summary: 'Thick velvety Alphonso Mango Pulp poured into chilled shakes & fruit cream.',
    image: IMAGES.mangoVideoHero,
    videoUrl: LOCAL_VIDEOS.mango,
    fallbackVideoUrl: LOCAL_VIDEOS.mango,
    frames: [
      IMAGES.mangoVideoHero,
      IMAGES.mangoPulpPour,
      IMAGES.mangoShake,
      IMAGES.mangoLadle,
    ],
    effect: 'shimmer',
    ingredients: [
      'DOLCE Alphonso Mango Pulp (chilled)',
      'Chilled milk or whipped cream + diced ripe mango cubes',
      'DOLCE Pineapple Tidbits & Stemmed Ruby Red Cherries (optional)',
      'Crushed pistachios & fresh mint sprigs for garnish',
    ],
    steps: [
      'Pour thick chilled DOLCE Alphonso Mango Pulp into a blender with chilled milk or folded into whipped cream.',
      'Blend briefly for a velvety mango shake or swirl softly for rich fruit cream.',
      'Pour into chilled glasses, crown with golden mango cubes, pistachios, and mint leaves.',
    ],
  },
];

export const COMBO_BOXES = [
  {
    badge: 'Party & Grill Favorite',
    badgeClass: 'bg-alphonso-amber text-rich-charcoal',
    title: 'The Ultimate Tandoori Starter & Chaap Box',
    includes:
      'Soya Tikka Achari, Soya Tikka Peri Peri, Millet’s Chaap, Tandoor Mushroom, and Baby Corn.',
    perfectFor:
      'House parties, barbecue nights, restaurant starter menus, and cocktail catering.',
    packs: 'Available in Family Party Tins (800g) & Banquet Catering Tins (3.1kg)',
    ctaLabel: 'Inquire for Party / Catering Supply',
    ctaClass: 'bg-tomato-red-cta hover:bg-light-secondary text-light-on-primary',
    topic: 'combo' as InquiryTopic,
    image: IMAGES.soyaChaap,
    alt: 'The Ultimate Tandoori Starter and Chaap Box',
  },
  {
    badge: 'Sweet & Bakery Box',
    badgeClass: 'bg-fresh-leaf text-light-on-primary',
    title: 'The Bakery, Dessert & Fruit Cream Feast Box',
    includes:
      'Pineapple Slices, Fruit Cocktail, Stemmed Red Cherries, and Alphonso Mango Pulp.',
    perfectFor:
      'Festive family fruit cream, bakery pastries, ice cream parlors, and wedding dessert counters.',
    packs: 'Available in 800g & 3.1kg Bulk Tins',
    ctaLabel: 'Inquire for Bakery / Bulk Supply',
    ctaClass: 'bg-fresh-leaf hover:bg-botanical-emerald text-light-on-primary',
    topic: 'combo' as InquiryTopic,
    image: IMAGES.fruitsBakery,
    alt: 'The Bakery, Dessert and Fruit Cream Feast Box',
  },
  {
    badge: 'Home & Dhaba Classic',
    badgeClass: 'bg-alphonso-amber text-rich-charcoal',
    title: 'The Punjabi Dhaba & Everyday Gravy Box',
    includes:
      'Sarson Da Saag, Soft Dahi Bhalla, Rich Tomato Puree, Peeled Tomatoes, and Green Peas.',
    perfectFor:
      'Busy home dinners, cloud kitchens, dhabas, and North Indian buffet catering.',
    packs: 'Available in 800g Home Packs & 3.1kg Catering Tins',
    ctaLabel: 'Inquire for Restaurant / Store Supply',
    ctaClass: 'bg-tomato-red-cta hover:bg-light-secondary text-light-on-primary',
    topic: 'retail' as InquiryTopic,
    image: IMAGES.curriesTomato,
    alt: 'The Punjabi Dhaba and Everyday Gravy Box',
  },
];

export const KITCHEN_STORIES = [
  {
    role: 'Café Owner',
    title: 'Loaded Homemade Pizza',
    quote:
      '“Divine’s sliced black olives and jalapenos save our cafe kitchen over an hour every morning.”',
    author: 'Chef Rohan · Delhi',
    image: IMAGES.olivesPizza,
  },
  {
    role: 'Home Cook',
    title: 'Creamy Fruit Salad',
    quote:
      '“Sweet mango pulp and pineapple tidbits turn whipped cream into a party dessert in 5 minutes.”',
    author: 'Meera Kapoor · Chandigarh',
    image: IMAGES.fruitsBakery,
  },
  {
    role: 'Home Cook',
    title: 'Tandoori Soya Tikka Platter',
    quote:
      '“Air-fried for 6 minutes with butter—my family thinks we ordered from a tandoori restaurant.”',
    author: 'Harpreet Singh · Ambala',
    image: IMAGES.soyaChaap,
  },
  {
    role: 'Café Owner',
    title: 'Restaurant Mushroom Gravy',
    quote:
      '“Every button mushroom is firm and unbroken—zero wastage and consistent taste in our gravies.”',
    author: 'Ananya Rao · Bengaluru',
    image: IMAGES.mushrooms,
  },
];

export const AI_PRESET_PROMPTS = [
  {
    icon: 'local_pizza',
    iconColor: 'text-tomato-red-cta',
    textColor: 'text-fresh-leaf',
    label: '5-Min Loaded Pizza with Divine Olives & Jalapenos',
    answer:
      '5-Min Loaded Pizza: Spread seasoned DIVINE Tomato Puree, add mozzarella, scatter DOLCE Sliced Black Olives & Foodkart Jalapenos (dabbed on a kitchen towel for 5s for extra crispiness), and bake until bubbling!',
  },
  {
    icon: 'outdoor_grill',
    iconColor: 'text-tomato-red-cta',
    textColor: 'text-fresh-leaf',
    label: 'Crispy Air-Fryer Soya Tikka Achari Recipe',
    answer:
      'Crispy Air-Fryer Soya Tikka Achari: Toss straight from the tin into an air-fryer at 200°C for 6 minutes with a brush of butter for smoky tandoori flavor. Serve with mint chutney and onion rings!',
  },
  {
    icon: 'kitchen',
    iconColor: 'text-fresh-leaf',
    textColor: 'text-fresh-leaf',
    label: 'How to Store Opened Tins in the Fridge',
    answer:
      'After opening, transfer unused food into a clean glass or food-grade container, keep olives, mushrooms, and jalapenos covered in their original brine, and refrigerate for 2 to 3 days.',
  },
  {
    icon: 'inventory_2',
    iconColor: 'text-tomato-red-cta',
    textColor: 'text-tomato-red-cta',
    label: 'Request Bulk Cartons for My Cafe / Store',
    answer:
      'We supply 670g/800g home packs (12 or 24 tins/box) and 3.1kg commercial catering tins (6 tins/carton) across India! Click "Bulk & Trade Inquiry" or WhatsApp +91-7206820759 for custom trade pricing.',
  },
];
