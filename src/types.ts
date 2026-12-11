export type Category =
  | 'clothing'
  | 'footwear'
  | 'accessories'
  | 'beauty'
  | 'bags'
  | 'electronics'
  | 'home'
  | 'sports';

export type Audience = 'men' | 'women' | 'unisex';
export type AudiencePref = 'men' | 'women' | 'any';

export type OccasionKey =
  | 'party'
  | 'wedding'
  | 'date'
  | 'office'
  | 'college'
  | 'trek'
  | 'gym'
  | 'festival'
  | 'gift'
  | 'home';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  audience: Audience;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  emoji: string;
  tint: string;
  tags: OccasionKey[];
  /** Optional real image URL. If set, it replaces the emoji tile. */
  image?: string;
}

export interface Scenario {
  text: string;
  budget: number | null;
  occasion: OccasionKey | null;
  audience: AudiencePref;
}

export interface Slot {
  key: string;
  label: string;
  category: Category;
  /** Fraction of the total budget this slot may use. */
  share: number;
}

export interface BundleLine {
  slot: Slot;
  allotted: number;
  /** Candidates for this slot, best match first. */
  options: Product[];
  pickId: string | null;
}

export interface Bundle {
  budget: number;
  occasion: OccasionKey;
  audience: AudiencePref;
  lines: BundleLine[];
  extras: Product[];
}
