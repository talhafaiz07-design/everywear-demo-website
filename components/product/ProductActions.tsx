"use client";

import { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag, Check } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import type { ProductRow } from "@/types/database";

interface ProductActionsProps {
  product: ProductRow;
  cartIconRef?: React.RefObject<HTMLButtonElement>;
}

export default function ProductActions({ product }: ProductActionsProps) {
  const sizes = product.sizes as string[];
  const colors = product.colors as { name: string; hex: string }[];

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>(colors?.[0]?.name ?? "");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const { addItem, toggleDrawer } = useCartStore();

  // Mock sold-out logic: if stock < 5, mark the last size as sold out
  const soldOutSizes = product.stock < 5 && sizes.length > 1 ? [sizes[sizes.length - 1]] : [];

  const images = product.images as string[];
  const mainImage = Array.isArray(images) ? images[0] : "";

  const handleAddToCart = () => {
    if (!selectedSize) return;
    setAdding(true);

    addItem({
      product_id: product.id,
      name: product.name,
      price: product.sale_price ?? product.price,
      quantity,
      size: selectedSize,
      color: selectedColor,
      image: mainImage,
    });

    setTimeout(() => {
      setAdding(false);
      toggleDrawer(true);
    }, 600);
  };

  return (
    <div className="space-y-8">
      {/* Title & Price */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{product.category}</p>
        <h1 className="font-heading text-3xl md:text-4xl font-semibold text-foreground leading-tight">{product.name}</h1>
        <div className="flex items-center gap-4 pt-2">
          {product.sale_price ? (
            <>
              <span className="text-2xl font-medium text-red-800">৳{product.sale_price.toLocaleString()}</span>
              <span className="text-lg text-muted-foreground line-through">৳{product.price.toLocaleString()}</span>
              <span className="bg-red-800 text-white text-xs px-2 py-1 uppercase tracking-widest font-medium">Sale</span>
            </>
          ) : (
            <span className="text-2xl font-medium text-foreground">৳{product.price.toLocaleString()}</span>
          )}
        </div>
      </div>

      {/* Stock Indicator */}
      {product.stock === 0 ? (
        <div className="bg-muted text-muted-foreground text-sm text-center py-3 font-medium tracking-widest uppercase">Sold Out</div>
      ) : product.stock <= 5 ? (
        <div className="flex items-center gap-2 text-sm font-medium text-amber-700 bg-amber-500/10 px-4 py-2 border border-amber-500/20">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          Only {product.stock} left in stock — order soon
        </div>
      ) : null}

      {/* Color Picker */}
      {colors && colors.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Color</h3>
            <span className="text-sm font-medium text-foreground">{selectedColor}</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {colors.map(color => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                title={color.name}
                className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === color.name ? "border-foreground scale-110 ring-2 ring-offset-1 ring-foreground" : "border-border hover:border-foreground"}`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Size Selector */}
      {sizes && sizes.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Size</h3>
            <button className="text-xs underline text-muted-foreground hover:text-foreground transition-colors">Size Guide</button>
          </div>
          <div className="flex gap-2 flex-wrap">
            {sizes.map(size => {
              const isSoldOut = soldOutSizes.includes(size);
              return (
                <button
                  key={size}
                  onClick={() => !isSoldOut && setSelectedSize(size)}
                  disabled={isSoldOut}
                  className={`min-w-[3rem] h-12 px-3 text-sm font-medium border transition-all relative ${
                    isSoldOut 
                      ? "border-border text-muted-foreground/40 cursor-not-allowed line-through bg-muted/30" 
                      : selectedSize === size 
                        ? "bg-foreground text-background border-foreground" 
                        : "border-border hover:border-foreground text-foreground"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
          {!selectedSize && (
            <p className="text-xs text-muted-foreground">Please select a size to continue</p>
          )}
        </div>
      )}

      {/* Quantity */}
      <div className="space-y-3">
        <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Quantity</h3>
        <div className="flex items-center border border-border w-fit">
          <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 h-12 hover:bg-muted transition-colors">
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-12 text-center font-medium">{quantity}</span>
          <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="px-4 h-12 hover:bg-muted transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          id="add-to-cart-btn"
          onClick={handleAddToCart}
          disabled={!selectedSize || product.stock === 0 || adding}
          className={`flex-1 h-14 flex items-center justify-center gap-3 font-medium text-sm tracking-widest uppercase transition-all ${
            !selectedSize || product.stock === 0
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : adding
                ? "bg-foreground text-background opacity-80"
                : "bg-foreground text-background hover:bg-gold"
          }`}
        >
          {adding ? (
            <>
              <Check className="w-4 h-4" />
              Added to Bag
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              {product.stock === 0 ? "Sold Out" : "Add to Bag"}
            </>
          )}
        </button>

        <button
          onClick={() => setWishlisted(w => !w)}
          className={`h-14 w-14 flex-shrink-0 border flex items-center justify-center transition-colors ${wishlisted ? "bg-red-500/10 border-red-500/20 text-red-500" : "border-border hover:bg-muted"}`}
        >
          <Heart className={`w-5 h-5 ${wishlisted ? "fill-current text-red-500" : ""}`} />
        </button>
      </div>
    </div>
  );
}
