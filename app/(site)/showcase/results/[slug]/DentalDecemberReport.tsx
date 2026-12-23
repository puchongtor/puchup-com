import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, ChartNoAxesColumnIncreasing, MessageCircle } from "lucide-react";
import type { CaseStory } from "@/lib/case-stories";

const queries = [
  ["บ้านทันตแพทย์ สาธุประดิษฐ์", "11", "145"],
  ["คลินิกบ้านทันตแพทย์", "7", "180"],
  ["บ้านทันตแพทย์", "6", "370"],
  ["คลินิก ทันต กรรม สาธุประดิษฐ์ 34", "2", "72"],
  ["คลินิกทำฟันสาธุประดิษฐ์", "2", "35"],
  ["คลินิกทำฟันใกล้ฉัน", "1", "74"],
];

const pages = [
  ["หน้าแรก", "84", "3,841"],
  ["ข้อมูลการเดินทาง", "26", "891"],
  ["รู้จักคลินิก", "24", "555"],
  ["ค่าบริการ", "14", "485"],
  ["ขูดหินปูน", "0", "683"],
];

const evidence = [
  [2, 975, 1678], [3, 1062, 1542], [4, 1014, 1614],
  [5, 1019, 1607], [6, 1021, 1602], [7, 1185, 1382], [8, 1014, 1615],
];

function MetricsTable({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#dfded5] bg-white p-4 sm:p-6">
      <table className="w-full text-left text-sm leading-relaxed">
        <caption className="mb-4 text-left text-lg font-semibold">{title}</caption>
        <thead className="text-xs text-[#5a625c]">
          <tr><th scope="col" className="pb-3">รายการ</th><th scope="col" className="px-2 pb-3 text-right">คลิก</th><th scope="col" className="pb-3 text-right">แสดงผล</th></tr>
        </thead>
        <tbody>
          {rows.map(([name, clicks, impressions]) => (
            <tr key={name} className="border-t border-[#edece5]">
              <th scope="row" className="py-3 pr-1 font-medium">{name}</th>
              <td className="px-2 py-3 text-right tabular-nums">{clicks}</td>
              <td className="py-3 text-right tabular-nums">{impressions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EvidenceImage({ item, position }: { item: number[]; position: number }) {
  const [number, width, height] = item;
  const src = `/images/cases/baandental/line-oa-dec-${number}.webp`;
  return (
    <figure className="min-w-0 overflow-hidden rounded-2xl border border-[#dce4db] bg-white">
      <a href={src} target="_blank" rel="noopener" aria-label={`เปิดภาพ LINE OA ขนาดเต็ม ภาพที่ ${position}`}>
        <Image src={src} width={width} height={height} alt={`รายการแชต LINE OA ของคลินิก ภาพที่ ${position} ปิดชื่อและรูปโปรไฟล์แล้ว`} className="h-auto w-full" unoptimized />
      </a>
      <figcaption className="flex items-center justify-between border-t border-[#e6eae4] px-4 py-3 text-sm text-[#42574d]">
        ภาพที่ {position} <ArrowUpRight size={16} aria-hidden />
      </figcaption>
    </figure>
  );
}

export default function DentalDecemberReport({ story }: { story: CaseStory }) {
  return (
    <article className="bg-[#f7f6f0] text-[#152b25]">
      <header className="border-b border-[#d1b57c]/40 bg-[radial-gradient(ellipse_at_top_right,#29594a,#102b24_55%,#0c211c)] text-[#fffaf0]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-20">
          <Link href="/showcase/results/" className="inline-flex items-center gap-2 text-sm text-[#e5d3ab]"><ArrowLeft size={16} aria-hidden /> ผลงานที่เห็นผล</Link>
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_19rem] lg:gap-14">
            <div>
              <p className="mb-4 text-sm font-semibold text-[#edce91]">กรณีศึกษา Local SEO · อัปเดต {story.publishedLabel}</p>
              <h1 className="max-w-3xl font-display text-[clamp(2.1rem,5vw,4.25rem)] font-semibold leading-[1.19]"><span className="mb-2 block text-[0.63em]">บ้านทันตแพทย์</span>ติดตามผล 41 วัน<br className="hidden sm:block" /> มีผู้ติดต่อ 48 คน</h1>
              <p className="mt-5 max-w-xl leading-relaxed text-[#dfebe2]">ไม่ได้ลงโฆษณาตลอดช่วงติดตามผล ตามข้อมูลจากคลินิก รายงานนี้แสดงคำค้นและหน้าที่คนเปิดจาก Google พร้อมตัวอย่างการติดต่อทาง LINE OA</p>
              <nav aria-label="หัวข้อในรายงาน" className="mt-7 flex flex-wrap gap-3 text-sm font-medium">
                <a href="#search-results" className="inline-flex items-center gap-2 rounded-full bg-[#edce91] px-4 py-2.5 text-[#182820]">ผลจาก Google <ArrowDown size={15} aria-hidden /></a>
                <a href="#website-value" className="inline-flex items-center gap-2 rounded-full border border-[#e5d3ab]/50 px-4 py-2.5">ความคุ้มค่าของเว็บ <ArrowDown size={15} aria-hidden /></a>
                <a href="#line-evidence" className="inline-flex items-center gap-2 rounded-full border border-[#e5d3ab]/50 px-4 py-2.5">ดูหลักฐาน LINE OA <ArrowDown size={15} aria-hidden /></a>
              </nav>
            </div>
            <div className="rounded-3xl border border-[#e5d3ab]/45 bg-white/10 p-6 sm:p-7">
              <MessageCircle className="text-[#edce91]" size={26} aria-hidden />
              <p className="mt-5 text-sm text-[#edf4eb]">ผู้ติดต่อผ่าน LINE OA</p>
              <p className="mt-1 text-6xl font-semibold tracking-tight text-[#edce91]">48 <span className="text-2xl">คน</span></p>
              <p className="mt-4 text-sm leading-relaxed text-[#edf4eb]">ยอดล่าสุดที่คลินิกแจ้ง โดยยังไม่มีข้อมูลแหล่งที่มารายคน</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-14 px-5 py-10 sm:px-8 lg:space-y-20 lg:py-16">
        <section id="search-results" className="scroll-mt-28" aria-labelledby="search-heading">
          <div className="flex items-center gap-3">
            <ChartNoAxesColumnIncreasing className="text-[#386550]" size={26} aria-hidden />
            <h2 id="search-heading" className="font-display text-2xl font-semibold sm:text-4xl">คนเจอเว็บผ่าน Google อย่างไร</h2>
          </div>
          <p className="mt-3 leading-relaxed text-[#4c6055]">Google Search Console · baandental.com · การค้นหาเว็บ · 41 วัน (11 พ.ย.–21 ธ.ค. 2569)</p>
          <dl className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
            {story.stats.map(({ label, value, note }) => (
              <div key={label} className="rounded-2xl border border-[#dfded5] bg-white p-3.5 sm:p-5">
                <dt className="text-sm font-medium text-[#51635a]">{label}</dt>
                <dd className="mt-2 text-3xl font-semibold tabular-nums sm:text-4xl">{value}</dd>
                <dd className="mt-2 text-xs text-[#4c6055]">{note}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <MetricsTable title="ตัวอย่างคำที่คนค้น" rows={queries} />
            <MetricsTable title="ตัวอย่างหน้าที่ปรากฏบน Google" rows={pages} />
          </div>
          <div className="mt-6 rounded-2xl bg-[#e8eee3] p-5 sm:p-7">
            <h3 className="text-xl font-semibold">ข้อมูลบอกอะไร</h3>
            <p className="mt-3 max-w-4xl leading-relaxed">ชื่อคลินิกพร้อมคำว่า “สาธุประดิษฐ์” ได้ 11 คลิก ขณะที่คำกว้างอย่าง “คลินิกทำฟันใกล้ฉัน” ก็เริ่มพาคนเข้าเว็บได้ หน้าการเดินทางได้ 26 คลิก และหน้าค่าบริการได้ 14 คลิก แสดงให้เห็นว่าคนเปิดดูข้อมูลที่ใช้ตัดสินใจก่อนติดต่อ</p>
            <p className="mt-3 max-w-4xl leading-relaxed">หน้าขูดหินปูนปรากฏ 683 ครั้งโดยยังไม่มีคลิกในช่วงนี้ จึงเป็นหน้าที่ควรเจาะดูต่อว่าปรากฏจากคำค้นอะไร แล้วปรับชื่อหน้าให้สอดคล้องกับสิ่งที่คนหา</p>
          </div>
        </section>

        <section id="website-value" className="scroll-mt-28 rounded-3xl bg-[#15362d] p-5 text-[#fffaf0] sm:p-8" aria-labelledby="value-heading">
          <h2 id="value-heading" className="max-w-3xl font-display text-2xl font-semibold leading-tight sm:text-4xl">คลินิกประเมินว่าเว็บคุ้มค่าภายใน 2–3 สัปดาห์แรก</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-[#e1ece3]">จากการทบทวนบทสนทนาใน LINE OA คลินิกประเมินว่าราว 70% ของผู้ติดต่อเข้ารับบริการจริง และมองว่าเว็บไซต์คุ้มค่าตั้งแต่ช่วง 2–3 สัปดาห์แรกหลังเปิดใช้ โดยไม่ได้ลงโฆษณา</p>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/20 p-4">
              <dt className="text-sm text-[#e1ece3]">สัดส่วนผู้ติดต่อที่เข้ารับบริการจริง</dt>
              <dd className="mt-1 text-3xl font-semibold text-[#edce91]">ราว 70%</dd>
            </div>
            <div className="rounded-2xl border border-white/20 p-4">
              <dt className="text-sm text-[#e1ece3]">ระยะเวลาที่คลินิกประเมินว่าคุ้มค่า</dt>
              <dd className="mt-1 text-3xl font-semibold text-[#edce91]">2–3 <span className="text-base">สัปดาห์</span></dd>
            </div>
          </dl>
        </section>

        <section id="line-evidence" className="scroll-mt-28 border-t border-[#d8ddd2] pt-8 sm:pt-11" aria-labelledby="line-heading">
          <h2 id="line-heading" className="font-display text-2xl font-semibold sm:text-4xl">เมื่อคนติดต่อผ่าน LINE OA</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-[#4c6055]">ภาพแชตจริงทั้ง {evidence.length} ภาพมีทั้งสอบถามราคา เช็กเวลาว่าง และยืนยันนัด ยอด 48 คนมาจากที่คลินิกแจ้ง ข้อมูลที่มีอยู่ยังระบุไม่ได้ว่าผู้ติดต่อกี่คนมาจาก Google Search</p>
          <div className="mt-6 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {evidence.map((item, index) => <EvidenceImage key={item[0]} item={item} position={index + 1} />)}
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dfded5] bg-white p-5 sm:p-7">
          <Link href="/showcase/results/baandental-local-seo-first-week/" className="inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={16} aria-hidden /> อ่านผลช่วงสัปดาห์แรก</Link>
          <a href="https://www.baandental.com/" className="inline-flex items-center gap-2 text-sm font-semibold">เปิดเว็บบ้านทันตแพทย์ <ArrowUpRight size={16} aria-hidden /></a>
        </footer>
      </div>
    </article>
  );
}
