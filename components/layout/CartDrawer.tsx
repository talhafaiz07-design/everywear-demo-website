"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, Trash2, Heart, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export default function CartDrawer() {
  const { 
    items, 
    savedForLater, 
    isDrawerOpen, 
    toggleDrawer, 
    updateQuantity, 
    removeItem, 
    saveForLater, 
    moveToCart 
  } = useCartStore();
  
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);
  
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[100] transition-opacity duration-300 ${isDrawerOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => toggleDrawer(false)}
      />
      
      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[500px] bg-background border-l border-border z-[110] transform transition-transform duration-300 ease-in-out flex flex-col ${isDrawerOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-heading text-2xl font-semibold">Shopping Bag ({items.length})</h2>
          <button onClick={() => toggleDrawer(false)} className="p-2 hover:bg-muted rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto w-full p-6 space-y-8">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[40vh] text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-xl font-medium text-foreground">Your bag is empty</p>
              <p className="text-muted-foreground max-w-sm">Looks like you haven&apos;t added anything to your bag yet.</p>
              <button onClick={() => toggleDrawer(false)} className="mt-8 px-8 py-3 bg-primary text-primary-foreground font-medium text-sm tracking-widest uppercase hover:bg-gold transition-colors">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={`${item.product_id}-${item.size}-${item.color}`} className="flex gap-4">
                  <div className="relative w-24 h-32 bg-muted flex-shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-medium text-sm text-foreground uppercase tracking-wider pr-4">{item.name}</h3>
                        <p className="font-medium">৳{item.price.toLocaleString()}</p>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">Size: {item.size} | Color: {item.color}</p>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      {/* Stepper */}
                      <div className="flex items-center border border-border">
                        <button onClick={() => updateQuantity(item.product_id, item.size, item.color, item.quantity - 1)} className="p-1 px-3 hover:bg-muted transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product_id, item.size, item.color, item.quantity + 1)} className="p-1 px-3 hover:bg-muted transition-colors">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <button onClick={() => saveForLater(item.product_id, item.size, item.color)} className="p-2 text-muted-foreground hover:text-foreground transition-colors" title="Save for later">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button onClick={() => removeItem(item.product_id, item.size, item.color)} className="p-2 text-muted-foreground hover:text-destructive transition-colors" title="Remove">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Saved for later slice */}
          {savedForLater.length > 0 && (
            <div className="pt-8 border-t border-border mt-8">
              <h3 className="font-medium text-base mb-6">Saved for Later ({savedForLater.length})</h3>
              <div className="space-y-6">
                {savedForLater.map((item) => (
                  <div key={`${item.product_id}-${item.size}-${item.color}`} className="flex gap-4 opacity-75 hover:opacity-100 transition-opacity">
                    <div className="relative w-20 h-28 bg-muted flex-shrink-0 grayscale hover:grayscale-0 transition-all">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-medium text-xs text-foreground tracking-wider">{item.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{item.size} / {item.color}</p>
                        <p className="font-medium text-sm mt-1">৳{item.price.toLocaleString()}</p>
                      </div>
                      <button onClick={() => moveToCart(item.product_id, item.size, item.color)} className="text-xs font-semibold tracking-widest uppercase text-gold hover:text-foreground transition-colors self-start mt-2 border-b border-transparent hover:border-foreground">
                        Move to Bag
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-border bg-card/50 space-y-4">
            <div className="flex items-center justify-between text-base font-medium">
              <span>Subtotal</span>
              <span>৳{subtotal.toLocaleString()}</span>
            </div>
            <p className="text-xs text-muted-foreground">Shipping and taxes calculated at checkout.</p>
            <Link 
              href="/checkout" 
              onClick={() => toggleDrawer(false)}
              className="w-full flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-medium text-sm tracking-widest uppercase hover:bg-gold transition-colors"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </>
  );
}


