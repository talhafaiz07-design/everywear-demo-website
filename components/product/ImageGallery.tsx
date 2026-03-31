"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const prev = () => setActiveIndex(i => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActiveIndex(i => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnail Strip */}
      <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto md:max-h-[700px] md:w-24 flex-shrink-0 scrollbar-hide">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`relative w-16 h-20 md:w-20 md:h-24 flex-shrink-0 overflow-hidden border-2 transition-all ${
              i === activeIndex ? "border-foreground" : "border-transparent hover:border-muted-foreground"
            }`}
          >
            <Image src={img} alt={`${productName} view ${i + 1}`} fill className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main Image with Zoom */}
      <div className="flex-1 relative">
        <div
          className={`relative aspect-[3/4] overflow-hidden bg-muted group cursor-zoom-in ${isZooming ? "cursor-crosshair" : ""}`}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsZooming(true)}
          onMouseLeave={() => setIsZooming(false)}
        >
          <Image
            src={images[activeIndex]}
            alt={productName}
            fill
            priority
            className={`object-cover transition-transform duration-100 ${isZooming ? "scale-150" : "scale-100"}`}
            style={isZooming ? { transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : undefined}
          />

          {/* Zoom hint */}
          {!isZooming && (
            <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-4 h-4" />  
            </div>
          )}
        </div>

        {/* Prev/Next */}
        {images.length > 1 && (
          <>
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur p-2 hover:bg-background transition-colors shadow">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur p-2 hover:bg-background transition-colors shadow">
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Dot Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <button key={i} onClick={() => setActiveIndex(i)} className={`w-1.5 h-1.5 rounded-full transition-all ${i === activeIndex ? "bg-white w-4" : "bg-white/50"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
