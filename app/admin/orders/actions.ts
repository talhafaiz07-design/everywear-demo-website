"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateOrderStatus(orderId: string, newStatus: string) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  // Verify admin role
  const { data: profile } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single() as { data: { role: string } | null };

  if (profile?.role !== "admin") {
    return { success: false, error: "Unauthorized" };
  }

  // Validate status
  const validStatuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
  if (!validStatuses.includes(newStatus)) {
    return { success: false, error: "Invalid status" };
  }

  const { error } = await supabase
    .from("orders")
    .update({ status: newStatus } as never)
    .eq("id", orderId);

  if (error) {
    console.error("Failed to update status:", error);
    return { success: false, error: error.message };
  }

  // Revalidate the orders page to show updated lists
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  
  return { success: true };
}
