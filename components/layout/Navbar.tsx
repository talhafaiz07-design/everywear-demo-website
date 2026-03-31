"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, User } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

export default function Navbar() {
  const pathname = usePathname();
  const { items, toggleDrawer } = useCartStore();
  
  // Calculate total distinct items or total quantity? Usually total quantity.
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  const isHome = pathname === "/";
  
  // Adaptive colors based on page (home hero is dark)
  const navClass = isHome 
    ? "fixed top-0 w-full z-40 bg-transparent text-white border-b border-white/10" 
    : "sticky top-0 w-full z-40 bg-background/90 backdrop-blur-md text-foreground border-b border-border";

  return (
    <header className={`${navClass} transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/shop" className="text-sm tracking-widest uppercase hover:text-gold transition-colors font-medium">Shop</Link>
          <Link href="/category/men" className="text-sm tracking-widest uppercase hover:text-gold transition-colors font-medium">Men</Link>
          <Link href="/category/women" className="text-sm tracking-widest uppercase hover:text-gold transition-colors font-medium">Women</Link>
        </nav>

        {/* Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 font-heading text-2xl font-bold tracking-tight">
          EVERYWEAR
        </Link>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <Link href="/account/dashboard" className="hover:text-gold transition-colors">
            <User className="w-5 h-5" />
          </Link>
          
          <button onClick={() => toggleDrawer(true)} className="relative hover:text-gold transition-colors block">
            <ShoppingBag className="w-5 h-5" />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-white text-[10px] sm:text-xs font-bold w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center rounded-full leading-none">
                {itemCount}
              </span>
            )}
          </button>
        </div>
        
      </div>
    </header>
  );
}
