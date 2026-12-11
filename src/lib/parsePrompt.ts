import type { AudiencePref, OccasionKey, Scenario } from '../types';
import { OCCASIONS, OCCASION_ORDER } from './occasions';

const UNIT: Record<string, number> = { k: 1e3, thousand: 1e3, lakh: 1e5 };

export function parseBudget(text: string): number | null {
  const t = text.toLowerCase().replace(/(\d),(\d)/g, '$1$2');
  const patterns: RegExp[] = [
    /(?:₹|rs\.?|inr)\s*(\d+(?:\.\d+)?)\s*(k|thousand|lakh)?/,
    /(\d+(?:\.\d+)?)\s*(k|thousand|lakh)?\s*(?:₹|rs\b|rupees|inr|bucks)/,
    /(?:budget|under|below|within|upto|up to|max|around|about|only|have|spend)\s*(?:is|of|:)?\s*(?:₹|rs\.?)?\s*(\d+(?:\.\d+)?)\s*(k|thousand|lakh)?/,
    /(\d+(?:\.\d+)?)\s*(k|thousand|lakh)\b/,
  ];
  for (const re of patterns) {
    const m = t.match(re);
    if (!m) continue;
    const value = Math.round(parseFloat(m[1]) * (m[2] ? UNIT[m[2]] : 1));
    if (value >= 100) return value;
  }
  // Fallback: a bare number such as "... guy, 5000" (ignore year-like values).
  const bare = t.match(/(?:^|[\s,])(\d{3,6})(?=$|[\s,.!?])/);
  if (bare) {
    const value = parseInt(bare[1], 10);
    if (value >= 100 && !(value >= 1990 && value <= 2100)) return value;
  }
  return null;
}

export function parseOccasion(text: string): OccasionKey | null {
  const t = text.toLowerCase();
  for (const key of OCCASION_ORDER) {
    if (OCCASIONS[key].pattern.test(t)) return key;
  }
  return null;
}

export function parseAudience(text: string): AudiencePref {
  const t = text.toLowerCase();
  const female = /\b(women|woman|girl|girls|she|her|wife|girlfriend|sister|mom|mother|lady|ladies|female)\b/;
  const male = /\b(men|man|boy|boys|guy|guys|he|him|his|husband|boyfriend|brother|dad|father|male)\b/;
  const f = female.test(t);
  const m = male.test(t);
  if (f && !m) return 'women';
  if (m && !f) return 'men';
  return 'any';
}

export function parseScenario(text: string): Scenario {
  return {
    text,
    budget: parseBudget(text),
    occasion: parseOccasion(text),
    audience: parseAudience(text),
  };
}
