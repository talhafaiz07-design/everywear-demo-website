import { createClient } from "@/lib/supabase/server";
import ThemeToggleButton from "@/components/ThemeToggleButton";
import HeroSection from "@/components/home/HeroSection";
import MarqueeStrip from "@/components/home/MarqueeStrip";
import FeaturedCategories from "@/components/home/FeaturedCategories";
import BestSellers from "@/components/home/BestSellers";
import BrandStory from "@/components/home/BrandStory";
import Lookbook from "@/components/home/Lookbook";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";

interface HeroContent {
  headline: string;
  subtitle: string;
  cta1_text: string;
  cta1_link: string;
  cta2_text: string;
  cta2_link: string;
  bg_image: string;
}

interface CategoryContent {
  title: string;
  image: string;
  link: string;
}

export default async function Home() {
  const supabase = createClient();
  const { data: contentData } = await supabase.from("site_content").select("key, value");
  
  const contentDataArr = contentData as unknown as Array<{key: string; value: unknown}>;
  const content = (contentDataArr || []).reduce((acc: Record<string, unknown>, row) => {
    acc[row.key] = row.value;
    return acc;
  }, {});

  const heroContent = (content.hero_section as HeroContent | undefined) || {
    headline: "Luxury Redefined",
    subtitle: "Everywear Bangladesh Ltd.",
    cta1_text: "Shop Now",
    cta1_link: "/shop",
    cta2_text: "Explore Collection",
    cta2_link: "/collections",
    bg_image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=90"
  };

  const categoriesContent = (content.featured_categories as CategoryContent[] | undefined) || [
    { title: "Men", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80", link: "/category/men" },
    { title: "Women", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80", link: "/category/women" },
    { title: "Accessories", image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=800&q=80", link: "/category/accessories" },
  ];

  return (
    <main className="min-h-screen bg-background flex flex-col pt-0">
      <HeroSection content={heroContent} />
      <MarqueeStrip />
      <FeaturedCategories categories={categoriesContent} />
      <BestSellers />
      <BrandStory />
      <Lookbook />
      <Testimonials />
      <Newsletter />
      
      <ThemeToggleButton />
    </main>
  );
}
