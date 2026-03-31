"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "@/components/animations/TiltCard";
import SplitText from "@/components/animations/SplitText";

const products = [
  { id: 1, name: "Classic Oxford Formal Shirt", price: "৳4,500", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80" },
  { id: 2, name: "Silk Evening Gown", price: "৳21,000", image: "https://images.unsplash.com/photo-1485230895905-a0bcabd39cd1?auto=format&fit=crop&w=600&q=80" },
  { id: 3, name: "Oversized Heavyweight Hoodie", price: "৳5,500", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80" },
  { id: 4, name: "Structured Leather Tote", price: "৳14,000", image: "https://images.unsplash.com/photo-1502301197179-65228ab57f78?auto=format&fit=crop&w=600&q=80" },
];

export default function BestSellers() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Products slide up and fade in with stagger
      gsap.from(".product-wrapper", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
        },
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      });

      // Images scale from 0.9 to 1 with parallax shift
      gsap.utils.toArray<HTMLElement>(".parallax-image").forEach((img) => {
        gsap.from(img, {
          scrollTrigger: {
            trigger: img.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          },
          scale: 0.9,
          y: 40,
          ease: "none"
        });
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="py-24 px-6 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-border pb-6 overflow-hidden">
        <div className="space-y-4">
          <h2 className="font-heading text-4xl font-semibold text-foreground m-0 p-0 overflow-hidden">
            <SplitText text="Best Sellers" />
          </h2>
          <p className="text-muted-foreground max-w-md">Our most coveted pieces, loved by style connoisseurs across Bangladesh.</p>
        </div>
        <Link href="/shop" className="text-sm tracking-widest uppercase font-medium text-gold hover:text-foreground transition-colors pb-1">
          View All Products
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" style={{ perspective: "1500px" }}>
        {products.map((p) => (
          <div key={p.id} className="product-wrapper">
            <TiltCard>
              <Link href={`/product/${p.id}`} className="block group space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <Image 
                    src={p.image} 
                    alt={p.name} 
                    fill 
                    className="parallax-image object-cover object-center group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-medium text-foreground text-sm uppercase tracking-wide">{p.name}</h3>
                  <p className="text-muted-foreground text-sm">{p.price}</p>
                </div>
              </Link>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  );
}
