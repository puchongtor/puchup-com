import { MessageCircle } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { LINE_OA_ID, LINE_OA_URL } from "@/lib/puchup-knowledge";

export const dynamic = "force-static";
export const revalidate = 3600;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <a
        href={LINE_OA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`ติดต่อทาง LINE ${LINE_OA_ID}`}
        className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#007d3c] px-3.5 text-sm font-bold text-white shadow-lg shadow-navy/20 transition-colors hover:bg-[#006732] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007d3c]"
      >
        <MessageCircle aria-hidden className="size-[18px]" />
        LINE
      </a>
    </>
  );
}
