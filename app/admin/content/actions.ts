"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateSiteContent(key: string, value: unknown) {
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
    .single() as unknown as { data: { role: string } | null };

  if (profile?.role !== "admin") {
    return { success: false, error: "Unauthorized" };
  }

  // Upsert the content
  const { error } = await supabase
    .from("site_content")
    // @ts-expect-error - dynamic table
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });

  if (error) {
    console.error("Failed to update site content:", error);
    return { success: false, error: error.message };
  }

  // Revalidate entire site or specific paths
  revalidatePath("/", "layout");
  
  return { success: true };
}
