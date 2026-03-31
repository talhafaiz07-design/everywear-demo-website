"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Best Sellers", value: "bestsellers" },
];

export default function SortDropdown() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const activeSort = searchParams.get("sort") || "newest";
  const activeLabel = SORT_OPTIONS.find(o => o.value === activeSort)?.label ?? "Newest";

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSelect = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    params.delete("page");
    router.push(`/shop?${params.toString()}`);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 text-sm font-medium border border-border px-4 py-2 hover:bg-muted transition-colors min-w-[200px] justify-between"
      >
        <span>Sort: {activeLabel}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      
      {open && (
        <div className="absolute right-0 top-full mt-1 w-full bg-background border border-border shadow-xl z-20">
          {SORT_OPTIONS.map(opt => (
            <button
              key={opt.value}
              onClick={() => handleSelect(opt.value)}
              className={`w-full text-left px-4 py-3 text-sm hover:bg-muted transition-colors flex items-center gap-2 ${activeSort === opt.value ? "font-semibold text-foreground" : "text-muted-foreground"}`}
            >
              {activeSort === opt.value && <span className="w-1 h-1 rounded-full bg-gold" />}
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
