import type { OccasionKey, Slot } from '../types';

export interface OccasionConfig {
  label: string;
  pattern: RegExp;
  slots: Slot[];
}

const s = (key: string, label: string, category: Slot['category'], share: number): Slot => ({
  key,
  label,
  category,
  share,
});

/** Order matters: the first pattern that matches the prompt wins. */
export const OCCASIONS: Record<OccasionKey, OccasionConfig> = {
  gift: {
    label: 'Gift',
    pattern: /\b(gift|gifts|present|surprise)\b/,
    slots: [
      s('main', 'Main gift', 'electronics', 0.4),
      s('acc', 'Something personal', 'accessories', 0.3),
      s('extra', 'Small extra', 'home', 0.3),
    ],
  },
  wedding: {
    label: 'Wedding',
    pattern: /\b(wedding|marriage|shaadi|engagement|reception|sangeet|mehendi|haldi)\b/,
    slots: [
      s('outfit', 'Outfit', 'clothing', 0.45),
      s('shoes', 'Footwear', 'footwear', 0.2),
      s('acc', 'Accessories', 'accessories', 0.15),
      s('groom', 'Grooming', 'beauty', 0.12),
      s('bag', 'Bag', 'bags', 0.08),
    ],
  },
  party: {
    label: 'Party',
    pattern: /\b(party|parties|club|clubbing|night out|get[- ]?together|birthday|bash|farewell|freshers)\b/,
    slots: [
      s('outfit', 'Outfit', 'clothing', 0.38),
      s('shoes', 'Footwear', 'footwear', 0.22),
      s('acc', 'Accessories', 'accessories', 0.14),
      s('scent', 'Fragrance & grooming', 'beauty', 0.14),
      s('bag', 'Bag', 'bags', 0.12),
    ],
  },
  date: {
    label: 'Date night',
    pattern: /\b(date|dinner|anniversary|romantic|candle ?light)\b/,
    slots: [
      s('outfit', 'Outfit', 'clothing', 0.4),
      s('shoes', 'Footwear', 'footwear', 0.22),
      s('acc', 'Accessories', 'accessories', 0.15),
      s('scent', 'Fragrance', 'beauty', 0.15),
      s('bag', 'Bag', 'bags', 0.08),
    ],
  },
  office: {
    label: 'Office / interview',
    pattern: /\b(office|interview|work|meeting|formal|job|corporate|presentation)\b/,
    slots: [
      s('outfit', 'Outfit', 'clothing', 0.42),
      s('shoes', 'Footwear', 'footwear', 0.25),
      s('acc', 'Watch & belt', 'accessories', 0.15),
      s('bag', 'Bag', 'bags', 0.18),
    ],
  },
  college: {
    label: 'College',
    pattern: /\b(college|campus|class|classes|university|hostel|semester|first day)\b/,
    slots: [
      s('outfit', 'Outfit', 'clothing', 0.32),
      s('shoes', 'Footwear', 'footwear', 0.25),
      s('bag', 'Bag', 'bags', 0.25),
      s('tech', 'Gadget', 'electronics', 0.18),
    ],
  },
  trek: {
    label: 'Trip / trek',
    pattern: /\b(trek|trekking|trip|hike|hiking|camping|travel|vacation|holiday|adventure|road ?trip)\b/,
    slots: [
      s('outfit', 'Clothing', 'clothing', 0.25),
      s('shoes', 'Footwear', 'footwear', 0.3),
      s('bag', 'Bag', 'bags', 0.22),
      s('tech', 'Gear', 'electronics', 0.13),
      s('care', 'Sun care', 'beauty', 0.1),
    ],
  },
  gym: {
    label: 'Gym / fitness',
    pattern: /\b(gym|workout|fitness|yoga|running|training|exercise|marathon)\b/,
    slots: [
      s('outfit', 'Workout wear', 'clothing', 0.25),
      s('shoes', 'Shoes', 'footwear', 0.3),
      s('gear', 'Gear', 'sports', 0.15),
      s('tech', 'Tracker / audio', 'electronics', 0.2),
      s('bag', 'Gym bag', 'bags', 0.1),
    ],
  },
  festival: {
    label: 'Festival',
    pattern: /\b(diwali|deepavali|pongal|festival|puja|pooja|eid|navratri|onam|holi|christmas)\b/,
    slots: [
      s('outfit', 'Festive outfit', 'clothing', 0.5),
      s('shoes', 'Footwear', 'footwear', 0.2),
      s('acc', 'Jewellery', 'accessories', 0.15),
      s('decor', 'Home decor', 'home', 0.15),
    ],
  },
  home: {
    label: 'Home & decor',
    pattern: /\b(housewarming|house warming|home|decorate|decor|room|apartment|flat)\b/,
    slots: [
      s('d1', 'Lighting', 'home', 0.4),
      s('d2', 'Decor', 'home', 0.3),
      s('d3', 'Finishing touch', 'home', 0.3),
    ],
  },
};

export const OCCASION_ORDER = Object.keys(OCCASIONS) as OccasionKey[];
