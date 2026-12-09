import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { mira } from "@/lib/persona-studio/mira";
import { MiraAwards } from "./MiraAwards";

const base = "/mira-live/";

const disciplines = [
  { name: "เปียโนและเสียงร้อง", asset: "piano", description: "บรรเลงช่วงรับแขก ก่อนเปลี่ยนเป็นเพลงร้องเมื่อถึงช่วงที่แขกพร้อมฟัง", slug: "piano-vocal" },
  { name: "กีตาร์โปร่ง", asset: "guitar", description: "จัดชุดเพลงสำหรับพื้นที่สนทนา และปรับรูปแบบวงตามจุดเล่นของงาน", slug: "acoustic-duo" },
  { name: "ไวโอลิน", asset: "violin", description: "เรียบเรียงท่อนนำและท่อนจบให้รับกับคิวเดินเข้าและจังหวะของพิธี", slug: "violin-ceremony" },
];

export function MiraAbout() {
  return <div className="miraHome miraAbout">
    <section className="miraFrame miraBioOpening" aria-labelledby="mira-bio-title">
      <div>
        <p className="miraLabel">นักร้อง · นักดนตรี · ผู้เรียบเรียง</p>
        <h1 id="mira-bio-title">มิรา วรินทร์</h1>
        <p className="miraBioRoman" lang="en">Mira Warin</p>
        <p className="miraBioLead">เสียงร้องใกล้ชิด เปียโนเรียบง่าย และพื้นที่ให้ทำนองได้หายใจ</p>
        <p>มิราเริ่มจากเปียโนประกอบเสียงร้อง ก่อนนำกีตาร์โปร่งและไวโอลินมาใช้เติมน้ำหนักให้แต่ละเพลง เธอชอบช่วงที่ทำนองเดียวกันเปลี่ยนความรู้สึกได้ ตั้งแต่บรรเลงเบา ๆ ตอนรับแขกไปจนถึงเสียงร้องในเพลงเปิดดินเนอร์</p>
        <div className="miraActions">
          <a href="#mira-journey" className="miraButton">อ่านเส้นทางดนตรี <ArrowDown size={17} aria-hidden /></a>
          <Link href={base + "works/"} className="miraButton miraButtonQuiet">ดูแฟ้มการแสดง <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </div>
      <figure>
        <Image src={base + "assets/session.webp"} alt="มิราฟังเทกกีตาร์ในห้องบันทึกเสียง" fill sizes="(max-width: 760px) 92vw, 55vw" preload />
        <figcaption>มิรา วรินทร์ ในห้องบันทึกเสียง · ฉากสมมติ</figcaption>
      </figure>
    </section>

    <section className="miraBioJourney" id="mira-journey" aria-labelledby="mira-journey-title">
      <div className="miraFrame">
        <div>
          <p className="miraLabel">ประวัติศิลปินสมมติ</p>
          <h2 id="mira-journey-title">เส้นทางดนตรี</h2>
          <p>จากการเล่นประกอบนักร้อง สู่การจัดวงและออกแบบชุดเพลงให้เข้ากับแต่ละเวที</p>
        </div>
        <ol>
          <li><h3>เริ่มจากการฟังวง</h3><p>มิราเริ่มจากเล่นเปียโนประกอบนักร้อง ฝึกปรับคีย์ จับจังหวะ และเว้นพื้นที่ให้เสียงร้อง เมื่อเริ่มเรียนกีตาร์กับไวโอลิน เธอนำวิธีฟังแบบเดียวกันมาใช้ในการเรียบเรียงสำหรับวงเล็ก</p></li>
          <li><h3>เรียบเรียงเพลงตามจังหวะของพิธี</h3><p>งานพิธีทำให้มิราฝึกเขียนท่อนนำที่เล่นวนได้และท่อนจบที่เห็นคิวชัด งานแกลเลอรีและดินเนอร์เพิ่มโจทย์เรื่องระดับเสียง เพื่อให้แขกยังพูดคุยกันได้ระหว่างฟังดนตรี</p></li>
          <li><h3>ทำงานกับทีมเวที</h3><p>เมื่อดูแลวงสำหรับกาลาและเวทีเปิดตัว มิราเพิ่มผังเวที รายการช่องเสียง และการซ้อมคิวร่วมกับพิธีกร ทีมแสง และทีมจอ เพื่อให้แต่ละฝ่ายอ้างอิงกำหนดการฉบับเดียวกัน</p></li>
        </ol>
      </div>
    </section>

    <section className="miraFrame miraSection" aria-labelledby="mira-instruments-title">
      <div className="miraSectionHead">
        <div><p className="miraLabel">ภาพการแสดงสมมติ</p><h2 id="mira-instruments-title">เครื่องดนตรีและรูปแบบวง</h2></div>
        <Link className="miraLink" href={base + "services/"}>ดูบริการทั้งหมด <ArrowUpRight size={17} aria-hidden /></Link>
      </div>
      <ul className="miraDisciplines">{disciplines.map(item => <li key={item.slug}>
        <Link href={base + "services/" + item.slug + "/"}>
          <Image src={base + "assets/" + item.asset + ".webp"} width={684} height={380} alt="" sizes="(max-width: 680px) 92vw, 32vw" />
          <div><h3>{item.name}</h3><ArrowUpRight size={18} aria-hidden /></div>
          <p>{item.description}</p>
        </Link>
      </li>)}</ul>
    </section>

    <MiraAwards preview />

    <section className="miraClosing">
      <div className="miraFrame">
        <h2>เตรียมงานกับมิรา</h2>
        <div><p>เริ่มจากวันที่ สถานที่ และช่วงสำคัญของงาน เพื่อวางรูปแบบวงและคิวการแสดงร่วมกัน</p>
          <Link className="miraButton" href={base + "contact/"}>เปิดแบบเตรียมบรีฟ <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
      </div>
    </section>
  </div>;
}
