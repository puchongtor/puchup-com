import type { Metadata } from "next";
import { Noto_Serif_Thai } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LINE_OA_URL } from "@/lib/puchup-knowledge";
import { realWorks } from "@/lib/works";

const thaiHeading = Noto_Serif_Thai({ subsets: ["thai"], weight: "600", display: "swap" });

export const metadata: Metadata = {
  title: "รู้จัก PuchUp",
  description: "PuchUp ออกแบบเว็บไซต์และระบบสำหรับธุรกิจ ดูผลงานที่เปิดใช้งานจริงและขั้นตอนทำงานตั้งแต่คุยโจทย์จนถึงทดสอบก่อนเปิดใช้",
};

const examples = [
  {
    id: "baandental",
    context: "คลินิกทันตกรรม",
    detail: "คนไข้ดูบริการ ค่ารักษา และวิธีเดินทางก่อนทัก LINE นัดคิว",
    caseHref: "/showcase/results/baandental-local-seo-first-week/",
  },
  {
    id: "advancepro",
    context: "บริษัทอะไหล่อุตสาหกรรม",
    detail: "ฝ่ายจัดซื้อค้นหาอะไหล่และดูแคตตาล็อก ก่อนส่งรหัสรุ่นผ่าน LINE เพื่อขอใบเสนอราคา",
    caseHref: "/showcase/results/advancepro-launch-product-keywords/",
  },
  {
    id: "rabiangprai",
    context: "รีสอร์ทและที่พัก",
    detail: "ผู้เข้าพักดูรูปห้อง สิ่งอำนวยความสะดวก และเปิดหน้าจองห้องพักจากหน้าแรก",
  },
];

const steps = [
  {
    title: "คุยโจทย์และตกลงขอบเขต",
    detail: "ดูว่าลูกค้าถามอะไรบ่อย หรือทีมเสียเวลากับงานไหน แล้วตกลงว่าควรทำหน้าเว็บและระบบอะไรบ้าง",
  },
  {
    title: "ดูหน้าตัวอย่างก่อนเปิดใช้",
    detail: "ลองดูเนื้อหาและเส้นทางที่ลูกค้าจะใช้จริง เช่น ค้นหาสินค้า กดนัดหมาย หรือส่งข้อมูลขอราคา",
  },
  {
    title: "ทดสอบก่อนส่งมอบ",
    detail: "ตรวจบนมือถือและเดสก์ท็อป ลองปุ่มและช่องทางติดต่อที่อยู่ในขอบเขตงาน แล้วสรุปสิ่งที่ต้องดูแลหลังเปิดเว็บ",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#f8f5ef]">
      <section aria-labelledby="about-title" className="relative overflow-hidden bg-[#101b2c] text-[#f9f2e5]">
        <Image src="/images/home/hero-atmosphere.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-linear-to-r from-[#101b2c] via-[#101b2c]/90 to-[#243145]/60" />
        <div className="relative mx-auto max-w-6xl px-5 py-11 sm:px-6 md:px-8 md:py-16">
          <p className="text-sm font-semibold text-[#e1c697]">รู้จัก PuchUp</p>
          <h1 id="about-title" className={`${thaiHeading.className} mt-3 max-w-3xl text-[clamp(1.9rem,5vw,3.5rem)] leading-[1.32]`}>
            เราทำเว็บไซต์และระบบที่ธุรกิจใช้ได้จริง
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#e2dbce] sm:text-lg">
            เราช่วยร้านค้าและบริษัททำเว็บไซต์ที่ลูกค้าใช้ดูบริการ เลือกสินค้า นัดหมาย หรือขอราคาได้ง่ายขึ้น
            รวมถึงทำระบบให้ทีมขายบันทึกงานและติดตามลูกค้าได้ในที่เดียว
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href="#about-work" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#e1c697] px-4 text-sm font-semibold text-[#172033] hover:bg-[#efd6a8]">
              ดูผลงานที่เปิดใช้งานจริง <ArrowRight aria-hidden className="size-4" />
            </a>
            <Link href="/#home-services" className="inline-flex min-h-11 items-center rounded-lg border border-[#e1c697]/55 px-4 text-sm font-semibold hover:bg-white/10">
              ดูบริการ
            </Link>
          </div>
        </div>
      </section>

      <section id="about-work" aria-labelledby="about-work-title" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-9 sm:px-6 md:px-8 md:py-13">
        <h2 id="about-work-title" className={`${thaiHeading.className} text-2xl leading-[1.45] text-ink md:text-3xl`}>ผลงานที่เปิดใช้งานจริง</h2>
        <div className="mt-4 grid gap-4 md:mt-5 md:grid-cols-3">
          {examples.map(example => {
            const work = realWorks.find(item => item.id === example.id);
            if (!work) return null;
            return (
              <article key={work.id} className="flex flex-col overflow-hidden rounded-xl border border-[#ded3c2] bg-[#fffdf9]">
                <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                  <Image src={work.image} alt="" fill sizes="(min-width: 1152px) 350px, (min-width: 768px) 30vw, 92vw" className="object-cover object-top" />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="text-xs font-semibold text-[#694b22]">{example.context}</p>
                  <h3 className="mt-1 text-lg font-bold text-ink">{work.name}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{example.detail}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-[#694b22]">
                    <a href={work.url} target="_blank" rel="noopener noreferrer" aria-label={`เปิดเว็บจริง ${work.name}`} className="inline-flex min-h-10 items-center gap-1 hover:underline">
                      เปิดเว็บจริง <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                    {example.caseHref && (
                      <Link href={example.caseHref} aria-label={`อ่านกรณีศึกษา ${work.name}`} className="inline-flex min-h-10 items-center hover:underline">
                        อ่านกรณีศึกษา
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <Link href="/showcase/" className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[#694b22] hover:underline">
          ดูผลงานเพิ่มเติม <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>

      <section aria-labelledby="about-process-title" className="border-y border-[#ded3c2] bg-[#f1ebe1]">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 md:px-8 md:py-11">
          <h2 id="about-process-title" className={`${thaiHeading.className} text-2xl leading-[1.45] text-ink md:text-3xl`}>เริ่มงานกันอย่างไร</h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-[#ded3c2] bg-[#fffdf9] p-4">
                <h3 className="flex items-start gap-2 font-semibold text-ink">
                  <span aria-hidden className="shrink-0 text-[#846238]">{index + 1}.</span>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="about-contact-title" className="mx-auto max-w-6xl px-5 py-9 sm:px-6 md:px-8 md:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#172438] px-5 py-5 text-[#f9f2e5] sm:px-6">
          <div>
            <h2 id="about-contact-title" className={`${thaiHeading.className} text-xl leading-[1.45] sm:text-2xl`}>มีโจทย์ที่อยากคุยกับเรา?</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#e2dbce]">บอกประเภทธุรกิจและสิ่งที่อยากให้เว็บหรือระบบช่วยทำได้เลย</p>
          </div>
          <a href={LINE_OA_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#e1c697] px-4 text-sm font-semibold text-[#172033] hover:bg-[#efd6a8]">
            คุยทาง LINE <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
