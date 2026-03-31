"use client";

import { useState } from "react";
import { updateSiteContent } from "@/app/admin/content/actions";
import { Save, Image as ImageIcon } from "lucide-react";

type ContentData = {
  hero_section?: {
    headline: string;
    subtitle: string;
    cta1_text: string;
    cta1_link: string;
    cta2_text: string;
    cta2_link: string;
    bg_image: string;
  };
  announcement_bar?: {
    text: string;
    link: string;
    is_active: boolean;
  };
  featured_categories?: Array<{
    title: string;
    image: string;
    link: string;
  }>;
};

export default function ContentEditorClient({ initialData }: { initialData: ContentData }) {
  const [hero, setHero] = useState(initialData.hero_section || {
    headline: "Luxury Redefined",
    subtitle: "Everywear Bangladesh Ltd.",
    cta1_text: "Shop Now",
    cta1_link: "/shop",
    cta2_text: "Explore Collection",
    cta2_link: "/category/men",
    bg_image: ""
  });

  const [announcement, setAnnouncement] = useState(initialData.announcement_bar || {
    text: "Free shipping on orders over ৳10,000",
    link: "/shop",
    is_active: true
  });

  const [categories, setCategories] = useState(initialData.featured_categories || [
    { title: "Men", image: "", link: "/category/men" },
    { title: "Women", image: "", link: "/category/women" },
    { title: "Accessories", image: "", link: "/category/accessories" },
  ]);

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await Promise.all([
        updateSiteContent("hero_section", hero),
        updateSiteContent("announcement_bar", announcement),
        updateSiteContent("featured_categories", categories)
      ]);
      alert("Content saved and site updated successfully!");
    } catch (err: unknown) {
      alert("Error saving content: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setIsSaving(false);
    }
  };

  const InputRow = ({ label, value, onChange, placeholder = "" }: { label: string; value: string; onChange: (val: string) => void; placeholder?: string }) => (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input 
        type="text" 
        value={value} 
        onChange={(e) => onChange(e.target.value)} 
        placeholder={placeholder}
        className="w-full bg-background border border-border p-2.5 text-sm focus:border-gold outline-none transition-colors"
      />
    </div>
  );

  return (
    <div className="space-y-12 pb-24">
      {/* Save Header */}
      <div className="flex justify-end sticky top-0 bg-background/90 backdrop-blur z-40 py-4 border-b border-border">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 text-sm uppercase tracking-wider font-medium hover:bg-gold transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {isSaving ? "Saving..." : "Publish Changes"}
        </button>
      </div>

      {/* Announcement Bar */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-heading font-semibold">Announcement Bar</h2>
          <p className="text-sm text-muted-foreground">The banner displaying at the very top of the website.</p>
        </div>
        <div className="bg-muted/30 border border-border p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputRow label="Banner Text" value={announcement.text} onChange={(val: string) => setAnnouncement({...announcement, text: val})} />
          <InputRow label="Banner Link URL" value={announcement.link} onChange={(val: string) => setAnnouncement({...announcement, link: val})} />
          <label className="flex items-center gap-3 cursor-pointer">
            <input 
              type="checkbox" 
              checked={announcement.is_active} 
              onChange={(e) => setAnnouncement({...announcement, is_active: e.target.checked})}
              className="w-4 h-4 accent-gold"
            />
            <span className="text-sm font-medium">Show Announcement Bar</span>
          </label>
        </div>
      </section>

      {/* Hero Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-heading font-semibold">Hero / Banner Section</h2>
          <p className="text-sm text-muted-foreground">The main background image and text on the home page.</p>
        </div>
        <div className="bg-muted/30 border border-border p-6 space-y-6">
          <InputRow label="Main Headline" value={hero.headline} onChange={(val: string) => setHero({...hero, headline: val})} />
          <InputRow label="Subtitle" value={hero.subtitle} onChange={(val: string) => setHero({...hero, subtitle: val})} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
            <InputRow label="Primary Button Text" value={hero.cta1_text} onChange={(val: string) => setHero({...hero, cta1_text: val})} />
            <InputRow label="Primary Button Link" value={hero.cta1_link} onChange={(val: string) => setHero({...hero, cta1_link: val})} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
            <InputRow label="Secondary Button Text" value={hero.cta2_text} onChange={(val: string) => setHero({...hero, cta2_text: val})} />
            <InputRow label="Secondary Button Link" value={hero.cta2_link} onChange={(val: string) => setHero({...hero, cta2_link: val})} />
          </div>

          <div className="pt-4 border-t border-border">
            <InputRow 
               label="Background Image URL (Must be full https link)" 
               value={hero.bg_image} 
               onChange={(val: string) => setHero({...hero, bg_image: val})} 
            />
            {hero.bg_image && (
              <div className="mt-4 relative h-40 w-full overflow-hidden border border-border">
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                 <img src={hero.bg_image} alt="Hero Preview" className="absolute inset-0 w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl font-heading font-semibold">Featured Collections</h2>
          <p className="text-sm text-muted-foreground">The three large animated image cards on the homepage.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-muted/30 border border-border p-6 space-y-4">
               <h3 className="font-medium flex items-center gap-2 border-b border-border pb-2">
                 <ImageIcon className="w-4 h-4 text-muted-foreground" />
                 Card {idx + 1}
               </h3>
               <InputRow 
                 label="Category Title" 
                 value={cat.title} 
                 onChange={(val: string) => {
                   const newCats = [...categories];
                   newCats[idx].title = val;
                   setCategories(newCats);
                 }} 
               />
               <InputRow 
                 label="Image URL" 
                 value={cat.image} 
                 onChange={(val: string) => {
                   const newCats = [...categories];
                   newCats[idx].image = val;
                   setCategories(newCats);
                 }} 
               />
               <InputRow 
                 label="Link URL" 
                 value={cat.link} 
                 onChange={(val: string) => {
                   const newCats = [...categories];
                   newCats[idx].link = val;
                   setCategories(newCats);
                 }} 
               />
               {cat.image && (
                 <div className="mt-4 relative h-32 w-full overflow-hidden border border-border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cat.image} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                 </div>
               )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
