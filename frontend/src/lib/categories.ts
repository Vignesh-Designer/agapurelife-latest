import { Product } from './types';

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
