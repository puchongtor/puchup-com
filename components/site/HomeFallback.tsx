import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { WebsiteExamples } from "@/components/site/WebsiteExamples";
import { homeWebsiteExamples } from "@/lib/home-website-examples";
import { corporateContact } from "@/lib/corporate-demo/packages";
import { catalogProducts } from "@/lib/site";

const websiteOptions = [
  {
    id: "project-one",
    title: "เว็บร้านค้าและธุรกิจท้องถิ่น",
    description: "ให้ลูกค้าดูบริการ หาเส้นทาง โทร หรือจองผ่าน LINE ได้ง่าย",
  },
  {
    id: "corporate",
    title: "เว็บบริษัทและผู้รับเหมา",
    description: "รวมบริการ ผลงาน และข้อมูลที่ลูกค้าต้องใช้ก่อนขอใบเสนอราคา",
  },
  {
    id: "shopguide",
    title: "เว็บแคตตาล็อกพร้อมผู้ช่วยเลือกสินค้า",
    description: "ให้ลูกค้าหาสินค้าและถามผ่านแชทก่อนติดต่อร้าน",
  },
];

export function HomeFallback() {
  return (
    <>
      <WebsiteExamples examples={homeWebsiteExamples} lineUrl={corporateContact.lineUrl} />

      <section id="products" aria-labelledby="website-prices" className="scroll-mt-20 border-y border-cream bg-cream/50">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:px-8 md:py-16">
          <h2 id="website-prices" className="text-2xl font-bold text-ink md:text-3xl">เลือกรูปแบบและเทียบราคาเริ่มต้น</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {websiteOptions.map(option => {
              const product = catalogProducts.find(item => item.id === option.id);
              if (!product) return null;
              return (
                <div key={option.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="text-lg font-bold text-ink">{option.title}</h3>
                  <p className="mb-4 mt-2 flex-1 text-sm leading-relaxed text-muted">{option.description}</p>
                  <p className="font-bold text-ink">{product.price}</p>
                  <Link href={option.id === "corporate" ? `${product.href}#packages` : product.href} className="mt-3 inline-flex min-h-10 items-center gap-1 self-start text-sm font-semibold text-apurple hover:underline">
                    ดูรายละเอียดและราคา <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 rounded-xl bg-navy px-5 py-4 text-base">
            <div>
              <h3 className="font-bold">อยากได้เว็บคล้ายตัวอย่างไหน</h3>
              <p className="mt-1 text-sm text-base/75">ส่งลิงก์ตัวอย่างพร้อมบอกประเภทธุรกิจและงบคร่าว ๆ ทาง LINE</p>
            </div>
            <a href={corporateContact.lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-aamber px-4 text-sm font-bold text-navy hover:brightness-95">
              <MessageCircle aria-hidden className="size-4" /> สอบถามทาง LINE
            </a>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-apurple">
            <Link href="/products/" className="hover:underline">ดูบริการอื่นของ PuchUp →</Link>
            <Link href="/guides/" className="hover:underline">อ่านคู่มือสำหรับเจ้าของร้าน →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
