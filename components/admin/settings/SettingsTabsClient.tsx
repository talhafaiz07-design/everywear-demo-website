"use client";

import { useState } from "react";
import { updateSettingsCategory } from "@/app/admin/settings/actions";
import { Save, Info } from "lucide-react";

type SettingsData = {
  payment: { sslcommerz_enabled: boolean; store_id: string; store_password?: string };
  shipping: { type: "flat" | "free_above"; flat_rate: number; free_above: number };
  store_info: { address: string; phone: string; facebook_url: string; whatsapp: string };
  email: { provider: "resend" | "smtp"; api_key?: string };
  appearance: { default_theme: "light" | "dark" | "system" };
};

export default function SettingsTabsClient({ initialData }: { initialData: SettingsData }) {
  const [activeTab, setActiveTab] = useState("payment");
  const [data, setData] = useState<SettingsData>(initialData);
  const [isSaving, setIsSaving] = useState(false);

  const TABS = [
    { id: "payment", label: "Payment Gateway" },
    { id: "shipping", label: "Shipping Rules" },
    { id: "store_info", label: "Store Info" },
    { id: "email", label: "Emails" },
    { id: "appearance", label: "Appearance" },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // Save just the active tab's data
      const res = await updateSettingsCategory(activeTab, (data as Record<string, unknown>)[activeTab]);
      if (res.success) {
        alert("Settings saved successfully!");
      } else {
        alert("Error saving: " + res.error);
      }
    } catch (err: unknown) {
      alert("Error saving: " + (err instanceof Error ? err.message : String(err)));
    } finally {
      setIsSaving(false);
    }
  };

  const updateField = (category: keyof SettingsData, field: string, value: string | boolean | number) => {
    setData((prev: SettingsData) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
  };

  const InputWrapper = ({ label, children, description }: { label: string; children: React.ReactNode; description?: string }) => (
    <div className="flex flex-col gap-1 w-full max-w-xl">
      <label className="text-xs uppercase tracking-widest text-muted-foreground font-medium flex items-center gap-2">
        {label}
        {description && <span className="group relative cursor-help"><Info className="w-3 h-3"/>
          <span className="hidden group-hover:block absolute left-5 top-0 w-64 p-2 bg-primary text-primary-foreground text-[10px] normal-case tracking-normal rounded z-10">{description}</span>
        </span>}
      </label>
      {children}
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar Tabs */}
      <div className="w-full lg:w-48 flex-shrink-0 flex flex-col gap-1">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-left px-4 py-3 text-sm transition-colors ${activeTab === tab.id ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 space-y-8 pb-12">
        <div className="flex justify-between items-center border-b border-border pb-4">
          <h2 className="text-2xl font-heading font-medium">{TABS.find(t => t.id === activeTab)?.label}</h2>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 text-sm uppercase tracking-wider hover:bg-gold transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {isSaving ? "Saving..." : "Save Config"}
          </button>
        </div>

        {/* PAYMENT */}
        {activeTab === "payment" && (
          <div className="space-y-6 animate-in fade-in">
            <label className="flex items-center gap-3 p-4 border border-border bg-muted/20 cursor-pointer">
              <input 
                type="checkbox" 
                checked={data.payment.sslcommerz_enabled} 
                onChange={(e) => updateField("payment", "sslcommerz_enabled", e.target.checked)}
                className="w-4 h-4 accent-gold"
              />
              <span className="font-medium">Enable SSLCommerz Payment Gateway</span>
            </label>
            
            <div className={`space-y-6 ${!data.payment.sslcommerz_enabled ? "opacity-50 pointer-events-none" : ""}`}>
              <InputWrapper label="Store ID">
                <input 
                  type="text" 
                  value={data.payment.store_id} 
                  onChange={(e) => updateField("payment", "store_id", e.target.value)}
                  className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold"
                />
              </InputWrapper>
              <InputWrapper label="Store Password" description="Saved encrypted in the database mapping to your secret.">
                <input 
                  type="password" 
                  value={data.payment.store_password || ""} 
                  onChange={(e) => updateField("payment", "store_password", e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold font-mono"
                />
              </InputWrapper>
            </div>
          </div>
        )}

        {/* SHIPPING */}
        {activeTab === "shipping" && (
          <div className="space-y-6 animate-in fade-in">
             <InputWrapper label="Shipping Matrix Type">
               <select 
                 value={data.shipping.type}
                 onChange={(e) => updateField("shipping", "type", e.target.value)}
                 className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold cursor-pointer"
               >
                 <option value="flat">Standard Flat Rate</option>
                 <option value="free_above">Free Shipping Above Threshold</option>
               </select>
             </InputWrapper>

             <InputWrapper label="Standard Flat Rate (৳)">
               <input 
                 type="number" 
                 value={data.shipping.flat_rate} 
                 onChange={(e) => updateField("shipping", "flat_rate", Number(e.target.value))}
                 className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold"
               />
             </InputWrapper>

             {data.shipping.type === "free_above" && (
               <InputWrapper label="Free Shipping Threshold (Amount in ৳)">
                 <input 
                   type="number" 
                   value={data.shipping.free_above} 
                   onChange={(e) => updateField("shipping", "free_above", Number(e.target.value))}
                   className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold"
                 />
               </InputWrapper>
             )}
          </div>
        )}

        {/* STORE INFO */}
        {activeTab === "store_info" && (
          <div className="space-y-6 animate-in fade-in">
             <InputWrapper label="Physical Address / Showroom">
               <input 
                 type="text" 
                 value={data.store_info.address} 
                 onChange={(e) => updateField("store_info", "address", e.target.value)}
                 className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold"
               />
             </InputWrapper>             
             <InputWrapper label="Contact Phone">
               <input 
                 type="text" 
                 value={data.store_info.phone} 
                 onChange={(e) => updateField("store_info", "phone", e.target.value)}
                 className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold"
               />
             </InputWrapper>
             <InputWrapper label="WhatsApp Number">
               <input 
                 type="text" 
                 value={data.store_info.whatsapp} 
                 onChange={(e) => updateField("store_info", "whatsapp", e.target.value)}
                 className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold"
               />
             </InputWrapper>
             <InputWrapper label="Facebook Link">
               <input 
                 type="url" 
                 value={data.store_info.facebook_url} 
                 onChange={(e) => updateField("store_info", "facebook_url", e.target.value)}
                 className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold"
               />
             </InputWrapper>
          </div>
        )}

        {/* EMAIL */}
        {activeTab === "email" && (
          <div className="space-y-6 animate-in fade-in">
             <InputWrapper label="Transactional Email Provider">
               <select 
                 value={data.email.provider}
                 onChange={(e) => updateField("email", "provider", e.target.value)}
                 className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold cursor-pointer"
               >
                 <option value="resend">Resend (Modern APIs)</option>
                 <option value="smtp" disabled>SMTP (Coming Soon)</option>
               </select>
             </InputWrapper>
             <InputWrapper label="Resend API Key" description="Saved securely with AES-256-GCM encryption.">
               <input 
                 type="password" 
                 value={data.email.api_key || ""} 
                 onChange={(e) => updateField("email", "api_key", e.target.value)}
                 placeholder="re_..."
                 className="w-full border border-border p-2.5 text-sm outline-none focus:border-gold font-mono"
               />
             </InputWrapper>
          </div>
        )}

        {/* APPEARANCE */}
        {activeTab === "appearance" && (
          <div className="space-y-6 animate-in fade-in bg-muted/20 p-6 border border-border">
             <h3 className="font-heading text-lg font-medium">Storefront Theme Override</h3>
             <p className="text-sm text-muted-foreground mb-4">Choose the default visual aesthetic for public visitors.</p>
             <div className="flex gap-4">
               {["light", "dark", "system"].map(theme => (
                 <label key={theme} className={`
                   flex-1 cursor-pointer border p-4 text-center rounded
                   ${data.appearance.default_theme === theme ? "border-gold bg-gold/5" : "border-border hover:bg-muted"}
                 `}>
                   <input 
                     type="radio" 
                     name="theme" 
                     className="hidden"
                     checked={data.appearance.default_theme === theme}
                     onChange={() => updateField("appearance", "default_theme", theme)}
                   />
                   <span className="uppercase tracking-widest text-xs font-medium">{theme}</span>
                 </label>
               ))}
             </div>
          </div>
        )}

      </div>
    </div>
  );
}
