import { createClient } from "@/lib/supabase/server";
import { TrendingUp, ShoppingBag, Users, AlertTriangle } from "lucide-react";
import type { OrderRow, ProductRow } from "@/types/database";

export const metadata = { title: "Admin Dashboard | Everywear Bangladesh" };

const STATUS_COLORS: Record<string, string> = {
  pending:   "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  shipped:   "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

export default async function AdminDashboard() {
  const supabase = createClient();

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  // Parallel queries
  const [
    { data: allOrders, count: totalOrders },
    { data: recentOrders },
    { count: newCustomerCount },
    { data: lowStockProducts },
  ] = await Promise.all([
    supabase.from("orders").select("total", { count: "exact" }),
    supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(10),
    supabase.from("users").select("id, created_at", { count: "exact" }).gte("created_at", monthStart),
    supabase.from("products").select("id, name, stock").lte("stock", 5).order("stock", { ascending: true }),
  ]);

  const allOrdersData = (allOrders ?? []) as unknown as Array<{ total: number }>;
  const totalRevenue = allOrdersData.reduce((acc, o) => acc + (o.total || 0), 0);

  const stats = [
    { label: "Total Revenue",          value: `৳${totalRevenue.toLocaleString()}`, icon: TrendingUp,    color: "text-green-600" },
    { label: "Total Orders",           value: totalOrders?.toLocaleString() ?? "0",     icon: ShoppingBag,   color: "text-blue-600" },
    { label: "New Customers (Month)",  value: newCustomerCount?.toLocaleString() ?? "0", icon: Users,         color: "text-purple-600" },
    { label: "Low Stock Alerts",       value: (lowStockProducts?.length ?? 0).toString(), icon: AlertTriangle,  color: "text-red-600" },
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your store performance.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(stat => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-background border border-border p-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">{stat.label}</p>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="font-heading text-3xl font-semibold text-foreground">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="xl:col-span-2 bg-background border border-border p-6 space-y-4">
          <h2 className="font-heading text-xl font-semibold flex items-center gap-2">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-widest text-muted-foreground">
                  <th className="pb-3 pr-4">Order ID</th>
                  <th className="pb-3 pr-4">Date</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {((recentOrders ?? []) as unknown as OrderRow[]).map(order => (
                  <tr key={order.id} className="hover:bg-muted/20 transition-colors">
                    <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">#{(order as OrderRow).id.slice(0, 8).toUpperCase()}</td>
                    <td className="py-3 pr-4 text-muted-foreground whitespace-nowrap">{new Date((order as OrderRow).created_at).toLocaleDateString("en-BD", { day: "2-digit", month: "short" })}</td>
                    <td className="py-3 pr-4">
                      <span className={`text-[10px] uppercase tracking-widest font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[(order as OrderRow).status] ?? ""}`}>
                        {(order as OrderRow).status}
                      </span>
                    </td>
                    <td className="py-3 text-right font-medium">৳{(order as OrderRow).total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-background border border-border p-6 space-y-4">
          <h2 className="font-heading text-xl font-semibold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            Low Stock
          </h2>
          {!lowStockProducts || lowStockProducts.length === 0 ? (
            <p className="text-sm text-muted-foreground">No low stock products 🎉</p>
          ) : (
            <div className="space-y-3">
              {(lowStockProducts as ProductRow[]).map(product => (
                <div key={product.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                  <p className="text-sm text-foreground font-medium truncate pr-4">{product.name}</p>
                  <span className={`flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded-full ${product.stock === 0 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                    {product.stock === 0 ? "Out" : `${product.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
