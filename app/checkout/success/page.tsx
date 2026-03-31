import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

interface SuccessPageProps {
  searchParams: { orderId?: string };
}

export const metadata = {
  title: "Order Confirmed | Everywear Bangladesh",
};

export default function OrderSuccessPage({ searchParams }: SuccessPageProps) {
  const orderId = searchParams.orderId;

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-background px-6">
      <div className="max-w-lg w-full text-center space-y-8">
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-green-600 dark:text-green-400" />
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-foreground">Order Confirmed!</h1>
          <p className="text-muted-foreground text-lg">
            Thank you for shopping with Everywear Bangladesh. Your order has been placed successfully.
          </p>
        </div>

        {orderId && (
          <div className="bg-muted/50 border border-border rounded-lg p-6 space-y-2">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Order Reference</p>
            <p className="font-mono font-medium text-foreground break-all text-sm">{orderId}</p>
          </div>
        )}

        <div className="space-y-3 text-sm text-muted-foreground">
          <p>📧 A confirmation email has been sent to your registered address.</p>
          <p>🚚 Standard delivery: 4–7 business days within Bangladesh.</p>
          <p>📦 You can track your order status in your account dashboard.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link
            href="/account/orders"
            className="px-8 py-4 bg-foreground text-background font-medium text-sm tracking-widest uppercase hover:bg-gold transition-colors"
          >
            View My Orders
          </Link>
          <Link
            href="/shop"
            className="px-8 py-4 border border-border text-foreground font-medium text-sm tracking-widest uppercase hover:bg-muted transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
