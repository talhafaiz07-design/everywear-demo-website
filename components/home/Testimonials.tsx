"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TiltCard from "@/components/animations/TiltCard";
import SplitText from "@/components/animations/SplitText";

const reviews = [
  { text: "The quality of the silk gown exceeded all my expectations. Absolutely stunning craftsmanship.", author: "Sarah M.", location: "Dhaka" },
  { text: "Everywear's tailoring is impeccable. The fit is perfect straight out of the box.", author: "Ahmed R.", location: "Chittagong" },
  { text: "Luxury that feels accessible yet exclusive. I love the minimalist aesthetic.", author: "Nadia K.", location: "Sylhet" }
];

export default function Testimonials() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".review-wrapper", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="py-24 bg-muted border-y border-border">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="font-heading text-4xl font-semibold text-foreground overflow-hidden pb-2">
            <SplitText text="Client Expressions" />
          </h2>
          <div className="w-12 h-px bg-gold mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ perspective: "1500px" }}>
          {reviews.map((rev, i) => (
            <div key={i} className="review-wrapper h-full">
              <TiltCard className="h-full">
                <div className="h-full p-8 bg-card rounded-xl border border-border flex flex-col justify-between space-y-6 shadow-sm">
                  <div className="space-y-4">
                    <div className="text-gold flex gap-1">
                      {[...Array(5)].map((_, j) => <span key={j}>★</span>)}
                    </div>
                    <p className="font-heading text-lg leading-relaxed text-foreground italic">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>
                  <div>
                    <p className="font-medium text-sm text-foreground uppercase tracking-widest">{rev.author}</p>
                    <p className="text-xs text-muted-foreground">{rev.location}</p>
                  </div>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
