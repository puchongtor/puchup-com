import { findNiche } from "@/lib/corporate-demo/catalog";
import { corporateGroups, demoHref, flagshipSites } from "@/lib/corporate-demo/collection";
import { companyImage } from "@/lib/corporate-demo/demo";
import { liveShowroomItems, projectOneHref } from "@/lib/demos/showroom-catalog";
import { featuredPlusExamples } from "@/lib/project-one/plus-examples";
import { getDemoSeo } from "@/lib/project-one/seo";
import { realWorks, type RealWork } from "@/lib/works";
import type { WebsiteExample, WebsiteFormat } from "@/lib/website-search";

const workSearch: Record<string, [WebsiteFormat, ...string[]]> = {
  baandental: ["local", "คลินิก", "หมอฟัน", "ทำฟัน", "จัดฟัน", "dental clinic"],
  "parts-puchup": ["catalog", "โรงงาน", "ค้นหาสินค้า", "อะไหล่", "industrial parts"],
  advancepro: ["corporate", "โรงงาน", "อะไหล่", "เครื่องจักร", "B2B", "manufacturing"],
  amethez: ["catalog", "คริสตัล", "อัญมณี", "เว็บความรู้", "ขายออนไลน์", "crystal shop"],
  rabiangprai: ["local", "ที่พัก", "โรงแรม", "รีสอร์ท", "จองห้องพัก", "resort", "hotel"],
  "workout-puchup": ["content", "ฟิตเนส", "โฮมยิม", "กีฬา", "fitness", "gym"],
  promaeyudee: ["content", "ผู้สูงอายุ", "การดูแลพ่อแม่", "สุขภาพ", "senior care"],
  ganesora: ["content", "พระพิฆเนศ", "ความเชื่อ", "ศิลปะ", "วัฒนธรรม", "ganesha"],
};

const localSearch: Record<string, string[]> = {
  "/lynera-dental/": ["คลินิก", "หมอฟัน", "จัดฟัน", "นัดหมาย", "dental clinic"],
  "/vana-vale-khao-yai/": ["ที่พัก", "โรงแรม", "จองห้องพัก", "hotel", "resort"],
  "/tamarind-tide-pranburi/": ["ที่พัก", "โรงแรม", "โฮมสเตย์", "จองห้องพัก", "beach hotel"],
  "/stillform-pilates/": ["โยคะ", "ฟิตเนส", "ออกกำลังกาย", "ตารางคลาส", "จองคลาส", "pilates"],
  "/axle-bay-auto/": ["อู่ซ่อมรถ", "เบรก", "รถยนต์", "จองคิว", "garage", "car repair"],
};

function workExample(work: RealWork): WebsiteExample {
  const [format, ...aliases] = workSearch[work.id] ?? ["content"];
  return {
    title: work.name,
    description: work.nameTh,
    image: work.image,
    href: work.url,
    format,
    live: true,
    keywords: [work.nameTh, ...work.focus, ...aliases],
  };
}

export const homeWebsiteExamples: WebsiteExample[] = [
  ...realWorks.map(workExample),
  ...featuredPlusExamples.map(example => ({
    title: example.name,
    description: example.type,
    image: example.image,
    href: example.href,
    format: "local" as const,
    keywords: [example.type, ...(localSearch[example.href] ?? [])],
  })),
  ...liveShowroomItems().map(example => {
    const seo = getDemoSeo(example.slug);
    return {
      title: example.name,
      description: example.kind,
      image: example.img,
      href: projectOneHref(example.slug),
      format: "local" as const,
      keywords: [example.slug, example.kind, example.focus, ...(seo ? [seo.businessType, ...seo.keywords] : [])],
    };
  }),
  ...flagshipSites.flatMap((slug): WebsiteExample[] => {
    const niche = findNiche(slug);
    return niche ? [{
      title: niche.title,
      description: niche.offer,
      image: companyImage(slug),
      href: demoHref(slug),
      format: "corporate",
      keywords: [slug.replaceAll("-", " "), corporateGroups[niche.group - 1], niche.audience, ...niche.services],
    }] : [];
  }),
  {
    title: "AeroPulse",
    description: "ระบบช่วยเลือกรุ่นจักรยานและแนะนำสินค้าด้วยแชท",
    image: "/images/products/shopguide/aeropulse-finder.png",
    href: "/showcase/aeropulse/",
    format: "catalog",
    keywords: ["ร้านจักรยาน", "ขายของ", "ขายออนไลน์", "แคตตาล็อกสินค้า", "ค้นหาสินค้า", "แชทแนะนำสินค้า", "bike shop", "shopguide"],
  },
];
