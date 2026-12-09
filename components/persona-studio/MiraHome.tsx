import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { mira } from "@/lib/persona-studio/mira";
import "./mira-home.css";

const base = "/mira-live/";
const featured = ["garden-vows", "neon-launch", "gallery-preview"];
const formats = [
  { slug: "piano-vocal", title: "เปียโนและเสียงร้อง", note: "ดินเนอร์ · งานส่วนตัว" },
  { slug: "acoustic-duo", title: "กีตาร์อะคูสติกดูโอ", note: "งานรับรอง · พื้นที่กลางแจ้ง" },
  { slug: "violin-ceremony", title: "ไวโอลินและเครื่องสาย", note: "ช่วงพิธี · เปิดแกลเลอรี" },
  { slug: "corporate-band", title: "วงดนตรีสด", note: "กาลา · เปิดตัวแบรนด์" },
];
const sampleSet = [
  { moment: "รับแขก", arrangement: "เปียโนบรรเลง", detail: "ทำนองโปร่งและจังหวะสบาย ให้แขกคุยกันได้" },
  { moment: "เดินเข้าพิธี", arrangement: "ไวโอลินคู่เปียโน", detail: "เล่นท่อนนำวนได้ แล้วลงท่อนจบตามสัญญาณจากทีมพิธี" },
  { moment: "เปิดดินเนอร์", arrangement: "เสียงร้องกับเปียโน", detail: "เริ่มด้วยเพลงช้า แล้วค่อยเพิ่มจังหวะเมื่อเข้าสู่ช่วงฉลอง" },
];

export function MiraHome() {
  const works = featured.flatMap(slug => mira.works.filter(work => work.slug === slug));

  return <div className="miraHome">
    <section className="miraOpening" aria-labelledby="mira-title">
      <Image src={base + "assets/hero.webp"} alt="" fill sizes="100vw" preload />
      <div className="miraFrame miraOpeningContent">
        <p className="miraLabel">มิรา วรินทร์ · นักร้องและนักดนตรี</p>
        <h1 id="mira-title">MIRA{" "}<span>Live Studio</span></h1>
        <p className="miraOpeningLine">เสียงร้องและเปียโนสด สำหรับช่วงเวลาพิเศษ</p>
        <p className="miraOpeningDetail">จากเพลงเดินเข้าพิธีไปจนถึงดินเนอร์และเวทีกาลา เติมกีตาร์หรือไวโอลินให้เข้ากับบรรยากาศของงาน</p>
        <div className="miraActions">
          <a className="miraButton" href="#mira-performances">ชมแฟ้มการแสดง <ArrowDown size={17} aria-hidden /></a>
          <Link className="miraButton miraButtonQuiet" href={base + "contact/"}>เตรียมบรีฟการแสดง <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </div>
      <p className="miraPortraitNote">มิรา วรินทร์ · บุคคลสมมติ</p>
    </section>

    <section className="miraFrame miraSection" id="mira-performances" aria-labelledby="mira-work-title">
      <div className="miraSectionHead">
        <div><p className="miraLabel">กรณีศึกษาสมมติ</p><h2 id="mira-work-title">บนเวทีของมิรา</h2></div>
        <Link className="miraLink" href={base + "works/"}>ดูทั้ง {mira.works.length} กรณีศึกษา <ArrowUpRight size={18} aria-hidden /></Link>
      </div>
      <ul className="miraWorks">{works.map(work => (
        <li key={work.slug}>
          <Link href={base + "works/" + work.slug + "/"}>
            <Image src={base + "assets/" + work.cover.file + ".webp"} alt="" fill sizes="(max-width: 680px) 92vw, 56vw" />
            <div className="miraWorkCopy">
              <p className="miraLabel">{work.category?.split(" · ")[0]}</p>
              <h3>{work.title}</h3>
              <p>{work.lead}</p>
            </div>
            <ArrowUpRight className="miraWorkArrow" size={20} aria-hidden />
          </Link>
        </li>
      ))}</ul>
    </section>

    <section className="miraSet" aria-labelledby="mira-set-title">
      <div className="miraFrame miraSetInner">
        <figure><Image src={base + "assets/ballroom.webp"} width={684} height={380} sizes="(max-width: 820px) 92vw, 49vw" alt="การแสดงสมมติของมิราที่แกรนด์เปียโนในห้องบอลรูม" /><figcaption>ฉากการแสดงสมมติ · ดินเนอร์ในห้องบอลรูม</figcaption></figure>
        <div>
          <h2 id="mira-set-title">เลือกเสียงให้เข้ากับงาน</h2>
          <ul className="miraFormats">{formats.map(format => (
            <li key={format.slug}><Link href={base + "services/" + format.slug + "/"}>
              <span><strong>{format.title}</strong><small>{format.note}</small></span>
              <ArrowRight size={18} aria-hidden />
            </Link></li>
          ))}</ul>
          <Link className="miraLink" href={base + "services/"}>ดูรูปแบบการแสดงทั้งหมด <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </div>
    </section>

    <section className="miraFrame miraSection miraSampleSet" aria-labelledby="mira-sample-title">
      <div className="miraSectionHead">
        <div><p className="miraLabel">แผนเพลงสมมติสำหรับงานแต่ง</p><h2 id="mira-sample-title">จากรับแขกถึงเปิดดินเนอร์</h2></div>
        <Link className="miraLink" href={base + "works/ballroom-evening/"}>ดูกรณีศึกษาดินเนอร์บอลรูม <ArrowUpRight size={17} aria-hidden /></Link>
      </div>
      <ol>{sampleSet.map(item => <li key={item.moment}>
        <p className="miraLabel">{item.moment}</p>
        <h3>{item.arrangement}</h3>
        <p>{item.detail}</p>
      </li>)}</ol>
    </section>

    <section className="miraFrame miraSection miraArtistTeaser" aria-labelledby="mira-artist-title">
      <Image src={base + "assets/piano.webp"} alt="มิราร้องและเล่นแกรนด์เปียโนบนเวทีแสงอุ่น ฉากสมมติ" width={684} height={380} sizes="(max-width: 680px) 92vw, 45vw" />
      <div>
        <p className="miraLabel">โปรไฟล์ศิลปินสมมติ</p>
        <h2 id="mira-artist-title">รู้จักมิรา วรินทร์</h2>
        <p>จากการเล่นเปียโนประกอบนักร้อง สู่การเรียบเรียงเพลงและจัดวงสำหรับพิธี งานเลี้ยง และเวทีเปิดตัว</p>
        <Link className="miraLink" href={base + "about/"}>อ่านประวัติศิลปิน <ArrowUpRight size={17} aria-hidden /></Link>
        <Link className="miraLink" href={base + "credentials/"}>รางวัลและใบประกาศ <ArrowUpRight size={17} aria-hidden /></Link>
      </div>
    </section>

    <section className="miraFrame miraSection miraEditorial" aria-labelledby="mira-prep-title">
      <div>
        <h2 id="mira-prep-title">ก่อนเปิดเวที</h2>
        <p>วางเพลงตามช่วงพิธี ทวนผังเวที และเตรียมคิวให้วงกับทีมสถานที่ใช้แผนเดียวกัน</p>
        <Link className="miraLink" href={base + "process/"}>ดูวิธีทำงานกับมิรา <ArrowUpRight size={17} aria-hidden /></Link>
      </div>
      <ul>{mira.articles.map(article => (
        <li key={article.slug}><Link href={base + "articles/" + article.slug + "/"}>
          <Image src={base + "assets/" + article.cover.file + ".webp"} width={176} height={112} alt="" />
          <span><small>{article.category}</small><strong>{article.title}</strong></span>
          <ArrowUpRight size={17} aria-hidden />
        </Link></li>
      ))}</ul>
    </section>

    <section className="miraClosing">
      <div className="miraFrame">
        <h2>ให้ดนตรีมีที่ทาง<br />ในงานของคุณ</h2>
        <div><p>เลือกประเภทงานและลักษณะสถานที่ เพื่อดูรายละเอียดที่ควรส่งให้ทีมดนตรีก่อนคุยเรื่องคิว</p>
          <Link className="miraButton" href={base + "contact/"}>เปิดแบบเตรียมบรีฟ <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  </div>;
}
