"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/animations/SplitText";

export default function BrandStory() {
  const container = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Scale + Parallax effect
      gsap.fromTo(imageRef.current, 
        { yPercent: -15, scale: 0.85 },
        {
          yPercent: 20,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
      
      gsap.from(".story-para", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 60%",
        },
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full h-[600px] md:h-[800px] flex items-center justify-center overflow-hidden">
      {/* Parallax Image Container */}
      <div className="absolute inset-0 w-full h-[120%] -top-[10%] z-0">
        <Image 
          ref={imageRef}
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1920&q=80"
          alt="Everywear Factory"
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-3xl text-white space-y-6">
        <h2 className="font-heading text-3xl md:text-5xl lg:text-7xl font-semibold leading-tight overflow-hidden pb-2">
          <SplitText text="Crafted in Bangladesh. Loved Worldwide." />
        </h2>
        <p className="story-para text-lg md:text-xl text-white/80 leading-relaxed font-light mx-auto">
          We combine generational textile expertise with contemporary design, producing luxury fashion that respects both the artisan and the wearer. Discover the threads that bind our legacy.
        </p>
      </div>
    </section>
  );
}
