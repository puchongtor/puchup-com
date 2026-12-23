import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, BedDouble, MessageCircle, Search } from "lucide-react";
import type { CaseStory } from "@/lib/case-stories";

const days = [
  { day: "19 ธ.ค.", clicks: 1, impressions: 4 },
  { day: "20 ธ.ค.", clicks: 3, impressions: 63 },
  { day: "21 ธ.ค.", clicks: 2, impressions: 138 },
];
const widestBar = Math.max(...days.map(({ impressions }) => impressions));
const chatImage = "/images/cases/baannokkamin/line-room-inquiry.webp";

export default function SeasideLaunchReport({ story }: { story: CaseStory }) {
  return (
    <article className="bg-[#f6f3eb] text-[#17342f]">
      <header className="bg-[radial-gradient(ellipse_at_top_right,#285e55,#123c37_54%,#0d2e2b)] text-[#fffaf0]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <Link href="/showcase/results/" className="inline-flex items-center gap-2 text-sm text-[#f1d59d]"><ArrowLeft size={16} aria-hidden /> ผลงานที่เห็นผล</Link>
          <div className="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
            <div>
              <p className="mb-4 text-sm font-semibold tracking-wide text-[#f1d59d]">บ้านนกขมิ้น ซีไซด์ หัวหิน · อัปเดต {story.publishedLabel}</p>
              <h1 className="max-w-3xl font-display text-[clamp(2rem,5.2vw,4.25rem)] font-semibold leading-[1.2]">ทำเว็บเสร็จเพียง 3 วัน<br className="hidden sm:block" /> มีลูกค้าทักมาสอบถามบ้านพักแล้ว</h1>
              <p className="mt-4 text-lg font-semibold text-[#f1d59d]">ไม่ได้จ่ายค่าโฆษณาแม้แต่บาทเดียว</p>
              <p className="mt-5 max-w-xl leading-relaxed text-[#e0efe7]">ผู้ดูแลโครงการระบุว่า ภายใน 3 วันหลังเปิดใช้เว็บไซต์บน baannokkaminseaside.com มีผู้สนใจทัก LINE มาถามห้องว่างและราคาห้องครอบครัว</p>
              <nav aria-label="หัวข้อในรายงาน" className="mt-7 flex flex-wrap gap-3 text-sm font-medium">
                <a href="#seaside-search" className="inline-flex items-center gap-2 rounded-full bg-[#f1d59d] px-4 py-2.5 text-[#17342f]">ผลจาก Google <ArrowDown size={15} aria-hidden /></a>
                <a href="#seaside-line" className="inline-flex items-center gap-2 rounded-full border border-[#f1d59d]/60 px-4 py-2.5">ดูแชต LINE <ArrowDown size={15} aria-hidden /></a>
              </nav>
            </div>
            <div className="rounded-3xl border border-[#f1d59d]/40 bg-white/10 p-6">
              <MessageCircle size={26} className="text-[#f1d59d]" aria-hidden />
              <p className="mt-4 text-xl font-semibold">“ขอเช็กห้องว่างและราคาค่ะ”</p>
              <p className="mt-3 text-sm leading-relaxed text-[#e0efe7]">ตัวอย่างข้อความที่ถามถึงห้องครอบครัว หลังระบบตอบกลับส่งข้อมูลประเภทห้องและราคาจองตรง</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-12 px-5 py-10 sm:px-8 lg:space-y-16 lg:py-14">
        <section id="seaside-search" className="scroll-mt-28" aria-labelledby="seaside-search-heading">
          <h2 id="seaside-search-heading" className="flex items-center gap-3 font-display text-2xl font-semibold sm:text-4xl"><Search size={24} className="shrink-0" aria-hidden /> Google เริ่มพาคนเข้าเว็บอย่างไร</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#455e56]">Google Search Console · baannokkaminseaside.com · การค้นหาเว็บ · 19–21 ธ.ค. 2569</p>
          <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {story.stats.map(({ label, value }) => (
              <div key={label} className="rounded-2xl border border-[#dcded3] bg-white p-4 sm:p-5">
                <dt className="text-sm text-[#455e56]">{label}</dt>
                <dd className="mt-2 text-3xl font-semibold tabular-nums sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 rounded-2xl border border-[#dcded3] bg-white p-4 sm:p-6">
              <table className="w-full text-left text-sm">
                <caption className="mb-4 text-left text-lg font-semibold">การแสดงผลและคลิกรายวัน</caption>
                <thead className="text-xs text-[#455e56]"><tr><th scope="col" className="pb-3">วันที่</th><th scope="col" className="px-2 pb-3">การแสดงผล</th><th scope="col" className="pb-3 text-right">คลิก</th></tr></thead>
                <tbody>
                  {days.map(({ day, clicks, impressions }) => (
                    <tr key={day} className="border-t border-[#ebede7]">
                      <th scope="row" className="whitespace-nowrap py-3 pr-2 font-medium">{day}</th>
                      <td className="px-2 py-3">
                        <div className="flex items-center gap-2 tabular-nums">
                          <span className="w-7 shrink-0 text-right">{impressions}</span>
                          <span aria-hidden className="h-2 w-full rounded-full bg-[#edf2ec]"><span className="block h-2 rounded-full bg-[#3f7a67]" style={{ width: `${impressions / widestBar * 100}%` }} /></span>
                        </div>
                      </td>
                      <td className="py-3 text-right tabular-nums">{clicks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#455e56]">วันที่ 19 ธ.ค. เป็นวันแรกที่รายงานนี้มีการแสดงผลและคลิกจาก Google</p>
        </section>

        <section id="seaside-line" className="scroll-mt-28 rounded-3xl border border-[#dcded3] bg-[#fffdf8] p-4 sm:p-7 lg:p-9" aria-labelledby="seaside-line-heading">
          <div className="grid gap-7 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-start">
            <div>
              <h2 id="seaside-line-heading" className="flex items-center gap-3 font-display text-2xl font-semibold sm:text-4xl"><BedDouble size={28} className="shrink-0" aria-hidden /> จากดูห้องพักถึงถามห้องว่าง</h2>
              <ol className="mt-5 space-y-4 leading-relaxed">
                <li><strong>ผู้สนใจกดดูห้องพักและราคา</strong><p className="text-[#455e56]">ข้อความใน LINE เริ่มจากการขอดูข้อมูลห้องพัก</p></li>
                <li><strong>ระบบส่งข้อมูลห้องและราคาจองตรง</strong><p className="text-[#455e56]">เห็นตัวเลือกห้องเดี่ยว ห้องครอบครัว และห้องรวมในข้อความเดียว</p></li>
                <li><strong>ผู้สนใจถามต่อเรื่องห้องครอบครัว</strong><p className="text-[#455e56]">แจ้งช่วงเข้าพักและจำนวนผู้เข้าพักเพื่อให้ที่พักตรวจห้องว่างและราคา</p></li>
              </ol>
              <p className="mt-5 border-t border-[#dcded3] pt-4 text-sm leading-relaxed text-[#455e56]">แชตนี้ยืนยันว่ามีการสอบถามห้องพัก ส่วนแหล่งที่มาของผู้ติดต่อและสถานะการจองยังไม่มีข้อมูลยืนยัน</p>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-[#dcded3] bg-white">
              <a href={chatImage} target="_blank" rel="noopener noreferrer" aria-label="เปิดภาพแชต LINE ขนาดเต็ม">
                <Image src={chatImage} width={1056} height={1549} className="h-auto w-full" alt="แชต LINE สอบถามห้องครอบครัวและราคา ปิดข้อมูลส่วนบุคคลด้วยโมเสก" unoptimized />
              </a>
              <figcaption className="border-t border-[#e3e9df] px-4 py-3 text-sm text-[#455e56]">แชต LINE ที่ปิดชื่อและรูปโปรไฟล์ด้วยโมเสก</figcaption>
            </figure>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dcded3] bg-white p-5">
          <Link href="/showcase/results/" className="inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft size={16} aria-hidden /> ดูผลงานที่เห็นผลทั้งหมด</Link>
          <a href="https://baannokkaminseaside.com/" className="inline-flex items-center gap-2 text-sm font-semibold">เปิดเว็บบ้านนกขมิ้น ซีไซด์ หัวหิน <ArrowUpRight size={16} aria-hidden /></a>
        </footer>
      </div>
    </article>
  );
}
