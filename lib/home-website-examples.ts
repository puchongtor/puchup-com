import { findNiche } from "@/lib/corporate-demo/catalog";
import { demoHref, flagshipSites } from "@/lib/corporate-demo/collection";
import { companyImage } from "@/lib/corporate-demo/demo";
import { liveShowroomItems, projectOneHref } from "@/lib/demos/showroom-catalog";
import { featuredPlusExamples } from "@/lib/project-one/plus-examples";
import { getDemoSeo } from "@/lib/project-one/seo";
import { realWorks } from "@/lib/works";
import type { WebsiteExample } from "@/lib/website-search";
import type { WebsiteCategory, WebsiteGoal } from "@/lib/website-search-options";

type Profile = readonly [category: WebsiteCategory, goals: WebsiteGoal[], keywords: string[]];

// Live annotations come from the public site features. Demo annotations come from
// the rendered CTAs, menus and forms, rather than the category or package alone.
const liveProfiles: Record<string, Profile> = {
  baandental: ["health", ["appointment"], ["คลินิกทันตกรรม", "คลินิกทำฟัน", "หมอฟัน", "จัดฟัน", "จัดฟันใส", "ขูดหินปูน", "สาธุประดิษฐ์", "พระราม 3", "dental clinic"]],
  "parts-puchup": ["industrial", ["select", "knowledge"], ["อะไหล่อุตสาหกรรม", "อะไหล่โรงงาน", "เทียบอะไหล่", "ตลับลูกปืน", "ซีล", "โอริง", "นิวเมติก", "ไฮดรอลิก", "เครื่องมือช่าง", "industrial parts"]],
  advancepro: ["industrial", ["select", "quote", "portfolio", "knowledge"], ["เครื่องจักรอุตสาหกรรม", "เครื่องซ่อมบำรุง", "อะไหล่โรงงาน", "แคตตาล็อกแบรนด์", "เครื่องติดฉลาก", "เครื่องพ่นน้ำแข็งแห้ง", "สายพาน", "ฟิล์มหด", "ขอใบเสนอราคาอะไหล่", "B2B"]],
  amethez: ["retail", ["select", "knowledge"], ["หินคริสตัล", "แร่", "อัญมณี", "หินมงคล", "อเมทิสต์", "ลาพิสลาซูลี", "หินตามวันเกิด", "เลือกหินตามราศี", "คลังภาพหิน", "gemstones"]],
  rabiangprai: ["stay", ["room", "portfolio"], ["รีสอร์ทนครนายก", "ที่พักนครนายก", "บ้านพัก", "ห้องพัก", "ลานกางเต็นท์", "ลานกางเต้นท์", "จัดสัมมนา", "กิจกรรมกลางแจ้ง", "resort"]],
  "workout-puchup": ["fitness", ["select", "knowledge"], ["ฟิตเนส", "อุปกรณ์ออกกำลังกาย", "อุปกรณ์ฟิตเนส", "โฮมยิม", "ดัมเบล", "ยางยืด", "เสื่อออกกำลังกาย", "เวทเทรนนิ่ง", "home gym"]],
  promaeyudee: ["health", ["select", "knowledge"], ["ดูแลผู้สูงอายุ", "ดูแลพ่อแม่", "จัดบ้านผู้สูงอายุ", "อุปกรณ์ผู้สูงอายุ", "อุปกรณ์ช่วยเดิน", "รถเข็นผู้สูงอายุ", "ป้องกันหกล้ม", "senior care"]],
  ganesora: ["education", ["knowledge"], ["พระพิฆเนศ", "ปางพระพิฆเนศ", "ตำนาน", "ศิลปะ", "วัฒนธรรม", "วิธีไหว้", "ปฏิทินเทศกาล", "เทวสถาน", "ganesha"]],
  yasawanlaw: ["legal", ["appointment", "portfolio", "knowledge"], [
    "ยศวันต์", "Yasawan Law", "สำนักงานกฎหมาย", "ทนายความ", "ทนายดอนเมือง", "ปรึกษากฎหมาย",
    "ตรวจสัญญา", "คดีแพ่ง", "คดีอาญา", "ข้อพิพาทแรงงาน", "คดีปกครอง", "ศูนย์ความรู้กฎหมาย",
  ]],
  baannokkamin: ["stay", ["room", "knowledge"], [
    "บ้านนกขมิ้น", "บ้านนกขมิ้นซีไซด์", "Baan Nokkamin Seaside", "ที่พักหัวหิน", "ที่พักเขาเต่า",
    "หาดเขาเต่า", "ที่พักใกล้ทะเล", "ห้องครอบครัว", "ห้องพักรวม", "เช็กห้องว่าง", "เที่ยวหัวหิน",
  ]],
};

const plusProfiles: Record<string, Profile> = {
  "/mira-live/": ["music", ["appointment", "portfolio", "knowledge"], ["มิรา วรินทร์", "นักดนตรี", "นักร้อง", "วงดนตรี", "ดนตรีสด", "วงดนตรีงานแต่ง", "งานองค์กร", "เปียโน", "กีตาร์", "ไวโอลิน", "จ้างวงดนตรี", "เซ็ตลิสต์", "ซาวด์เช็ก", "musician"]],
  "/nara-coach/": ["coaching", ["appointment", "class", "portfolio", "knowledge"], ["ครูศศิ", "ศศิ", "ศศินา อรุณวิถี", "Sasina Arunwithi", "ไลฟ์โค้ช", "ไลฟ์โคช", "วิทยากร", "นักบรรยาย", "พัฒนาตนเอง", "คอร์สพัฒนาตนเอง", "เวิร์กช็อปทีม", "อบรมหัวหน้าทีม", "ตั้งเป้าหมาย", "พี่เลี้ยง", "life coach"]],
  "/arin-legal/": ["legal", ["appointment", "portfolio", "knowledge"], [
    "สำนักงานกฎหมายอรินท์", "อรินท์ วรเมธา", "ทนายความ", "ทนาย", "นักกฎหมาย", "สำนักงานกฎหมาย",
    "บริการกฎหมาย", "ปรึกษากฎหมาย", "ตรวจสัญญา", "ร่างสัญญา", "ข้อพิพาททางแพ่ง", "ไกล่เกลี่ย",
    "กฎหมายแรงงาน", "ข้อตกลงครอบครัว", "พินัยกรรม", "มรดก", "เอกสารที่ดิน", "lawyer", "law firm",
  ]],
  "/lynera-dental/": ["health", ["appointment"], ["คลินิกทันตกรรม", "หมอฟัน", "จัดฟัน", "ค่าทำฟัน", "ทีมทันตแพทย์", "เลือกสาขา", "dental clinic"]],
  "/vana-vale-khao-yai/": ["stay", ["room"], ["รีสอร์ทเขาใหญ่", "ที่พักเขาใหญ่", "เปรียบเทียบห้องพัก", "ห้องว่าง", "resort"]],
  "/tamarind-tide-pranburi/": ["stay", ["room"], ["บ้านพักติดทะเล", "ที่พักปราณบุรี", "บ้านพักริมทะเล", "ที่พักชายหาด", "ห้องพัก", "beach stay"]],
  "/stillform-pilates/": ["fitness", ["class"], ["พิลาทิส", "พิลาทิสรีฟอร์เมอร์", "ตารางคลาส", "ครูพิลาทิส", "เลือกสาขา", "pilates"]],
  "/axle-bay-auto/": ["automotive", ["appointment", "estimate"], ["ศูนย์บริการรถยนต์", "อู่ซ่อมรถ", "เช็กระยะ", "เบรก", "ประเมินอาการรถ", "car repair"]],
};

const showroomProfiles: Record<string, Profile> = {
  restaurant: ["food", ["table"], ["ร้านอาหารไทย", "เมนูอาหาร", "ร้านอาหารทองหล่อ"]],
  cafe: ["food", ["table", "order"], ["ร้านกาแฟ", "คาเฟ่", "กาแฟสเปเชียลตี้", "ขนมอบ", "pet friendly cafe"]],
  bakery: ["food", ["order"], ["เบเกอรี", "เบเกอรี่", "ขนมปัง", "ครัวซองต์", "ตารางรอบเตา"]],
  customcake: ["food", ["order"], ["เค้กวันเกิด", "เค้กสั่งทำ", "เค้กมินิมอล", "custom cake"]],
  pizzeria: ["food", ["table", "order"], ["ร้านพิซซ่า", "พิซซ่าเตาฟืน", "พาสต้า", "เมนูพิซซ่า"]],
  dental: ["health", ["appointment"], ["คลินิกทันตกรรม", "หมอฟันเด็ก", "สิทธิประกันสังคม", "ตรวจฟัน"]],
  aesthetic: ["health", ["appointment"], ["คลินิกความงาม", "เลเซอร์", "Pico Laser", "Oligio", "นัดปรึกษาแพทย์"]],
  "rebalance-physio": ["health", ["appointment"], ["คลินิกกายภาพ", "กายภาพบำบัด", "ออฟฟิศซินโดรม", "Shockwave"]],
  optometry: ["health", ["appointment", "select"], ["ร้านแว่นตา", "ตรวจสายตา", "ตัดแว่น", "เลนส์โปรเกรสซีฟ", "กรอบแว่น"]],
  tcmclinic: ["health", ["appointment"], ["คลินิกแพทย์แผนจีน", "ฝังเข็ม", "แมะชีพจร", "ครอบแก้ว"]],
  hotel: ["stay", ["room"], ["โรงแรมบูทีค", "โรงแรมริมแม่น้ำ", "ที่พักกรุงเทพ", "ห้องพักวิวแม่น้ำ", "hotel"]],
  massagespa: ["health", ["appointment"], ["ร้านนวด", "สปา", "นวดไทย", "นวดอโรม่า", "จองห้องนวด"]],
  petstore: ["pets", ["select"], ["เพ็ทช็อป", "ร้านสัตว์เลี้ยง", "อาหารสัตว์", "ของเล่นสัตว์เลี้ยง", "อาบน้ำตัดขน"]],
  petcare: ["pets", ["appointment"], ["อาบน้ำตัดขน", "กรูมมิ่ง", "ฝากเลี้ยง", "โรงแรมสุนัข", "สระว่ายน้ำสุนัข"]],
  airservice: ["home", ["appointment"], ["ช่างแอร์", "ล้างแอร์", "บริการแอร์บ้าน", "นัดช่าง"]],
  curtain: ["home", ["appointment", "select"], ["ผ้าม่าน", "ม่านสั่งตัด", "มู่ลี่", "วอลเปเปอร์", "นัดวัดพื้นที่"]],
  autogarage: ["automotive", ["appointment"], ["อู่ซ่อมรถ", "เช็กระยะ", "รถไฮบริด", "ซ่อมแบตไฮบริด"]],
  carwash: ["automotive", ["appointment"], ["คาร์แคร์", "ล้างรถ", "ดูดฝุ่น", "เคลือบแก้ว", "เคลือบเซรามิก"]],
  windowtint: ["automotive", ["appointment", "quote", "estimate"], ["ฟิล์มกรองแสง", "ฟิล์มรถยนต์", "ฟิล์มเซรามิก", "ฟิล์มกันรอย", "PPF"]],
  bicycle: ["fitness", ["appointment", "select"], ["ร้านจักรยาน", "ประกอบจักรยาน", "bike fitting", "เลือกเฟรมจักรยาน"]],
  accounting: ["professional", ["appointment", "quote"], ["สำนักงานบัญชี", "ทำบัญชี SME", "วางแผนภาษี", "จดทะเบียนบริษัท"]],
  artstudio: ["education", ["class"], ["สตูดิโอศิลปะ", "คลาสศิลปะเด็ก", "เวิร์กช็อปเซรามิก", "เรียนปั้นดิน", "เวิร์กช็อปสีน้ำ"]],
  florist: ["retail", ["select", "order"], ["ร้านดอกไม้", "ช่อดอกไม้", "ดอกไม้สด", "สั่งดอกไม้", "ส่งดอกไม้"]],
  stone: ["retail", ["select", "order"], ["ร้านหินมงคล", "อัญมณี", "เครื่องประดับหิน", "กำไลหิน", "สั่งร้อยหิน"]],
  printing: ["professional", ["quote", "select"], ["โรงพิมพ์", "พิมพ์นามบัตร", "แพ็กเกจจิ้ง", "พิมพ์ดิจิทัล", "ปั๊มฟอยล์"]],
  phonerepair: ["professional", ["appointment", "estimate"], ["ร้านซ่อมมือถือ", "เปลี่ยนจอ", "เปลี่ยนแบตมือถือ", "เช็กราคาซ่อม"]],
  laundry: ["professional", ["appointment"], ["ร้านซักรีด", "ซักอบรีด", "ซักแห้ง", "รับส่งผ้าถึงบ้าน"]],
  pilates: ["fitness", ["class"], ["พิลาทิส", "โยคะ", "Reformer", "ตารางคลาส", "สตูดิโอพิลาทิส"]],
  muaythaigym: ["fitness", ["class"], ["ค่ายมวยไทย", "เรียนมวยไทย", "ฟิตเนส", "เทรนเนอร์", "ตารางคลาส"]],
};

const corporateProfiles: Record<string, { category: WebsiteCategory; keywords: string[] }> = {
  "high-rise-glass-cleaning": { category: "home", keywords: ["โรยตัวล้างกระจก", "ล้างกระจกอาคารสูง", "ล้างกระจกตึก"] },
  "post-construction-cleaning": { category: "home", keywords: ["ทำความสะอาดหลังงานก่อสร้าง", "เก็บฝุ่นหลังรีโนเวต", "บิ๊กคลีนนิ่ง"] },
  "landscape-design": { category: "home", keywords: ["ออกแบบสวน", "จัดสวน", "ภูมิทัศน์", "จัดสวนบ้าน"] },
  "fountain-installation": { category: "home", keywords: ["ติดตั้งน้ำพุ", "น้ำพุดนตรี", "ระบบปั๊มน้ำพุ"] },
  "home-builder": { category: "home", keywords: ["รับสร้างบ้าน", "ผู้รับเหมาก่อสร้าง", "แบบบ้าน", "สร้างบ้านบนที่ดินตัวเอง"] },
  "home-renovation": { category: "home", keywords: ["รีโนเวตบ้าน", "ปรับปรุงบ้าน", "ต่อเติมบ้าน", "ซ่อมบ้านเก่า"] },
  "crane-rental": { category: "industrial", keywords: ["รถเครน", "เช่าเครน", "เช่ารถเครน", "ยกของหนัก", "crane rental"] },
  "machinery-moving": { category: "industrial", keywords: ["ขนย้ายเครื่องจักร", "ติดตั้งเครื่องจักร", "ย้ายไลน์ผลิต", "ย้ายโรงงาน"] },
  "storefront-signage": { category: "home", keywords: ["ป้ายหน้าร้าน", "ผลิตป้าย", "ป้ายกล่องไฟ", "ติดตั้งป้าย"] },
  "solar-rooftop": { category: "home", keywords: ["โซลาร์เซลล์", "ติดโซลาร์", "โซลาร์รูฟท็อป", "แผงโซลาร์บนหลังคา"] },
  "epoxy-flooring": { category: "industrial", keywords: ["พื้นอีพ็อกซี่", "พื้นอีพ็อกซี", "พื้นโรงงาน", "เคลือบพื้น", "epoxy flooring"] },
  waterproofing: { category: "home", keywords: ["ซ่อมหลังคารั่ว", "กันซึม", "กันซึมดาดฟ้า", "ซ่อมน้ำรั่ว"] },
  "termite-and-pest-control": { category: "home", keywords: ["กำจัดปลวก", "กำจัดแมลง", "บริการควบคุมแมลง", "ตรวจปลวก"] },
};

function profileFields([category, goals, keywords]: Profile) {
  return { category, goals, keywords };
}

export const homeWebsiteExamples: WebsiteExample[] = [
  ...realWorks.flatMap((work): WebsiteExample[] => {
    const profile = liveProfiles[work.id];
    return profile ? [{
      ...profileFields(profile),
      title: work.name,
      description: work.summary,
      image: work.image,
      href: work.url,
      live: true,
      keywords: [work.nameTh, ...profile[2]],
    }] : [];
  }),
  ...featuredPlusExamples.flatMap((example): WebsiteExample[] => {
    const profile = plusProfiles[example.href];
    return profile ? [{
      ...profileFields(profile),
      title: example.name,
      description: example.description,
      image: example.image,
      href: example.href,
    }] : [];
  }),
  ...liveShowroomItems().flatMap((example): WebsiteExample[] => {
    const profile = showroomProfiles[example.slug];
    const seo = getDemoSeo(example.slug);
    return profile ? [{
      ...profileFields(profile),
      title: example.name,
      description: example.focus.replaceAll(" / ", " · "),
      image: example.img,
      href: projectOneHref(example.slug),
      keywords: [example.slug, example.kind, ...profile[2], ...(seo ? [seo.businessType, seo.primary] : [])],
    }] : [];
  }),
  ...flagshipSites.flatMap((slug): WebsiteExample[] => {
    const niche = findNiche(slug);
    const profile = corporateProfiles[slug];
    return niche && profile ? [{
      title: niche.title,
      description: niche.offer,
      image: companyImage(slug),
      href: demoHref(slug),
      category: profile.category,
      goals: ["quote", "portfolio"],
      keywords: [...profile.keywords, ...niche.services],
    }] : [];
  }),
  {
    title: "AeroPulse",
    description: "เลือกรุ่นจักรยานตามการใช้งานและงบ พร้อมแชทช่วยแนะนำสินค้า",
    image: "/images/products/shopguide/aeropulse-finder.png",
    href: "/showcase/aeropulse/",
    category: "fitness",
    goals: ["select"],
    keywords: ["จักรยาน", "ร้านจักรยาน", "เสือหมอบ", "เลือกจักรยาน", "เปรียบเทียบรุ่น", "แชทแนะนำสินค้า", "bike finder", "shopguide"],
  },
];
