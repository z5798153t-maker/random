export type ColorTemperature = 'cool' | 'warm';
export type EditorialTinLayout = 'gallery-bleed' | 'split-showcase' | 'inset-frame' | 'tin-forward-split';
export type EditorialCardTheme =
  | 'gallery-bleed'
  | 'split-showcase'
  | 'inset-frame'
  | 'tin-forward-split';

export interface EditorialVisualSpec {
  productId: string;
  cameraAngle: string;
  lensSpec: string;
  surfaceVessel: string;
  lightingMood: string;
  temperature: ColorTemperature;
  signatureGarnish: string;
  tinLayout: EditorialTinLayout;
  cardTheme: EditorialCardTheme;
  cardSurfaceClass: string;
  stageSurfaceClass: string;
  tinShelfBgClass: string;
  imageFocusClass: string;
  editorialPrompt: string;
}

interface RawEditorialInput {
  productId: string;
  cameraAngle: string;
  lensSpec: string;
  surfaceVessel: string;
  lightingMood: string;
  temperature: ColorTemperature;
  signatureGarnish: string;
  subjectAction: string;
  stageSurfaceClass: string;
  tinShelfBgClass: string;
  imageFocusClass?: string;
}

const LAYOUT_CYCLE: EditorialTinLayout[] = [
  'gallery-bleed',
  'split-showcase',
  'inset-frame',
  'tin-forward-split',
];

const CARD_THEME_CYCLE: {
  theme: EditorialCardTheme;
  cardSurfaceClass: string;
}[] = [
  {
    theme: 'gallery-bleed',
    cardSurfaceClass: 'bg-[#FAF8F5] dark:bg-[#161E19]',
  },
  {
    theme: 'split-showcase',
    cardSurfaceClass: 'bg-[#F2EDE4] dark:bg-[#1B241E]',
  },
  {
    theme: 'inset-frame',
    cardSurfaceClass: 'bg-[#F7F4EE] dark:bg-[#18211C]',
  },
  {
    theme: 'tin-forward-split',
    cardSurfaceClass: 'bg-[#F5F1E9] dark:bg-[#1A221D]',
  },
];

/**
 * Programmatic editorial prompt builder that enforces strict anti-sameness rules:
 * explicitly defines camera angle, lens & depth of field, surface/vessel, lighting
 * temperature, and signature garnish without generic stock phrases.
 */
export function buildEditorialPrompt(input: RawEditorialInput): string {
  return `${input.cameraAngle} (${input.lensSpec}) on ${input.surfaceVessel}: ${input.subjectAction}, styled with ${input.signatureGarnish}. Illuminated by ${input.lightingMood} (${input.temperature} tonal temperature), authentic culinary magazine campaign photography, zero people.`;
}

const RAW_EDITORIAL_SPECS: RawEditorialInput[] = [
  // CATEGORY 1: SOYA & MILLET CHAAP (6 Items)
  {
    productId: 'soya-tikka-achari',
    cameraAngle: 'Overhead Flat-Lay',
    lensSpec: '24mm wide prime, crisp edge-to-edge focus',
    surfaceVessel: 'matte dark brushed slate stone',
    lightingMood: 'cool directional window side light catching glistening pickle oil',
    temperature: 'cool',
    signatureGarnish: 'pickled mustard seeds, whole fenugreek, split green chillies, charred lemon wedge',
    subjectAction: 'glossy amber-spiced Soya Tikka Achari chunks scattered naturally across dark slate',
    stageSurfaceClass: 'bg-[#E5EAEF] dark:bg-[#1E2730]',
    tinShelfBgClass: 'bg-[#DCE3EA] dark:bg-[#19222A]',
  },
  {
    productId: 'soya-tikka-punjabi-masala',
    cameraAngle: 'Low 30° Editorial Angle',
    lensSpec: '50mm f/2.0 lens, creamy background falloff',
    surfaceVessel: 'hammered copper plate over warm walnut timber',
    lightingMood: 'warm golden-hour rim light glinting across hammered copper',
    temperature: 'warm',
    signatureGarnish: 'smoky charred edges, thick spiced masala glaze, raw red onion rings, chopped cilantro',
    subjectAction: 'dhaba-style Punjabi Masala Soya Tikka piled generously with glossy masala coat',
    stageSurfaceClass: 'bg-[#F8EAE0] dark:bg-[#2C211B]',
    tinShelfBgClass: 'bg-[#F2DDD0] dark:bg-[#251B16]',
  },
  {
    productId: 'soya-tikka-peri-peri',
    cameraAngle: 'High-Speed Mid-Air Toss',
    lensSpec: '50mm 1/2000s shutter freeze, dramatic motion clarity',
    surfaceVessel: 'smoky dark cast-iron skillet against cool volcanic charcoal',
    lightingMood: 'dramatic warm-edge rim light cutting through cool slate shadow',
    temperature: 'cool',
    signatureGarnish: 'suspended fiery red pepper flakes, fresh lime zest curls, spice dust mist',
    subjectAction: 'fiery chili-red Peri Peri soya tikka bites tossed dynamically mid-air',
    stageSurfaceClass: 'bg-[#E9E4E8] dark:bg-[#241E23]',
    tinShelfBgClass: 'bg-[#DFD7DD] dark:bg-[#1D181C]',
  },
  {
    productId: 'soya-tikka-italian',
    cameraAngle: 'Sunlit 45° Tabletop Spread',
    lensSpec: '35mm editorial lens, soft natural depth',
    surfaceVessel: 'sunlit rustic oak wood board & ceramic oil cruet',
    lightingMood: 'warm late-morning sunlit window beams across rustic oak',
    temperature: 'warm',
    signatureGarnish: 'torn sweet basil leaves, roasted garlic cloves, golden olive oil drizzle',
    subjectAction: 'herb-crusted Italian soya tikka skewers resting beside blistered garlic',
    stageSurfaceClass: 'bg-[#F7F1E1] dark:bg-[#2A261B]',
    tinShelfBgClass: 'bg-[#EFE6CE] dark:bg-[#231F16]',
  },
  {
    productId: 'millets-chaap',
    cameraAngle: 'Top-Down Editorial Spread',
    lensSpec: '35mm overhead flat-lay, gentle matte contrast',
    surfaceVessel: 'rippled stone-cool greige linen & speckled stoneware pinch bowls',
    lightingMood: 'soft overcast north-facing studio skylight',
    temperature: 'cool',
    signatureGarnish: 'small bowls of foxtail and pearl millet grains, fresh green thyme sprigs',
    subjectAction: 'golden-brown roasted multi-millet chaap sticks arranged neatly on linen',
    stageSurfaceClass: 'bg-[#ECEEE9] dark:bg-[#1E2420]',
    tinShelfBgClass: 'bg-[#E1E5DD] dark:bg-[#191E1B]',
  },
  {
    productId: 'soya-chaap',
    cameraAngle: 'Tight 85mm Macro Close-Up',
    lensSpec: '85mm macro lens, razor-thin shallow depth of field',
    surfaceVessel: 'pale warm travertine stone & shallow ceramic dish',
    lightingMood: 'warm diffused studio softbox sculpting ivory layered grain',
    temperature: 'warm',
    signatureGarnish: 'crystal-clear brine sheen and delicate concentric soy ring texture',
    subjectAction: 'tender ivory-cream classic soya chaap rings glistening with clear brine',
    stageSurfaceClass: 'bg-[#F5EFE6] dark:bg-[#28231D]',
    tinShelfBgClass: 'bg-[#ECE3D6] dark:bg-[#211D18]',
  },

  // CATEGORY 2: NORTH INDIAN CLASSICS (2 Items)
  {
    productId: 'sarson-da-saag',
    cameraAngle: 'Cozy 45° Heirloom Angle',
    lensSpec: '85mm f/1.8 lens, intimate shallow depth of field',
    surfaceVessel: 'deep heirloom hammered brass katori on weathered oak wood',
    lightingMood: 'warm golden-hour side light gleaming on hammered brass',
    temperature: 'warm',
    signatureGarnish: 'slowly melting pat of white makhan butter, thin fresh ginger matchsticks',
    subjectAction: 'velvety emerald mustard greens steeped in traditional Punjabi spices',
    stageSurfaceClass: 'bg-[#F4ECDC] dark:bg-[#272318]',
    tinShelfBgClass: 'bg-[#EBE0CA] dark:bg-[#201C13]',
  },
  {
    productId: 'dahi-bhalla',
    cameraAngle: 'Festive Overhead Flat-Lay',
    lensSpec: '28mm crisp editorial overhead',
    surfaceVessel: 'cool glazed porcelain ceramic thali over pale marble',
    lightingMood: 'bright cool daylight softbox with crisp porcelain highlights',
    temperature: 'cool',
    signatureGarnish: 'whipped yogurt ribbons, ruby pomegranate arils, tamarind swirl, roasted cumin dust',
    subjectAction: 'fluffy lentil bhallas nestled in cool chilled dahi with vibrant chutney ribbons',
    stageSurfaceClass: 'bg-[#E9EEF2] dark:bg-[#1E252B]',
    tinShelfBgClass: 'bg-[#DDE5EC] dark:bg-[#181F24]',
  },

  // CATEGORY 3: MUSHROOMS & CANNED VEGETABLES (8 Items)
  {
    productId: 'tandoor-mushroom',
    cameraAngle: 'Dramatic Angled Macro',
    lensSpec: '85mm macro lens, smoky chiaroscuro depth',
    surfaceVessel: 'sizzling black cast-iron skewer over dark volcanic stone',
    lightingMood: 'moody chiaroscuro directional light illuminating rising steam wisps',
    temperature: 'warm',
    signatureGarnish: 'smoky blistered char marks, roasted bell pepper edges, delicate steam wisps',
    subjectAction: 'terracotta-spiced whole tandoor button mushrooms sizzling on iron skewer',
    stageSurfaceClass: 'bg-[#F6E8DE] dark:bg-[#2C2019]',
    tinShelfBgClass: 'bg-[#EED9CB] dark:bg-[#241A14]',
  },
  {
    productId: 'button-mushroom-whole-gold',
    cameraAngle: 'Crisp Macro Splash Shot',
    lensSpec: '90mm macro, 1/1600s droplet freeze',
    surfaceVessel: 'clean cool alabaster stone backdrop',
    lightingMood: 'crisp cool studio bounce light highlighting water droplets',
    temperature: 'cool',
    signatureGarnish: 'fine crystal water droplets suspended over plump ivory mushroom caps',
    subjectAction: 'whole graded farm-fresh ivory button mushrooms caught in fresh rinse splash',
    stageSurfaceClass: 'bg-[#E6ECF5] dark:bg-[#1D2330]',
    tinShelfBgClass: 'bg-[#DAE2F0] dark:bg-[#171D28]',
  },
  {
    productId: 'slices-mushroom',
    cameraAngle: 'Diagonal Pan-Sauté Angle',
    lensSpec: '50mm editorial lens, dynamic diagonal leading lines',
    surfaceVessel: 'warm brushed sauté pan on toasted wood counter',
    lightingMood: 'bright warm kitchen window sunlight',
    temperature: 'warm',
    signatureGarnish: 'toasted golden garlic chips, finely minced flat-leaf parsley, butter sheen',
    subjectAction: 'uniformly cut thin mushroom slices tumbling in a warm skillet',
    stageSurfaceClass: 'bg-[#F6F0E4] dark:bg-[#28241C]',
    tinShelfBgClass: 'bg-[#EDE4D3] dark:bg-[#211E17]',
  },
  {
    productId: 'baby-corn',
    cameraAngle: 'Geometric 45° Arrangement',
    lensSpec: '50mm sharp studio focus',
    surfaceVessel: 'cool honed limestone slab with ceramic dipping dish',
    lightingMood: 'clean cool directional daylight with soft sculptural shadows',
    temperature: 'cool',
    signatureGarnish: 'diagonal green spring onion cuts, toasted white and black sesame seeds',
    subjectAction: 'slender golden whole baby corn spears aligned geometrically on light stone',
    stageSurfaceClass: 'bg-[#EAEFE9] dark:bg-[#1D251F]',
    tinShelfBgClass: 'bg-[#DFE6DD] dark:bg-[#171E19]',
  },
  {
    productId: 'american-corn-kernels',
    cameraAngle: 'High-Energy Mid-Action Scoop',
    lensSpec: '50mm f/2.8, fast shutter kernel capture',
    surfaceVessel: 'carved warm acacia wooden spoon over matte terracotta bowl',
    lightingMood: 'warm sun-drenched directional backlight',
    temperature: 'warm',
    signatureGarnish: 'glistening moisture highlights across plump golden kernels',
    subjectAction: 'golden American sweet corn kernels cascading from a wooden spoon',
    stageSurfaceClass: 'bg-[#FAF0D9] dark:bg-[#2B2518]',
    tinShelfBgClass: 'bg-[#F3E5C5] dark:bg-[#241E13]',
  },
  {
    productId: 'sweet-corn-cream-style',
    cameraAngle: 'Close-Up 45° Bowl Portrait',
    lensSpec: '85mm lens, shallow bokeh over rim',
    surfaceVessel: 'cool speckled stoneware soup bowl on pale slate',
    lightingMood: 'soft cool morning skylight with creamy surface sheen',
    temperature: 'cool',
    signatureGarnish: 'whole sweet corn kernel cluster, cracked black pepper, fresh chive snips',
    subjectAction: 'thick creamy golden corn velouté swirled in stoneware bowl',
    stageSurfaceClass: 'bg-[#ECEEEB] dark:bg-[#1F2422]',
    tinShelfBgClass: 'bg-[#E1E5E0] dark:bg-[#191E1C]',
  },
  {
    productId: 'green-peas',
    cameraAngle: 'Morning-Light Macro Close-Up',
    lensSpec: '100mm macro lens, crystalline dew detail',
    surfaceVessel: 'sun-warmed rustic linen & open garden pea pods',
    lightingMood: 'warm crisp early-morning sunbeams catching dew beads',
    temperature: 'warm',
    signatureGarnish: 'morning dew drops and crisp fresh spearmint leaves',
    subjectAction: 'emerald garden peas tumbling freshly from split pods',
    stageSurfaceClass: 'bg-[#EDF5E4] dark:bg-[#1D281C]',
    tinShelfBgClass: 'bg-[#E1EDD4] dark:bg-[#172116]',
  },
  {
    productId: 'peprika-whole-specialty-pepper',
    cameraAngle: 'Glossy Studio Still Life',
    lensSpec: '85mm studio prime, crisp specular reflection',
    surfaceVessel: 'cool brushed graphite ceramic tile',
    lightingMood: 'cool studio strip-box creating razor-sharp specular highlights on wet skin',
    temperature: 'cool',
    signatureGarnish: 'fresh condensation droplets glistening on glossy ruby-red pepper curves',
    subjectAction: 'plump ruby-red whole specialty peppers arranged in clean sculptural silhouette',
    stageSurfaceClass: 'bg-[#F0E8EC] dark:bg-[#271E23]',
    tinShelfBgClass: 'bg-[#E6DCE1] dark:bg-[#20181C]',
  },

  // CATEGORY 4: OLIVES, JALAPEÑOS & SLICED PEPPERS (4 Items)
  {
    productId: 'black-olive-slices',
    cameraAngle: 'Overhead Pizza-Prep Flat-Lay',
    lensSpec: '24mm wide overhead lens, sharp full counter detail',
    surfaceVessel: 'cool Italian Carrara marble pizza counter dusted with semolina',
    lightingMood: 'bright cool studio skylight over marble',
    temperature: 'cool',
    signatureGarnish: 'stretched artisan dough, shredded mozzarella, torn sweet basil leaves',
    subjectAction: 'uniform jet-black Spanish olive rings scattered generously over pizza dough',
    stageSurfaceClass: 'bg-[#E7ECEF] dark:bg-[#1D2429]',
    tinShelfBgClass: 'bg-[#DCE3E8] dark:bg-[#171E22]',
  },
  {
    productId: 'green-olive-slices',
    cameraAngle: 'Sunlit Mediterranean Tabletop',
    lensSpec: '50mm lens, warm coastal depth of field',
    surfaceVessel: 'sun-warmed terracotta dish on rustic oak table',
    lightingMood: 'bright warm Mediterranean afternoon sunlight',
    temperature: 'warm',
    signatureGarnish: 'bright lemon peel twists and a fragrant sprig of fresh rosemary',
    subjectAction: 'tangy Spanish green olive rings gleaming in light herb oil',
    stageSurfaceClass: 'bg-[#F2F4DF] dark:bg-[#24281A]',
    tinShelfBgClass: 'bg-[#E7EAD0] dark:bg-[#1E2115]',
  },
  {
    productId: 'jalapeno-slices',
    cameraAngle: 'Crisp Angled Close-Up',
    lensSpec: '85mm macro lens, crisp seed & brine texture',
    surfaceVessel: 'cool charcoal stone platter beside golden tortilla chips',
    lightingMood: 'crisp directional cool daylight highlighting tangy brine sheen',
    temperature: 'cool',
    signatureGarnish: 'visible golden jalapeno seeds, zesty brine droplets, crisp tortilla edges',
    subjectAction: 'crunchy bright-green sliced jalapeno rings stacked beside nacho chips',
    stageSurfaceClass: 'bg-[#E5F0E8] dark:bg-[#1A261E]',
    tinShelfBgClass: 'bg-[#D8E7DC] dark:bg-[#152019]',
  },
  {
    productId: 'red-paprika-slices',
    cameraAngle: 'Dynamic Arc Studio Shot',
    lensSpec: '50mm commercial macro, crisp edge rim light',
    surfaceVessel: 'warm coral-blush matte architectural surface',
    lightingMood: 'warm crisp rim lighting sculpting translucent crimson pepper rings',
    temperature: 'warm',
    signatureGarnish: 'glistening sweet-brine sheen arranged in a sweeping geometric arc',
    subjectAction: 'bright crimson sliced paprika rings fanned in a dynamic studio arc',
    stageSurfaceClass: 'bg-[#FAE7E5] dark:bg-[#2C1E1E]',
    tinShelfBgClass: 'bg-[#F3DAD7] dark:bg-[#241818]',
  },

  // CATEGORY 5 & 6: CANNED FRUITS, PULP & TOMATO BASES (8 Items)
  {
    productId: 'mango-pulp',
    cameraAngle: 'Golden-Hour Pour Action',
    lensSpec: '50mm f/2.0 backlit pour capture',
    surfaceVessel: 'crystal-clear ribbed glass bowl on warm rippled beige linen',
    lightingMood: 'rich backlit golden-hour sunset rim light',
    temperature: 'warm',
    signatureGarnish: 'silky cascading puree ribbon, fresh diced mango cubes, condensation beads',
    subjectAction: 'thick Alphonso mango puree pouring in a glossy ribbon into glass bowl',
    stageSurfaceClass: 'bg-[#FBF0D6] dark:bg-[#2B2416]',
    tinShelfBgClass: 'bg-[#F5E4BE] dark:bg-[#241D12]',
  },
  {
    productId: 'pineapple-slice',
    cameraAngle: 'Sunlit Tropical Overhead',
    lensSpec: '35mm overhead editorial lens',
    surfaceVessel: 'cool sea-glass ceramic plate over pale stone',
    lightingMood: 'crisp bright tropical skylight with glistening syrup reflections',
    temperature: 'cool',
    signatureGarnish: 'caramelized golden syrup sheen and crisp garden mint leaves',
    subjectAction: 'uniform sun-ripened pineapple rings layered with glowing syrup sheen',
    stageSurfaceClass: 'bg-[#EEF1E6] dark:bg-[#20261D]',
    tinShelfBgClass: 'bg-[#E3E8D8] dark:bg-[#1A2018]',
  },
  {
    productId: 'pineapple-tidbits',
    cameraAngle: 'Close-Up Glass Cup Layer',
    lensSpec: '85mm lens, shallow dessert depth',
    surfaceVessel: 'clear footed glass dessert tumbler on warm bleached wood',
    lightingMood: 'warm soft café window backlight',
    temperature: 'warm',
    signatureGarnish: 'chilled whipped cream swirls and golden toasted coconut flakes',
    subjectAction: 'bite-sized golden pineapple chunks layered in a chilled parfait glass',
    stageSurfaceClass: 'bg-[#FAF2E1] dark:bg-[#2A241A]',
    tinShelfBgClass: 'bg-[#F2E7CF] dark:bg-[#231E15]',
  },
  {
    productId: 'red-cherry',
    cameraAngle: 'Moody-Bright Macro Study',
    lensSpec: '100mm macro lens, deep velvet berry contrast',
    surfaceVessel: 'cool dark slate saucer with polished silver spoon',
    lightingMood: 'moody-bright cool specular key light catching ruby syrup droplets',
    temperature: 'cool',
    signatureGarnish: 'glossy ruby syrup beads and subtle dark-berry reflection contrast',
    subjectAction: 'plump pitted red cherries glistening in ruby light syrup',
    stageSurfaceClass: 'bg-[#EFE6EC] dark:bg-[#261D23]',
    tinShelfBgClass: 'bg-[#E5D8E0] dark:bg-[#20171D]',
  },
  {
    productId: 'stemmed-red-cherry',
    cameraAngle: 'Playful Café Bar Angle',
    lensSpec: '50mm f/1.8 lens, bokeh café bar lights',
    surfaceVessel: 'chilled ribbed milkshake glass rim on warm brass tray',
    lightingMood: 'warm golden café counter glow with bright frosted-glass highlights',
    temperature: 'warm',
    signatureGarnish: 'frothy whipped cream peak and chilled frosted glass condensation',
    subjectAction: 'bright red stemmed cocktail cherries perched atop whipped cream',
    stageSurfaceClass: 'bg-[#FCEAEF] dark:bg-[#2C1E23]',
    tinShelfBgClass: 'bg-[#F5DCE3] dark:bg-[#25181C]',
  },
  {
    productId: 'fruit-cocktail',
    cameraAngle: 'Overhead Party-Bowl Spread',
    lensSpec: '28mm crisp wide overhead',
    surfaceVessel: 'cool translucent fluted glass serving bowl on pale terrazzo',
    lightingMood: 'crisp cool daylight creating tropical syrup sparkles',
    temperature: 'cool',
    signatureGarnish: 'colorful diced tropical cubes, jewel cherries, sparkling syrup highlights',
    subjectAction: 'vibrant medley of diced tropical fruits packed in chilled party bowl',
    stageSurfaceClass: 'bg-[#EAF0F2] dark:bg-[#1D2528]',
    tinShelfBgClass: 'bg-[#DEE6EA] dark:bg-[#171F22]',
  },
  {
    productId: 'tomato-puree',
    cameraAngle: 'Rich Culinary Swirl Close-Up',
    lensSpec: '85mm macro lens, tactile velvety ridge focus',
    surfaceVessel: 'warm matte terracotta ramekin with brushed brass spoon',
    lightingMood: 'warm directional side light emphasizing thick crimson ridges',
    temperature: 'warm',
    signatureGarnish: 'sculpted spoon swirl crowned with a single dewy sweet basil leaf',
    subjectAction: 'double-concentrated ruby tomato puree swirled thickly in terracotta',
    stageSurfaceClass: 'bg-[#F9EAE6] dark:bg-[#2B1F1D]',
    tinShelfBgClass: 'bg-[#F2DDD7] dark:bg-[#241917]',
  },
  {
    productId: 'peeled-tomato',
    cameraAngle: 'Clean 45° Editorial Plate',
    lensSpec: '50mm prime lens, crisp focus and generous negative space',
    surfaceVessel: 'clean matte off-white stoneware plate on warm gray linen with ceramic sauce dish',
    lightingMood: 'soft natural directional side lighting with clean stoneware highlights',
    temperature: 'cool',
    signatureGarnish: 'smooth crimson tomato sauce ramekin, two fresh green basil leaves, whole garlic cloves',
    subjectAction: 'plump glossy whole peeled plum tomatoes arranged neatly on off-white stoneware',
    stageSurfaceClass: 'bg-[#EAE9E6] dark:bg-[#212224]',
    tinShelfBgClass: 'bg-[#E1E0DC] dark:bg-[#1A1B1D]',
  },
];

export const EDITORIAL_VISUALS: Record<string, EditorialVisualSpec> = Object.fromEntries(
  RAW_EDITORIAL_SPECS.map((spec, index) => {
    const themeEntry = CARD_THEME_CYCLE[index % CARD_THEME_CYCLE.length];
    return [
      spec.productId,
      {
        productId: spec.productId,
        cameraAngle: spec.cameraAngle,
        lensSpec: spec.lensSpec,
        surfaceVessel: spec.surfaceVessel,
        lightingMood: spec.lightingMood,
        temperature: spec.temperature,
        signatureGarnish: spec.signatureGarnish,
        tinLayout: LAYOUT_CYCLE[index % LAYOUT_CYCLE.length],
        cardTheme: themeEntry.theme,
        cardSurfaceClass: themeEntry.cardSurfaceClass,
        stageSurfaceClass: spec.stageSurfaceClass,
        tinShelfBgClass: spec.tinShelfBgClass,
        imageFocusClass: spec.imageFocusClass || 'object-center',
        editorialPrompt: buildEditorialPrompt(spec),
      },
    ];
  })
);

export function getEditorialVisual(productId: string): EditorialVisualSpec {
  return (
    EDITORIAL_VISUALS[productId] || {
      productId,
      cameraAngle: '45° Editorial Angle',
      lensSpec: '50mm prime lens',
      surfaceVessel: 'stoneware serving vessel',
      lightingMood: 'directional natural window light',
      temperature: 'warm',
      signatureGarnish: 'fresh garden herbs',
      tinLayout: 'gallery-bleed',
      cardTheme: 'gallery-bleed',
      cardSurfaceClass: 'bg-[#FAF8F5] dark:bg-[#161E19]',
      stageSurfaceClass: 'bg-[#F2EDE4] dark:bg-[#1B241E]',
      tinShelfBgClass: 'bg-[#FAF8F5] dark:bg-[#161E19]',
      imageFocusClass: 'object-center',
      editorialPrompt: '',
    }
  );
}
