"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";
import SplitText from "@/components/animations/SplitText";

interface HeroContent {
  headline: string;
  subtitle: string;
  cta1_text: string;
  cta1_link: string;
  cta2_text: string;
  cta2_link: string;
  bg_image: string;
}

export default function HeroSection({ content }: { content: HeroContent }) {
  const container = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Exit Parallax Scale on the background image
      gsap.to(".hero-bg-container", {
        yPercent: 30,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // Text and buttons reveal
      gsap.from(".hero-buttons a, .hero-subtitle", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.8
      });
    }, container);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Image Container */}
      <div className="hero-bg-container absolute inset-0 w-full h-full transform-origin-top">
        {content.bg_image ? (
          <Image
            src={content.bg_image}
            alt="Everywear Bangladesh Luxury"
            fill
            className="object-cover opacity-60"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-zinc-900" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl space-y-4">
        <p className="hero-subtitle text-gold tracking-[0.3em] text-sm md:text-base uppercase">
          {content.subtitle}
        </p>
        
        <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-semibold leading-tight overflow-hidden pb-4">
          <SplitText text={content.headline} />
        </h1>
        
        <div className="hero-buttons flex flex-col sm:flex-row gap-4 pt-4">
          <Link href={content.cta1_link} className="px-8 py-4 bg-white text-black font-medium text-sm tracking-wider uppercase hover:bg-gold hover:text-white transition-colors">
            {content.cta1_text}
          </Link>
          <Link href={content.cta2_link} className="px-8 py-4 border border-white text-white font-medium text-sm tracking-wider uppercase hover:bg-white/10 transition-colors">
            {content.cta2_text}
          </Link>
        </div>
      </div>
    </section>
  );
}
