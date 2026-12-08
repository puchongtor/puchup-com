"use client";

import { useState } from "react";
import { ClipboardList } from "lucide-react";

const statusOptions = {
  planning: "กำลังวางแผน",
  dispute: "เริ่มมีข้อขัดแย้ง",
  letter: "ได้รับหนังสือหรือมีวันนัด",
};

export function ConsultationPlanner({ topics }: { topics: { title: string; prep: string; href: string }[] }) {
  const [topic, setTopic] = useState(0);
  const [stage, setStage] = useState<keyof typeof statusOptions>("planning");
  const [plan, setPlan] = useState<{ topic: number; stage: keyof typeof statusOptions }>();
  const selected = plan ? topics[plan.topic] : undefined;
  return (
    <>
      <form className="planner" onSubmit={event => { event.preventDefault(); setPlan({ topic, stage }); }}>
        <label>เรื่องที่อยากเตรียมคุย
          <select value={topic} onChange={event => { setTopic(Number(event.target.value)); setPlan(undefined); }}>
            {topics.map((entry,index) => <option key={entry.title} value={index}>{entry.title}</option>)}
          </select>
        </label>
        <label>สถานการณ์ตอนนี้
          <select value={stage} onChange={event => { setStage(event.target.value as keyof typeof statusOptions); setPlan(undefined); }}>
            {Object.entries(statusOptions).map(([key,label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <button className="primary">ดูรายการเตรียมตัว</button>
      </form>
      {plan && selected && (
        <section className="planResult" aria-label="รายการเตรียมปรึกษา" aria-live="polite">
          <h2 className="infoCardTitle">
            <span aria-hidden="true"><ClipboardList size={17} strokeWidth={1.65} /></span>
            {selected.title}
          </h2>
          <p>{selected.prep}</p>
          {plan.stage === "letter" && <p>เก็บหนังสือครบทุกหน้า จดวันที่ได้รับ และยืนยันวันนัดจากช่องทางทางการที่เกี่ยวข้อง</p>}
          {plan.stage === "dispute" && <p>สรุปว่าตกลงกันเรื่องใดแล้ว และมีประเด็นใดที่ยังเห็นต่าง</p>}
          <p>จดคำถามที่อยากได้คำตอบกับผลที่คุณอยากได้อย่างละหนึ่งข้อ</p>
          <a className="textLink" href={selected.href}>อ่านขอบเขตและเอกสารของบริการนี้ →</a>
        </section>
      )}
    </>
  );
}
