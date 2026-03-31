"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Lock } from "lucide-react";

export default function ChangePasswordPage() {
  const supabase = createClient();
  const [form, setForm] = useState({ newPassword: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (form.newPassword !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (form.newPassword.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    const { error: supabaseError } = await supabase.auth.updateUser({ password: form.newPassword });
    setLoading(false);
    if (supabaseError) {
      setError(supabaseError.message);
    } else {
      setSuccess(true);
      setForm({ newPassword: "", confirmPassword: "" });
    }
  };

  return (
    <div className="space-y-8 max-w-md">
      <h2 className="font-heading text-3xl font-semibold">Change Password</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">New Password</label>
          <input
            type="password"
            value={form.newPassword}
            onChange={e => setForm(f => ({ ...f, newPassword: e.target.value }))}
            placeholder="Min. 8 characters"
            className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Confirm New Password</label>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))}
            placeholder="Repeat your password"
            className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
          />
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}
        {success && <p className="text-sm text-green-600 font-medium">✓ Password updated successfully!</p>}

        <button
          type="submit"
          disabled={loading || !form.newPassword}
          className={`flex items-center gap-2 px-8 py-4 font-medium text-sm tracking-widest uppercase transition-colors ${!form.newPassword || loading ? "bg-muted text-muted-foreground cursor-not-allowed" : "bg-foreground text-background hover:bg-gold"}`}
        >
          <Lock className="w-4 h-4" />
          {loading ? "Updating…" : "Update Password"}
        </button>
      </form>
    </div>
  );
}
