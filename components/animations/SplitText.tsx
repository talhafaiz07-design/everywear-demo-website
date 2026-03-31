"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SplitText({ text, className = "" }: { text: string; className?: string }) {
  const container = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".split-word", {
        scrollTrigger: {
          trigger: container.current,
          start: "top 85%",
        },
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out"
      });
    }, container);
    
    return () => ctx.revert();
  }, []);

  const words = text.split(" ");

  return (
    <span ref={container} className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="split-word overflow-hidden">
          <span className="inline-block mr-[0.25em]">{word}</span>
        </span>
      ))}
    </span>
  );
}
