import { createClient } from "@/lib/supabase/server";
import SettingsTabsClient from "@/components/admin/settings/SettingsTabsClient";
import { decrypt } from "@/lib/encryption";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Store Settings | Everywear Bangladesh",
};

export default async function AdminSettingsPage() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("users").select("role").eq("id", user.id).single() as unknown as { data: { role: string } | null };
  if (profile?.role !== "admin") redirect("/");

  const { data: settingsData } = await supabase.from("site_settings").select("*");

  // Format into a dictionary and decrypt sensitive fields natively
  const settings = (settingsData || []).reduce((acc: Record<string, Record<string, unknown>>, row: { category: string; settings: unknown }) => {
    const payload = { ...(row.settings as Record<string, unknown>) };
    
    // Decrypt fields if they exist so the frontend can display them to the admin
    if (row.category === "payment" && typeof payload.store_password_enc === "string") {
      payload.store_password = decrypt(payload.store_password_enc);
    }
    if (row.category === "email" && typeof payload.api_key_enc === "string") {
      payload.api_key = decrypt(payload.api_key_enc);
    }

    acc[row.category] = payload;
    return acc;
  }, {});

  // Fallback defaults
  const initialData = {
    payment: (settings.payment as { sslcommerz_enabled: boolean; store_id: string; store_password?: string }) || { sslcommerz_enabled: false, store_id: "", store_password: "" },
    shipping: (settings.shipping as { type: "flat" | "free_above"; flat_rate: number; free_above: number }) || { type: "flat", flat_rate: 100, free_above: 5000 },
    store_info: (settings.store_info as { address: string; phone: string; facebook_url: string; whatsapp: string }) || { address: "", phone: "", facebook_url: "", whatsapp: "" },
    email: (settings.email as { provider: "resend" | "smtp"; api_key: string }) || { provider: "resend", api_key: "" },
    appearance: (settings.appearance as { default_theme: "system" | "light" | "dark" }) || { default_theme: "system" }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-semibold text-foreground">Global Settings</h1>
        <p className="text-muted-foreground mt-1">Configure your payment gateways, shipping rules, and contact info.</p>
      </div>
      
      <div className="bg-background border border-border p-6 rounded-md">
         <SettingsTabsClient initialData={initialData} />
      </div>
    </div>
  );
}
