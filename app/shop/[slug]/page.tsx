import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import ImageGallery from "@/components/product/ImageGallery";
import ProductActions from "@/components/product/ProductActions";
import ProductTabs from "@/components/product/ProductTabs";
import ProductCarousel from "@/components/product/ProductCarousel";
import type { ProductRow } from "@/types/database";

interface PDPProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PDPProps) {
  const supabase = createClient();
  const { data: raw } = await supabase.from("products").select("name, description").eq("slug", params.slug).single();
  const data = raw as { name: string; description: string | null } | null;
  return {
    title: data ? `${data.name} | Everywear Bangladesh` : "Product | Everywear Bangladesh",
    description: data?.description ?? "Discover luxury fashion at Everywear Bangladesh.",
  };
}

export default async function ProductDetailPage({ params }: PDPProps) {
  const supabase = createClient();

  // Fetch the main product
  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", params.slug)
    .single();

  if (error || !product) notFound();

  const p = product as ProductRow;
  const images = (p.images as string[]) ?? [];

  // Fetch related products (same category, exclude current)
  const { data: related } = await supabase
    .from("products")
    .select("*")
    .eq("category", p.category)
    .neq("id", p.id)
    .limit(8);

  // Star rating display (mocked until DB reviews exist)
  const mockRating = 4.5;
  const mockReviewCount = 12;

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border px-6 py-4">
        <nav className="max-w-7xl mx-auto text-xs text-muted-foreground flex gap-2">
          <a href="/" className="hover:text-foreground transition-colors">Home</a>
          <span>/</span>
          <a href="/shop" className="hover:text-foreground transition-colors">Shop</a>
          <span>/</span>
          <span className="text-foreground">{p.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Gallery */}
          <ImageGallery images={images} productName={p.name} />

          {/* Info */}
          <div className="space-y-6">
            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex text-gold text-sm">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.floor(mockRating) ? "text-gold" : "text-muted-foreground/30"}>★</span>
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{mockRating} ({mockReviewCount} reviews)</span>
            </div>

            <ProductActions product={p} />

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border">
              {[
                { icon: "🚚", title: "Free Delivery", sub: "On orders over ৳5,000" },
                { icon: "↩️", title: "Easy Returns", sub: "Within 14 days" },
                { icon: "🔒", title: "Secure Payment", sub: "SSL encrypted" },
                { icon: "✨", title: "Authentic", sub: "100% verified" },
              ].map(badge => (
                <div key={badge.title} className="flex items-start gap-3 p-3 bg-muted/40 rounded">
                  <span className="text-lg">{badge.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-foreground uppercase tracking-wider">{badge.title}</p>
                    <p className="text-xs text-muted-foreground">{badge.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <ProductTabs description={p.description} />

        {/* Reviews placeholder */}
        <div className="border-t border-border pt-12 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-3xl font-semibold">Customer Reviews</h2>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="text-gold font-medium text-xl">{mockRating}</span>
              <div className="flex text-gold">{"★".repeat(Math.floor(mockRating))}</div>
              <span className="text-sm">({mockReviewCount})</span>
            </div>
          </div>

          {/* Simple review placeholders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { author: "Fatima K.", rating: 5, comment: "Exceptional quality! The fabric feels incredibly premium.", date: "March 2025" },
              { author: "Rafiq A.", rating: 4, comment: "Great fit, true to size. Will definitely reorder.", date: "February 2025" },
            ].map(rev => (
              <div key={rev.author} className="p-6 border border-border rounded-lg space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-sm text-foreground">{rev.author}</span>
                  <span className="text-xs text-muted-foreground">{rev.date}</span>
                </div>
                <div className="text-gold text-sm">{"★".repeat(rev.rating)}</div>
                <p className="text-sm text-muted-foreground italic">&ldquo;{rev.comment}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <ProductCarousel products={(related ?? []) as ProductRow[]} title="You May Also Like" />
      </div>
    </div>
  );
}
