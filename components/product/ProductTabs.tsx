"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const TABS = [
  {
    id: "description",
    label: "Description",
  },
  {
    id: "size-guide",
    label: "Size Guide",
  },
  {
    id: "shipping",
    label: "Shipping & Returns",
  },
];

interface ProductTabsProps {
  description: string | null;
}

export default function ProductTabs({ description }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className="border-t border-border pt-12 space-y-6">
      {/* Tab Headers */}
      <div className="flex border-b border-border">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "px-6 py-4 text-sm font-medium tracking-wider uppercase border-b-2 -mb-px transition-colors",
              activeTab === tab.id
                ? "border-foreground text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[200px] py-4">
        {activeTab === "description" && (
          <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
            {description ?? (
              <p>This premium piece is crafted with the finest materials, reflecting our commitment to quality and sustainability. Each garment goes through rigorous quality checks to ensure it meets our luxury standards.</p>
            )}
          </div>
        )}

        {activeTab === "size-guide" && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">All measurements are in centimeters (cm).</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 pr-6 font-medium text-foreground">Size</th>
                    <th className="text-left py-3 pr-6 font-medium text-foreground">Chest</th>
                    <th className="text-left py-3 pr-6 font-medium text-foreground">Waist</th>
                    <th className="text-left py-3 pr-6 font-medium text-foreground">Hip</th>
                    <th className="text-left py-3 font-medium text-foreground">Length</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  {[
                    { s: "XS", c: "80-84", w: "62-66", h: "86-90", l: "100" },
                    { s: "S",  c: "84-88", w: "66-70", h: "90-94", l: "102" },
                    { s: "M",  c: "88-92", w: "70-74", h: "94-98", l: "104" },
                    { s: "L",  c: "92-96", w: "74-78", h: "98-102", l: "106" },
                    { s: "XL", c: "96-100", w: "78-82", h: "102-106", l: "108" },
                    { s: "XXL", c: "100-106", w: "82-88", h: "106-112", l: "110" },
                  ].map(row => (
                    <tr key={row.s} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="py-3 pr-6 font-medium text-foreground">{row.s}</td>
                      <td className="py-3 pr-6">{row.c}</td>
                      <td className="py-3 pr-6">{row.w}</td>
                      <td className="py-3 pr-6">{row.h}</td>
                      <td className="py-3">{row.l}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "shipping" && (
          <div className="space-y-6 text-sm text-muted-foreground">
            <div className="space-y-2">
              <h4 className="font-medium text-foreground text-sm uppercase tracking-wider">Domestic Delivery</h4>
              <p>Standard delivery (4–7 business days) — ৳80 flat rate</p>
              <p>Express delivery (1–2 business days) — ৳160</p>
              <p className="text-gold font-medium">Free shipping on all orders over ৳5,000</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground text-sm uppercase tracking-wider">International Delivery</h4>
              <p>Ships worldwide via DHL or FedEx (7–14 business days)</p>
              <p>Rates calculated at checkout based on destination.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground text-sm uppercase tracking-wider">Returns & Exchanges</h4>
              <p>We accept returns within 14 days of delivery. Items must be unworn, unwashed, and in original packaging.</p>
              <p>To start a return, contact <span className="text-foreground underline">support@everywear.com.bd</span></p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
