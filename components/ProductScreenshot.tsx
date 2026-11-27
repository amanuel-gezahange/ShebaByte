import Image from "next/image";
import type { ProductScreen } from "@/lib/data";

/**
 * Pixel sizes of the files in public/products/pharmatrack, captured at 2×:
 * the whole inventory window (1280×800), four close-ups (756×567) and a phone (390×780).
 */
const DETAIL = { width: 1512, height: 1134 };
const SIZE: Record<ProductScreen, { width: number; height: number }> = {
  inventory: { width: 2560, height: 1600 },
  "inventory-detail": DETAIL,
  pos: DETAIL,
  report: DETAIL,
  team: DETAIL,
  phone: { width: 780, height: 1560 },
};

export function ProductScreenshot({ screen, alt, sizes, preload = false, className }: {
  screen: ProductScreen; alt: string; sizes: string; preload?: boolean; className?: string;
}) {
  return <Image src={`/products/pharmatrack/${screen}.png`} alt={alt} {...SIZE[screen]} sizes={sizes} preload={preload} className={className} />;
}

/** A thin browser-window frame around a screenshot. */
export function Window({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-4 py-2.5" aria-hidden>
        <i className="h-2.5 w-2.5 rounded-full bg-slate-300" /><i className="h-2.5 w-2.5 rounded-full bg-slate-300" /><i className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="ml-3 h-4 flex-1 rounded bg-slate-200/70" />
      </div>
      {children}
    </div>
  );
}
