import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Compass, Mic2, UsersRound } from "lucide-react";
import type { Studio } from "@/lib/persona-studio/types";
import { LINE_OA_ID, LINE_OA_URL } from "@/lib/puchup-knowledge";
import "./sasina.css";

const base = "/nara-coach/";
const topics = [
  { slug: "keynote-choices", format: "บรรยายบนเวที · 45–60 นาที", title: "กล้าเลือกก้าวถัดไป", icon: Mic2, takeaway: "ผู้ฟังแยกเรื่องที่ตัดสินใจได้ออกจากเรื่องที่ต้องหาข้อมูล แล้วเขียนก้าวแรกที่ลงมือได้ภายในหนึ่งสัปดาห์" },
  { slug: "first-time-leaders", format: "เวิร์กช็อป · ครึ่งวัน", title: "นำทีมครั้งแรก", icon: Compass, takeaway: "ฝึกมอบหมายงานด้วยผลลัพธ์ที่ชัด ขอบเขตการตัดสินใจ และจุดนัดทวน โดยใช้โจทย์จากงานของตัวเอง" },
  { slug: "mentoring-next-generation", format: "วงเรียนรู้ · 2 ชั่วโมง", title: "ส่งต่อให้คนรุ่นถัดไป", icon: UsersRound, takeaway: "ฝึกเลือกจังหวะระหว่างการสอนกับการถาม แล้ววางแผนให้ผู้เรียนลองทำงานหนึ่งชิ้นด้วยตัวเอง" },
];
const featured = ["new-manager-forum", "university-next-step", "mentors-circle"];

export function SasinaHome({ studio }: { studio: Studio }) {
  const works = featured.flatMap(slug => studio.works.filter(work => work.slug === slug));

  return <div className="phHome">
    <section className="phHero" aria-labelledby="ph-title">
      <div className="phWrap phHeroGrid">
        <div className="phHeroCopy">
          <p className="phKicker">{studio.role}</p>
          <h1 id="ph-title">{studio.brand}</h1>
          <p className="phHeroStatement">เมื่อถึงทางแยก<br />เราฝึกเลือกทางได้</p>
          <p className="phHeroIntro">บรรยายและจัดเวิร์กช็อปเรื่องการเริ่มใหม่ การนำทีม และการส่งต่อประสบการณ์ให้คนรุ่นถัดไป</p>
          <div className="phActions">
            <a className="phButton" href="#ph-topics">ดูหัวข้อบรรยาย <ArrowDown size={18} aria-hidden /></a>
            <Link className="phTextLink" href={base + "contact/"}>ติดต่อครูศศิ <ArrowRight size={18} aria-hidden /></Link>
          </div>
        </div>
        <figure className="phHeroImage">
          <Image src={base + "assets/hero.webp"} alt={studio.cover.alt} fill sizes="(max-width: 800px) 100vw, 56vw" preload />
          <figcaption><span>{studio.person}</span><small>ฉากบรรยายสมมติ</small></figcaption>
        </figure>
      </div>
    </section>

    <section className="phWrap phSection" id="ph-topics" aria-labelledby="ph-topic-title">
      <div className="phSectionHead">
        <h2 id="ph-topic-title">หัวข้อบรรยายและเวิร์กช็อป</h2>
        <Link className="phTextLink" href={base + "services/"}>ดูทั้ง {studio.services.length} หัวข้อและหลักสูตร <ArrowUpRight size={18} aria-hidden /></Link>
      </div>
      <ul className="phTopics">{topics.map(({ slug, format, title, icon: Icon, takeaway }) => <li key={slug}>
        <Link href={base + "services/" + slug + "/"}>
          <span className="phTopicIcon"><Icon size={22} strokeWidth={1.55} aria-hidden /></span>
          <p className="phKicker">{format}</p>
          <h3>{title}</h3>
          <p>{takeaway}</p>
          <ArrowRight className="phCardArrow" size={19} aria-hidden />
        </Link>
      </li>)}</ul>
    </section>

    <section className="phQuote" aria-labelledby="ph-quote-title">
      <div className="phWrap">
        <h2 id="ph-quote-title" className="phKicker">ตัวอย่างบทพูด · กล้าเลือกก้าวถัดไป</h2>
        <blockquote>“ลองถามตัวเองว่า เรื่องไหนที่เราอยากรู้เพิ่ม และมีใครสักคนไหมที่เราคุยด้วยได้ภายในสัปดาห์นี้”</blockquote>
        <Link className="phTextLink" href={base + "services/keynote-choices/"}>ดูโครงเรื่องและกิจกรรมบนเวที <ArrowUpRight size={18} aria-hidden /></Link>
      </div>
    </section>

    <section className="phWrap phSection" aria-labelledby="ph-work-title">
      <div className="phSectionHead">
        <div><p className="phKicker">กรณีศึกษาสมมติ</p><h2 id="ph-work-title">ตัวอย่างเวทีและวงเรียนรู้</h2></div>
        <Link className="phTextLink" href={base + "works/"}>ดูทั้ง {studio.works.length} กรณีศึกษา <ArrowUpRight size={18} aria-hidden /></Link>
      </div>
      <ul className="phWork">{works.map(work => <li key={work.slug}>
        <Link href={base + "works/" + work.slug + "/"}>
          <div className="phWorkImage"><Image src={base + "assets/" + work.cover.file + ".webp"} alt={work.cover.alt} fill sizes="(max-width: 680px) 94vw, 33vw" /></div>
          <h3>{work.title}</h3><p>{work.lead}</p>
        </Link>
      </li>)}</ul>
    </section>

    <section className="phProfile" aria-labelledby="ph-profile-title">
      <div className="phWrap phProfileGrid">
        <figure><Image src={base + "assets/backstage.webp"} alt="ศศินาทวนบันทึกและไมโครโฟนก่อนขึ้นเวที" fill sizes="(max-width: 800px) 94vw, 48vw" /><figcaption>เบื้องหลังการบรรยาย · ฉากสมมติ</figcaption></figure>
        <div><h2 id="ph-profile-title">รู้จัก{studio.brand}</h2><p>จากการพาทีมเรียนรู้งานและฝึกพี่เลี้ยง สู่เวทีที่ให้ผู้ฟังได้ทดสอบทางเลือกของตัวเองก่อนกลับไปใช้จริง</p><Link className="phTextLink" href={base + "about/"}>อ่านประวัติและแนวทางการสอน <ArrowUpRight size={18} aria-hidden /></Link></div>
      </div>
    </section>

    <section className="phWrap phSection" aria-labelledby="ph-articles-title">
      <div className="phSectionHead"><h2 id="ph-articles-title">บทอ่านสำหรับก้าวต่อไป</h2><Link className="phTextLink" href={base + "articles/"}>ดูบทความทั้งหมด <ArrowUpRight size={18} aria-hidden /></Link></div>
      <ul className="phReading">{studio.articles.map(article => <li key={article.slug}><Link href={base + "articles/" + article.slug + "/"}>{article.title}<ArrowUpRight aria-hidden size={18} /></Link></li>)}</ul>
    </section>
    <SasinaClosing />
  </div>;
}

export function SasinaAbout({ studio }: { studio: Studio }) {
  return <div className="phHome phAbout">
    <section className="phWrap phProfileGrid phBioHero" aria-labelledby="ph-bio-title">
      <div>
        <p className="phKicker">นักบรรยาย · ผู้ออกแบบการเรียนรู้</p>
        <h1 id="ph-bio-title">{studio.brand}</h1>
        <p className="phFullName">{studio.person} <span lang="en">Sasina Arunwithi</span></p>
        <p>{studio.brand}สนใจช่วงที่คนต้องรับบทใหม่ทั้งที่ยังไม่มั่นใจ ตั้งแต่เริ่มงาน เป็นหัวหน้าครั้งแรก ไปจนถึงวันที่ต้องเปิดทางให้คนรุ่นหลังได้ลองทำเอง</p>
        <Link className="phTextLink" href={base + "works/"}>ดูตัวอย่างเวทีและเวิร์กช็อป <ArrowRight size={18} aria-hidden /></Link>
      </div>
      <figure><Image src={base + "assets/workshop.webp"} alt="ศศินาเดินดูแบบฝึกของผู้เข้าร่วมเวิร์กช็อป" fill sizes="(max-width: 800px) 94vw, 48vw" preload /><figcaption>ศศินา อรุณวิถี · ฉากเวิร์กช็อปสมมติ</figcaption></figure>
    </section>
    <section className="phQuote" aria-labelledby="ph-bio-quote">
      <div className="phWrap"><h2 className="phKicker" id="ph-bio-quote">แนวทางการสอนของ{studio.brand}</h2><blockquote>“ก่อนเล่าถึงสิ่งที่เราเคยทำ ลองฟังก่อนว่าอีกคนกำลังพยายามตัดสินใจเรื่องอะไร”</blockquote></div>
    </section>
    <section className="phWrap phSection" aria-labelledby="ph-journey-title">
      <div className="phSectionHead"><div><p className="phKicker">ประวัติสมมติ</p><h2 id="ph-journey-title">จากการพาทีมเรียนรู้สู่เวทีบรรยาย</h2></div></div>
      <ol className="phTimeline">{studio.profile.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}</ol>
      <div className="phActions"><Link className="phTextLink" href={base + "credentials/"}>ดูการฝึกอบรมและใบรับรองสมมติ <ArrowUpRight size={18} aria-hidden /></Link><Link className="phTextLink" href={base + "process/"}>ดูวิธีออกแบบเวทีร่วมกับผู้จัด <ArrowUpRight size={18} aria-hidden /></Link></div>
    </section>
    <SasinaClosing />
  </div>;
}

function SasinaClosing() {
  return <section className="phClosing">
    <div className="phWrap">
      <div><h2>อยากให้ผู้ฟังทำอะไรได้หลังจบงาน?</h2><p>เลือกหัวข้อและรูปแบบเวที เพื่อดูว่าต้องเตรียมอะไรบ้างก่อนเชิญวิทยากร</p></div>
      <Link className="phButton" href={base + "contact/"}>ติดต่อครูศศิ <ArrowRight size={18} aria-hidden /></Link>
    </div>
  </section>;
}

export function SasinaContactLine() {
  return <section className="phLine" aria-label="ช่องทางติดต่อผ่าน LINE">
    <a href={LINE_OA_URL} target="_blank" rel="noopener noreferrer">
      <Image src={base + "assets/line-brand-icon.png"} alt="" width={44} height={44} />
      <div><strong>เปิด LINE {LINE_OA_ID}</strong><p>ติดต่อ PuchUp เรื่องเว็บตัวอย่าง</p></div>
      <ArrowUpRight size={20} aria-hidden />
    </a>
  </section>;
}
