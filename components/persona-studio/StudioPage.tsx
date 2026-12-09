import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen, CalendarDays, ClipboardCheck, Compass, FileText, Headphones, Layers, Mic2, Phone, Sparkles } from "lucide-react";
import type { Block, Photo, Story, Studio } from "@/lib/persona-studio/types";
import { BriefPlanner } from "./BriefPlanner";
import { MiraHome } from "./MiraHome";
import { MiraAbout } from "./MiraAbout";
import { MiraAwards } from "./MiraAwards";
import { SasinaAbout, SasinaContactLine, SasinaHome } from "./SasinaPages";
import "./studio.css";

const icons = [Compass, Layers, ClipboardCheck, FileText, CalendarDays];
const sectionKeys = ["about", "services", "works", "articles", "process", "credentials", "contact"] as const;
const baseFor = (studio: Studio) => "/" + studio.id + "/";
const url = (studio: Studio, path = "") => baseFor(studio) + (path ? path + "/" : "");
const asset = (studio: Studio, image: Photo) => baseFor(studio) + "assets/" + image.file + ".webp";
const group = (studio: Studio, key: string) => key === "services" ? studio.services : key === "works" ? studio.works : key === "articles" ? studio.articles : [];
const miraDescriptions: Record<string, string> = {
  about: "รู้จักมิรา วรินทร์ นักร้องและนักดนตรีสมมติ จากการเล่นเปียโนประกอบนักร้องสู่การเรียบเรียงและประสานคิวสำหรับวงสด",
  services: "สำรวจรูปแบบการแสดงของ MIRA Live Studio ตั้งแต่เปียโนร้องสด ไวโอลินสำหรับพิธี ดูโออะคูสติก ไปจนถึงวงดนตรีงานองค์กร",
  works: "แฟ้มการแสดงสมมติ 12 เคสของ MIRA Live Studio พร้อมโจทย์ของผู้จัด รูปแบบวง และวิธีประสานคิวในแต่ละงาน",
  articles: "คู่มือเลือกวงดนตรีสำหรับงานแต่งและเตรียมซาวด์เช็ก พร้อมแนวทางจัดผังเวทีและรายการช่องเสียงให้ทีมสถานที่",
  process: "ขั้นตอนทำงานของ MIRA Live Studio ตั้งแต่รับโจทย์ เลือกวงและชุดเพลง ไปจนถึงซ้อมคิวกับทีมเวที",
  credentials: "แกลเลอรีรางวัลและใบประกาศสมมติของมิรา พร้อมภาพถ้วยรางวัล ใบประกาศ และลิงก์ไปยังตัวอย่างงานที่เกี่ยวข้อง",
  contact: "ทดลองเลือกแนวการแสดงและลักษณะสถานที่ เพื่อดูรายการข้อมูลที่ควรเตรียมก่อนคุยกับทีมดนตรี",
};

function headings(studio: Studio): Record<string, string> {
  const music = studio.id === "mira-live";
  return { about: "รู้จัก" + (music ? studio.person.split(" ")[0] : studio.brand), services: studio.labels[0], works: studio.labels[1], articles: "บทความและคู่มือ", process: "วิธีทำงาน", credentials: music ? "รางวัลและใบประกาศ" : "การเรียนรู้และใบรับรอง", contact: music ? "วางแผนติดต่อ" : "ติดต่อ" + studio.brand };
}

export function studioParams(studio: Studio) {
  return [{ path: [] }, ...sectionKeys.map(key => ({ path: [key] })),
    ...["services", "works", "articles"].flatMap(key => group(studio, key).map(story => ({ path: [key, story.slug] })))];
}

export function studioMetadata(studio: Studio, path: string[]): Metadata {
  const [section, slug] = path;
  const story = slug && group(studio, section).find(item => item.slug === slug);
  const title = story ? story.title : section ? headings(studio)[section] : studio.person;
  return {
    title: title === studio.brand ? title : (title ?? studio.person) + " | " + studio.brand,
    description: story ? story.lead : (studio.id === "mira-live" && miraDescriptions[section]) || studio.pitch,
    robots: { index: false, follow: true },
  };
}

function Picture({ studio, item, priority }: { studio: Studio; item: Photo; priority?: boolean }) {
  return <figure className="psImage">
    <Image src={asset(studio, item)} alt={item.alt} width={1376} height={768} sizes="(min-width: 1100px) 960px, 94vw" preload={priority} />
    {item.caption && <figcaption>{item.caption}</figcaption>}
  </figure>;
}

function Info({ items }: { items: Block[] }) {
  return <div className="psInfo">{items.map((item, index) => {
    const Icon = icons[index % icons.length];
    return <section key={item.title}><Icon aria-hidden size={21} strokeWidth={1.6} /><h3>{item.title}</h3><p>{item.body}</p>
      {item.points && <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>}
    </section>;
  })}</div>;
}

function Cards({ studio, stories, kind, onIndex = false }: { studio: Studio; stories: Story[]; kind: string; onIndex?: boolean }) {
  const Icon = kind === "articles" ? BookOpen : kind === "works" ? Sparkles : Layers;
  const CardHeading = onIndex ? "h2" : "h3";
  return <ul className="psCards">{stories.map(item => <li key={item.slug}><Link href={url(studio, kind + "/" + item.slug)}>
    <Image src={asset(studio, item.cover)} alt={studio.id === "nara-coach" ? item.cover.alt : ""} width={688} height={384} sizes="(min-width: 850px) 350px, 92vw" />
    <div><span className="psKicker"><Icon size={15} aria-hidden /> {item.category ?? headings(studio)[kind]}</span><CardHeading>{item.title}</CardHeading><p>{item.lead}</p><ArrowUpRight className="psCardArrow" size={18} aria-hidden /></div>
  </Link></li>)}</ul>;
}

function Detail({ studio, story, section }: { studio: Studio; story: Story; section: string }) {
  const article = section === "articles";
  const related = story.related?.split("/");
  const relatedStory = related && group(studio, related[0]).find(item => item.slug === related[1]);
  const relatedLabel = relatedStory?.title ?? (story.related === "contact" ? "เปิดแบบเตรียมบรีฟ" : "ดูรายละเอียดที่เกี่ยวข้อง");
  return <>
    {article && <p className="psByline"><BookOpen size={17} aria-hidden /> กองบรรณาธิการ {studio.brand}</p>}
    <Picture studio={studio} item={story.cover} priority />
    {story.facts && <dl className="psFacts">{story.facts.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>}
    {article ? <article className="psProse">{story.blocks.map((item, index) => <section key={item.title}>
      <h2>{item.title}</h2><p>{item.body}</p>
      {item.points && <ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul>}
      {story.photo && index === story.photoAfter && <Picture studio={studio} item={story.photo} />}
    </section>)}
      {story.sources?.length && <section className="psSources"><h2>แหล่งข้อมูล</h2><ul>{story.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.title} ↗</a></li>)}</ul></section>}
    </article> : <>
      <section className="psSection"><h2>{section === "works" ? "วิธีทำงานและสิ่งที่ส่งมอบ" : "ขอบเขต รายละเอียด และการเตรียมตัว"}</h2><Info items={story.blocks.filter(item => item.body !== story.lead)} /></section>
      {story.photo && <Picture studio={studio} item={story.photo} />}
    </>}
    {story.related && <Link className="psTextLink" href={url(studio, story.related)}>{relatedLabel} <ArrowUpRight size={17} aria-hidden /></Link>}
  </>;
}

export function StudioPage({ studio, path }: { studio: Studio; path: string[] }) {
  const [section, slug] = path;
  const labels = headings(studio);
  const stories = section ? group(studio, section) : [];
  const story = slug ? stories.find(item => item.slug === slug) : undefined;
  const music = studio.id === "mira-live";
  const brandMark = music
    ? <span><Headphones aria-hidden size={21} /></span>
    : <Image className="phBrandMark" src={baseFor(studio) + "assets/brand-mark.png"} alt="" width={42} height={42} />;
  const sectionCover = music && section === "process" ? studio.articles[1].cover : studio.cover;
  if (path.length > 2 || (section && !labels[section]) || (slug && !story)) notFound();

  return <div className="psStudio" data-studio={studio.id}>
    <a href="#ps-main" className="psSkip">ข้ามไปเนื้อหา</a>
    <div className="psDemo"><div className="psWrap"><strong>เว็บไซต์ตัวอย่าง · แบรนด์สมมติ</strong><div><Link href={studio.servicePage}>สนใจทำเว็บกับ PuchUp <ArrowUpRight aria-hidden size={13} /></Link> <a href="tel:0880899895"><Phone aria-hidden size={13} /> 088-089-9895</a></div></div></div>
    <header className="psHeader"><div className="psWrap">
      <Link className="psBrand" href={url(studio)}>{brandMark}<strong>{studio.brand}</strong></Link>
      <nav aria-label="เมนูหลัก">{["works", "services", "about", "articles"].map(key => <Link key={key} href={url(studio, key)} aria-current={!music && section === key ? (slug ? "location" : "page") : undefined}>{labels[key]}</Link>)}</nav>
      <Link className="psOutline" href={url(studio, "contact")}>{music ? "เตรียมบรีฟงาน" : labels.contact}</Link>
    </div></header>
    <main id="ps-main">
      {!section ? (music ? <MiraHome /> : <SasinaHome studio={studio} />) : section === "about" ? (music ? <MiraAbout /> : <SasinaAbout studio={studio} />) : <div className="psWrap psInside">
        <nav className="psCrumb" aria-label="เส้นทางหน้า"><Link href={url(studio)}>หน้าแรก</Link> <span aria-hidden>/</span> {story && <><Link href={url(studio, section)}>{labels[section]}</Link> <span aria-hidden>/</span></>} <span aria-current="page">{story?.title ?? labels[section]}</span></nav>
        <header className="psTitle"><p className="psKicker"><Mic2 size={16} aria-hidden /> {story?.category ?? studio.brand}</p><h1>{story?.title ?? labels[section]}</h1>
          {story && <p>{story.lead}</p>}{section === "works" && <p>กรณีศึกษาสมมติสำหรับสาธิตเว็บไซต์</p>}
          {music && !story && section === "articles" && <p>คู่มือสำหรับเจ้าภาพและทีมสถานที่ ตั้งแต่เลือกวงให้เข้ากับพิธีไปจนถึงเตรียมผังเวทีและทวนคิวก่อนเปิดห้อง</p>}
          {!music && !story && section === "services" && <p>เลือกจากกลุ่มผู้ฟัง เวลา และสิ่งที่อยากให้คนลงมือทำหลังจบ มีทั้งการบรรยาย เวิร์กช็อป วงเรียนรู้ และห้องเรียนออนไลน์</p>}
          {!music && !story && section === "articles" && <p>บทอ่านพร้อมตัวอย่างฝึกสำหรับวันที่อยากเริ่มลงมือและวันที่ต้องกลับมาตั้งหลัก</p>}
        </header>
        {story ? <Detail studio={studio} story={story} section={section} /> : stories.length ? <Cards studio={studio} kind={section} stories={stories} onIndex /> : <>
          {section !== "contact" && !(music && section === "credentials") && <Picture studio={studio} item={sectionCover} />}
          {section === "credentials" && (music ? <><p className="psNote">ภาพถ้วยรางวัลและใบประกาศทุกชิ้นเป็นรายการสมมติสำหรับแสดงตัวอย่างเว็บไซต์</p><MiraAwards /></> : <><p className="psNote">ประวัติและใบรับรองสมมติสำหรับสาธิตการจัดหน้าเว็บไซต์</p><Info items={studio.credentials} /></>)}
          {section === "process" && <Info items={studio.process} />}
          {section === "contact" && <>
            {!music && <SasinaContactLine />}
            <BriefPlanner services={studio.services} base={baseFor(studio)} music={music} />
            <p className="psNote">{music ? "แบบทดลองนี้สร้างเช็กลิสต์บนหน้าจอโดยไม่ส่งข้อมูล หากสนใจทำเว็บไซต์ ติดต่อ PuchUp ได้จากแถบบน" : "แบบทดลองนี้แสดงเช็กลิสต์สำหรับเตรียมงานบนหน้าจอ"}</p>
            <Info items={studio.essentials} />
            <section className="psSection"><Picture studio={studio} item={studio.services[0].cover} /></section>
          </>}
        </>}
      </div>}
    </main>
    <footer className="psFooter"><div className="psWrap"><div><Link className={music ? undefined : "psBrand"} href={url(studio)}>{!music && brandMark}{studio.brand}</Link><p>บุคคล แบรนด์ ประวัติ และผลงานสมมติสำหรับสาธิตเว็บไซต์</p></div><nav aria-label="ลิงก์ท้ายหน้า">{["credentials", "process", "contact"].map(key => <Link href={url(studio, key)} key={key}>{labels[key]}</Link>)}</nav></div></footer>
  </div>;
}
