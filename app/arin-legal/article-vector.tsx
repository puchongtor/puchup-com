import {
  CalendarDays, ClipboardList, FileCheck2, FileSignature, FolderOpen,
  Handshake, Landmark, MapPinned, MessageSquareText, Network, ReceiptText,
  type LucideIcon,
} from "lucide-react";

const articleIcons: Record<string, LucideIcon> = {
  "first-consultation": ClipboardList,
  timeline: CalendarDays,
  "contract-checklist": FileCheck2,
  "chat-evidence": MessageSquareText,
  "mediation-prep": Handshake,
  "employment-documents": FolderOpen,
  "inheritance-documents": Network,
  "land-documents": MapPinned,
  "e-signature": FileSignature,
  "legal-fees": ReceiptText,
  "court-letter": Landmark,
};

export function ArticleVector({ slug }: { slug: string }) {
  const Icon = articleIcons[slug] ?? ClipboardList;
  return (
    <div className="articleVector" aria-hidden="true">
      <svg className="articleVectorLines" viewBox="0 0 360 140" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M-20 117H380M-20 23H380M34-12v165m292-165v165" />
        <path d="M97 144V68a83 83 0 1 1 166 0v76M108 144V68a72 72 0 1 1 144 0v76" />
        <path d="M49 70h18m226 0h18" />
      </svg>
      <span className="articleVectorBadge"><Icon size={45} strokeWidth={1.35} /></span>
    </div>
  );
}
