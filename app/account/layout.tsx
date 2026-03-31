import AccountSidebar from "@/components/account/AccountSidebar";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?redirect=/account/dashboard");

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border py-12 px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Your Account</p>
        <h1 className="font-heading text-4xl font-semibold text-foreground">My Account</h1>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          <AccountSidebar />
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
