import { createClient } from "@/lib/supabase/server";
import Image from "next/image";
import Link from "next/link";
import type { ProductRow } from "@/types/database";

export const metadata = { title: "Wishlist | Everywear Bangladesh" };

export default async function WishlistPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: wishlistRows } = await supabase
    .from("wishlist")
    .select("product_id, created_at")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  const wishlistData = (wishlistRows ?? []) as unknown as Array<{ product_id: string; created_at: string }>;
  const productIds = wishlistData.map(r => r.product_id);
  let products: ProductRow[] = [];

  if (productIds.length > 0) {
    const { data } = await supabase
      .from("products")
      .select("*")
      .in("id", productIds);
    products = (data ?? []) as ProductRow[];
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-24 space-y-4">
        <h2 className="font-heading text-2xl font-semibold">Your wishlist is empty</h2>
        <p className="text-muted-foreground">Save items you love to revisit them later.</p>
        <Link href="/shop" className="inline-block mt-4 px-8 py-3 bg-foreground text-background font-medium text-sm tracking-widest uppercase hover:bg-gold transition-colors">Browse Shop</Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="font-heading text-3xl font-semibold">My Wishlist ({products.length})</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map(product => {
          const images = product.images as string[];
          const img = Array.isArray(images) ? images[0] : "";
          return (
            <div key={product.id} className="border border-border group">
              <Link href={`/shop/${product.slug}`} className="block relative aspect-[3/4] overflow-hidden bg-muted">
                <Image src={img} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </Link>
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-medium text-sm text-foreground uppercase tracking-wider truncate">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">৳{(product.sale_price ?? product.price).toLocaleString()}</p>
                </div>
                <Link href={`/shop/${product.slug}`} className="w-full flex items-center justify-center py-3 bg-foreground text-background text-xs uppercase tracking-widest font-medium hover:bg-gold transition-colors">
                  View Product
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
