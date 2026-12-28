import { Product } from './types';

export type BenefitIconKey = 'flame' | 'heart' | 'sparkles' | 'shield' | 'leaf' | 'award' | 'droplets' | 'sun';

export interface CategoryBenefit {
  icon: BenefitIconKey;
  title: string;
  description: string;
  tag: string;
}

export interface CategoryDefinition {
  slug: string;
  value: string;
  label: string;
  badge: string;
  h1: string;
  h2: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  seoContentHeading: string;
  seoContentParagraph: string;
  whyBestHeading: string;
  whyBestSubtitle: string;
  whyBestPoints: CategoryBenefit[];
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    slug: 'refined-palm-oil',
    value: 'Refined Palm Oil',
    label: 'Refined Palm Oil',
    badge: 'High-Heat Cooking Stability',
    h1: 'Refined Palm Oil — Clean, High-Stability Everyday Cooking Oil for Indian Kitchens & Commercial Frying',
    h2: 'Refined Palm Oil',
    description:
      'Discover pure RBD refined palmolein oil crafted for high-temperature deep frying, daily cooking, and commercial kitchen performance with mild taste and smooth texture.',
    seoTitle: 'Refined Palm Oil Online | Agápure Life - Pure Edible Cooking Oil',
    seoDescription:
      'Buy premium refined palm oil (RBD palmolein) online from Agápure Life. High heat stability for deep frying, everyday cooking, hotels, and restaurants. Order on WhatsApp.',
    seoKeywords: [
      'refined palm oil',
      'rbd palmolein oil',
      'refined palm oil online',
      'cooking oil for deep frying',
      'agapure refined palm oil',
      'buy edible cooking oil india',
    ],
    seoContentHeading: 'About Pure Refined Palm Oil (RBD Palmolein)',
    seoContentParagraph:
      'AgaPureLife refined palm oil (RBD palmolein) is crafted for Indian households, caterers, hotels, and restaurants that need dependable everyday cooking performance without overpowering natural flavors. Processed cleanly for high clarity, mild aroma, and smooth texture, this versatile edible oil remains stable at high deep-frying temperatures, helping snacks, puris, pakoras, and restaurant dishes stay crisp, golden, and non-greasy. Because it resists smoking and rapid breakdown during repeated cooking cycles, families and food businesses get consistent taste, reliable yield, and smart value in every bottle, pouch, or 15 kg tin. Whether you are frying daily curries, preparing festive meals, baking savory treats, or running a busy commercial kitchen, buying pure refined palm oil online from AgaPureLife delivers FSSAI-compliant quality, careful packaging, and fast doorstep delivery across India.',
    whyBestHeading: 'Why Refined Palm Oil is Best?',
    whyBestSubtitle:
      'Designed for crisp deep frying, consistent kitchen results, and reliable daily cooking value across homes and commercial establishments.',
    whyBestPoints: [
      {
        icon: 'flame',
        title: 'High Smoke Point Stability',
        description:
          'Handles deep frying and high-flame cooking cleanly without smoking quickly or turning foods dark and bitter.',
        tag: 'Ideal for Deep Frying',
      },
      {
        icon: 'sparkles',
        title: 'Mild Taste & Smooth Texture',
        description:
          'Neutral flavor keeps the original taste of spices, batters, snacks, and everyday curries front and center.',
        tag: 'Clean Culinary Finish',
      },
      {
        icon: 'award',
        title: 'Great Yield for Bulk Cooking',
        description:
          'Resists rapid oxidation over cooking cycles, making it a dependable choice for hotels, caterers, and busy homes.',
        tag: 'Home & Commercial Packs',
      },
      {
        icon: 'shield',
        title: 'FSSAI-Compliant Packaging',
        description:
          'Carefully packed in hygienic pouches and sealed 15 kg tins to maintain clarity, shelf life, and freshness.',
        tag: 'Quality Assured Supply',
      },
    ],
  },
  {
    slug: 'cold-pressed-groundnut-oil',
    value: 'Cold pressed Groundnut Oil',
    label: 'Cold pressed Groundnut Oil',
    badge: 'Traditional Vaagai Wood-Pressed',
    h1: 'Cold-Pressed Groundnut Oil — 100% Pure Wood-Churned Unrefined Peanut Oil for Authentic Indian Cooking',
    h2: 'Cold pressed Groundnut Oil',
    description:
      'Slow-churned below 42°C from sun-dried Saurashtra peanuts in Vaagai wood marachekku mills. Zero hexane, rich nutty aroma, and naturally intact MUFA & Vitamin E.',
    seoTitle: 'Cold Pressed Groundnut Oil Online | Agápure Life Wood-Pressed Oil',
    seoDescription:
      'Shop 100% pure cold-pressed groundnut oil churned in traditional Vaagai wood chambers. Unrefined, chemical-free peanut oil rich in MUFA & aroma. Order directly via WhatsApp.',
    seoKeywords: [
      'cold pressed groundnut oil',
      'wood pressed groundnut oil',
      'marachekku groundnut oil',
      'unrefined peanut oil online',
      'pure groundnut cooking oil india',
      'agapure groundnut oil',
    ],
    seoContentHeading: 'About Traditional Cold-Pressed Groundnut Oil',
    seoContentParagraph:
      'AgaPureLife cold-pressed groundnut oil is traditionally churned from carefully selected, sun-dried Saurashtra peanuts inside authentic Vaagai wood marachekku chambers kept below 42 degrees Celsius. Unlike commercial refined oils exposed to extreme industrial heat and chemical hexane solvents, our unrefined peanut oil retains its rich nutty aroma, golden hue, heart-healthy monounsaturated fats (MUFA), natural Vitamin E, and delicate antioxidants. With a naturally high smoke point, pure wood-pressed groundnut oil performs wonderfully for daily South and North Indian cooking, deep frying, tadka tempering, stir-frying, and festive sweets. Every single batch is FSSAI compliant and undergoes strict lab testing for zero mineral oil, zero paraffin, and zero synthetic additives. Order fresh cold-pressed groundnut oil online directly from AgaPureLife for authentic homemade flavor and reliable purity.',
    whyBestHeading: 'Why Cold-Pressed Groundnut Oil is Best?',
    whyBestSubtitle:
      'Unrefined Vaagai wood-pressed peanut oil combines heart-friendly nutrition, rich nutty aroma, and everyday frying strength.',
    whyBestPoints: [
      {
        icon: 'leaf',
        title: 'Sub-42°C Wood Extraction',
        description:
          'Pressed slowly in natural Vaagai wood chambers with zero hexane, protecting live enzymes and natural micronutrients.',
        tag: '100% Cold-Pressed Purity',
      },
      {
        icon: 'heart',
        title: 'Rich in Heart-Healthy MUFA',
        description:
          'Naturally balanced monounsaturated fats and Vitamin E support everyday balanced cooking for the entire family.',
        tag: 'Unrefined Daily Nutrition',
      },
      {
        icon: 'flame',
        title: 'Naturally High Smoke Point',
        description:
          'Excels at deep frying, tempering, stir-frying, and roasting while adding an unmistakable warm peanut aroma.',
        tag: 'Versatile Indian Cooking',
      },
      {
        icon: 'shield',
        title: 'Zero Chemical Adulteration',
        description:
          'Lab tested to confirm zero mineral oil, zero liquid paraffin, and zero synthetic colors or TBHQ preservatives.',
        tag: 'FSSAI & Batch Verified',
      },
    ],
  },
  {
    slug: 'cold-pressed-sunflower-oil',
    value: 'Cold pressed Sunflower Oil',
    label: 'Cold pressed Sunflower Oil',
    badge: 'Light & Vitamin-E Rich',
    h1: 'Cold-Pressed Sunflower Oil — Light, Unrefined Everyday Cooking Oil Rich in Natural Vitamin E',
    h2: 'Cold pressed Sunflower Oil',
    description:
      'Extracted with minimal heat to preserve delicate natural Vitamin E and unsaturated fats. Mild flavor ideal for everyday cooking, sautéing, and salad dressings.',
    seoTitle: 'Cold Pressed Sunflower Oil Online | Agápure Life Unrefined Oil',
    seoDescription:
      'Buy 100% pure cold-pressed sunflower oil online from Agápure Life. Light, unrefined, low-heat extraction rich in Vitamin E for healthy everyday Indian cooking.',
    seoKeywords: [
      'cold pressed sunflower oil',
      'unrefined sunflower oil',
      'wood pressed sunflower oil',
      'healthy cooking oil vitamin e',
      'pure sunflower oil online india',
      'agapure sunflower oil',
    ],
    seoContentHeading: 'About Pure Cold-Pressed Sunflower Oil',
    seoContentParagraph:
      'AgaPureLife cold-pressed sunflower oil is extracted from quality sun-dried sunflower seeds using a gentle, low-heat mechanical pressing process that protects delicate nutrition and natural freshness. While heavily refined supermarket oils strip away beneficial micronutrients during bleaching and deodorizing, our unrefined sunflower cooking oil preserves natural Vitamin E, bright golden clarity, and heart-friendly unsaturated fatty acids. Its mild, clean taste lets the authentic spices and vegetables in your recipes shine without leaving a heavy or oily aftertaste. Ideal for daily Indian tadka, shallow frying, curries, stir-fries, baking, and fresh salad dressings, AgaPureLife cold-pressed sunflower oil brings balanced wellness to every family meal. Every batch is FSSAI compliant and packed hygienically with zero chemical preservatives, helping you buy pure sunflower oil online across India.',
    whyBestHeading: 'Why Cold-Pressed Sunflower Oil is Best?',
    whyBestSubtitle:
      'Light texture, natural Vitamin E, and clean everyday flavor make unrefined sunflower oil a pantry favorite.',
    whyBestPoints: [
      {
        icon: 'sun',
        title: 'Naturally Rich in Vitamin E',
        description:
          'Gentle low-heat pressing preserves natural tocopherols and antioxidants that high-heat refining strips away.',
        tag: 'Natural Antioxidant Care',
      },
      {
        icon: 'sparkles',
        title: 'Light & Non-Greasy Feel',
        description:
          'Clean texture and mild flavor suit curries, stir-fries, baking, and fresh salad dressings without heaviness.',
        tag: 'Everyday Light Cooking',
      },
      {
        icon: 'heart',
        title: 'Balanced Unsaturated Fats',
        description:
          'Naturally free from trans fats and harsh chemical solvents, making it a smart upgrade from refined oils.',
        tag: 'Unrefined & Hexane-Free',
      },
      {
        icon: 'shield',
        title: 'No Synthetic Preservatives',
        description:
          'Pure, FSSAI-compliant extraction with zero artificial fragrances, zero bleaching agents, and zero TBHQ.',
        tag: 'Clean Label Assurance',
      },
    ],
  },
  {
    slug: 'cold-pressed-coconut-oil',
    value: 'Cold pressed Coconut Oil',
    label: 'Cold pressed Coconut Oil',
    badge: 'Single-Origin Farm Fresh',
    h1: 'Cold-Pressed Coconut Oil — 100% Pure Unrefined Virgin Coconut Oil for Cooking, Hair & Skin Care',
    h2: 'Cold pressed Coconut Oil',
    description:
      'Cold-extracted from fresh mature coconuts with zero refining, bleaching, or preservatives. Naturally aromatic virgin coconut oil rich in lauric acid and healthy MCTs.',
    seoTitle: 'Cold Pressed Coconut Oil Online | Agápure Life Virgin Coconut Oil',
    seoDescription:
      'Shop 100% pure cold-pressed virgin coconut oil from Agápure Life. Unrefined, wood-pressed aroma ideal for cooking, hair care, and skincare. Order via WhatsApp.',
    seoKeywords: [
      'cold pressed coconut oil',
      'virgin coconut oil online',
      'wood pressed coconut oil',
      'unrefined edible coconut oil',
      'pure coconut oil for cooking india',
      'agapure coconut oil',
    ],
    seoContentHeading: 'About Pure Cold-Pressed Virgin Coconut Oil',
    seoContentParagraph:
      'AgaPureLife cold-pressed coconut oil is unrefined virgin coconut oil extracted at low temperatures from fresh, mature coconuts with zero refining, bleaching, deodorizing, or synthetic fragrance. Traditional cold extraction preserves the natural coconut aroma, crisp clarity, lauric acid, and easily digestible medium-chain triglycerides (MCTs) valued in both modern nutrition and classical Indian kitchens. Pure wood-pressed coconut oil is remarkably versatile for daily use, bringing authentic coastal flavor to South Indian curries, chutneys, stir-fries, baking, and morning routines, while also serving as a gentle, chemical-free moisturizer for natural hair care and skin nourishment. Every batch follows FSSAI quality standards and is lab tested to confirm zero mineral oil or cheap blending. Shop pure cold-pressed virgin coconut oil online from AgaPureLife for farm-fresh purity every single day.',
    whyBestHeading: 'Why Cold-Pressed Coconut Oil is Best?',
    whyBestSubtitle:
      'Single-origin unrefined coconut oil delivers fresh tropical aroma for cooking, wellness, hair care, and skin nourishment.',
    whyBestPoints: [
      {
        icon: 'droplets',
        title: 'Rich in Lauric Acid & MCTs',
        description:
          'Cold extraction retains naturally occurring medium-chain triglycerides valued for easy digestion and clean energy.',
        tag: 'Wholesome Natural Fats',
      },
      {
        icon: 'sparkles',
        title: 'Kitchen, Hair & Skin Ready',
        description:
          'One pure jar works for curries, baking, oil pulling, scalp massage, and gentle chemical-free skin hydration.',
        tag: 'Multi-Purpose Purity',
      },
      {
        icon: 'leaf',
        title: 'Fresh Natural Coconut Aroma',
        description:
          'Zero bleaching or deodorizing preserves the crisp scent and true flavor of freshly harvested mature coconuts.',
        tag: 'Unrefined Virgin Grade',
      },
      {
        icon: 'shield',
        title: 'Zero Mineral Oil Blending',
        description:
          'Strictly checked against paraffin, artificial perfumes, and cheap oil mixes for safe family everyday use.',
        tag: 'Lab-Tested & FSSAI Safe',
      },
    ],
  },
  {
    slug: 'cold-pressed-sesame-oil',
    value: 'Cold pressed Sesame Oil',
    label: 'Cold pressed Sesame Oil',
    badge: 'Authentic Marachekku Gingelly',
    h1: 'Cold-Pressed Sesame Oil — Pure Wood-Churned Gingelly Oil (Nalla Ennai) for Traditional Recipes & Seasoning',
    h2: 'Cold pressed Sesame Oil',
    description:
      'Churned in traditional wood presses to lock in authentic sesame aroma, natural antioxidants, and rich flavor for daily cooking, pickles, tempering, and oil pulling.',
    seoTitle: 'Cold Pressed Sesame Oil (Gingelly Oil) | Agápure Life Wood-Pressed',
    seoDescription:
      'Buy 100% pure cold-pressed sesame oil (wood-pressed gingelly oil / nalla ennai) online from Agápure Life. Unrefined, chemical-free, and lab-tested purity.',
    seoKeywords: [
      'cold pressed sesame oil',
      'wood pressed gingelly oil',
      'marachekku nalla ennai',
      'pure black sesame oil online',
      'unrefined sesame cooking oil',
      'agapure sesame oil',
    ],
    seoContentHeading: 'About Traditional Cold-Pressed Sesame Oil (Gingelly Oil)',
    seoContentParagraph:
      "AgaPureLife cold-pressed sesame oil, traditionally known as gingelly oil or nalla ennai, is slowly wood-churned from clean sesame seeds inside authentic marachekku presses to keep extraction temperatures naturally low. Unlike harsh industrial refining that destroys flavor and delicate bioactives, wood pressing locks in sesame oil's warm nutty aroma, natural antioxidants like sesamol and sesamin, Vitamin E, and healthy unsaturated fats. Widely cherished in South Indian cooking and Ayurvedic wellness, pure cold-pressed sesame oil elevates everyday gravies, dosa podi, traditional pickles, spice tempering, and morning oil pulling (gandusha). Every batch is FSSAI compliant and strictly tested for zero adulteration, zero artificial colors, and zero chemical preservatives. Order authentic wood-pressed gingelly sesame oil online directly from AgaPureLife and enjoy rich heritage taste in every drop.",
    whyBestHeading: 'Why Cold-Pressed Sesame Oil is Best?',
    whyBestSubtitle:
      'Celebrated in South Indian kitchens and Ayurveda for deep aroma, natural antioxidants, and long-lasting freshness.',
    whyBestPoints: [
      {
        icon: 'leaf',
        title: 'Authentic Marachekku Press',
        description:
          'Slow wooden churning prevents overheating so classic nalla ennai flavor and delicate nutrients stay intact.',
        tag: 'Traditional Wood-Churned',
      },
      {
        icon: 'heart',
        title: 'Sesamol & Natural Vitamin E',
        description:
          'Packed with natural plant antioxidants that support wellness and help keep the oil naturally fresh longer.',
        tag: 'Rich Heritage Bioactives',
      },
      {
        icon: 'sparkles',
        title: 'Pickles, Podi & Oil Pulling',
        description:
          'Adds unmistakable richness to gravies, tempering, traditional pickles, and daily Ayurvedic gandusha routines.',
        tag: 'Culinary & Wellness Icon',
      },
      {
        icon: 'shield',
        title: 'Pure Unadulterated Batch',
        description:
          'Zero artificial color, zero palm oil mixing, and zero chemical preservatives with strict FSSAI quality control.',
        tag: 'Verified Single Origin',
      },
    ],
  },
  {
    slug: 'ghee',
    value: 'Ghee',
    label: 'Ghee',
    badge: 'Traditional Pure Dairy',
    h1: 'Pure Traditional Ghee — Rich, Aromatic Indian Cooking Ghee Crafted for Everyday Meals & Heritage Recipes',
    h2: 'Ghee',
    description:
      'Explore pure, aromatic ghee crafted for authentic South and North Indian cooking, sweets, tempering, and wholesome daily nutrition straight from trusted sources.',
    seoTitle: 'Pure Ghee Online | Agápure Life Traditional Indian Cow Ghee',
    seoDescription:
      'Order pure, aromatic traditional ghee online from Agápure Life. Wholesome, chemical-free ghee ideal for daily meals, tempering, and heritage recipes via WhatsApp.',
    seoKeywords: [
      'pure cow ghee',
      'pure ghee online india',
      'traditional indian ghee',
      'agapure ghee',
      'buy pure ghee online',
      'natural cooking ghee',
    ],
    seoContentHeading: 'About Pure Traditional Indian Ghee',
    seoContentParagraph:
      'AgaPureLife traditional ghee is crafted to deliver the rich golden color, granular texture, and unmistakable comforting aroma that define wholesome Indian cooking and heritage meals. Prepared carefully with zero artificial colors, zero synthetic flavors, and zero chemical preservatives, pure ghee naturally elevates everyday dal, steamed rice, hot rotis, festive sweets, temple offerings, and slow-cooked curries with deep nourishment and rich natural flavor. Valued for generations in Indian kitchens and Ayurvedic traditions, quality cooking ghee handles high-temperature tempering cleanly without turning bitter, making it ideal for daily family nutrition from children to elders. Every batch meets FSSAI compliance standards and is hygienically packed to safeguard freshness, purity, and authentic homemade taste from our facility to your kitchen. Order pure traditional ghee online at AgaPureLife.',
    whyBestHeading: 'Why Pure Ghee is Best?',
    whyBestSubtitle:
      'Timeless aroma, clean high-heat tempering, and wholesome everyday richness for Indian meals and festive dishes.',
    whyBestPoints: [
      {
        icon: 'sparkles',
        title: 'Rich Aroma & Golden Texture',
        description:
          'Traditional granular consistency and warm comforting aroma elevate dal, hot rice, rotis, and homemade sweets.',
        tag: 'Authentic Homemade Taste',
      },
      {
        icon: 'flame',
        title: 'Clean High-Heat Tempering',
        description:
          'Stands up cleanly to tadka, sauteing, and roasting while bringing deep traditional flavor to every dish.',
        tag: 'High Culinary Versatility',
      },
      {
        icon: 'heart',
        title: 'Wholesome Daily Nutrition',
        description:
          'A staple of classic Indian and Ayurvedic kitchens enjoyed by children, adults, and elders in everyday meals.',
        tag: 'Family Kitchen Essential',
      },
      {
        icon: 'shield',
        title: 'Zero Artificial Additives',
        description:
          'Hygienically packed and FSSAI compliant with zero synthetic colors, artificial essence, or harsh preservatives.',
        tag: 'Purity You Can Trust',
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}

export function getCategoryHref(categoryValue: string): string {
  if (!categoryValue || categoryValue.toLowerCase() === 'all') {
    return '/';
  }
  const found = CATEGORIES.find((c) => c.value.toLowerCase() === categoryValue.toLowerCase());
  return found ? `/category/${found.slug}` : '/';
}

export function productMatchesCategory(product: Product, categoryValue: string): boolean {
  if (!categoryValue || categoryValue.toLowerCase() === 'all') {
    return true;
  }
  return (
    product.category?.toLowerCase() === categoryValue.toLowerCase() ||
    product.name?.toLowerCase().includes(categoryValue.toLowerCase())
  );
}
