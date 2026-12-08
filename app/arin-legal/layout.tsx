import type { Metadata } from "next";
import Link from "next/link";
import { IBM_Plex_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import { BriefcaseBusiness, FileText, MapPin, Phone } from "lucide-react";
import "./studio.css";

const serif = Noto_Serif_Thai({ subsets: ["thai"], weight: ["500","600"], variable: "--legal-serif", display: "swap" });
const sans = IBM_Plex_Sans_Thai({ subsets: ["thai","latin"], weight: ["400","500","600","700"], variable: "--legal-sans", display: "swap" });
export const metadata: Metadata = { robots: { index:false, follow:true }, title:{ default:"Arin Legal Studio", template:"%s | Arin Legal Studio" } };

export default function LawLayout({children}: {children: React.ReactNode}) {
  return <div className={`lawStudio ${serif.variable} ${sans.variable}`}>
    <a className="skipLaw" href="#legal-content">ข้ามไปที่เนื้อหา</a>
    <div className="demoBand"><div className="legalWrap"><strong>เว็บไซต์ตัวอย่าง · แบรนด์สมมติ</strong><div><Link href="/corporate/machinery-moving/">สนใจทำเว็บกับ PuchUp</Link><a href="tel:0880899895"><Phone size={13} aria-hidden />088-089-9895</a></div></div></div>
    <header className="lawHeader"><div className="legalWrap headerGrid">
      <Link className="lawBrand" href="/arin-legal/"><span className="lawMark" aria-hidden><span>A</span></span><span>สำนักงานกฎหมายอรินท์<small>ARIN LEGAL STUDIO</small></span></Link>
      <nav aria-label="เมนูหลัก">
        <Link href="/arin-legal/about/">รู้จักทนาย</Link>
        <Link href="/arin-legal/services/">บริการ</Link>
        <Link href="/arin-legal/about/#case-studies">ผลงาน</Link>
        <Link href="/arin-legal/articles/">บทความ</Link>
        <Link href="/arin-legal/office/">สำนักงาน</Link>
      </nav>
      <Link className="primary headerCta" href="/arin-legal/consultation/">ทดลองนัดปรึกษา</Link>
    </div></header>
    <main id="legal-content">{children}</main>
    <footer className="lawFooter"><div className="legalWrap footerGrid">
      <div><Link className="lawBrand" href="/arin-legal/"><span className="lawMark" aria-hidden><span>A</span></span><span>Arin Legal Studio<small>เว็บไซต์ตัวอย่าง · แบรนด์สมมติ</small></span></Link></div>
      <nav aria-label="ลิงก์สำนักงาน"><Link href="/arin-legal/services/"><BriefcaseBusiness size={17} aria-hidden />เรื่องที่ปรึกษาได้</Link><Link href="/arin-legal/prepare/"><FileText size={17} aria-hidden />เตรียมเอกสาร</Link><Link href="/arin-legal/office/"><MapPin size={17} aria-hidden />สำนักงานและแผนที่</Link><Link href="/arin-legal/privacy/">ความเป็นส่วนตัว</Link></nav>
    </div></footer>
  </div>;
}
