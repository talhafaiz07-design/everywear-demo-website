import Image from "next/image";
import Link from "next/link";
import TiltCard from "@/components/animations/TiltCard";
import type { ProductRow } from "@/types/database";

interface ProductCardProps {
  product: ProductRow;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  // Use the first image from the JSON array, or fallback
  const images = product.images as string[];
  const mainImage = Array.isArray(images) && images.length > 0 ? images[0] : "";
  const hoverImage = Array.isArray(images) && images.length > 1 ? images[1] : mainImage;

  return (
    <TiltCard>
      <Link href={`/shop/${product.slug}`} className="block group space-y-4">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <Image 
            src={mainImage} 
            alt={product.name} 
            fill 
            className="object-cover object-center group-hover:opacity-0 transition-opacity duration-500"
            priority={priority}
          />
          {hoverImage && hoverImage !== mainImage && (
            <Image 
              src={hoverImage} 
              alt={`${product.name} alternate view`} 
              fill 
              className="object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 group-hover:scale-105 transform"
            />
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.sale_price && (
              <span className="bg-red-900 text-white text-[10px] uppercase tracking-widest px-2 py-1 font-medium">Sale</span>
            )}
            {product.is_featured && (
              <span className="bg-gold text-white text-[10px] uppercase tracking-widest px-2 py-1 font-medium">Featured</span>
            )}
          </div>
          
          {/* Stock Warning */}
          {product.stock > 0 && product.stock <= 5 && (
            <div className="absolute bottom-0 left-0 w-full bg-primary/70 backdrop-blur text-primary-foreground text-[10px] uppercase tracking-widest text-center py-1.5 font-medium">
              Only {product.stock} Left
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px] flex items-center justify-center pointer-events-none z-10">
              <span className="bg-primary text-primary-foreground px-6 py-2 uppercase tracking-widest text-sm font-medium">Sold Out</span>
            </div>
          )}
        </div>
        <div className="space-y-1">
          <h3 className="font-medium text-foreground text-sm uppercase tracking-wide truncate pr-2">{product.name}</h3>
          <div className="flex items-center gap-3">
            {product.sale_price ? (
              <>
                <p className="text-red-900 font-medium">৳{product.sale_price.toLocaleString()}</p>
                <p className="text-muted-foreground text-sm line-through">৳{product.price.toLocaleString()}</p>
              </>
            ) : (
              <p className="text-foreground text-sm">৳{product.price.toLocaleString()}</p>
            )}
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
