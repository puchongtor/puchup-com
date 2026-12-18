export type RealWork = {
  id: string;
  name: string;
  nameTh: string;
  url: string;
  category: string;
  summary: string;
  focus: string[];
  image: string;
  productLink?: { href: string; label: string };
};

/** Portfolio of launched websites */
export const realWorks: RealWork[] = [
  {
    id: "baandental",
    name: "Baan Dental",
    nameTh: "บ้านทันตแพทย์ · สาธุประดิษฐ์ / พระราม 3",
    url: "https://www.baandental.com/",
    category: "Project ONE · Local SEO",
    summary:
      "คลินิกทันตกรรมหลายหน้า เน้น SEO ท้องถิ่น — บริการ อัตราค่ารักษา ทีมแพทย์ วิธีมาคลินิก และ Google Business",
    focus: ["ไม่เกิน 10 หน้าหลัก", "เนื้อหา SEO เข้ม", "Google Business", "LINE / นัดหมาย"],
    image: "/images/works/baandental.jpg",
    productLink: { href: "/ProjectONE/", label: "แนว Project ONE" },
  },
  {
    id: "parts-puchup",
    name: "Parts.PuchUp",
    nameTh: "แพลตฟอร์มหาอะไหล่และชิ้นส่วนอุตสาหกรรม",
    url: "https://parts.puchup.com/",
    category: "Partner · Parts Platform",
    summary:
      "แพลตฟอร์มหาอะไหล่โรงงานให้ตรงรุ่น — ค้นชื่อสินค้า เทียบหลายร้าน คุยกับผู้ช่วยพาร์ท แล้วส่งต่อไปร้านพาร์ทเนอร์",
    focus: ["ค้นหารุ่นตรง", "เทียบหลายร้าน", "แชทผู้ช่วย", "พาร์ทเนอร์ร้าน"],
    image: "/images/works/parts-puchup.jpg",
    productLink: { href: "/partner/", label: "แนว Partner" },
  },
  {
    id: "advancepro",
    name: "Advance Pro",
    nameTh: "อะไหล่เครื่องจักรอุตสาหกรรม",
    url: "https://www.advancepro-th.com/",
    category: "Corporate · B2B Catalog",
    summary:
      "เว็บบริษัทอุตสาหกรรมสำหรับค้นหาอะไหล่ ดูแคตตาล็อกและบริการซ่อมสร้าง พร้อมส่งรหัสหรือรูปป้ายเครื่องทาง LINE เพื่อขอใบเสนอราคา",
    focus: ["โครงสร้างหลายหน้า", "แคตตาล็อกสินค้า", "SEO ธุรกิจ B2B", "LINE / โทร"],
    image: "/images/works/advancepro.png",
    productLink: { href: "/corporate/", label: "แนว Corporate Site" },
  },
  {
    id: "amethez",
    name: "Amethez",
    nameTh: "อาณาจักรความรู้คริสตัล",
    url: "https://amethez.com/",
    category: "Content · Shop · Community",
    summary:
      "แพลตฟอร์มความรู้หินคริสตัล รวมสารานุกรม บทความ ร้านค้า และพาร์ทเนอร์ — ค้นหาและสำรวจได้ในที่เดียว",
    focus: ["คอนเทนต์หนาแน่น", "ค้นหา / กรอง", "ร้านค้า", "พาร์ทเนอร์"],
    image: "/images/works/amethez.png",
    productLink: { href: "/partner/", label: "แนว Partner" },
  },
  {
    id: "rabiangprai",
    name: "Rabiangprai Valley",
    nameTh: "ระเบียงไพรแวลลีย์ นครนายก",
    url: "https://www.rabiangprai.com/",
    category: "Hospitality · Booking",
    summary:
      "เว็บที่พักรีสอร์ทกลางหุบเขา โชว์บรรยากาศ ห้องพัก ลานกางเต็นท์ สัมมนา พร้อมปุ่มจองชัดเจน",
    focus: ["Hero ภาพจริง", "จองห้องพัก", "ห้อง / กิจกรรม", "ติดต่อ Line"],
    image: "/images/works/rabiangprai.png",
    productLink: { href: "/ProjectONE/", label: "แนวเว็บธุรกิจ" },
  },
  {
    id: "workout-puchup",
    name: "Workout by PuchUp",
    nameTh: "อุปกรณ์ออกกำลังกายและคู่มือเลือกซื้อ",
    url: "https://workout.puchup.com/",
    category: "Content · Product Guides",
    summary:
      "รวมอุปกรณ์ออกกำลังกายตามประเภทการฝึก พร้อมคู่มือเลือกดัมเบล ยางยืด เสื่อ และอุปกรณ์จัดโฮมยิม",
    focus: ["อุปกรณ์ออกกำลังกาย", "คู่มือเลือกซื้อ", "เปรียบเทียบอุปกรณ์", "โปรแกรมออกกำลังกาย"],
    image: "/images/works/workout-puchup-homepage.webp",
  },
  {
    id: "promaeyudee",
    name: "พ่อแม่อยู่ดี",
    nameTh: "คู่มือดูแลผู้สูงอายุและเลือกอุปกรณ์สำหรับครอบครัว",
    url: "https://promaeyudee.puchup.com/",
    category: "Content · Product Guides",
    summary:
      "รวมบทความดูแลพ่อแม่ที่บ้าน วิธีจัดบ้านให้เดินสะดวก และข้อมูลเปรียบเทียบอุปกรณ์ตามพื้นที่และการใช้งาน",
    focus: ["คู่มือดูแลผู้สูงอายุ", "การจัดบ้าน", "เปรียบเทียบอุปกรณ์", "แคตตาล็อกสินค้า"],
    image: "/images/works/promaeyudee-homepage.webp",
  },
  {
    id: "ganesora",
    name: "GANESORA",
    nameTh: "เรื่องราว ความเชื่อ และศิลปะแห่งพระพิฆเนศ",
    url: "https://ganesora.com/",
    category: "Content · Arts & Culture",
    summary:
      "เว็บไซต์รวบรวมตำนานและปางของพระพิฆเนศ บทความว่าด้วยศิลปะและธรรมเนียมสักการะ พร้อมปฏิทินวันสำคัญและเรื่องราวเทวสถาน",
    focus: ["ตำนานและปาง", "ศิลปะ", "ปฏิทินวันสำคัญ", "เทวสถาน"],
    image: "/images/works/ganesora-homepage.webp",
  },
  {
    id: "yasawanlaw",
    name: "สำนักงานกฎหมายยศวันต์",
    nameTh: "สำนักงานกฎหมายและศูนย์การเรียนรู้ · ดอนเมือง",
    url: "https://yasawanlaw.vercel.app/",
    category: "Legal · Knowledge Center",
    summary:
      "เว็บไซต์สำนักงานกฎหมายในดอนเมือง รวมบริการกฎหมาย ทีมงาน แผนที่สำนักงาน และบทความแยกตามเรื่อง พร้อมนัดปรึกษาทาง LINE",
    focus: ["บริการกฎหมาย", "ศูนย์ความรู้", "เว็บสองภาษา", "นัดปรึกษาทาง LINE"],
    image: "/images/works/yasawanlaw-homepage.webp",
  },
  {
    id: "baannokkamin",
    name: "บ้านนกขมิ้น ซีไซด์ หัวหิน",
    nameTh: "ที่พักใกล้หาดเขาเต่า · หัวหิน",
    url: "https://baannokkamin.vercel.app/",
    category: "Hospitality · Room Inquiries",
    summary:
      "เว็บไซต์ที่พักใกล้หาดเขาเต่า มีภาพและรายละเอียดห้องพัก ราคา รีวิว และคู่มือเที่ยวหัวหิน พร้อมปุ่มเช็กห้องว่างทาง LINE",
    focus: ["รายละเอียดห้องพัก", "ราคาและรีวิว", "คู่มือเที่ยวหัวหิน", "เช็กห้องว่างทาง LINE"],
    image: "/images/works/baannokkamin-homepage.webp",
  },
];
