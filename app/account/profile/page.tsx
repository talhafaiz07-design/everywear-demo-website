"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Save } from "lucide-react";

const BD_DISTRICTS = ["Dhaka", "Chittagong", "Sylhet", "Rajshahi", "Khulna", "Barishal", "Rangpur", "Mymensingh", "Comilla", "Narayanganj"];

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    district: "Dhaka",
    postal_code: "",
  });

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data: raw } = await supabase.from("users").select("name, phone, address").eq("id", user.id).single();
      if (raw) {
        const addr = (raw.address ?? {}) as Record<string, string>;
        setForm({
          name: raw.name ?? "",
          phone: raw.phone ?? "",
          street: addr.street ?? "",
          city: addr.city ?? "",
          district: addr.district ?? "Dhaka",
          postal_code: addr.postal_code ?? "",
        });
      }
      setLoading(false);
    };
    load();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase.from("users").update({
      name: form.name,
      phone: form.phone,
      address: { street: form.street, city: form.city, district: form.district, postal_code: form.postal_code },
    }).eq("id", user.id);

    setSaving(false);
    if (!error) setSuccess(true);
  };

  if (loading) return <div className="space-y-4">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-12 bg-muted animate-pulse" />)}</div>;

  return (
    <div className="space-y-8 max-w-xl">
      <h2 className="font-heading text-3xl font-semibold">Profile Settings</h2>

      <div className="space-y-5">
        <div>
          <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Full Name</label>
          <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors" placeholder="Your name" />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Phone Number</label>
          <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors" placeholder="01XXXXXXXXX" />
        </div>
        
        <div className="border-t border-border pt-5">
          <h3 className="font-medium text-sm uppercase tracking-widest text-muted-foreground mb-4">Default Address</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Street Address</label>
              <input value={form.street} onChange={e => setForm(f => ({ ...f, street: e.target.value }))} className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors" placeholder="House, Road, Area" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">City</label>
                <input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors" placeholder="City" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">District</label>
                <select value={form.district} onChange={e => setForm(f => ({ ...f, district: e.target.value }))} className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors">
                  {BD_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
            <div className="w-40">
              <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Postal Code</label>
              <input value={form.postal_code} onChange={e => setForm(f => ({ ...f, postal_code: e.target.value }))} className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors" placeholder="1200" />
            </div>
          </div>
        </div>

        {success && <p className="text-sm text-green-600 font-medium">✓ Profile updated successfully!</p>}

        <button onClick={handleSave} disabled={saving} className={`flex items-center gap-2 px-8 py-4 font-medium text-sm tracking-widest uppercase transition-colors ${saving ? "bg-muted text-muted-foreground cursor-wait" : "bg-foreground text-background hover:bg-gold"}`}>
          <Save className="w-4 h-4" />
          {saving ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
