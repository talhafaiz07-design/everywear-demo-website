import Image from "next/image";
import Link from "next/link";
import type { ProductRow } from "@/types/database";

interface ProductCarouselProps {
  products: ProductRow[];
  title: string;
}

export default function ProductCarousel({ products, title }: ProductCarouselProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="py-16 border-t border-border space-y-8">
      <h2 className="font-heading text-3xl font-semibold text-foreground px-6 lg:px-0">{title}</h2>

      <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide px-6 lg:px-0 snap-x snap-mandatory">
        {products.map(product => {
          const images = product.images as string[];
          const img = Array.isArray(images) ? images[0] : "";

          return (
            <Link
              key={product.id}
              href={`/shop/${product.slug}`}
              className="flex-shrink-0 w-52 md:w-60 group snap-start"
            >
              <div className="relative w-52 md:w-60 aspect-[3/4] overflow-hidden bg-muted mb-3">
                <Image
                  src={img}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.stock === 0 && (
                  <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px] flex items-center justify-center">
                    <span className="bg-primary text-primary-foreground text-xs px-4 py-1 uppercase tracking-widest">Sold Out</span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground uppercase tracking-wide truncate">{product.name}</h3>
                <p className="text-sm text-muted-foreground">
                  ৳{(product.sale_price ?? product.price).toLocaleString()}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
