import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import type { OrderRow } from "@/types/database";

const STATUS_COLORS: Record<string, string> = {
  pending:   "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  shipped:   "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

export default async function AccountDashboard() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profileData } = await supabase
    .from("users")
    .select("name, email")
    .eq("id", user!.id)
    .single();
  
  const profile = profileData as { name: string | null; email: string } | null;

  const { data: orders, count: orderCount } = await supabase
    .from("orders")
    .select("*", { count: "exact" })
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(4);

  const { count: wishlistCount } = await supabase
    .from("wishlist")
    .select("*", { count: "exact" })
    .eq("user_id", user!.id);

  return (
    <div className="space-y-10">
      {/* Greeting */}
      <div>
        <h2 className="font-heading text-3xl font-semibold text-foreground">
          Welcome back{profile?.name ? `, ${profile.name.split(" ")[0]}` : ""}
        </h2>
        <p className="text-muted-foreground mt-1">Here&apos;s a summary of your account activity.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { label: "Total Orders",     value: orderCount ?? 0,     link: "/account/orders" },
          { label: "Wishlist Items",   value: wishlistCount ?? 0,  link: "/account/wishlist" },
          { label: "Account Status",   value: "Active",             link: "/account/profile" },
        ].map(card => (
          <Link key={card.label} href={card.link} className="border border-border p-6 hover:bg-muted/50 transition-colors group">
            <p className="text-3xl font-semibold font-heading text-foreground group-hover:text-gold transition-colors">{card.value}</p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{card.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h3 className="font-heading text-xl font-semibold">Recent Orders</h3>
          <Link href="/account/orders" className="text-xs uppercase tracking-widest text-gold hover:text-foreground transition-colors">View All</Link>
        </div>

        {(!orders || orders.length === 0) ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>No orders yet.</p>
            <Link href="/shop" className="mt-4 inline-block text-sm underline text-foreground hover:text-gold transition-colors">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {(orders as OrderRow[]).map(order => (
              <div key={order.id} className="flex items-center justify-between p-4 border border-border hover:bg-muted/30 transition-colors">
                <div>
                  <p className="text-sm font-medium text-foreground font-mono">#{order.id.slice(0, 8).toUpperCase()}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{new Date(order.created_at).toLocaleDateString("en-BD", { day: "2-digit", month: "short", year: "numeric" })}</p>
                </div>
                <div className="text-right space-y-1">
                  <span className={`inline-block text-[10px] uppercase tracking-widest font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[order.status] ?? "bg-muted text-muted-foreground"}`}>
                    {order.status}
                  </span>
                  <p className="text-sm font-medium text-foreground block">৳{order.total.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
