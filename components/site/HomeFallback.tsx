import { Noto_Serif_Thai } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { brandAssets } from "@/components/Logo";
import { WebsiteExamples, type WebsiteExample } from "@/components/site/WebsiteExamples";
import { WebsiteKeywordSearch } from "@/components/site/WebsiteKeywordSearch";
import { findNiche } from "@/lib/corporate-demo/catalog";
import { demoHref, flagshipSites } from "@/lib/corporate-demo/collection";
import { companyImage } from "@/lib/corporate-demo/demo";
import { homeWebsiteExamples } from "@/lib/home-website-examples";
import { industryDesignPages, industryDesignHref } from "@/lib/industry-web-design";
import { featuredPlusExamples } from "@/lib/project-one/plus-examples";
import { catalogProducts } from "@/lib/site";
import { realWorks } from "@/lib/works";

const thaiHeading = Noto_Serif_Thai({ subsets: ["thai"], weight: "600", display: "swap" });

const homeProductCopy: Record<string, string> = {
  "project-one": "ให้ลูกค้าในย่านค้นหาร้านบน Google ดูบริการ เวลาเปิด และเส้นทาง แล้วโทรหรือนัดหมายผ่าน LINE ได้จากเว็บไซต์",
  corporate: "รวมบริการ ผลงาน และข้อมูลบริษัทไว้ให้ลูกค้าเปรียบเทียบก่อนขอใบเสนอราคา พร้อมวางพื้นฐานให้แต่ละหน้าค้นเจอบน Google",
  shopguide: "ให้ลูกค้าบอกความต้องการในช่องแชท แล้วพาไปดูสินค้าที่เหมาะกับการใช้งาน พร้อมส่งต่อไปคุยกับร้านทาง LINE",
  partner: "ทำงานร่วมกับ PuchUp วางแผนการตลาดออนไลน์ ทำเว็บ และเชื่อมช่องทางที่ลูกค้าใช้ค้นหาและติดต่อธุรกิจ",
  saledesk: "ให้ทีมขายบันทึกการเข้าพบลูกค้าและงานที่ต้องติดตาม แล้วให้ AI ช่วยสรุปเพื่อให้ทีมและผู้จัดการเห็นความคืบหน้าในที่เดียว",
  opscraft: "ออกแบบระบบตามขั้นตอนงานของทีม เช่น จัดเก็บข้อมูลจากแบบฟอร์ม สรุปด้วย AI และรวมข้อมูลไว้ให้ทีมค้นหาได้ง่าย",
};

const websiteExamples: WebsiteExample[] = [
  ...featuredPlusExamples.map(({ type, href, image }): WebsiteExample => ({ type: "plus", title: type, href, image })),
  ...flagshipSites.flatMap((slug): WebsiteExample[] => {
    const niche = findNiche(slug);
    return niche ? [{ type: "corporate", title: niche.title, href: demoHref(slug), image: companyImage(slug) }] : [];
  }),
];

export function HomeFallback() {
  return (
    <>
      <section data-hero-navy aria-labelledby="home-hero-title" className="relative overflow-hidden bg-[#0e182a] text-[#f9f2e5]">
        <Image src="/images/home/hero-atmosphere.jpg" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-35" />
        <div className="absolute inset-0 bg-linear-to-r from-[#0e182a] via-[#0e182a]/95 to-[#15233b]/65" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-3/5 bg-[radial-gradient(ellipse_at_center,#344161_0%,transparent_66%)] opacity-50" />

        <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-4 px-5 py-7 sm:gap-x-8 sm:px-6 sm:py-9 md:grid-cols-[minmax(0,1fr)_0.62fr] md:px-8">
          <div className="min-w-0 self-end">
            <h1 id="home-hero-title" className={`${thaiHeading.className} text-[clamp(1.45rem,4.35vw,3.25rem)] font-semibold leading-[1.3] text-[#f9f2e5]`}>
              <span className="block">รับทำเว็บไซต์</span>
              <span className="block">และระบบสำหรับธุรกิจ</span>
            </h1>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#ded9cf] md:mt-3 md:text-[17px]">
              ช่วยให้ลูกค้าหาคุณเจอ นัดหมาย เลือกสินค้า หรือขอราคาได้ง่ายขึ้น พร้อมระบบช่วยทีมขายและงานหลังบ้าน
            </p>
          </div>

          <Image
            src={brandAssets.squareDark}
            alt="โลโก้วงกลม PuchUp"
            width={1024}
            height={1024}
            className="row-start-1 col-start-2 w-[clamp(4.5rem,21vw,13.5rem)] object-contain justify-self-center [clip-path:circle(45%_at_50.5%_50%)] sm:w-[clamp(9rem,23vw,14.5rem)] md:row-span-2 md:w-[clamp(13rem,22vw,15.5rem)]"
          />

          <div className="col-span-2 flex flex-wrap items-center gap-2.5 self-start md:col-span-1">
            <a href="#home-services" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#e1c697] px-4 text-sm font-semibold text-[#171b22] transition hover:bg-[#f0d7aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e1c697]">
              ดูบริการ <span aria-hidden>↓</span>
            </a>
            <a href="#live-works" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#e1c697]/50 px-4 text-sm font-semibold text-[#f9f2e5] transition hover:border-[#e1c697] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e1c697]">
              ดูตัวอย่างเว็บ <span aria-hidden>↓</span>
            </a>
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-20 bg-[#f3eee5]">
        <div className="mx-auto max-w-6xl px-5 pb-7 pt-4 sm:px-6 md:px-8 md:pb-10 md:pt-5">
          <WebsiteKeywordSearch examples={homeWebsiteExamples} headingClassName={thaiHeading.className} />

          <section id="home-services" aria-labelledby="home-services-title" className="mt-6 scroll-mt-20 overflow-hidden rounded-2xl border border-[#d9cbb7] bg-[#f3eee5] shadow-sm shadow-navy/10 sm:mt-8">
            <header className="border-b border-[#96754b] bg-linear-to-r from-[#111b2b] to-[#243145] px-4 py-5 sm:px-6 sm:py-6 md:px-8">
              <h2 id="home-services-title" className={`${thaiHeading.className} text-2xl font-semibold leading-[1.4] text-[#f7edda] sm:text-3xl md:text-4xl`}>
                เว็บไซต์และระบบสำหรับธุรกิจ
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#e0d7c8] sm:text-[15px]">
                ตั้งแต่ทำเว็บให้ลูกค้าหาคุณเจอ ไปจนถึงจัดระบบงานขายและงานหลังบ้าน
              </p>
            </header>

            <nav aria-label="สินค้า PuchUp" className="grid grid-cols-1 gap-2.5 p-2.5 sm:gap-3 sm:p-5 md:p-6">
              {catalogProducts.map((product) => (
                <Link
                  key={product.id}
                  href={product.href}
                  className="group grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-2.5 rounded-xl border border-[#ded3c2] bg-[#fffdf9] p-2.5 transition hover:border-[#a6885e] hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#846238] sm:items-center sm:gap-5 sm:p-4"
                >
                  <div className="relative aspect-square w-[clamp(3.75rem,18vw,5.5rem)] overflow-hidden rounded-lg bg-navy sm:aspect-[4/3] sm:w-32 md:w-40">
                    <Image
                      src={product.image}
                      alt=""
                      fill
                      className="object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.04]"
                      sizes="(min-width: 768px) 160px, (min-width: 640px) 128px, 88px"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[1rem] font-bold leading-tight text-ink group-hover:text-[#694b22] sm:text-lg">{product.name}</h3>
                    <p className="mt-1 text-sm font-medium leading-snug text-ink">{product.nameTh}</p>
                    <p className="mt-1 max-w-3xl text-sm leading-relaxed text-muted">{homeProductCopy[product.id] ?? product.blurb}</p>
                    <p className="mt-1.5 text-xs font-medium text-[#694b22]">{product.status}</p>
                  </div>
                  <span aria-hidden className="flex size-6 items-center justify-center rounded-full border border-[#d9cbb7] bg-[#f5eee2] text-sm text-[#694b22] transition group-hover:border-[#a6885e] group-hover:bg-[#ecddc8] sm:size-8">→</span>
                </Link>
              ))}
            </nav>
          </section>
          <section aria-labelledby="industry-web-design" className="mt-6 rounded-xl border border-[#d9cbb7] bg-[#fcfaf6] p-4 sm:p-6">
            <h2 id="industry-web-design" className={`${thaiHeading.className} text-xl text-navy`}>รับออกแบบเว็บไซต์เฉพาะธุรกิจ</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {industryDesignPages.map(([slug, page]) => <li key={slug}>
                <Link href={industryDesignHref(slug)} className="flex items-center justify-between gap-2 rounded-lg border border-[#e0d5c3] px-3 py-3 font-semibold text-navy hover:bg-[#f2e9d9]">
                  {page.short}<span aria-hidden>↗</span>
                </Link>
              </li>)}
            </ul>
          </section>
        </div>
      </section>

      <section className="border-t border-cream bg-cream/40">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 md:px-8 md:py-16 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow text-[11px] uppercase text-apurple">Guides</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink md:text-3xl">
                คู่มือสำหรับเจ้าของร้าน
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                รวมคำตอบเรื่องเว็บ หมุด Google และโซเชียล ที่ช่วยให้ตัดสินใจได้ก่อนเริ่มงาน
              </p>
            </div>
            <Link
              href="/guides/"
              className="inline-flex rounded-xl bg-navy px-5 py-3 text-[14px] font-semibold text-base transition hover:opacity-90"
            >
              เปิดคู่มือ →
            </Link>
          </div>
        </div>
      </section>

      <section id="live-works" className="scroll-mt-16 border-t border-cream bg-navy text-base">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 md:px-8 md:py-20 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-[11px] uppercase text-aamber">Showcase</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">งานที่เปิดใช้แล้ว</h2>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-base/65">
                เว็บไซต์ที่เปิดให้ใช้งานจริง พร้อมตัวอย่างระบบเพิ่มเติมใน Showcase
              </p>
            </div>
            <Link
              href="/showcase/"
              className="inline-flex shrink-0 text-[14px] font-semibold text-aamber transition hover:underline"
            >
              เปิด Showcase →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {realWorks.map((work) => (
              <a
                key={work.id}
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-base/10 bg-base/5 transition hover:border-aamber/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={work.image}
                    alt={work.name}
                    fill
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] uppercase tracking-wide text-aamber/90">{work.category}</p>
                  <h3 className="mt-1 text-lg font-bold">{work.name}</h3>
                  <p className="mt-1 text-[13px] text-base/60">{work.nameTh}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <WebsiteExamples examples={websiteExamples} />
    </>
  );
}
