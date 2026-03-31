"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Newsletter() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".newsletter-content", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="py-32 px-6">
      <div className="newsletter-content max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="font-heading text-4xl font-semibold text-foreground">Join the List</h2>
          <p className="text-muted-foreground">Subscribe to get early access to new drops and exclusive offers from Everywear.</p>
        </div>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your email address" 
            required 
            className="flex-1 px-4 py-3 bg-transparent border border-border rounded-none focus:outline-none focus:border-gold transition-colors text-sm"
          />
          <button 
            type="submit" 
            className="px-8 py-3 bg-primary text-primary-foreground font-medium text-sm uppercase tracking-widest hover:bg-gold transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
