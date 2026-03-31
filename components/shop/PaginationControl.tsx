"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationControlProps {
  totalCount: number;
  pageSize: number;
}

export default function PaginationControl({ totalCount, pageSize }: PaginationControlProps) {
  const searchParams = useSearchParams();
  const currentPage = parseInt(searchParams.get("page") ?? "1");
  const totalPages = Math.ceil(totalCount / pageSize);

  if (totalPages <= 1) return null;

  const buildHref = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    return `/shop?${params.toString()}`;
  };

  const pages: (number | "...")[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    if (currentPage > 3) pages.push("...");
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);
  }

  return (
    <nav className="flex items-center justify-center gap-1 py-16" aria-label="Pagination">
      <Link
        href={buildHref(currentPage - 1)}
        aria-disabled={currentPage === 1}
        className={`p-2 border border-border hover:bg-muted transition-colors ${currentPage === 1 ? "pointer-events-none opacity-40" : ""}`}
      >
        <ChevronLeft className="w-4 h-4" />
      </Link>

      {pages.map((page, i) => (
        page === "..." ? (
          <span key={`ellipsis-${i}`} className="px-3 py-2 text-sm text-muted-foreground">…</span>
        ) : (
          <Link
            key={page}
            href={buildHref(page)}
            className={`w-10 h-10 flex items-center justify-center text-sm border transition-colors font-medium ${
              page === currentPage 
                ? "bg-foreground text-background border-foreground" 
                : "border-border hover:bg-muted text-foreground"
            }`}
          >
            {page}
          </Link>
        )
      ))}

      <Link
        href={buildHref(currentPage + 1)}
        aria-disabled={currentPage === totalPages}
        className={`p-2 border border-border hover:bg-muted transition-colors ${currentPage === totalPages ? "pointer-events-none opacity-40" : ""}`}
      >
        <ChevronRight className="w-4 h-4" />
      </Link>
    </nav>
  );
}
