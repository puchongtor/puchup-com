import type { Metadata } from "next";
import localFont from "next/font/local";
import { StudioPage, studioMetadata, studioParams } from "@/components/persona-studio/StudioPage";
import { nara } from "@/lib/persona-studio/nara";

const heading = localFont({ src: "../fonts/noto-serif-thai.ttf", weight: "100 900", variable: "--ps-serif", display: "swap", adjustFontFallback: false });
type Props = { params: Promise<{ path?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() { return studioParams(nara); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { return studioMetadata(nara, (await params).path ?? []); }
export default async function Page({ params }: Props) { return <div className={heading.variable}><StudioPage studio={nara} path={(await params).path ?? []} /></div>; }
