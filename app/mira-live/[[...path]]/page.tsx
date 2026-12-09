import type { Metadata } from "next";
import localFont from "next/font/local";
import { StudioPage, studioMetadata, studioParams } from "@/components/persona-studio/StudioPage";
import { mira } from "@/lib/persona-studio/mira";

const heading = localFont({ src: "../fonts/pridi-regular.ttf", weight: "400", variable: "--ps-serif", display: "swap", adjustFontFallback: false });
const body = localFont({
  src: [
    { path: "../fonts/sarabun-thai-400.woff2", weight: "400" },
    { path: "../fonts/sarabun-thai-700.woff2", weight: "700" },
  ],
  variable: "--mira-body",
  display: "swap",
  adjustFontFallback: false,
});
type Props = { params: Promise<{ path?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() { return studioParams(mira); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { return studioMetadata(mira, (await params).path ?? []); }
export default async function Page({ params }: Props) { return <div className={`${heading.variable} ${body.variable}`}><StudioPage studio={mira} path={(await params).path ?? []} /></div>; }
