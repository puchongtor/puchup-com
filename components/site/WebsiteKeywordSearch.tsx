"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, BedDouble, BookOpen, BriefcaseBusiness, CarFront, Dumbbell, Factory, HeartPulse, House, Mic2, Music2, PawPrint, Scale, Search, ShoppingBag, Utensils, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { searchWebsites, type WebsiteExample } from "@/lib/website-search";
import { websiteCategories, websiteGoals, type WebsiteCategory, type WebsiteGoal } from "@/lib/website-search-options";

const categories = Object.keys(websiteCategories) as WebsiteCategory[];
const goals = Object.keys(websiteGoals) as WebsiteGoal[];
const pageSize = 6;
const categoryIcons: Record<WebsiteCategory, LucideIcon> = {
  stay: BedDouble,
  food: Utensils,
  health: HeartPulse,
  fitness: Dumbbell,
  retail: ShoppingBag,
  pets: PawPrint,
  automotive: CarFront,
  home: House,
  industrial: Factory,
  professional: BriefcaseBusiness,
  legal: Scale,
  music: Music2,
  coaching: Mic2,
  education: BookOpen,
};

export function WebsiteKeywordSearch({ examples, headingClassName }: { examples: WebsiteExample[]; headingClassName: string }) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<WebsiteCategory>();
  const [goal, setGoal] = useState<WebsiteGoal>();
  const [showAll, setShowAll] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const { matches, kind } = useMemo(() => searchWebsites(examples, query, { category, goal }), [examples, query, category, goal]);
  const resultsVisible = kind !== "browse" || showAll;

  function search(value: string) {
    setInput(value);
    setQuery(value.trim());
    setLimit(pageSize);
  }

  return (
    <section aria-labelledby="website-keyword-title" className="rounded-2xl border border-[#ddd3c4] bg-[#fcfaf6] p-4 text-navy shadow-sm shadow-navy/5 sm:p-6 md:p-8">
      <div className="grid items-center gap-3 sm:gap-4 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-8">
        <h2 id="website-keyword-title" className={`${headingClassName} text-2xl font-semibold leading-[1.4] text-[#172033] sm:text-3xl md:text-4xl`}>
          ค้นหาเว็บตัวอย่าง
        </h2>

        <div className="min-w-0">
          <form role="search" aria-label="ค้นหาเว็บตัวอย่าง" onSubmit={event => {
            event.preventDefault();
            search(input);
          }}>
            <label htmlFor="home-website-keyword" className="sr-only">ค้นหาตามประเภทธุรกิจหรือเป้าหมาย</label>
            <div className="flex items-center gap-2 rounded-xl border border-[#d3c6b3] bg-white p-1 focus-within:border-[#94734a] focus-within:ring-2 focus-within:ring-[#94734a]/25 sm:gap-3">
              <Search aria-hidden className="ml-2 size-5 shrink-0 text-[#806137] sm:ml-3" />
              <input id="home-website-keyword" type="search" value={input} maxLength={120} onChange={event => {
                setInput(event.target.value);
                if (!event.target.value) search("");
              }} placeholder="เช่น รีสอร์ท หรือจองคลาส" className="min-w-0 flex-1 bg-transparent py-2 text-[1rem] text-[#172033] outline-none placeholder:text-[#65605a]" />
              <button type="submit" className="min-h-11 shrink-0 cursor-pointer rounded-lg bg-navy px-3.5 text-sm font-semibold text-white hover:bg-[#29384d] sm:px-5">
                ค้นหา
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="mt-4 border-t border-[#e2dbcf] pt-3 sm:mt-5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <h3 id="website-categories-title" className="text-sm font-semibold text-navy">เลือกหมวดธุรกิจ</h3>
          <div className="flex flex-wrap items-center gap-x-3">
            <label className="grid min-w-0 max-w-[14rem] items-center rounded-md bg-[#f1eee7] text-navy">
              <span className="sr-only">เป้าหมาย</span>
              <select value={goal ?? ""} aria-controls="website-keyword-results" onChange={event => {
                setGoal((event.target.value || undefined) as WebsiteGoal | undefined);
                setLimit(pageSize);
              }} className="min-h-10 w-full min-w-0 cursor-pointer truncate rounded-md bg-transparent px-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806137]">
                <option value="">ทุกเป้าหมาย</option>
                {goals.map(key => <option key={key} value={key}>{websiteGoals[key].label}</option>)}
              </select>
            </label>
            <button type="button" aria-controls="website-keyword-results" onClick={() => {
              search("");
              setCategory(undefined);
              setGoal(undefined);
              setShowAll(true);
            }} className="min-h-10 cursor-pointer text-sm font-semibold text-[#694b22] hover:underline">
              ดูทั้งหมด ({examples.length})
            </button>
          </div>
        </div>

        <div role="group" aria-labelledby="website-categories-title" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map(key => {
            const Icon = categoryIcons[key];
            return (
              <button key={key} type="button" aria-pressed={category === key} aria-controls="website-keyword-results" onClick={() => {
                setCategory(category === key ? undefined : key);
                setLimit(pageSize);
              }} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm font-medium leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806137] sm:px-3 ${category === key ? "bg-[#182438] text-[#fbf4e8]" : "bg-[#f1eee7] text-navy hover:bg-[#eae2d4]"}`}>
                <Icon aria-hidden className={`size-4 shrink-0 ${category === key ? "text-[#e1c697]" : "text-[#806137]"}`} />
                <span className="min-w-0 break-words">{websiteCategories[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div id="website-keyword-results" hidden={!resultsVisible} className="mt-5 scroll-mt-20 border-t border-[#ded5c6] pt-4 sm:mt-6">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <div role="status" className="min-w-0 max-w-full">
            <h3 className="break-words text-lg font-semibold text-[#172033]">
              {query ? `ผลการค้นหา “${query}”` : category ? `ตัวอย่างเว็บกลุ่ม${websiteCategories[category].label}` : goal ? "ตัวอย่างเว็บไซต์ตามเป้าหมาย" : "ผลงานจริงและเว็บไซต์ตัวอย่าง"}
            </h3>
            <p className="mt-1 text-sm text-[#60594e]">
              {kind === "exact" && (matches.length ? `พบ ${matches.length} เว็บไซต์` : "ยังไม่มีตัวอย่างที่ตรงกับตัวเลือกนี้ ลองเปลี่ยนหมวดหรือเป้าหมาย")}
              {kind === "similar" && "แสดงตัวอย่างใกล้เคียงกับคำค้น"}
              {kind === "none" && "ยังไม่มีตัวอย่างที่ตรงกับคำค้นและตัวเลือกนี้"}
              {kind === "browse" && `แสดง ${Math.min(limit, matches.length)} จาก ${matches.length} เว็บไซต์`}
            </p>
          </div>
          <button type="button" onClick={() => {
            search("");
            setCategory(undefined);
            setGoal(undefined);
            setShowAll(false);
          }} className="min-h-9 cursor-pointer text-sm font-semibold text-[#694b22] hover:underline">ล้างการค้นหา</button>
        </div>
        {resultsVisible && matches.length > 0 && (
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {matches.slice(0, limit).map(example => (
              <li key={example.href} className="min-w-0 rounded-xl border border-[#ded5c6] bg-[#fffdf9] transition-colors hover:border-[#ae9674]">
                <Link href={example.href} prefetch={false} target={example.live ? "_blank" : undefined} rel={example.live ? "noopener noreferrer" : undefined} className="group block rounded-t-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#806137]">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-t-[11px] bg-[#eae2d6]">
                    <Image src={example.image} alt="" fill sizes="(min-width: 1024px) 330px, (min-width: 640px) 46vw, 90vw" className={`object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.025] ${example.live ? "object-top" : ""}`} />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-3.5 pb-3 pt-2.5">
                    <div className="min-w-0">
                      <p className="text-xs text-[#694b22]">{example.live ? "เว็บใช้งานจริง" : "เว็บตัวอย่าง"}</p>
                      <p className="mt-0.5 break-words font-semibold leading-snug text-[#172033] group-hover:underline">{example.title}</p>
                    </div>
                    <ArrowUpRight aria-hidden className="size-4 shrink-0 text-[#694b22]" />
                  </div>
                </Link>
                <details className="border-t border-[#eae2d6] px-3.5 text-xs leading-relaxed text-[#60594e]">
                  <summary className="min-h-9 cursor-pointer py-2 font-medium text-[#694b22]">รายละเอียดและคำค้น</summary>
                  <p className="text-sm text-[#51483c]">{example.description}</p>
                  <p className="mt-2 flex flex-wrap gap-1.5">
                    {example.goals.map(key => <span key={key} className="rounded bg-[#efe8dc] px-1.5 py-0.5 text-[#51483c]">{websiteGoals[key].label}</span>)}
                  </p>
                  <p className="pb-3 pt-2 break-words">{example.keywords.join(" · ")}</p>
                </details>
              </li>
            ))}
          </ul>
        )}
        {resultsVisible && matches.length > limit && <button type="button" onClick={() => setLimit(value => value + pageSize)} className="mt-3 min-h-10 cursor-pointer rounded-lg border border-[#ae9674] px-3 text-sm font-semibold text-[#51483c] hover:bg-[#eae2d6]">ดูเว็บไซต์เพิ่ม</button>}
      </div>
    </section>
  );
}
