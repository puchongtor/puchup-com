import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ClipboardList, Search } from "lucide-react";
import { LINE_OA_URL } from "@/lib/puchup-knowledge";
import { industryDesignPages, industryDesignHref, industryDesignSeo } from "@/lib/industry-web-design";
import { site } from "@/lib/site";

type Props = { params: Promise<{ industry: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return industryDesignPages.map(([industry]) => ({ industry }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params;
  const page = industryDesignPages.find(([slug]) => slug === industry)?.[1];
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: industryDesignHref(industry) },
    openGraph: { title: page.title, description: page.description, url: industryDesignHref(industry), type: "website", images: [page.demo.image] },
  };
}

export default async function IndustryDesignPage({ params }: Props) {
  const { industry } = await params;
  const page = industryDesignPages.find(([slug]) => slug === industry)?.[1];
  if (!page) notFound();
  const related = industryDesignPages.filter(([slug]) => slug !== industry);
  const seo = industryDesignSeo[industry];
  const serviceUrl = site.url + industryDesignHref(industry);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: page.title, description: page.description, url: serviceUrl, provider: { "@type": "Organization", name: site.name, url: site.url } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: site.url + "/" },
        { "@type": "ListItem", position: 2, name: page.short, item: serviceUrl },
      ] },
    ],
  };

  return <article className="bg-[#f8f4ed] text-navy">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-9 sm:px-8 sm:py-14">
      <nav className="text-sm text-[#685843]" aria-label="เส้นทางหน้า"><Link href="/">หน้าแรก</Link> / <span aria-current="page">{page.short}</span></nav>
      <header className="grid items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="text-3xl font-bold leading-snug sm:text-4xl lg:text-5xl">{page.title}</h1>
          <p className="mt-4 max-w-xl leading-relaxed text-[#5e5449]">{page.description}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={LINE_OA_URL} className="rounded-lg bg-navy px-4 py-3 font-semibold text-white">คุยเรื่องทำเว็บไซต์ทาง LINE</a>
            <Link href={page.demo.href} className="inline-flex items-center gap-2 rounded-lg border border-[#cbbb9f] px-4 py-3 font-semibold">ดูเว็บ {page.demo.title} <ArrowUpRight size={16} aria-hidden /></Link>
          </div>
        </div>
        <figure className="overflow-hidden rounded-xl bg-white shadow-sm">
          <Image src={page.demo.image} alt="" width={900} height={675} sizes="(max-width: 1023px) 92vw, 46vw" className="aspect-[16/10] w-full object-cover object-center" preload />
          <figcaption className="px-4 py-3 text-sm text-[#685843]">{page.demo.title} · เว็บไซต์ตัวอย่างแบรนด์สมมติ</figcaption>
        </figure>
      </header>
      <section>
        <h2 className="text-2xl font-bold">ออกแบบหน้าเว็บตามสิ่งที่ลูกค้าต้องการรู้</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">{page.needs.map(([title, body]) => <section key={title} className="rounded-xl border border-[#e0d5c3] bg-white/70 p-5">
          <ClipboardList className="mb-3 text-[#785330]" size={21} aria-hidden />
          <h3 className="font-semibold">{title}</h3><p className="mt-2 leading-relaxed text-[#5e5449]">{body}</p>
        </section>)}</div>
      </section>
      {seo && <section aria-labelledby="search-intent">
        <h2 id="search-intent" className="text-2xl font-bold">ตัวอย่างการจัดหน้าเว็บตามคำค้น</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[#5e5449]">{seo.audience}</p>
        <ul className="mt-4 divide-y divide-[#d8cbb7] border-y border-[#d8cbb7]">{seo.pages.map(item => <li key={item.href} className="grid gap-2 py-4 sm:grid-cols-[15rem_1fr] sm:gap-5">
          <h3 className="font-semibold">{item.intent}</h3>
          <div><p className="leading-relaxed text-[#5e5449]">{item.description}</p><Link href={item.href} className="mt-2 inline-flex items-center gap-1.5 font-semibold underline underline-offset-4">{item.example} <ArrowUpRight size={16} aria-hidden /></Link></div>
        </li>)}</ul>
      </section>}
      <section className="rounded-xl border border-[#e0d5c3] bg-[#eee5d7] p-5 sm:p-7">
        <h2 className="flex items-center gap-2 text-2xl font-bold"><Search size={22} aria-hidden /> วาง SEO ให้แต่ละหน้าตอบคำค้นชัดเจน</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[#5e5449]">จัดกลุ่มคำค้นตามเจตนาของคนค้นแล้วเลือกหน้าให้เหมาะ วางชื่อหน้า คำอธิบาย ลิงก์ระหว่างหน้า และ sitemap พร้อมวางจุดวัดผลจาก Search Console และช่องทางติดต่อ</p>
        <dl className="mt-4 divide-y divide-[#d8cbb7]">{page.keywords.map(([label, terms]) => <div key={label} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
          <dt className="font-semibold">{label}</dt><dd className="leading-relaxed text-[#5e5449]">{terms}</dd>
        </div>)}</dl>
      </section>
      {seo && <section className="rounded-xl border border-[#e0d5c3] bg-white/70 p-5 sm:p-7">
        <h2 className="text-2xl font-bold">เตรียมข้อมูลก่อนคุยเรื่องเว็บไซต์</h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-[#5e5449]">{seo.brief}</p>
        <a href={LINE_OA_URL} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-navy px-4 py-2 font-semibold text-white">คุยกับ PuchUp ทาง LINE <ArrowUpRight size={16} aria-hidden /></a>
      </section>}
      <section>
        <h2 className="text-2xl font-bold">คำถามก่อนเริ่มทำเว็บไซต์</h2>
        <div className="mt-4 space-y-3">{page.faq.map(([question, answer]) => <section key={question} className="rounded-lg border border-[#e0d5c3] bg-white/70 p-4">
          <h3 className="font-semibold">{question}</h3><p className="mt-1 leading-relaxed text-[#5e5449]">{answer}</p>
        </section>)}</div>
      </section>
      <nav aria-label="บริการออกแบบเว็บไซต์ที่เกี่ยวข้อง" className="flex flex-wrap gap-2">
        {related.map(([slug, service]) => <Link key={slug} href={industryDesignHref(slug)} className="inline-flex items-center gap-2 rounded-lg border border-[#cbbb9f] px-4 py-3 font-semibold">{service.short} <ArrowUpRight size={16} aria-hidden /></Link>)}
      </nav>
    </div>
  </article>;
}
