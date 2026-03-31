import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import AbandonedCartEmail from "@/emails/AbandonedCart";

const resend = new Resend(process.env.RESEND_API_KEY || "dummy_key");

// Admin client to bypass RLS
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

export async function GET(request: NextRequest) {
  try {
    // 1. Validate Cron Secret to prevent unauthorized access
    const authHeader = request.headers.get("Authorization");
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Query carts updated > 2 hours ago, where recovery_email_sent_at is null,
    // and where we have a known user_id (not anonymous).
    const twoHoursAgo = new Date();
    twoHoursAgo.setHours(twoHoursAgo.getHours() - 2);

    const { data: abandonedCarts, error: cartError } = await supabaseAdmin
      .from("cart")
      .select(`
        id, 
        user_id, 
        items,
        users(email, name)
      `)
      .not("user_id", "is", null)
      .is("recovery_email_sent_at", null)
      .lte("updated_at", twoHoursAgo.toISOString());

    if (cartError) {
      console.error("Error fetching carts:", cartError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    if (!abandonedCarts || abandonedCarts.length === 0) {
      return NextResponse.json({ message: "No abandoned carts found" });
    }

    let emailsSent = 0;

    // 3. Process each empty cart
    for (const cart of abandonedCarts) {
      // Must have items to be considered abandoned
      const items = cart.items as Array<{ product_id: string; name: string; price: number; quantity: number; image: string; size: string; color: string }>;
      if (!items || items.length === 0) {
        // Mark as sent so we don't query it again, even if empty
        await supabaseAdmin
          .from("cart")
          .update({ recovery_email_sent_at: new Date().toISOString() })
          .eq("id", cart.id);
        continue;
      }

      const user = cart.users as unknown as { email: string; name: string };
      if (!user || !user.email) continue;

      const customerName = user.name?.split(" ")[0] || "there";

      // 4. Send Email
      const { error: emailError } = await resend.emails.send({
        from: "Everywear Bangladesh <info@everywear.com.bd>",
        to: [user.email],
        subject: "Did you forget something?",
        react: AbandonedCartEmail({
          customerName,
          items: items,
          checkoutUrl: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout`,
        }),
      });

      if (emailError) {
        console.error(`Failed to send email to ${user.email}:`, emailError);
        continue; // Try again next time
      }

      // 5. Update cart record to prevent duplicate emails
      await supabaseAdmin
        .from("cart")
        .update({ recovery_email_sent_at: new Date().toISOString() })
        .eq("id", cart.id);
      
      emailsSent++;
    }

    return NextResponse.json({ 
      success: true, 
      processed: abandonedCarts.length,
      emailsSent
    });

  } catch (err: unknown) {
    console.error("Cron Error:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
