import { websiteCategories, websiteGoals, type WebsiteCategory, type WebsiteGoal } from "@/lib/website-search-options";

export type WebsiteExample = {
  title: string;
  description: string;
  image: string;
  href: string;
  category: WebsiteCategory;
  goals: WebsiteGoal[];
  live?: boolean;
  keywords: string[];
};

export type WebsiteSearchFilters = { category?: WebsiteCategory; goal?: WebsiteGoal };

const segmenter = new Intl.Segmenter("th", { granularity: "word" });
const stopWords = new Set(["รับ", "ทำ", "เว็บ", "เว็บไซต์", "เกี่ยวกับ", "สำหรับ", "อยาก", "ได้", "แบบ", "ของ", "ที่", "ร้าน", "งาน", "the", "for", "a", "website"]);

function normalize(value: string) {
  return value.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}\p{M}]+/gu, "");
}

function words(value: string) {
  return [...segmenter.segment(value.toLowerCase().normalize("NFC"))]
    .map(({ segment, isWordLike }) => isWordLike && segment.length >= 2 && !stopWords.has(segment) ? normalize(segment) : "")
    .filter(Boolean);
}

function oneEditApart(first: string, second: string) {
  if (Math.abs(first.length - second.length) > 1) return false;
  const [shorter, longer] = first.length <= second.length ? [first, second] : [second, first];
  let mismatch = 0;
  while (mismatch < shorter.length && shorter[mismatch] === longer[mismatch]) mismatch++;
  if (mismatch === shorter.length) return true;
  const remainder = shorter.slice(mismatch + 1);
  return longer.slice(mismatch + 1) === remainder ||
    (shorter.length < longer.length && longer.slice(mismatch + 1) === shorter.slice(mismatch)) ||
    (shorter.length === longer.length &&
      shorter[mismatch] === longer[mismatch + 1] &&
      shorter[mismatch + 1] === longer[mismatch] &&
      shorter.slice(mismatch + 2) === longer.slice(mismatch + 2));
}

const categoryTerms = (Object.keys(websiteCategories) as WebsiteCategory[]).flatMap(category => {
  const { label, terms } = websiteCategories[category];
  return [label, ...terms].map(term => ({ category, term: normalize(term) }));
}).sort((a, b) => b.term.length - a.term.length);

const goalTerms = (Object.keys(websiteGoals) as WebsiteGoal[]).flatMap(goal => {
  const { label, terms } = websiteGoals[goal];
  return [label, ...terms].map(term => ({ goal, term: normalize(term) }));
}).sort((a, b) => b.term.length - a.term.length);

export function searchWebsites(examples: WebsiteExample[], query: string, filters: WebsiteSearchFilters = {}) {
  const cleanQuery = query.toLowerCase().normalize("NFC")
    .replace(/^(?:อยากทำเว็บ(?:ไซต์)?|อยากได้เว็บ(?:ไซต์)?|รับทำเว็บ(?:ไซต์)?|ทำเว็บ(?:ไซต์)?|website for)\s*/u, "");
  const phrase = normalize(cleanQuery);
  const typedGoal = goalTerms.find(entry => phrase.includes(entry.term));
  const text = typedGoal ? phrase.replace(typedGoal.term, "") : phrase;
  const categoryByLabel = (Object.keys(websiteCategories) as WebsiteCategory[])
    .find(category => normalize(websiteCategories[category].label) === text);
  const exactCategory = categoryTerms.find(entry => entry.term === text);
  const relatedCategory = categoryTerms.find(entry => text.includes(entry.term));
  const pool = examples.filter(example =>
    (!filters.category || example.category === filters.category) &&
    (!filters.goal || example.goals.includes(filters.goal)) &&
    (!typedGoal || example.goals.includes(typedGoal.goal)) &&
    (!exactCategory || example.category === exactCategory.category),
  );

  if (!text || categoryByLabel) {
    return { matches: pool, kind: phrase || filters.category || filters.goal ? "exact" : "browse" } as const;
  }

  const terms = [...new Set(words(text))];
  const ranked = pool.map(example => {
    const fields = [example.title, ...example.keywords].map(normalize);
    const exact = fields.includes(text) ? 2 : fields.some(field => field.includes(text)) ? 1 : 0;
    const matchingTerms = terms.filter(term => fields.some(field => field.includes(term))).length;
    const typo = text.length >= 4 && [example.title, ...example.keywords].flatMap(value => [normalize(value), ...words(value)])
      .some(candidate => oneEditApart(text, candidate));
    return { example, exact, matchingTerms, typo };
  });

  const exact = ranked.filter(row => row.exact > 0)
    .sort((a, b) => b.exact - a.exact || Number(Boolean(b.example.live)) - Number(Boolean(a.example.live)));
  if (exact.length) return { matches: exact.map(row => row.example), kind: "exact" } as const;

  const nearby = ranked.filter(row =>
    (!relatedCategory || row.example.category === relatedCategory.category) &&
    (row.typo || (terms.length > 1 && row.matchingTerms >= Math.ceil(terms.length * 0.6))),
  ).sort((a, b) => b.matchingTerms - a.matchingTerms || Number(b.typo) - Number(a.typo));
  if (nearby.length) return { matches: nearby.map(row => row.example), kind: "similar" } as const;

  const categoryFallback = relatedCategory ?? categoryTerms.find(entry => text.length >= 4 && oneEditApart(text, entry.term));
  const matches = categoryFallback ? pool.filter(example => example.category === categoryFallback.category) : [];
  return { matches, kind: matches.length ? "similar" : "none" } as const;
}
