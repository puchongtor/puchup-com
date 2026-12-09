import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const base = "/mira-live/";
const honours = [
  { slug: "live-arrangement", type: "รางวัล", title: "การเรียบเรียงดนตรีสด", body: "ตัวอย่างรางวัลสำหรับการนำเพลงเดียวกันมาเรียบเรียงให้ใช้ได้ทั้งกับเปียโนเดี่ยวและวงขนาดเล็ก", alt: "ถ้วยรางวัลรูปกุญแจซอลสีทองบนฐานไม้", related: "services/session-arrangement/", label: "ดูงานเรียบเรียงเพลง" },
  { slug: "ceremony-performance", type: "รางวัล", title: "การบรรเลงในพิธี", body: "ตัวอย่างรางวัลสำหรับการออกแบบท่อนเข้าและท่อนจบให้รับกับจังหวะเดินเข้าพิธี", alt: "ถ้วยคริสตัลสีอำพันรูปกุญแจซอลและบรรทัดโน้ต", related: "works/garden-vows/", label: "ดูกรณีศึกษาพิธีกลางสวน" },
  { slug: "small-ensemble", type: "รางวัล", title: "การแสดงวงขนาดเล็ก", body: "ตัวอย่างรางวัลสำหรับการจัดสมดุลเสียงร้องและเครื่องดนตรีในพื้นที่จัดงานขนาดเล็ก", alt: "ถ้วยรางวัลบรอนซ์รูปเส้นโค้งคู่", related: "services/acoustic-duo/", label: "ดูรูปแบบวงอะคูสติก" },
  { slug: "stage-collaboration", type: "รางวัล", title: "การออกแบบคิวแสดงร่วมกับทีมเวที", body: "ตัวอย่างรางวัลสำหรับการวางท่อนดนตรีให้ต่อจากภาพและแสงบนเวทีเปิดตัว", alt: "ถ้วยรางวัลสีดำและทองทรงเสี้ยว", related: "works/neon-launch/", label: "ดูกรณีศึกษาเวทีเปิดตัว" },
  { slug: "contemporary-piano", type: "ใบประกาศ", title: "การบรรเลงเปียโนร่วมสมัย", body: "ตัวอย่างใบประกาศด้านการอ่านโน้ต รักษาจังหวะ และเล่นประกอบเสียงร้องในหลายคีย์", alt: "ใบประกาศกรอบไม้พร้อมเส้นขอบสีทอง", related: "services/piano-vocal/", label: "ดูการแสดงเปียโนและร้องสด" },
  { slug: "ensemble-arrangement", type: "ใบประกาศ", title: "การเรียบเรียงสำหรับวงขนาดเล็ก", body: "ตัวอย่างใบประกาศด้านการแบ่งหน้าที่เสียงร้อง เปียโน กีตาร์ และเครื่องสาย เพื่อเรียบเรียงเพลงให้เหมาะกับขนาดวง", alt: "ใบประกาศกรอบสีบรอนซ์พร้อมลวดลายเรขาคณิต", related: "works/studio-session/", label: "ดูกรณีศึกษาในสตูดิโอ" },
  { slug: "live-sound", type: "ใบประกาศ", title: "การทำงานกับทีมเสียงเวที", body: "ตัวอย่างใบประกาศด้านการเตรียมผังเวที รายการช่องเสียง และการซ้อมคิวกับทีมเทคนิค", alt: "ใบประกาศกระดาษสีอุ่นพร้อมตราตกแต่งสีอิฐ", related: "articles/soundcheck-stage-plot/", label: "อ่านคู่มือเตรียมซาวด์เช็ก" },
  { slug: "music-facilitation", type: "ใบประกาศ", title: "การนำกิจกรรมดนตรีกลุ่ม", body: "ตัวอย่างใบประกาศด้านการออกแบบแบบฝึกฟังและเล่นจังหวะสำหรับผู้เข้าร่วมต่างระดับ", alt: "ใบประกาศขอบหมึกสีน้ำเงินเข้มพร้อมลายฟอยล์", related: "services/music-workshop/", label: "ดูเวิร์กช็อปดนตรีกลุ่ม" },
];

export function MiraAwards({ preview = false }: { preview?: boolean }) {
  const groups = preview ? [{ label: "", items: [honours[0], honours[1], honours[4], honours[6]] }] : [
    { label: "รางวัล", items: honours.filter(item => item.type === "รางวัล") },
    { label: "ใบประกาศ", items: honours.filter(item => item.type === "ใบประกาศ") },
  ];
  return <section className={preview ? "miraFrame miraSection miraAwards" : "miraAwards"} aria-label="รางวัลและใบประกาศ">
    {preview && <div className="miraSectionHead"><div><p className="miraLabel">รายการสมมติสำหรับเว็บตัวอย่าง</p><h2>รางวัลและใบประกาศ</h2></div><Link className="miraLink" href={base + "credentials/"}>ดูครบ {honours.length} รายการ <ArrowUpRight size={18} aria-hidden /></Link></div>}
    {groups.map(group => <div className="miraAwardGroup" key={group.label}>
      {group.label && <h2>{group.label}สมมติ</h2>}
      <ul className="miraAwardGrid">{group.items.map(item => <li key={item.slug} id={preview ? undefined : item.slug}>
        <a className="miraAwardImage" href={preview ? base + "credentials/#" + item.slug : base + "assets/award-" + item.slug + ".webp"} aria-label={preview ? "ดูรายละเอียด " + item.title : "เปิดภาพขนาดเต็ม " + item.title}>
          <Image src={base + "assets/award-" + item.slug + ".webp"} alt={item.alt} width={720} height={480} sizes="(max-width: 620px) 47vw, (max-width: 960px) 45vw, 22vw" />
          <ArrowUpRight size={17} aria-hidden />
        </a>
        <div className="miraAwardCopy">
          <p className="miraLabel">{item.type}สมมติ</p>
          <h3>{item.title}</h3>
          {!preview && <><p>{item.body}</p><Link className="miraLink" href={base + item.related}>{item.label} <ArrowUpRight size={15} aria-hidden /></Link></>}
        </div>
      </li>)}</ul>
    </div>)}
  </section>;
}
