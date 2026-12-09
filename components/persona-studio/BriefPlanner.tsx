"use client";

import { useState } from "react";
import Link from "next/link";
import { ClipboardCheck } from "lucide-react";

export function BriefPlanner({ services, base, music }: {
  services: { slug: string; title: string }[];
  base: string;
  music: boolean;
}) {
  const [selected, setSelected] = useState(services[0].slug);
  const [format, setFormat] = useState("venue");
  const [show, setShow] = useState(false);

  return <>
    <form className="psPlanner" onSubmit={event => { event.preventDefault(); setShow(true); }}>
      <label>{music ? "รูปแบบการแสดง" : "หลักสูตรหรือหัวข้อ"}<select value={selected} onChange={event => { setSelected(event.target.value); setShow(false); }}>
        {services.map(service => <option key={service.slug} value={service.slug}>{service.title}</option>)}
      </select></label>
      <label>{music ? "ลักษณะสถานที่" : "รูปแบบการเรียนรู้"}<select value={format} onChange={event => { setFormat(event.target.value); setShow(false); }}>
        <option value="venue">{music ? "ห้องจัดงานในอาคาร" : "เวิร์กช็อปที่สถานที่จัดงาน"}</option>
        <option value="other">{music ? "พื้นที่กลางแจ้ง" : "ออนไลน์"}</option>
      </select></label>
      <button className="psButton" type="submit">ดูรายการเตรียมบรีฟ</button>
    </form>
    <div aria-live="polite">{show && <section className="psResult">
      <h2><ClipboardCheck aria-hidden size={22} /> {services.find(service => service.slug === selected)?.title}</h2>
      <p>{music ? "ระบุวันที่ สถานที่ จำนวนแขก และช่วงที่ต้องการดนตรี พร้อมชื่อผู้ประสานงานเวที" : "ระบุกลุ่มผู้ฟัง จำนวนคน เวลาที่มี และพฤติกรรมหนึ่งอย่างที่อยากให้ผู้เข้าร่วมได้ฝึก"}</p>
      <p>{music
        ? format === "venue" ? "ถามเรื่องอุปกรณ์ที่ห้องมี จุดเข้าของ และช่วงเวลาซาวด์เช็ก" : "ตรวจแผนสำรองเมื่อฝนตก จุดไฟ และผู้ดูแลอุปกรณ์กลางแจ้ง"
        : format === "venue" ? "แจ้งผังห้อง อุปกรณ์นำเสนอ และพื้นที่สำหรับทำงานกลุ่ม" : "แจ้งแพลตฟอร์ม ขนาดกลุ่ม และสิทธิ์ในการบันทึกภาพหรือเสียง"}</p>
      <Link className="psTextLink" href={base + "services/" + selected + "/"}>ดูขอบเขตงาน →</Link>
    </section>}</div>
  </>;
}
