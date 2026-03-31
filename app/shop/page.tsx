import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import FilterSidebar from "@/components/shop/FilterSidebar";
import SortDropdown from "@/components/shop/SortDropdown";
import ProductGrid from "@/components/shop/ProductGrid";
import PaginationControl from "@/components/shop/PaginationControl";
import type { ProductRow } from "@/types/database";

const PAGE_SIZE = 12;

interface ShopPageProps {
  searchParams: {
    category?: string;
    min_price?: string;
    max_price?: string;
    sizes?: string;
    colors?: string;
    in_stock?: string;
    sort?: string;
    page?: string;
  };
}

export const metadata = {
  title: "Shop | Everywear Bangladesh",
  description: "Browse our full collection of luxury fashion for men and women.",
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const supabase = createClient();

  const page = parseInt(searchParams.page ?? "1");
  const sort = searchParams.sort ?? "newest";
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let query = supabase
    .from("products")
    .select("*", { count: "exact" });

  // Filters
  if (searchParams.category) {
    query = query.eq("category", searchParams.category);
  }
  if (searchParams.min_price) {
    query = query.gte("price", parseInt(searchParams.min_price));
  }
  if (searchParams.max_price) {
    query = query.lte("price", parseInt(searchParams.max_price));
  }
  if (searchParams.in_stock === "true") {
    query = query.gt("stock", 0);
  }
  // Sizes — JSONB array contains
  if (searchParams.sizes) {
    const sizeList = searchParams.sizes.split(",").filter(Boolean);
    if (sizeList.length === 1) {
      query = query.contains("sizes", JSON.stringify([sizeList[0]]));
    }
  }
  // Colors — JSONB array contains by name
  if (searchParams.colors) {
    const colorList = searchParams.colors.split(",").filter(Boolean);
    if (colorList.length === 1) {
      query = query.contains("colors", JSON.stringify([{ name: colorList[0] }]));
    }
  }

  // Sorting
  switch (sort) {
    case "price-asc":
      query = query.order("price", { ascending: true });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false });
      break;
    case "bestsellers":
      query = query.order("is_featured", { ascending: false }).order("created_at", { ascending: false });
      break;
    case "newest":
    default:
      query = query.order("created_at", { ascending: false });
      break;
  }

  // Pagination
  query = query.range(from, to);

  const { data: products, count, error } = await query;

  const totalCount = count ?? 0;
  const productList = (products ?? []) as ProductRow[];

  // Active filter count for display
  const activeFilterLabels = [
    searchParams.category,
    searchParams.sizes,
    searchParams.colors,
    searchParams.in_stock === "true" ? "In Stock" : null,
    searchParams.max_price && searchParams.max_price !== "50000" ? `Up to ৳${parseInt(searchParams.max_price).toLocaleString()}` : null,
  ].filter(Boolean) as string[];

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="border-b border-border py-16 px-6 text-center space-y-3 bg-muted/30">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Everywear Bangladesh</p>
        <h1 className="font-heading text-5xl md:text-6xl font-semibold text-foreground">
          {searchParams.category ?? "All Products"}
        </h1>
        <p className="text-muted-foreground">
          {totalCount} {totalCount === 1 ? "item" : "items"} found
        </p>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-12">
        {/* Active Filter Tags */}
        {activeFilterLabels.length > 0 && (
          <div className="flex items-center gap-3 flex-wrap mb-8 pb-8 border-b border-border">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Active:</span>
            {activeFilterLabels.map(label => (
              <span key={label} className="bg-foreground text-background text-xs uppercase tracking-widest px-3 py-1 font-medium">
                {label}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-16">
          {/* Sidebar */}
          <Suspense fallback={null}>
            <FilterSidebar />
          </Suspense>

          {/* Main Content */}
          <div className="flex-1 min-w-0 space-y-8">
            {/* Sort + Count Row */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground hidden sm:block">
                Showing {from + 1}–{Math.min(to + 1, totalCount)} of {totalCount} products
              </p>
              <Suspense fallback={null}>
                <SortDropdown />
              </Suspense>
            </div>

            {/* Grid */}
            <Suspense fallback={
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[3/4] bg-muted animate-pulse" />
                ))}
              </div>
            }>
              <ProductGrid products={productList} />
            </Suspense>

            {error && (
              <p className="text-sm text-muted-foreground text-center py-8">
                Could not load products. Please ensure your Supabase seed data has been applied.
              </p>
            )}

            {/* Pagination */}
            <Suspense fallback={null}>
              <PaginationControl totalCount={totalCount} pageSize={PAGE_SIZE} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
