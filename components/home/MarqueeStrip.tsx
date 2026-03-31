"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MarqueeStrip() {
  const container = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = textRef.current;
      if (!el) return;
      
      gsap.to(el, {
        xPercent: -50,
        ease: "none",
        duration: 15,
        repeat: -1
      });
    }, container);
    return () => ctx.revert();
  }, []);

  const phrases = [
    "Free Delivery Worldwide 🌍",
    "Purchase With Trust ❤️",
    "Wholesale Available 📦",
    "Everywear Bangladesh 💎"
  ];

  const content = [...phrases, ...phrases].join("   •   ");

  return (
    <div ref={container} className="w-full bg-gold text-white overflow-hidden py-3 whitespace-nowrap">
      <div ref={textRef} className="inline-block font-sans font-medium text-xs md:text-sm tracking-widest uppercase">
        <span className="mx-4">{content}</span>
      </div>
    </div>
  );
}
