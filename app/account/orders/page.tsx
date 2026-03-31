import { createClient } from "@/lib/supabase/server";
import type { OrderRow } from "@/types/database";
import { Package } from "lucide-react";

const STATUS_STEPS = ["pending", "confirmed", "shipped", "delivered"] as const;

const STATUS_COLORS: Record<string, string> = {
  pending:   "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  shipped:   "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  delivered: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  size: string;
  color: string;
  image: string;
}

function OrderTimeline({ status }: { status: string }) {
  const currentStep = STATUS_STEPS.indexOf(status as (typeof STATUS_STEPS)[number]);
  const isCancelled = status === "cancelled";

  if (isCancelled) {
    return <p className="text-sm text-red-500 font-medium">This order has been cancelled.</p>;
  }

  return (
    <div className="flex items-center gap-0 mt-4">
      {STATUS_STEPS.map((step, i) => {
        const isCompleted = i <= currentStep;
        const isActive = i === currentStep;
        return (
          <div key={step} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all ${
                isCompleted 
                  ? "border-foreground bg-foreground text-background" 
                  : "border-border bg-background text-muted-foreground"
              } ${isActive ? "ring-2 ring-foreground/20 ring-offset-2" : ""}`}>
                {isCompleted ? "✓" : i + 1}
              </div>
              <p className={`text-[10px] uppercase tracking-widest mt-1 text-center ${isCompleted ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                {step}
              </p>
            </div>
            {i < STATUS_STEPS.length - 1 && (
              <div className={`flex-1 h-0.5 mb-4 mx-1 transition-colors ${i < currentStep ? "bg-foreground" : "bg-border"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export const metadata = { title: "My Orders | Everywear Bangladesh" };

export default async function OrdersPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  if (!orders || orders.length === 0) {
    return (
      <div className="text-center py-24 space-y-4">
        <Package className="w-12 h-12 text-muted-foreground mx-auto" />
        <h2 className="font-heading text-2xl font-semibold">No orders yet</h2>
        <p className="text-muted-foreground">Start shopping and your orders will appear here.</p>
        <a href="/shop" className="inline-block mt-4 px-8 py-3 bg-foreground text-background font-medium text-sm tracking-widest uppercase hover:bg-gold transition-colors">Browse Shop</a>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h2 className="font-heading text-3xl font-semibold">Order History</h2>

      <div className="space-y-6">
        {(orders as OrderRow[]).map(order => {
          const items = (order.items as unknown) as OrderItem[];
          return (
            <div key={order.id} className="border border-border p-6 space-y-6">
              {/* Order Header */}
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Order ID</p>
                  <p className="font-mono font-medium text-foreground">#{order.id.slice(0, 8).toUpperCase()}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Date</p>
                  <p className="text-sm font-medium text-foreground">{new Date(order.created_at).toLocaleDateString("en-BD", { day: "2-digit", month: "short", year: "numeric" })}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Total</p>
                  <p className="text-sm font-medium text-foreground">৳{order.total.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Payment</p>
                  <p className="text-sm font-medium text-foreground uppercase">{order.payment_method === "cod" ? "Cash on Delivery" : "Online"}</p>
                </div>
                <span className={`text-[10px] uppercase tracking-widest font-medium px-3 py-1.5 rounded-full ${STATUS_COLORS[order.status] ?? ""}`}>
                  {order.status}
                </span>
              </div>

              {/* Timeline */}
              <OrderTimeline status={order.status} />

              {/* Items */}
              <div className="border-t border-border pt-4 space-y-2">
                {items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-sm text-muted-foreground py-1">
                    <span className="font-medium text-foreground">{item.name}</span>
                    <span className="text-border">|</span>
                    <span>{item.size} / {item.color}</span>
                    <span className="text-border">|</span>
                    <span>×{item.quantity}</span>
                    <span className="ml-auto font-medium text-foreground">৳{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
