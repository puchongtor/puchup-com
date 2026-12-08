import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight, ArrowUpRight, BookOpen, CalendarDays, CircleHelp, ClipboardCheck, ClipboardList,
  FileCheck, FileSearch, FileText, FolderOpen, Footprints, GraduationCap, Lightbulb, ListChecks,
  LockKeyhole, MapPin, MessagesSquare, Route, Scale, Video, Wallet, Waypoints,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { articles, lawHref, pages, services } from "@/lib/arin-legal/content";
import { caseStudies, credentials } from "@/lib/arin-legal/profile";
import { articleGuides, coreGuides, serviceGuides } from "@/lib/arin-legal/guides";
import { ConsultationPlanner } from "../planner";
import { ArticleVector } from "../article-vector";

type Props = { params: Promise<{ path?: string[] }> };
type Entry = typeof pages[number];
const imageBase = "/arin-legal/assets/";
const mapQuery = encodeURIComponent("BTS Ari Station Bangkok");
const articleFigures: Record<string, { image: string; caption: string }> = {
  "articles/first-consultation": { image: "documents", caption: "จัดแฟ้มแยกตามประเด็นที่อยากคุย แล้วจดว่าเอกสารต้นฉบับอยู่ที่ไหน" },
  "articles/contract-checklist": { image: "timeline", caption: "จัดร่างสัญญาตามวันและเวอร์ชัน แยกชุดล่าสุดออกจากฉบับที่เคยส่ง" },
  "articles/chat-evidence": { image: "e-signature", caption: "เมื่อเอกสารลงนามถูกส่งต่อในแชต ให้เก็บไฟล์ต้นฉบับแยกจากภาพหน้าจอ" },
  "articles/mediation-prep": { image: "office", caption: "เตรียมข้อเสนอและหลักฐานไว้ในชุดที่เปิดดูร่วมกันได้ระหว่างเจรจา" },
  "articles/timeline": { image: "documents", caption: "แยกไฟล์ต้นทางจากตารางสรุป แล้วใช้รหัสเดียวกันเพื่อเปิดกลับไปตรวจ" },
  "articles/employment-documents": { image: "case-employment", caption: "แยกเอกสารแต่ละงวดเพื่อเทียบเงื่อนไขจ้าง บันทึกเวลา และรายได้" },
  "articles/inheritance-documents": { image: "case-inheritance", caption: "ทำผังครอบครัวคู่กับสารบัญ เพื่อเห็นจุดที่ยังต้องหาเอกสารยืนยัน" },
  "articles/land-documents": { image: "contract-checklist", caption: "อ่านเงื่อนไขในร่างสัญญาคู่กับข้อมูลแปลงที่ยืนยันแล้ว" },
  "articles/e-signature": { image: "chat-evidence", caption: "เก็บไฟล์ที่ลงนามควบคู่กับข้อความหรืออีเมลที่ระบุฉบับของเอกสาร" },
  "articles/legal-fees": { image: "documents", caption: "จดชิ้นงาน วันส่ง และค่าใช้จ่ายของแต่ละช่วงในเอกสารชุดเดียวกัน" },
  "articles/court-letter": { image: "timeline", caption: "บันทึกวันออกเอกสาร วันรับ และวันนัดแยกกัน พร้อมเก็บซองและต้นฉบับ" },
};
const serviceImages: Record<string, string> = {
  contracts: "case-contract", sme: "documents", "civil-disputes": "timeline", mediation: "case-mediation",
  employment: "case-employment", family: "office", inheritance: "case-inheritance", land: "land-documents",
};
const serviceSectionIcons = [MessagesSquare, FolderOpen];
const pageSectionIcons: Record<string, LucideIcon[]> = {
  about: [ListChecks, MessagesSquare],
  office: [MapPin, Video],
  process: [MessagesSquare, Waypoints, ClipboardCheck],
  prepare: [FileText, FolderOpen],
  fees: [MessagesSquare, FileText, CalendarDays],
  faq: [FolderOpen, CalendarDays, Wallet],
  privacy: [LockKeyhole, MapPin, BookOpen],
};
const coreGuideIcons: Record<string, LucideIcon[]> = {
  about: [FileSearch, Waypoints],
  office: [Route, Video],
  services: [FileCheck, Scale],
  process: [ClipboardCheck, ListChecks],
  prepare: [FileText, FolderOpen],
  fees: [FileSearch, Wallet],
  faq: [CircleHelp, LockKeyhole],
  consultation: [ClipboardCheck, MessagesSquare],
  privacy: [FileText, MessagesSquare],
  articles: [FolderOpen, BookOpen],
};
const profilePageImages: Record<string, { name: string; alt: string }> = {
  about: { name: "arin-profile", alt: "อรินท์ วรเมธา ทนายความสมมติ นั่งในห้องรับรอง" },
  process: { name: "arin-consulting", alt: "อรินท์ วรเมธา ทนายความสมมติ รับฟังผู้มาปรึกษาในห้องประชุม" },
  "services/contracts": { name: "arin-contract-review", alt: "อรินท์ วรเมธา ทนายความสมมติ กำลังตรวจร่างสัญญาที่โต๊ะทำงาน" },
};
export const dynamicParams = false;

function InfoCardTitle({ as: Heading = "h2", icon: Icon, children }: {
  as?: "h2" | "h3" | "dt";
  icon: LucideIcon;
  children: ReactNode;
}) {
  return <Heading className="infoCardTitle">
    <span aria-hidden="true"><Icon size={17} strokeWidth={1.65} /></span>
    {children}
  </Heading>;
}

export function generateStaticParams() {
  return pages.map(page => ({ path: page.slug ? page.slug.split("/") : [] }));
}
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const slug = ((await params).path ?? []).join("/");
  const page = pages.find(item => item.slug === slug);
  return page ? { title: page.title, description: page.lead } : {};
}
function Asset({ name, alt, priority = false }: { name: string; alt: string; priority?: boolean }) {
  return <Image src={imageBase + name + ".webp"} alt={alt} width={1376} height={768} sizes="(max-width: 760px) 100vw, 54vw" priority={priority} />;
}
function Cards({ entries, prefix, imageFor, vector = false }: { entries: Entry[]; prefix: string; imageFor?: (slug: string) => string | undefined; vector?: boolean }) {
  return <div className="lawCards">{entries.map(item => {
    const image = imageFor?.(item.slug);
    return <Link className="lawCard" key={item.slug} href={lawHref(prefix + item.slug)}>
      {vector ? <ArticleVector slug={item.slug} /> : image && <div className="cardArt"><Asset name={image} alt="" /></div>}
      <div className="lawCardBody"><h3>{item.title}</h3><p>{item.lead}</p><ArrowUpRight size={17} aria-hidden /></div>
    </Link>;
  })}</div>;
}
function OfficeMap() {
  return <div className="officeMap">
    <div><MapPin size={21} aria-hidden /><h2>จุดอ้างอิงการเดินทาง</h2><p>สถานี BTS อารีย์ ถนนพหลโยธิน กรุงเทพฯ</p><a className="textLink" href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">เปิดแผนที่ใน Google Maps ↗</a></div>
    <iframe title="แผนที่จุดอ้างอิงย่านอารีย์ สถานี BTS อารีย์" src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
  </div>;
}
function CaseStudies({ preview = false }: { preview?: boolean }) {
  return <section id={preview ? "featured-cases" : "case-studies"} className={preview ? "caseBand pagePad" : "caseBand fullCases"}>
    <div className={preview ? "legalWrap" : undefined}>
      <div className="sectionRow"><div><p className="legalEyebrow">ตัวอย่างการทำงาน</p><h2>กรณีศึกษาจำลอง</h2></div>
        {preview && <Link className="textLink" href={lawHref("about") + "#case-studies"}>ดูแฟ้มผลงานทั้งหมด →</Link>}
      </div>
      <p className="caseNotice">โจทย์และชิ้นงานในส่วนนี้เป็นเรื่องสมมติสำหรับสาธิตเว็บไซต์</p>
      <div className="caseGrid">{(preview ? caseStudies.slice(0,3) : caseStudies).map(item => <article className="caseCard" key={item.id} id={preview ? undefined : "case-" + item.id}>
        <div className="cardArt"><Asset name={item.image} alt="" /></div>
        <div className="caseBody"><p className="legalEyebrow">{item.subject} · กรณีจำลอง</p><h3>{item.title}</h3><p>{item.challenge}</p>
          {preview ? <Link className="textLink" href={lawHref("about") + "#case-" + item.id}>อ่านกรณีศึกษา →</Link> : <>
            <dl><dt>แนวทางทำงาน</dt><dd>{item.approach}</dd><dt>ชิ้นงานตัวอย่าง</dt><dd>{item.output}</dd></dl>
            <Link className="textLink" href={lawHref(item.service)}>ดูบริการที่เกี่ยวข้อง →</Link>
          </>}
        </div>
      </article>)}</div>
    </div>
  </section>;
}

function Home() {
  return <>
    <section className="showpieceLegal">
      <div className="showpieceBackdrop"><Asset name="hero-office" alt="" priority /></div>
      <div className="legalWrap legalHero">
        <div className="heroCopy"><p className="legalEyebrow">สำนักงานกฎหมายอรินท์ · กรุงเทพฯ</p><h1>อรินท์ วรเมธา</h1>
          <p className="heroMotto">เข้าใจทางเลือก<br />ก่อนตัดสินใจเรื่องกฎหมาย</p>
          <p className="heroLead">วางทางเลือกเรื่องสัญญา ธุรกิจ และข้อพิพาทให้เห็นชัด พร้อมเอกสารที่ต้องใช้ในขั้นต่อไป</p>
          <div className="lawActions"><Link href={lawHref("consultation")} className="primary">ทดลองนัดปรึกษา <ArrowRight size={17} aria-hidden /></Link><Link href={lawHref("about") + "#case-studies"} className="secondary">ดูกรณีศึกษาจำลอง</Link></div>
        </div>
        <figure className="lawPortrait"><Asset name="portrait" alt="อรินท์ วรเมธา ทนายความสมมติ" priority /><figcaption>อรินท์ วรเมธา <span>บุคคลสมมติ</span></figcaption></figure>
      </div>
      <div className="heroIndex legalWrap" aria-label="สำรวจเว็บไซต์">
        <Link href={lawHref("about")}><span>ประวัติการศึกษาและประสบการณ์</span><ArrowUpRight size={17} aria-hidden /></Link>
        <Link href={lawHref("services")}><span>ขอบเขตบริการกฎหมาย</span><ArrowUpRight size={17} aria-hidden /></Link>
        <Link href={lawHref("office")}><span>สำนักงานและแผนที่</span><ArrowUpRight size={17} aria-hidden /></Link>
      </div>
    </section>
    <CaseStudies preview />
    <section className="legalBand"><div className="legalWrap pagePad"><div className="sectionRow"><h2>เรื่องที่ปรึกษาได้</h2><Link className="textLink" href={lawHref("services")}>ดูบริการทั้งหมด →</Link></div><Cards entries={[services[0],services[2],services[3]]} prefix="services/" /></div></section>
    <section className="legalWrap pagePad officeHighlight">
      <div className="officePhoto"><Asset name="office" alt="ห้องปรึกษาแบบส่วนตัวของสำนักงานสมมติ" /></div>
      <div><p className="legalEyebrow">สำนักงาน · ย่านอารีย์</p><h2>พื้นที่สำหรับคุยรายละเอียดอย่างเป็นส่วนตัว</h2><p>ดูบรรยากาศห้องปรึกษาและแผนที่อ้างอิงจากสถานี BTS อารีย์</p><Link className="textLink" href={lawHref("office")}>ดูสำนักงานและแผนที่ →</Link></div>
    </section>
    <section className="legalBand"><div className="legalWrap pagePad"><div className="sectionRow"><h2>อ่านก่อนคุยทนาย</h2><Link className="textLink" href={lawHref("articles")}>ดูบทความทั้งหมด →</Link></div><Cards entries={articles.slice(0,3)} prefix="articles/" imageFor={slug => slug} /></div></section>
    <section className="legalWrap pagePad"><div className="closingLaw"><div><h2>ยังไม่แน่ใจว่าควรเริ่มจากเอกสารไหน?</h2><p>เลือกหัวข้อและสถานการณ์เพื่อดูรายการเตรียมตัวบนเครื่องของคุณ</p></div><Link className="primary" href={lawHref("consultation")}>เริ่มวางแผนปรึกษา <ArrowRight size={17} aria-hidden /></Link></div></section>
  </>;
}
export default async function LawPage({params}: Props) {
  const slug = ((await params).path ?? []).join("/");
  const page = pages.find(item => item.slug === slug);
  if (!page) notFound();
  if (!slug) return <Home />;
  const parent = slug.includes("/") ? slug.split("/")[0] : undefined;
  const isArticle = parent === "articles";
  const leaf = slug.split("/").at(-1) ?? "";
  const articleGuide = isArticle ? articleGuides[leaf] : undefined;
  const serviceGuide = parent === "services" ? serviceGuides[leaf] : undefined;
  const coreGuide = coreGuides[slug];
  const sectionIcons = serviceGuide ? serviceSectionIcons : pageSectionIcons[slug];
  const supportingFigure = articleFigures[slug];
  const related = page.links?.map(key=>pages.find(item=>item.slug===key)).filter((item): item is Entry=>Boolean(item));
  const profileImage = profilePageImages[slug];
  const image = isArticle ? leaf : profileImage?.name ?? page.image ?? (serviceGuide ? serviceImages[leaf] : undefined);

  return <div className="legalWrap pagePad insideLaw">
    <nav className="lawCrumbs" aria-label="เส้นทางหน้า"><Link href={lawHref()}>หน้าแรก</Link><span aria-hidden>/</span>{parent && <><Link href={lawHref(parent)}>{isArticle ? "บทความ" : "บริการ"}</Link><span aria-hidden>/</span></>}<span aria-current="page">{page.title}</span></nav>
    <article className={isArticle ? "lawArticle" : undefined}>
      <div className={image && !isArticle ? "pageIntro withArt" : "pageIntro"}>
        <div><h1>{page.title}</h1><p>{page.lead}</p></div>
        {image && !isArticle && <div className="officePhoto"><Asset name={image} alt={profileImage?.alt ?? (slug === "office" ? "ห้องประชุมสำนักงานสาธิต" : "")} /></div>}
      </div>
      {isArticle && image && <figure className="articleArt"><Asset name={image} alt="" /></figure>}
      {slug === "services" && <Cards entries={services} prefix="services/" imageFor={slug => serviceImages[slug]} />}
      {slug === "articles" && <Cards entries={articles} prefix="articles/" vector />}
      {slug === "consultation" && <ConsultationPlanner topics={services.map(item=>({title:item.title,prep:item.sections[1][1],href:lawHref("services/"+item.slug)}))} />}
      {page.sections.length > 0 && <div className={isArticle ? "legalProse" : "legalSections"}>{page.sections.map(([heading,body], index) => {
        const Icon = sectionIcons?.[index];
        return <section key={heading}>
          {Icon ? <InfoCardTitle icon={Icon}>{heading}</InfoCardTitle> : <h2>{heading}</h2>}
          <p>{body}</p>
          {index === 1 && supportingFigure && <figure className="inTextArt">
            <Asset name={supportingFigure.image} alt="" />
            <figcaption>{supportingFigure.caption}</figcaption>
          </figure>}
        </section>;
      })}</div>}
      {articleGuide && <div className="articleGuide">
        <section><p className="legalEyebrow">สถานการณ์สมมติ</p><InfoCardTitle icon={Lightbulb}>ตัวอย่างการนำไปใช้</InfoCardTitle><p>{articleGuide.example}</p></section>
        <section><InfoCardTitle icon={ListChecks}>เช็กลิสต์ก่อนลงมือ</InfoCardTitle><ul>{articleGuide.checklist.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section><InfoCardTitle icon={FileSearch}>จุดที่ควรตรวจซ้ำ</InfoCardTitle><p>{articleGuide.pitfall}</p><h3>คำถามสำหรับคุยต่อ</h3><p>{articleGuide.question}</p></section>
      </div>}
      {serviceGuide && <section className="serviceGuide" aria-label="ขั้นตอนและชิ้นงานตัวอย่าง">
        <div><InfoCardTitle icon={Footprints}>เริ่มอย่างไร</InfoCardTitle><p>{serviceGuide.intake}</p></div>
        <div><InfoCardTitle icon={FileSearch}>จะตรวจอะไร</InfoCardTitle><p>{serviceGuide.checks}</p></div>
        <div><InfoCardTitle icon={FileCheck}>ชิ้นงานที่คาดว่าจะได้รับ</InfoCardTitle><p>{serviceGuide.output}</p></div>
        <div><InfoCardTitle icon={Lightbulb}>ตัวอย่างโจทย์สมมติ</InfoCardTitle><p>{serviceGuide.scenario}</p></div>
      </section>}
      {coreGuide && <section className="coreGuide"><h2>{coreGuide.title}</h2><div>{coreGuide.items.map(([heading, text], index) => {
        const Icon = coreGuideIcons[slug]?.[index];
        return <section key={heading}>
          {Icon ? <InfoCardTitle as="h3" icon={Icon}>{heading}</InfoCardTitle> : <h3>{heading}</h3>}
          <p>{text}</p>
        </section>;
      })}</div></section>}
      {slug === "about" && <>
        <section className="credentialPanel" aria-labelledby="credential-title">
          <p className="legalEyebrow">ประวัติสมมติ</p>
          <h2 id="credential-title">การศึกษาและประสบการณ์</h2>
          <p>ชื่อสถาบัน วุฒิการศึกษา และประวัติด้านล่างเป็นข้อมูลสมมติเพื่อแสดงรูปแบบเว็บไซต์สำหรับทนายความ</p>
          <dl>{credentials.map((item, index) => <div key={item.title}>
            <InfoCardTitle as="dt" icon={index === 2 ? MessagesSquare : GraduationCap}>{item.title}</InfoCardTitle>
            <dd>{item.detail}</dd>
          </div>)}</dl>
          <h3>แนวประสบการณ์ในประวัติสมมติ</h3>
          <p>เริ่มจากตรวจเอกสารของธุรกิจบริการและทำงานร่วมกับทีมจัดซื้อ ต่อมารับผิดชอบการทบทวนสัญญาจ้าง ทำสรุปข้อพิพาท และจัดเตรียมข้อมูลสำหรับการเจรจา</p>
        </section>
        <CaseStudies />
      </>}
      {slug === "office" && <OfficeMap />}
      {page.source && <p className="legalSource"><a className="textLink" href={page.source.url} target="_blank" rel="noopener noreferrer">{page.source.label} ↗</a></p>}
      {isArticle && <p className="legalSource text-sm text-[#4f5d55]">คู่มือนี้ใช้เตรียมข้อมูลและเอกสารเบื้องต้น หากต้องตัดสินใจในเรื่องของคุณ ให้ปรึกษาทนายโดยนำข้อเท็จจริงและเอกสารไปตรวจร่วมกัน</p>}
    </article>
    {related && related.length > 0 && <nav className="relatedLaw" aria-label="อ่านต่อ"><h2>อ่านต่อ</h2>{related.map(item=><Link key={item.slug} href={lawHref(item.slug)}>{item.title} <ArrowUpRight size={15} aria-hidden /></Link>)}</nav>}
    {parent === "services" && <Link className="primary serviceCta" href={lawHref("consultation")}>ทดลองวางแผนปรึกษา <ArrowRight size={17} aria-hidden /></Link>}
  </div>;
}
