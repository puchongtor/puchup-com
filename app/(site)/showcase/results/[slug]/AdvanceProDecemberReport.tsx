import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, ChartNoAxesColumnIncreasing, ClipboardList, Search, Users } from "lucide-react";
import type { CaseStory } from "@/lib/case-stories";

const queries = [
  ["ek chain", "5", "28", "4.9"],
  ["tokimec", "3", "15", "3.3"],
  ["ice rocket", "2", "17", "2.1"],
  ["ดรายไอซ์", "1", "280", "9.1"],
  ["เครื่องพ่นน้ำแข็งแห้ง", "1", "17", "6.1"],
];

const dryIceProductQueries = [
  ["เครื่องพ่นไดไอซ์", "0", "44", "6.7"],
  ["เครื่องพ่น dry ice", "1", "19", "7.1"],
  ["เครื่อง dry ice", "0", "15", "9.3"],
  ["เครื่องพ่นดรายไอซ์", "0", "9", "5.8"],
  ["เครื่องทำน้ำแข็งแห้ง", "0", "8", "4.0"],
  ["dry ice pellets", "0", "3", "4.0"],
  ["ราคาน้ำแข็งแห้ง", "0", "2", "6.5"],
  ["dry ice machine", "0", "1", "1.0"],
  ["เครื่องดรายไอซ์", "0", "1", "1.0"],
  ["เครื่องยิงดรายไอซ์", "0", "1", "1.0"],
  ["เครื่องยิงไดร์ไอซ์", "0", "1", "1.0"],
  ["dry ice food grade", "0", "1", "2.0"],
  ["food grade dry ice", "0", "1", "2.0"],
  ["น้ำแข็งแห้ง ซื้อ ที่ไหน", "0", "1", "3.0"],
  ["dry ice ซื้อที่ไหน", "0", "1", "5.0"],
  ["dry rocket", "0", "1", "7.0"],
  ["เครื่องทําไดร์ไอซ์", "0", "1", "8.0"],
];

const dryIceGeneralQueries = [
  ["dry ice", "1", "82", "9.6"],
  ["น้ำแข็งแห้ง", "0", "71", "9.7"],
  ["ไดไอซ์", "0", "61", "9.0"],
  ["น้ําแข็งแห้งทํามาจากอะไร", "1", "26", "6.8"],
  ["dry ice คือ", "0", "24", "6.9"],
  ["ไดร์ไอซ์", "0", "24", "8.0"],
  ["ดรายไอซ์ คือ", "0", "19", "8.1"],
  ["น้ําแข็งแห้งอยู่ได้กี่ชั่วโมง", "0", "11", "3.0"],
  ["น้ําแข็งแห้งเป็นสารละลายไหม", "0", "8", "6.1"],
  ["น้ําแข็งแห้งอยู่ได้กี่วัน", "0", "7", "3.0"],
  ["น้ำแข็งแห้ง คือ", "0", "7", "4.9"],
  ["น้ําแข็งแห้ง อุณหภูมิ", "0", "6", "6.5"],
  ["dryice", "0", "3", "8.0"],
];

const pages = [
  ["เครื่องพ่นน้ำแข็งแห้ง Dry Ice Rocket", "11", "343", "6.5"],
  ["โซ่ส่งกำลัง EK Chain", "9", "111", "4.8"],
  ["ดรายไอซ์", "8", "290", "8.3"],
  ["ฟิล์มหด", "7", "289", "6.1"],
  ["PRAS", "6", "65", "6.0"],
  ["ปั๊มและวาล์ว TOKIMEC", "6", "49", "4.4"],
];

const captures = [
  { slug: "blasting-rocket-thai", query: "เครื่องพ่นน้ำแข็งแห้ง Ice Rocket", page: "หน้าสินค้า Ice Rocket" },
  { slug: "dryice-industrial", query: "ดรายไอซ์ อุตสาหกรรม", page: "หน้าน้ำแข็งแห้ง Dry Ice Food Grade" },
  { slug: "dryice-food", query: "dry ice food grade", page: "หน้าน้ำแข็งแห้ง Dry Ice Food Grade" },
  { slug: "dryice-cleaner", query: "เครื่องยิงน้ำแข็งแห้ง Ice Rocket", page: "หน้าสินค้า Ice Rocket" },
  { slug: "ice-rocket-elite", query: "Ice Rocket Elite 20", page: "หน้าเครื่องพ่นน้ำแข็งแห้ง IceTech Elite 20" },
  { slug: "ice-rocket", query: "ice rocket", page: "หน้าสินค้า Ice Rocket" },
  { slug: "dry-ice-rocket", query: "dry ice rocket", page: "หน้าเครื่องพ่นน้ำแข็งแห้ง Dry Ice Rocket" },
  { slug: "ek-chain-industrial", query: "โซ่อุตสาหกรรม EK Chain", page: "หน้าโซ่ส่งกำลัง EK Enuma Chain" },
  { slug: "enuma", query: "โซ่ส่งกำลัง EK Enuma Chain", page: "หน้าโซ่ส่งกำลัง EK Enuma Chain" },
  { slug: "tokimec-hydraulic", query: "tokimec ปั๊มไฮดรอลิก", page: "หน้าปั๊มและวาล์ว TOKIMEC" },
  { slug: "tokimec-vane", query: "tokimec ปั๊มใบพัด", page: "หน้าปั๊มใบพัด TOKIMEC SQP และ VQ" },
  { slug: "brand", query: "advance pro", page: "หน้าแรก Advance Pro" },
];

function SearchTable({ title, entries }: { title: string; entries: string[][] }) {
  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      <table className="w-full text-left text-sm leading-relaxed">
        <caption className="mb-4 text-left text-lg font-semibold">{title}</caption>
        <thead className="text-xs text-slate-600">
          <tr>
            <th scope="col" className="pb-3">รายการ</th>
            <th scope="col" className="px-1.5 pb-3 text-right">คลิก</th>
            <th scope="col" className="px-1.5 pb-3 text-right">แสดงผล</th>
            <th scope="col" className="pb-3 text-right">อันดับเฉลี่ย</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(([label, clicks, impressions, position]) => (
            <tr key={label} className="border-t border-slate-100">
              <th scope="row" className="py-3 pr-1 font-medium">{label}</th>
              <td className="px-1.5 py-3 text-right tabular-nums">{clicks}</td>
              <td className="px-1.5 py-3 text-right tabular-nums">{impressions}</td>
              <td className="py-3 text-right tabular-nums">{position}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdvanceProDecemberReport({ story }: { story: CaseStory }) {
  return (
    <article className="bg-[#f4f6f7] text-[#142940]">
      <header className="bg-[radial-gradient(ellipse_at_top_right,#253f58,#14283d_57%,#101f32)] text-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <Link href="/showcase/results/" className="inline-flex items-center gap-2 text-sm text-[#f0d49d]"><ArrowLeft aria-hidden size={16} /> ผลงานที่เห็นผล</Link>
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
            <div>
              <p className="mb-4 text-sm font-semibold text-[#f0d49d]">Advance Pro · เว็บไซต์อุตสาหกรรม · {story.publishedLabel}</p>
              <h1 className="max-w-3xl font-display text-[clamp(2.05rem,5.2vw,4.25rem)] font-semibold leading-[1.2]">ติดตามผล 58 วัน<br className="hidden sm:block" /> มีผู้ติดต่อ 63 คน</h1>
              <p className="mt-4 text-lg font-semibold text-[#f0d49d]">ไม่ได้ลงโฆษณาเลยตลอดช่วงติดตามผล</p>
              <p className="mt-5 max-w-xl leading-relaxed text-slate-200">คนค้นชื่อสินค้าและรุ่นเจอหน้าเว็บ Advance Pro ส่วนทีมขายใช้คำถามที่ได้รับมาสร้างฐานลูกค้า ดูว่าสินค้าอะไรที่ตลาดต้องการ และติดตามโอกาสขายต่อ</p>
              <nav aria-label="หัวข้อในรายงาน" className="mt-7 flex flex-wrap gap-3 text-sm font-medium">
                <a href="#advance-search" className="inline-flex items-center gap-2 rounded-full bg-[#f0d49d] px-4 py-2.5 text-[#142940]">ผลจาก Search Console <ArrowDown size={15} aria-hidden /></a>
                <a href="#advance-dry-ice" className="inline-flex items-center gap-2 rounded-full border border-[#f0d49d]/60 px-4 py-2.5">ดูคำค้น Dry Ice <ArrowDown size={15} aria-hidden /></a>
                <a href="#advance-captures" className="inline-flex items-center gap-2 rounded-full border border-[#f0d49d]/60 px-4 py-2.5">ดูภาพผลค้นหาจริง {captures.length} คำ <ArrowDown size={15} aria-hidden /></a>
              </nav>
            </div>
            <div className="rounded-3xl border border-[#f0d49d]/40 bg-white/10 p-6">
              <Users size={26} className="text-[#f0d49d]" aria-hidden />
              <p className="mt-4 text-sm text-slate-200">ผู้ติดต่อที่ทีม Advance Pro แจ้ง</p>
              <p className="mt-1 text-6xl font-semibold text-[#f0d49d]">63 <span className="text-2xl">คน</span></p>
              <p className="mt-4 text-sm leading-relaxed text-slate-200">ยอดรายงาน ณ 23 ธ.ค. 2569 เริ่มนับ 58 วันจากวันที่แรกในช่วงรายงาน Search Console (26 ต.ค.)</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-12 px-5 py-10 sm:px-8 lg:space-y-16 lg:py-14">
        <section id="advance-search" className="scroll-mt-28" aria-labelledby="advance-search-heading">
          <h2 id="advance-search-heading" className="flex items-center gap-3 font-display text-2xl font-semibold sm:text-4xl"><ChartNoAxesColumnIncreasing size={25} className="shrink-0" aria-hidden /> คนเจอสินค้าบน Google อย่างไร</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">Google Search Console · advancepro-th.com · ผลค้นหาตามธรรมชาติ · 26 ต.ค.–21 ธ.ค. 2569</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {story.stats.map(({ label, value }) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <dt className="text-sm text-slate-600">{label}</dt>
                <dd className="mt-2 text-3xl font-semibold tabular-nums sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <SearchTable title="ตัวอย่างคำค้นสินค้า" entries={queries} />
            <SearchTable title="ตัวอย่างหน้าสินค้าที่มีคนคลิก" entries={pages} />
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">อันดับเฉลี่ยสะท้อนผลรวมของช่วงรายงาน ส่วนภาพด้านล่างเป็นผลที่เห็นจากการค้นแต่ละครั้ง ณ วันที่ตรวจ</p>
        </section>

        <section id="advance-dry-ice" className="scroll-mt-28" aria-labelledby="advance-dry-ice-heading">
          <h2 id="advance-dry-ice-heading" className="font-display text-2xl font-semibold sm:text-4xl">30 คำค้นเพิ่มเติมในกลุ่ม Dry Ice และเครื่องพ่นน้ำแข็งแห้ง</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">คำว่า “เครื่องพ่นน้ำแข็งแห้ง” มีอันดับเฉลี่ย 6.1 และ “ดรายไอซ์” แสดงผล 280 ครั้งในช่วงรายงาน คำค้นด้านล่างมีอันดับเฉลี่ยไม่เกิน 10 ตาม Search Console บางคำแสดงผลเพียงครั้งเดียว อันดับที่เห็นเมื่อค้นจริงอาจต่างจากค่าเฉลี่ยนี้</p>
          <div className="mt-5 grid items-start gap-4 lg:grid-cols-2">
            <SearchTable title="เครื่องพ่น รุ่น และคำค้นเพื่อซื้อ (17 คำ)" entries={dryIceProductQueries} />
            <SearchTable title="คำทั่วไปและคำถามเรื่อง Dry Ice (13 คำ)" entries={dryIceGeneralQueries} />
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-[#e8eef3] p-5 sm:p-8" aria-labelledby="advance-sales-heading">
          <h2 id="advance-sales-heading" className="flex items-center gap-3 font-display text-2xl font-semibold sm:text-3xl"><ClipboardList size={24} className="shrink-0" aria-hidden /> ทีมขายได้อะไรจากผู้ติดต่อ</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">ตัวอย่างเช่น หน้าโซ่ EK Chain มีรายละเอียดรุ่นและขนาด Pitch พร้อมปุ่มทัก LINE ผู้สนใจจึงใช้ข้อมูลบนหน้าเทียบกับรหัสโซ่ที่ใช้อยู่ก่อนถามเรื่องอะไหล่หรือขอราคา</p>
          <dl className="mt-5 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-4"><dt className="font-semibold">ฐานลูกค้า</dt><dd className="mt-2 text-sm leading-relaxed text-slate-700">เก็บรายชื่อผู้สนใจและประวัติการคุย เพื่อให้ทีมติดตามใบเสนอราคาและติดต่อกลับได้</dd></div>
            <div className="rounded-2xl bg-white p-4"><dt className="font-semibold">ข้อมูลสินค้าที่ตลาดถามหา</dt><dd className="mt-2 text-sm leading-relaxed text-slate-700">คำถามเรื่องรุ่น สเปก และลักษณะงาน ช่วยให้เห็นว่าสินค้ากลุ่มไหนมีคนสนใจและหน้าไหนควรเพิ่มรายละเอียด</dd></div>
            <div className="rounded-2xl bg-white p-4"><dt className="font-semibold">โอกาสเพิ่มยอดขาย</dt><dd className="mt-2 text-sm leading-relaxed text-slate-700">ทีมแจ้งว่าการติดต่อช่วยให้ต่อยอดการขายได้มากขึ้น รายงานนี้ยังไม่มีตัวเลขยอดปิดการขายหรือมูลค่าขายเพิ่ม</dd></div>
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">ยอด 63 คนเป็นข้อมูลจากทีม Advance Pro ข้อมูลที่มีอยู่ยังระบุไม่ได้ว่าผู้ติดต่อกี่คนมาจาก Google Search</p>
        </section>

        <section id="advance-captures" className="scroll-mt-28" aria-labelledby="advance-captures-heading">
          <h2 id="advance-captures-heading" className="flex items-center gap-3 font-display text-2xl font-semibold sm:text-4xl"><Search size={24} className="shrink-0" aria-hidden /> ผลค้นหาหน้าแรกที่ตรวจพบอย่างน้อย {captures.length} คำ</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">ภาพจากการตรวจ Google ประเทศไทยในเดือน ธ.ค. 2569 แสดงช่วงที่พบลิงก์ของ advancepro-th.com ในผลการค้นหาหน้าแรก รอบนี้ตรวจเฉพาะบางคำ ยังมีชื่อแบรนด์สินค้า ชื่อรุ่น และรหัสอะไหล่อีกหลายคำที่ยังไม่ได้ตรวจ ผลค้นหาอาจเปลี่ยนตามเวลา พื้นที่ และอุปกรณ์</p>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {captures.map(({ slug, query, page }) => {
              const src = `/images/cases/advancepro/dec-serp-${slug}.jpg`;
              return (
                <figure key={slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  <figcaption className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
                    <span><strong>{query}</strong><span className="mt-1 block text-xs text-slate-600">{page}</span></span>
                    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`เปิดภาพผลค้นหา ${query}`} className="shrink-0 text-[#23577f]"><ArrowUpRight size={18} aria-hidden /></a>
                  </figcaption>
                  <Image src={src} width={690} height={200} alt={`ผล Google ของคำว่า ${query} แสดงเว็บไซต์ Advance Pro`} className="h-auto w-full" unoptimized />
                </figure>
              );
            })}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5">
          <Link href="/showcase/results/advancepro-launch-product-keywords/" className="inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={16} aria-hidden /> อ่านผลช่วง 3 สัปดาห์แรก</Link>
          <a href={story.siteUrl} className="inline-flex items-center gap-2 text-sm font-semibold">เปิดเว็บไซต์ Advance Pro <ArrowUpRight size={16} aria-hidden /></a>
        </footer>
      </div>
    </article>
  );
}
