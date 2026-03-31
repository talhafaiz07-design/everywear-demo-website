"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useCallback } from "react";
import { SlidersHorizontal, X } from "lucide-react";

const CATEGORIES = ["Men", "Women", "Accessories", "Hoodies", "Formal", "Casual"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const COLORS = [
  { name: "Black", hex: "#1a1a1a" },
  { name: "White", hex: "#f5f5f5" },
  { name: "Navy", hex: "#1e3a5f" },
  { name: "Beige", hex: "#d4c5a9" },
  { name: "Olive", hex: "#6b7c45" },
  { name: "Burgundy", hex: "#6d1e35" },
];

export default function FilterSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const getParam = (key: string) => searchParams.get(key) ?? "";
  const getArrayParam = (key: string) => searchParams.get(key)?.split(",").filter(Boolean) ?? [];

  const activeCategory = getParam("category");
  const activeSizes = getArrayParam("sizes");
  const activeColors = getArrayParam("colors");
  const minPrice = getParam("min_price") || "0";
  const maxPrice = getParam("max_price") || "50000";
  const inStock = searchParams.get("in_stock") === "true";

  const pushFilter = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page"); // reset page on filter change
    router.push(`/shop?${params.toString()}`);
  }, [router, searchParams]);

  const toggleArrayFilter = useCallback((key: string, value: string) => {
    const current = searchParams.get(key)?.split(",").filter(Boolean) ?? [];
    const next = current.includes(value) 
      ? current.filter(v => v !== value) 
      : [...current, value];
    pushFilter(key, next.join(","));
  }, [searchParams, pushFilter]);

  const clearAllFilters = () => {
    router.push("/shop");
  };

  const hasActiveFilters = activeCategory || activeSizes.length || activeColors.length || inStock || minPrice !== "0" || maxPrice !== "50000";

  const SidebarContent = () => (
    <div className="space-y-8">
      {/* Clear all */}
      {hasActiveFilters && (
        <button onClick={clearAllFilters} className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold hover:text-foreground transition-colors font-medium">
          <X className="w-3 h-3" />
          Clear All Filters
        </button>
      )}

      {/* Category */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Category</h3>
        <div className="space-y-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => pushFilter("category", activeCategory === cat ? "" : cat)}
              className={`w-full text-left text-sm transition-colors font-medium ${activeCategory === cat ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              <span className={`inline-flex items-center gap-2`}>
                {activeCategory === cat && <span className="w-1 h-1 rounded-full bg-gold inline-block" />}
                {cat}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Price Range</h3>
        <div className="space-y-2">
          <input 
            type="range" 
            min="0" 
            max="50000" 
            step="500" 
            value={maxPrice}
            onChange={e => {
              const params = new URLSearchParams(searchParams.toString());
              params.set("max_price", e.target.value);
              params.delete("page");
              router.push(`/shop?${params.toString()}`);
            }}
            className="w-full accent-gold"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>৳0</span>
            <span>৳{parseInt(maxPrice).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Sizes */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Sizes</h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map(size => (
            <button
              key={size}
              onClick={() => toggleArrayFilter("sizes", size)}
              className={`w-10 h-10 text-xs font-medium border transition-colors ${
                activeSizes.includes(size) 
                  ? "bg-foreground text-background border-foreground" 
                  : "bg-transparent text-foreground border-border hover:border-foreground"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Colors</h3>
        <div className="flex flex-wrap gap-2">
          {COLORS.map(color => (
            <button
              key={color.name}
              onClick={() => toggleArrayFilter("colors", color.name)}
              title={color.name}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                activeColors.includes(color.name) 
                  ? "border-foreground scale-110" 
                  : "border-border hover:border-foreground"
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>

      {/* In Stock Toggle */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium">In Stock Only</h3>
          <button
            onClick={() => pushFilter("in_stock", inStock ? "" : "true")}
            className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${inStock ? "bg-foreground" : "bg-muted-foreground/30"}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-background shadow transition-transform duration-200 ${inStock ? "translate-x-5" : "translate-x-0.5"}`} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button 
        onClick={() => setMobileOpen(true)} 
        className="lg:hidden flex items-center gap-2 text-sm font-medium border border-border px-4 py-2 hover:bg-muted transition-colors text-foreground"
      >
        <SlidersHorizontal className="w-4 h-4" />
        Filters {hasActiveFilters && <span className="bg-gold text-primary-foreground text-[10px] rounded-full w-4 h-4 flex items-center justify-center">{[activeCategory, ...activeSizes, ...activeColors].filter(Boolean).length}</span>}
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-80 bg-background p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="font-heading text-xl">Filters</h2>
              <button onClick={() => setMobileOpen(false)}><X className="w-5 h-5" /></button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-24 self-start">
        <h2 className="font-heading text-xl mb-8">Filters</h2>
        <SidebarContent />
      </aside>
    </>
  );
}
