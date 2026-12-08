"use client";

import { useState } from "react";
import { ArrowDown, ArrowUpRight, Search, SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { searchWebsites, websiteFormats, type WebsiteExample, type WebsiteFormat } from "@/lib/website-search";

const quickSearches = ["คลินิก", "คาเฟ่", "รีสอร์ท", "รับสร้างบ้าน", "รถเครน", "ฟิตเนส", "แคตตาล็อกสินค้า"];
const pageSize = 6;
const formats = Object.entries(websiteFormats);

export function WebsiteExamples({ examples, lineUrl }: { examples: WebsiteExample[]; lineUrl: string }) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState<WebsiteFormat | "all">("all");
  const [limit, setLimit] = useState(pageSize);
  const pool = format === "all" ? examples : examples.filter(example => example.format === format);
  const { matches, kind } = searchWebsites(pool, query);

  function search(value: string) {
    setInput(value);
    setQuery(value.trim());
    setLimit(pageSize);
  }

  return (
    <section id="website-examples" aria-labelledby="website-examples-title" className="scroll-mt-20">
      <div data-hero-navy className="bg-navy text-base">
        <div className="mx-auto max-w-6xl px-5 pb-9 pt-10 sm:px-6 md:px-8 md:pb-12 md:pt-14">
          <div className="max-w-3xl">
            <h1 id="website-examples-title" className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-[3.5rem]">
              หาเว็บตัวอย่างสำหรับธุรกิจคุณ
            </h1>
            <p className="mt-3 max-w-2xl text-base/80 sm:text-lg">
              PuchUp รับทำเว็บไซต์สำหรับร้านค้าและธุรกิจ ลองดูผลงานจริง แล้วเลือกรูปแบบและงบที่เหมาะกับคุณ
            </p>
          </div>
          <form role="search" aria-label="ค้นหาตัวอย่างเว็บไซต์" className="mt-6 max-w-3xl" onSubmit={event => {
            event.preventDefault();
            search(input);
          }}>
            <label htmlFor="website-keyword" className="mb-2 block text-sm font-semibold text-aamber">ค้นหาจากประเภทธุรกิจหรือสิ่งที่อยากให้เว็บทำ</label>
            <div className="flex items-center gap-2 rounded-xl bg-white p-1.5 text-ink shadow-md focus-within:ring-2 focus-within:ring-aamber sm:gap-3">
              <Search aria-hidden className="ml-2 size-5 shrink-0 text-muted sm:ml-3" />
              <input id="website-keyword" type="search" value={input} onChange={event => {
                setInput(event.target.value);
                if (!event.target.value) search("");
              }} maxLength={120} placeholder="เช่น คลินิก จองห้องพัก เว็บบริษัท" className="min-w-0 flex-1 bg-transparent py-2 text-base text-ink outline-none placeholder:text-muted" />
              <button type="submit" className="min-h-11 shrink-0 cursor-pointer rounded-lg bg-aamber px-3 font-bold text-navy hover:brightness-95 sm:px-6">ค้นหา</button>
            </div>
          </form>
          <div role="group" aria-label="คำค้นแนะนำ" className="mt-3 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm text-base/70">ลองค้น</span>
            {quickSearches.map(keyword => (
              <button key={keyword} type="button" aria-pressed={query === keyword} onClick={() => {
                setFormat("all");
                search(keyword);
              }} className={`min-h-9 cursor-pointer rounded-full border px-3 text-sm font-medium transition ${query === keyword ? "border-aamber bg-aamber text-navy" : "border-base/25 text-base hover:border-aamber hover:text-aamber"}`}>
                {keyword}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-base">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-7 sm:px-6 md:px-8 md:pb-16 md:pt-9">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div role="status" className="min-w-0 max-w-full">
              <h2 className="break-words text-2xl font-bold text-ink md:text-3xl">
                {kind === "browse" ? (format === "all" ? "ผลงานจริงและเว็บตัวอย่าง" : websiteFormats[format]) : `ผลการค้นหา “${query}”`}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {kind === "similar" && "ไม่พบคำตรงกัน แสดงเว็บไซต์ที่ใกล้เคียง"}
                {kind === "suggested" && "ยังไม่มีตัวอย่างตรงกับคำนี้ ลองดูเว็บแนะนำหรือเลือกคำค้นด้านบน"}
                {(kind === "browse" || kind === "exact") && `${matches.length} เว็บไซต์ให้สำรวจ`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {query && <button type="button" onClick={() => search("")} className="min-h-10 cursor-pointer text-sm font-semibold text-apurple hover:underline">ล้างคำค้น</button>}
              <label className="flex min-h-10 max-w-full items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-ink">
                <SlidersHorizontal aria-hidden className="size-4 shrink-0 text-muted" />
                <span className="sr-only">กรองรูปแบบเว็บไซต์</span>
                <select value={format} onChange={event => {
                  setFormat(event.target.value as WebsiteFormat | "all");
                  setLimit(pageSize);
                }} className="min-w-0 bg-transparent py-2">
                  <option value="all">ทุกรูปแบบ</option>
                  {formats.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
            </div>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-5">
            <a href="#products" className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-apurple hover:underline">ดูรูปแบบและราคา <ArrowDown aria-hidden className="size-4" /></a>
            <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-apurple hover:underline">สอบถามทาง LINE <ArrowUpRight aria-hidden className="size-4" /></a>
          </div>
          <ul className="mt-2 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3">
            {matches.slice(0, limit).map(example => (
              <li key={example.href}>
                <Link href={example.href} target={example.live ? "_blank" : undefined} rel={example.live ? "noopener noreferrer" : undefined} prefetch={false} className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:border-apurple/45 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apurple">
                  <div className="relative aspect-[16/9] overflow-hidden bg-cream">
                    <Image src={example.image} alt="" fill sizes="(max-width: 419px) 100vw, (max-width: 1023px) 50vw, 360px" className={`object-cover transition duration-300 group-hover:scale-[1.03] ${example.live ? "object-top" : ""}`} />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs font-semibold text-apurple">{example.live ? "เว็บใช้งานจริง" : "เว็บตัวอย่าง"} <span aria-hidden>·</span> {websiteFormats[example.format]}</p>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-ink">{example.title}</h3>
                    <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">{example.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-apurple">
                      {example.live ? "เปิดเว็บจริง" : "เปิดตัวอย่าง"} <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          {matches.length > limit && (
            <button type="button" onClick={() => setLimit(value => value + pageSize)} className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-navy px-4 text-sm font-semibold text-navy hover:bg-cream">
              ดูเว็บไซต์เพิ่ม <ArrowDown aria-hidden className="size-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
