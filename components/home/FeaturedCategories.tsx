"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "@/components/animations/TiltCard";
import SplitText from "@/components/animations/SplitText";

interface CategoryContent {
  title: string;
  image: string;
  link: string;
}

export default function FeaturedCategories({ categories }: { categories: CategoryContent[] }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Wrapper entrances
      gsap.from(".cat-wrapper", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 75%",
        },
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out"
      });

      // Images scale 0.9 to 1 with parallax on scroll
      gsap.utils.toArray<HTMLElement>(".parallax-category").forEach((img) => {
        gsap.from(img, {
          scrollTrigger: {
            trigger: img.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5
          },
          scale: 0.9,
          y: 40,
          ease: "none"
        });
      });
    }, container);
    return () => ctx.revert();
  }, [categories]); // Re-run if categories prop changes drastically (usually static per load)

  return (
    <section ref={container} className="py-24 px-6 max-w-7xl mx-auto space-y-12 bg-background overflow-hidden">
      <div className="text-center space-y-4">
        <h2 className="font-heading text-4xl font-semibold text-foreground overflow-hidden">
          <SplitText text="Featured Collections" />
        </h2>
        <div className="w-12 h-px bg-gold mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ perspective: "1500px" }}>
        {categories.map((cat, i) => (
          <div key={i} className="cat-wrapper">
            <TiltCard>
              <Link href={cat.link} className="group relative h-[500px] w-full overflow-hidden flex items-end justify-center pb-8 cursor-pointer block">
                {cat.image ? (
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="parallax-category object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-muted" />
                )}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="relative z-10 bg-background/90 backdrop-blur-sm px-8 py-4 opacity-90 group-hover:opacity-100 transition-opacity">
                  <span className="font-heading text-xl uppercase tracking-widest text-foreground">{cat.title}</span>
                </div>
              </Link>
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  );
}
