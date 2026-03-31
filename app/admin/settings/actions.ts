"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { encrypt } from "@/lib/encryption";

async function requireAdmin() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const { data: profile } = await supabase
    .from("users")
    .select("role")
    .eq("id", user.id)
    .single() as unknown as { data: { role: string } | null };

  if (profile?.role !== "admin") throw new Error("Unauthorized");
  return supabase;
}

export async function updateSettingsCategory(category: string, payload: unknown) {
  try {
    const supabase = await requireAdmin();

    // Encrypt sensitive fields before saving
    const securePayload: Record<string, string | boolean | number> = { ...(payload as Record<string, string | boolean | number>) };

    if (category === "payment" && securePayload.store_password) {
      securePayload.store_password_enc = encrypt(securePayload.store_password as string);
      delete securePayload.store_password; // Don't save plain text
    }

    if (category === "email" && securePayload.api_key) {
      securePayload.api_key_enc = encrypt(securePayload.api_key as string);
      delete securePayload.api_key;
    }

    // Dynamic JSONB store — table is not strictly typed in Supabase query builder
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase.from("site_settings") as any)
      .upsert({
        category,
        settings: securePayload,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'category' });

    if (error) throw error;

    revalidatePath("/admin/settings");
    revalidatePath("/", "layout");
    
    return { success: true };
  } catch (err: unknown) {
    console.error("Save settings error:", err);
    return { success: false, error: err instanceof Error ? err.message : String(err) };
  }
}
