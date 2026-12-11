import type { Audience, Category, OccasionKey, Product } from '../types';

let n = 0;

const IMAGES = {
  clothing: '/images/clothing.jpg',
  fashion: '/images/fashion.jpg',
  dress: '/images/dress.jpg',
  shirt: '/images/fashion.jpg',
  kurta: '/images/fashion.jpg',
  saree: '/images/saree.jpg',
  jacket: '/images/jacket.jpg',
  jeans: '/images/jeans.jpg',
  footwear: '/images/footwear.jpg',
  heels: '/images/footwear.jpg',
  watch: '/images/watch.jpg',
  sunglasses: '/images/fashion.jpg',
  jewellery: '/images/beauty.jpg',
  beauty: '/images/beauty.jpg',
  lipstick: '/images/beauty.jpg',
  perfume: '/images/perfume.jpg',
  perfume2: '/images/perfume2.jpg',
  bag: '/images/bag.jpg',
  backpack: '/images/bag.jpg',
  electronics: '/images/electronics.jpg',
  earbuds: '/images/electronics.jpg',
  speaker: '/images/electronics.jpg',
  camera: '/images/electronics.jpg',
  mouse: '/images/electronics.jpg',
  sports: '/images/sports.jpg',
  bottle: '/images/sports.jpg',
  yoga: '/images/sports.jpg',
  home: '/images/home.jpg',
  candle: '/images/home-decor.jpg',
  lamp: '/images/home-decor.jpg',
  cushion: '/images/home-decor.jpg',
  dinner: '/images/home.jpg',
};

const imageFor = (name: string, category: Category): string => {
  const s = name.toLowerCase();
  const hash = [...name].reduce((total, char) => total + char.charCodeAt(0), 0);
  const variant = (count: number) => hash % count;

  if (/(dress|skirt|kurti)/.test(s)) {
    const dresses = [IMAGES.dress, '/images/dress2.jpg', '/images/dress3.jpg'];
    return dresses[variant(dresses.length)];
  }
  if (/shirt|tee|kurta|hoodie|saree|blazer|jeans|leggings|trouser|shorts|bra/.test(s)) {
    if (/kurta/.test(s)) return [IMAGES.kurta, '/images/kurta2.jpg', IMAGES.saree][variant(3)];
    if (/saree/.test(s)) return IMAGES.saree;
    if (/shirt/.test(s)) return [IMAGES.shirt, '/images/fashion.jpg', IMAGES.clothing][variant(3)];
    if (/tee/.test(s)) return [IMAGES.fashion, IMAGES.clothing, IMAGES.shirt][variant(3)];
    if (/jacket|blazer|hoodie/.test(s)) return [IMAGES.jacket, '/images/jacket2.jpg', IMAGES.clothing][variant(3)];
    if (/jeans|trouser/.test(s)) return [IMAGES.jeans, '/images/jeans2.jpg', IMAGES.clothing][variant(3)];
  }
  if (/sneaker|shoe|loafer|heel|flat|sandal|jutti|mojari|slip-on/.test(s)) {
    const footwear = [IMAGES.footwear, '/images/shoe2.jpg', '/images/shoe3.jpg'];
    return footwear[variant(footwear.length)];
  }
  if (/watch/.test(s)) return [IMAGES.watch, '/images/watch2.jpg'][variant(2)];
  if (/sunglass/.test(s)) return IMAGES.sunglasses;
  if (/earring|jhumka|bracelet|pendant|jewell/.test(s)) return ['/images/jewellery2.jpg', '/images/jewellery3.jpg', IMAGES.jewellery][variant(3)];
  if (/lipstick|makeup/.test(s)) return ['/images/lipstick2.jpg', '/images/makeup2.jpg', IMAGES.beauty][variant(3)];
  if (/perfume|body mist|parfum/.test(s)) return [IMAGES.perfume, IMAGES.perfume2, IMAGES.beauty][variant(3)];
  if (/sunscreen|grooming|beard|mists|mist/.test(s)) return [IMAGES.beauty, '/images/beauty2.jpg', '/images/makeup2.jpg'][variant(3)];
  if (/backpack|rucksack|daypack/.test(s)) return [IMAGES.backpack, '/images/bag2.jpg', '/images/bag3.jpg'][variant(3)];
  if (/bag|pouch|clutch|tote|sleeve|messenger|duffel|sling/.test(s)) return [IMAGES.bag, '/images/bag2.jpg', '/images/bag3.jpg'][variant(3)];
  if (/earbud|earphone/.test(s)) return ['/images/earbuds2.jpg', IMAGES.electronics][variant(2)];
  if (/speaker/.test(s)) return ['/images/speaker2.jpg', IMAGES.electronics][variant(2)];
  if (/camera/.test(s)) return ['/images/camera2.jpg', IMAGES.electronics][variant(2)];
  if (/mouse/.test(s)) return [IMAGES.electronics, '/images/camera2.jpg'][variant(2)];
  if (/bottle/.test(s)) return [IMAGES.bottle, '/images/fitness2.jpg', IMAGES.sports][variant(3)];
  if (/yoga mat/.test(s)) return ['/images/fitness2.jpg', IMAGES.sports, IMAGES.yoga][variant(3)];
  if (/candle/.test(s)) return ['/images/candle2.jpg', IMAGES.candle, IMAGES.home][variant(3)];
  if (/lamp|lights/.test(s)) return ['/images/lamp2.jpg', IMAGES.lamp, IMAGES.home][variant(3)];
  if (/cushion/.test(s)) return ['/images/home2.jpg', IMAGES.cushion, IMAGES.home][variant(3)];
  if (/dinner|ceramic/.test(s)) return IMAGES.dinner;
  if (category === 'electronics') return IMAGES.electronics;
  if (category === 'sports') return IMAGES.sports;
  if (category === 'home') return IMAGES.home;
  if (category === 'beauty') return IMAGES.beauty;
  if (category === 'bags') return IMAGES.bag;
  if (category === 'clothing') return IMAGES.clothing;
  if (category === 'footwear') return IMAGES.footwear;
  return IMAGES.jewellery;
};

const p = (
  name: string,
  brand: string,
  category: Category,
  audience: Audience,
  price: number,
  mrp: number,
  rating: number,
  reviews: number,
  emoji: string,
  tint: string,
  tags: OccasionKey[]
): Product => ({
  id: `p${++n}`,
  name,
  brand,
  category,
  audience,
  price,
  mrp,
  rating,
  reviews,
  emoji,
  tint,
  tags,
  image: imageFor(name, category),
});

/**
 * Mock catalogue. Replace with an API call (e.g. GET /api/products) when the
 * backend is ready — keep the Product shape from ../types.
 */
export const products: Product[] = [
  // Clothing – men
  p('Satin Party Shirt', 'Urbanweave', 'clothing', 'men', 1199, 2299, 4.3, 2140, '👔', '#E4E7FF', ['party', 'date']),
  p('Embroidered Kurta Set', 'Noor & Co', 'clothing', 'men', 2499, 4999, 4.5, 3120, '🥻', '#FFE9C7', ['wedding', 'festival', 'party']),
  p('Formal Cotton Shirt', 'Kora', 'clothing', 'men', 899, 1799, 4.2, 5210, '👔', '#DDF3EA', ['office', 'college']),
  p('Oversized Graphic Tee', 'Streetloom', 'clothing', 'men', 499, 999, 4.1, 8840, '👕', '#FFE0E6', ['college']),
  p('Quick-dry Tech Tee', 'Stridewell', 'clothing', 'men', 599, 1199, 4.4, 4310, '👕', '#D9F1FF', ['gym', 'trek']),
  p('Bomber Jacket', 'Urbanweave', 'clothing', 'men', 1999, 3999, 4.3, 1760, '🧥', '#E8E1FF', ['party', 'date', 'college']),
  p('Slim Fit Chinos', 'Kora', 'clothing', 'men', 1099, 2199, 4.2, 3900, '👖', '#F3EBD8', ['office', 'college', 'date']),
  p('Dark Wash Denim', 'Streetloom', 'clothing', 'men', 1399, 2799, 4.4, 6120, '👖', '#D6E4FF', ['party', 'college', 'date']),
  p('Linen Blend Blazer', 'Kora', 'clothing', 'men', 2799, 5599, 4.4, 980, '🧥', '#E3E8EF', ['office', 'wedding']),
  // Clothing – women
  p('Sequin Party Dress', 'Lumière', 'clothing', 'women', 1799, 3999, 4.2, 2650, '👗', '#FFD9F0', ['party', 'date']),
  p('Anarkali Kurta Set', 'Noor & Co', 'clothing', 'women', 1999, 4499, 4.6, 4870, '🥻', '#FFE3B8', ['wedding', 'festival', 'party']),
  p('Floral Midi Dress', 'Lumière', 'clothing', 'women', 1299, 2599, 4.3, 3480, '👗', '#FFDDE5', ['date', 'college']),
  p('Co-ord Blazer Set', 'Aria', 'clothing', 'women', 2299, 4599, 4.3, 1220, '🧥', '#E0E7FF', ['office', 'party']),
  p('High-rise Mom Jeans', 'Streetloom', 'clothing', 'women', 1199, 2399, 4.4, 7230, '👖', '#D6E4FF', ['college', 'party']),
  p('Printed Cotton Kurti', 'Aria', 'clothing', 'women', 599, 1299, 4.2, 9120, '👚', '#DDF3EA', ['college', 'office', 'festival']),
  p('Sports Leggings', 'Stridewell', 'clothing', 'women', 699, 1399, 4.4, 5600, '🩳', '#D9F1FF', ['gym', 'trek']),
  p('Kanchi Silk Saree', 'Noor & Co', 'clothing', 'women', 3999, 8999, 4.7, 2310, '🥻', '#FFD9A8', ['wedding', 'festival']),
  // Clothing – unisex
  p('Fleece Hoodie', 'Streetloom', 'clothing', 'unisex', 999, 1999, 4.4, 10400, '🧥', '#E5E7EB', ['college', 'trek']),
  // Footwear
  p('Classic White Sneakers', 'Stridewell', 'footwear', 'unisex', 1499, 2999, 4.4, 12800, '👟', '#EEF2FF', ['party', 'college', 'date']),
  p('Leather Loafers', 'Kora', 'footwear', 'men', 1799, 3499, 4.3, 2750, '👞', '#F1E4D3', ['office', 'wedding', 'party']),
  p('Block Heels', 'Lumière', 'footwear', 'women', 1399, 2799, 4.2, 3340, '👠', '#FFD6E7', ['party', 'wedding', 'date', 'office']),
  p('Kolhapuri Flats', 'Noor & Co', 'footwear', 'women', 699, 1499, 4.3, 4620, '🥿', '#FFE9C7', ['festival', 'college', 'wedding']),
  p('Cushioned Running Shoes', 'Stridewell', 'footwear', 'unisex', 2299, 4499, 4.5, 9020, '👟', '#D9F1FF', ['gym']),
  p('Grip Trekking Shoes', 'Ridgeline', 'footwear', 'unisex', 2999, 5999, 4.5, 3180, '🥾', '#E3EFD6', ['trek']),
  p('Mojari Juttis', 'Noor & Co', 'footwear', 'men', 999, 1999, 4.2, 1980, '👞', '#FFE3B8', ['wedding', 'festival']),
  p('Slider Sandals', 'Stridewell', 'footwear', 'unisex', 399, 799, 4.0, 15200, '🩴', '#E5E7EB', ['gym', 'college']),
  // Accessories
  p('Minimal Analog Watch', 'Tickwell', 'accessories', 'unisex', 1599, 3199, 4.3, 4210, '⌚', '#E8E1FF', ['party', 'office', 'date', 'gift']),
  p('Polarised Sunglasses', 'Glarely', 'accessories', 'unisex', 799, 1999, 4.1, 6730, '🕶️', '#FFF1B8', ['party', 'trek', 'date']),
  p('Smart Fitness Band', 'Pulsio', 'accessories', 'unisex', 1999, 3999, 4.2, 18200, '⌚', '#D9F1FF', ['gym', 'trek', 'gift']),
  p('Leather Belt', 'Kora', 'accessories', 'men', 499, 999, 4.2, 3850, '🪢', '#F1E4D3', ['office', 'party', 'wedding']),
  p('Oxidised Jhumkas', 'Noor & Co', 'accessories', 'women', 399, 899, 4.4, 5120, '💎', '#FFE3B8', ['festival', 'wedding', 'party']),
  p('Statement Earrings', 'Lumière', 'accessories', 'women', 449, 999, 4.1, 2290, '💎', '#FFD6E7', ['party', 'date']),
  p('Charm Bracelet Set', 'Lumière', 'accessories', 'women', 349, 799, 4.2, 1760, '📿', '#FFE0E6', ['party', 'date', 'gift']),
  p('Sun Cap', 'Ridgeline', 'accessories', 'unisex', 349, 699, 4.0, 2430, '🧢', '#E3EFD6', ['trek', 'gym']),
  // Beauty
  p('Woody Eau de Parfum 50ml', 'Scentry', 'beauty', 'men', 999, 1999, 4.3, 4120, '🧴', '#E4E7FF', ['party', 'date', 'gift']),
  p('Floral Perfume 50ml', 'Scentry', 'beauty', 'women', 899, 1799, 4.3, 3640, '🌸', '#FFD9F0', ['party', 'date', 'gift']),
  p('Matte Lipstick Trio', 'Glowlab', 'beauty', 'women', 499, 999, 4.2, 6850, '💄', '#FFD6E0', ['party', 'date', 'wedding']),
  p('Beard Grooming Kit', 'Kora', 'beauty', 'men', 599, 1199, 4.3, 2870, '🧔', '#F1E4D3', ['party', 'wedding', 'date']),
  p('Sunscreen SPF 50', 'Glowlab', 'beauty', 'unisex', 399, 699, 4.4, 9210, '🧴', '#FFF1B8', ['trek', 'college']),
  p('Compact Makeup Kit', 'Glowlab', 'beauty', 'women', 799, 1599, 4.1, 3320, '💋', '#FFE0E6', ['party', 'wedding']),
  // Bags
  p('Mini Sling Bag', 'Aria', 'bags', 'women', 699, 1499, 4.2, 2980, '👛', '#FFD9F0', ['party', 'date']),
  p('Laptop Backpack 25L', 'Packwise', 'bags', 'unisex', 1299, 2599, 4.4, 14300, '🎒', '#DDE5F2', ['college', 'office']),
  p('Trekking Rucksack 40L', 'Ridgeline', 'bags', 'unisex', 2499, 4999, 4.5, 3920, '🎒', '#E3EFD6', ['trek']),
  p('Beaded Clutch', 'Noor & Co', 'bags', 'women', 599, 1199, 4.2, 1540, '👝', '#FFE3B8', ['wedding', 'party', 'festival']),
  p('Crossbody Sling', 'Packwise', 'bags', 'men', 799, 1599, 4.1, 2760, '👜', '#E5E7EB', ['party', 'college', 'date']),
  p('Gym Duffel', 'Stridewell', 'bags', 'unisex', 899, 1799, 4.3, 4180, '👜', '#D9F1FF', ['gym']),
  p('Structured Office Tote', 'Aria', 'bags', 'women', 1499, 2999, 4.3, 1830, '👜', '#E0E7FF', ['office']),
  p('Leather Messenger', 'Kora', 'bags', 'men', 1699, 3399, 4.3, 1420, '💼', '#F1E4D3', ['office']),
  // Electronics
  p('Bluetooth Earbuds', 'Boomio', 'electronics', 'unisex', 1299, 2999, 4.2, 38200, '🎧', '#E8E1FF', ['college', 'gym', 'gift']),
  p('Portable Party Speaker', 'Boomio', 'electronics', 'unisex', 1799, 3499, 4.3, 12600, '🔊', '#FFE0E6', ['party', 'trek', 'gift']),
  p('10000mAh Power Bank', 'Voltix', 'electronics', 'unisex', 999, 1799, 4.3, 22100, '🔋', '#FFF1B8', ['trek', 'college']),
  p('Instant Photo Camera', 'Snapo', 'electronics', 'unisex', 4499, 6999, 4.1, 2210, '📷', '#D9F1FF', ['gift', 'party']),
  p('Wireless Mouse', 'Voltix', 'electronics', 'unisex', 599, 1299, 4.2, 9300, '🖱️', '#E5E7EB', ['college', 'office']),
  p('Neckband Earphones', 'Boomio', 'electronics', 'unisex', 899, 1799, 4.1, 17800, '🎧', '#D9F1FF', ['gym']),
  // Sports
  p('Anti-slip Yoga Mat', 'Stridewell', 'sports', 'unisex', 599, 1299, 4.3, 6900, '🧘', '#DDF3EA', ['gym']),
  p('Resistance Bands Set', 'Stridewell', 'sports', 'unisex', 449, 999, 4.2, 5420, '💪', '#FFE0E6', ['gym']),
  p('Insulated Bottle 1L', 'Ridgeline', 'sports', 'unisex', 349, 699, 4.4, 12100, '🧴', '#D9F1FF', ['gym', 'trek', 'college']),

  // Budget-friendly additions
  p('Skater Dress', 'Aria', 'clothing', 'women', 799, 1599, 4.1, 5230, '👗', '#FFDDE5', ['party', 'date', 'college']),
  p('Satin Slip Skirt', 'Lumière', 'clothing', 'women', 699, 1399, 4.2, 2870, '👗', '#FFD9F0', ['party', 'date']),
  p('Pencil Skirt', 'Aria', 'clothing', 'women', 699, 1399, 4.1, 1980, '👗', '#E0E7FF', ['office']),
  p('Printed Resort Shirt', 'Urbanweave', 'clothing', 'men', 699, 1399, 4.2, 4410, '👔', '#E4E7FF', ['party', 'date', 'college']),
  p('Formal Trousers', 'Kora', 'clothing', 'men', 799, 1599, 4.2, 6320, '👖', '#E3E8EF', ['office']),
  p('Quick-dry Shorts', 'Stridewell', 'clothing', 'unisex', 499, 999, 4.2, 5170, '🩳', '#D9F1FF', ['trek', 'gym']),
  p('Gym Shorts', 'Stridewell', 'clothing', 'men', 449, 899, 4.2, 6140, '🩳', '#D9F1FF', ['gym']),
  p('Sports Bra', 'Stridewell', 'clothing', 'women', 499, 999, 4.3, 7210, '🩱', '#FFE0E6', ['gym']),
  p('Strappy Flat Sandals', 'Lumière', 'footwear', 'women', 599, 1199, 4.1, 3260, '👡', '#FFD6E7', ['party', 'date', 'wedding', 'festival']),
  p('Canvas Sneakers', 'Stridewell', 'footwear', 'unisex', 799, 1599, 4.2, 14100, '👟', '#EEF2FF', ['party', 'college', 'date']),
  p('Casual Slip-ons', 'Kora', 'footwear', 'men', 899, 1799, 4.1, 2890, '👞', '#F1E4D3', ['party', 'college', 'office']),
  p('Formal Lace-ups', 'Kora', 'footwear', 'men', 999, 1999, 4.2, 3720, '👞', '#F1E4D3', ['office', 'wedding']),
  p('Ballet Flats', 'Aria', 'footwear', 'women', 599, 1199, 4.2, 4410, '🥿', '#FFE0E6', ['office', 'college', 'date']),
  p('Trail Walking Shoes', 'Ridgeline', 'footwear', 'unisex', 1599, 3199, 4.3, 5640, '🥾', '#E3EFD6', ['trek', 'gym']),
  p('Metal Link Bracelet', 'Tickwell', 'accessories', 'men', 349, 799, 4.1, 1650, '📿', '#E5E7EB', ['party', 'date']),
  p('Chain Pendant', 'Tickwell', 'accessories', 'men', 399, 899, 4.1, 1320, '📿', '#E8E1FF', ['party', 'date', 'wedding']),
  p('Body Mist', 'Scentry', 'beauty', 'unisex', 299, 599, 4.1, 8800, '🌬️', '#E4E7FF', ['party', 'date', 'wedding', 'gift']),
  p('Faux Leather Mini Bag', 'Aria', 'bags', 'women', 499, 999, 4.1, 3120, '👛', '#FFD9F0', ['party', 'date']),
  p('Mini Pouch Sling', 'Packwise', 'bags', 'men', 499, 999, 4.0, 2140, '👜', '#E5E7EB', ['party', 'date', 'college']),
  p('Daypack 20L', 'Ridgeline', 'bags', 'unisex', 899, 1799, 4.3, 6120, '🎒', '#E3EFD6', ['trek', 'college']),
  p('Slim Laptop Sleeve Bag', 'Packwise', 'bags', 'unisex', 699, 1399, 4.1, 5320, '💼', '#DDE5F2', ['office', 'college']),
  p('Basic Gym Tote', 'Stridewell', 'bags', 'unisex', 599, 1199, 4.1, 2870, '👜', '#D9F1FF', ['gym']),
  p('Trail Headlamp', 'Voltix', 'electronics', 'unisex', 399, 899, 4.2, 4210, '🔦', '#FFF1B8', ['trek']),
  p('Wired Earphones', 'Boomio', 'electronics', 'unisex', 299, 599, 4.0, 29100, '🎧', '#E8E1FF', ['college', 'gym']),
  // Home
  p('Scented Candle Set', 'Hearthly', 'home', 'unisex', 499, 999, 4.3, 3100, '🕯️', '#FFF1B8', ['home', 'gift', 'date', 'festival']),
  p('LED Fairy Lights 10m', 'Hearthly', 'home', 'unisex', 299, 699, 4.2, 25300, '✨', '#FFE9C7', ['home', 'party', 'festival']),
  p('Cushion Cover Pack of 5', 'Hearthly', 'home', 'unisex', 399, 899, 4.1, 8700, '🛋️', '#DDF3EA', ['home']),
  p('Wooden Table Lamp', 'Hearthly', 'home', 'unisex', 899, 1799, 4.3, 2410, '💡', '#F1E4D3', ['home', 'gift']),
  p('Brass Diya Set', 'Noor & Co', 'home', 'unisex', 349, 799, 4.5, 4350, '🪔', '#FFE3B8', ['festival', 'home', 'gift']),
  p('Framed Photo Collage', 'Hearthly', 'home', 'unisex', 349, 699, 4.2, 1990, '🖼️', '#E4E7FF', ['gift', 'home']),
  p('Ceramic Dinner Set', 'Hearthly', 'home', 'unisex', 1999, 3999, 4.4, 1760, '🍽️', '#E8F0F8', ['home', 'gift']),
];

export const CATEGORY_LABELS: Record<Category, string> = {
  clothing: 'Clothing',
  footwear: 'Footwear',
  accessories: 'Accessories',
  beauty: 'Beauty',
  bags: 'Bags',
  electronics: 'Electronics',
  home: 'Home',
  sports: 'Sports',
};
