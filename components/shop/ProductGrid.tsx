"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "@/components/shop/ProductCard";
import type { ProductRow } from "@/types/database";

interface ProductGridProps {
  products: ProductRow[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".product-card-item", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: { amount: 0.6, from: "start" },
        ease: "power3.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
        }
      });
    }, gridRef);
    return () => ctx.revert();
  }, [products]);

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center col-span-full space-y-4">
        <p className="font-heading text-3xl text-foreground">No products found</p>
        <p className="text-muted-foreground">Try adjusting your filters to discover more items.</p>
      </div>
    );
  }

  return (
    <div 
      ref={gridRef}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12"
      style={{ perspective: "1500px" }}
    >
      {products.map((product, i) => (
        <div key={product.id} className="product-card-item">
          <ProductCard product={product} priority={i < 6} />
        </div>
      ))}
    </div>
  );
}
