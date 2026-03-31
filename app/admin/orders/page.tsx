import { createClient } from "@/lib/supabase/server";
import OrdersTableClient, { type Order } from "@/components/admin/OrdersTableClient";

export const metadata = {
  title: "Manage Orders | Everywear Bangladesh",
};

export default async function AdminOrdersPage() {
  const supabase = createClient();

  // Fetch orders along with user details
  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      users (
        name,
        email
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching orders:", error);
  }

  // Map raw Supabase rows to the strongly-typed Order shape.
  // Orders include a 'users' join which the TS builder cannot statically type,
  // so we cast through unknown rather than using 'any'.
  const orders = (data ?? []) as unknown as Order[];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">Orders</h1>
        <p className="text-muted-foreground mt-1">Manage and update all customer orders.</p>
      </div>
      
      <div className="bg-background border border-border p-6 rounded-md">
        <OrdersTableClient initialOrders={orders} />
      </div>
    </div>
  );
}
