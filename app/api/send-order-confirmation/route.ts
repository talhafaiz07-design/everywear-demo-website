import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Resend } from "resend";
import OrderConfirmationEmail from "@/emails/OrderConfirmation";

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY || "dummy_key_if_not_set");

export async function POST(request: NextRequest) {
  try {
    const { orderId, email, items, total, address } = await request.json();

    // Only send if Resend API key is configured
    if (!process.env.RESEND_API_KEY || !email) {
      // Silently skip if not configured — don't block ordering
      console.log("Email not sent: missing API key or email");
      return NextResponse.json({ success: true, note: "Email not sent: missing API key or email" });
    }

    // Using the React Email template
    const { data, error } = await resend.emails.send({
      from: "Everywear Bangladesh <orders@everywear.com.bd>",
      to: [email],
      subject: `Order Confirmed — #${orderId.slice(0, 8).toUpperCase()}`,
      react: OrderConfirmationEmail({
        orderId,
        customerName: address.full_name || "Customer",
        items,
        total,
        address,
      }),
    });

    if (error) {
      console.error("Resend API Error:", error);
      return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Failed to send order email:", error);
    // Don't fail the order if email fails
    return NextResponse.json({ success: false, error: "Email dispatch failed" }, { status: 500 });
  }
}
