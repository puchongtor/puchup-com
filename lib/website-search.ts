export const websiteFormats = {
  local: "เว็บหน้าร้าน",
  corporate: "เว็บบริษัท",
  catalog: "เว็บแคตตาล็อก",
  content: "เว็บบทความ",
} as const;

export type WebsiteFormat = keyof typeof websiteFormats;

export type WebsiteExample = {
  title: string;
  description: string;
  image: string;
  href: string;
  format: WebsiteFormat;
  live?: boolean;
  keywords: string[];
};

const segmenter = new Intl.Segmenter("th", { granularity: "word" });
const stopWords = new Set(["รับ", "ทำ", "เว็บ", "เว็บไซต์", "เกี่ยวกับ", "สำหรับ", "อยาก", "ได้", "แบบ", "ของ", "ที่", "the", "for", "a", "website"]);
const relatedTerms = [
  ["ร้านอาหาร", "ร้านกาแฟ", "คาเฟ่", "เมนู", "ร้านค้า", "หน้าร้าน"],
  ["คลินิก", "ทันตกรรม", "หมอฟัน", "สุขภาพ", "นัดหมาย", "จองคิว"],
  ["รีสอร์ท", "โฮมสเตย์", "ที่พัก", "โรงแรม", "จองห้องพัก"],
  ["ฟิตเนส", "ออกกำลังกาย", "โยคะ", "พิลาทิส", "จองคลาส"],
  ["รถเครน", "เครื่องจักร", "โรงงาน", "อุตสาหกรรม", "อะไหล่", "ขนย้าย"],
  ["ก่อสร้าง", "รับเหมา", "รับสร้างบ้าน", "รีโนเวต", "ต่อเติม", "งานระบบ"],
  ["ขายของ", "ขายออนไลน์", "สินค้า", "แคตตาล็อก", "แชทแนะนำสินค้า"],
  ["บทความ", "สื่อออนไลน์", "สารานุกรม", "คู่มือ", "เว็บความรู้"],
];

function normalize(value: string) {
  return value.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}\p{M}]+/gu, "");
}

function words(value: string) {
  return [...segmenter.segment(value.toLowerCase().normalize("NFC"))]
    .filter(({ isWordLike, segment }) => isWordLike && segment.length >= 2 && !stopWords.has(segment))
    .map(({ segment }) => segment);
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

export function searchWebsites(examples: WebsiteExample[], query: string) {
  const phrase = normalize(query);
  if (!phrase) return { matches: examples, kind: "browse" } as const;

  const terms = [...new Set(words(query))];
  const associations = relatedTerms.find(group => group.some(term => phrase.includes(normalize(term)))) ?? [];
  const results = examples.map(example => {
    const primary = [example.title, ...example.keywords, websiteFormats[example.format]];
    const indexed = primary.map(normalize);
    const exact = indexed.includes(phrase) ? 20 : indexed.some(field => field.includes(phrase)) ? 10 : 0;
    const partial = terms.filter(term => indexed.some(field => field.includes(term))).length;

    const candidates = [...new Set(primary.flatMap(words))];
    const typo = terms.filter(term => term.length >= 4 && candidates.some(word => oneEditApart(term, word))).length;
    const related = associations.filter(term => indexed.some(field => field.includes(normalize(term)))).length;
    return { example, exact, similar: partial * 6 + typo * 3 + related };
  });
  const exact = results.filter(result => result.exact > 0)
    .sort((a, b) => b.exact - a.exact || Number(Boolean(b.example.live)) - Number(Boolean(a.example.live)) || b.similar - a.similar);
  if (exact.length) return { matches: exact.map(result => result.example), kind: "exact" } as const;

  const similar = results.filter(result => result.similar > 0).sort((a, b) => b.similar - a.similar);
  return similar.length
    ? { matches: similar.map(result => result.example), kind: "similar" } as const
    : { matches: examples.slice(0, 6), kind: "suggested" } as const;
}
