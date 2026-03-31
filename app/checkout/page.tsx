"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCartStore } from "@/store/useCartStore";
import { createClient } from "@/lib/supabase/client";

// Bangladesh Districts + major Thanas
const BD_DISTRICTS: Record<string, string[]> = {
  "Dhaka": ["Dhanmondi", "Gulshan", "Mirpur", "Mohammadpur", "Uttara", "Motijheel", "Savar", "Gazipur Sadar"],
  "Chittagong": ["Pahartali", "Panchlaish", "Chandgaon", "Kotwali", "Bayazid Bostami", "Hathazari"],
  "Sylhet": ["Sylhet Sadar", "Bianibazar", "Golapganj", "Jaintiapur", "Kanaighat"],
  "Rajshahi": ["Rajshahi Sadar", "Boalia", "Motihar", "Rajpara", "Shah Makhdum"],
  "Khulna": ["Khulna Sadar", "Khalishpur", "Khan Jahan Ali", "Sonadanga", "Daulatpur"],
  "Barishal": ["Barishal Sadar", "Agailjhara", "Babuganj", "Mehendiganj"],
  "Rangpur": ["Rangpur Sadar", "Badarganj", "Gangachara", "Mithapukur"],
  "Mymensingh": ["Mymensingh Sadar", "Trishal", "Bhaluka", "Fulbaria"],
  "Comilla": ["Comilla Sadar", "Burichang", "Brahmanpara", "Daudkandi"],
  "Narayanganj": ["Narayanganj Sadar", "Araihazar", "Bandar", "Fatullah", "Siddhirganj"],
};

const DELIVERY_FEE = 80;
const FREE_SHIPPING_THRESHOLD = 5000;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const supabase = createClient();

  const [step, setStep] = useState<"address" | "payment">("address");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [address, setAddress] = useState({
    full_name: "",
    phone: "",
    street: "",
    city: "",
    district: "Dhaka",
    thana: "",
    postal_code: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "sslcommerz">("cod");

  const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const deliveryFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  const thanaOptions = BD_DISTRICTS[address.district] ?? [];

  const isAddressValid = useMemo(() => {
    return address.full_name.length > 1 && address.phone.length >= 11 && address.street.length > 2 && address.district && address.thana;
  }, [address]);

  const handleAddressChange = (field: string, value: string) => {
    setAddress(prev => {
      const next = { ...prev, [field]: value };
      if (field === "district") next.thana = ""; // reset thana when district changes
      return next;
    });
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError(null);

    try {
      const { data: { user } } = await supabase.auth.getUser();

      const orderItems = items.map(i => ({
        product_id: i.product_id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
        size: i.size,
        color: i.color,
        image: i.image,
        subtotal: i.price * i.quantity,
      }));

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: order, error: orderError } = await (supabase as any)
        .from("orders")
        .insert({
          user_id: user?.id ?? null,
          items: orderItems,
          total,
          status: "pending",
          payment_method: paymentMethod,
          address,
        })
        .select()
        .single();

      if (orderError) throw orderError;

      // Send confirmation email via Server Action
      await fetch("/api/send-order-confirmation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: order.id, email: user?.email ?? null, items, total, address }),
      });

      clearCart();
      router.push(`/checkout/success?orderId=${order.id}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <h1 className="font-heading text-4xl font-semibold">Your bag is empty</h1>
          <p className="text-muted-foreground">Add items before proceeding to checkout.</p>
          <a href="/shop" className="inline-block mt-4 px-8 py-3 bg-foreground text-background font-medium text-sm tracking-widest uppercase hover:bg-gold transition-colors">Shop Now</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
        {/* Header */}
        <div className="mb-12 text-center space-y-2">
          <h1 className="font-heading text-4xl md:text-5xl font-semibold">Checkout</h1>
          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-4 pt-4">
            {["address", "payment"].map((s, i) => (
              <div key={s} className="flex items-center gap-4">
                <div className={`flex items-center gap-2 text-sm font-medium transition-colors ${step === s ? "text-foreground" : "text-muted-foreground"}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${step === s ? "border-foreground bg-foreground text-background" : "border-border"}`}>{i + 1}</span>
                  {s === "address" ? "Delivery" : "Payment"}
                </div>
                {i === 0 && <div className={`w-16 h-px ${step === "payment" ? "bg-foreground" : "bg-border"}`} />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left — Form */}
          <div className="lg:col-span-3 space-y-8">
            {step === "address" && (
              <div className="space-y-6">
                <h2 className="font-heading text-2xl font-semibold">Delivery Information</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: "full_name", label: "Full Name", placeholder: "Your full name", colSpan: "sm:col-span-1" },
                    { id: "phone", label: "Phone Number", placeholder: "01XXXXXXXXX", colSpan: "sm:col-span-1" },
                  ].map(field => (
                    <div key={field.id} className={field.colSpan}>
                      <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">{field.label}</label>
                      <input
                        id={field.id}
                        type="text"
                        placeholder={field.placeholder}
                        value={address[field.id as keyof typeof address]}
                        onChange={e => handleAddressChange(field.id, e.target.value)}
                        className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Street Address</label>
                  <input
                    type="text"
                    placeholder="House no., Road no., Area"
                    value={address.street}
                    onChange={e => handleAddressChange("street", e.target.value)}
                    className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">District</label>
                    <select
                      value={address.district}
                      onChange={e => handleAddressChange("district", e.target.value)}
                      className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                    >
                      {Object.keys(BD_DISTRICTS).map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Thana / Upazila</label>
                    <select
                      value={address.thana}
                      onChange={e => handleAddressChange("thana", e.target.value)}
                      className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                    >
                      <option value="">Select Thana</option>
                      {thanaOptions.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <div className="sm:w-48">
                  <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Postal Code</label>
                  <input
                    type="text"
                    placeholder="1234"
                    value={address.postal_code}
                    onChange={e => handleAddressChange("postal_code", e.target.value)}
                    className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
                  />
                </div>

                <button
                  onClick={() => setStep("payment")}
                  disabled={!isAddressValid}
                  className={`w-full h-14 font-medium text-sm tracking-widest uppercase transition-colors ${isAddressValid ? "bg-foreground text-background hover:bg-gold" : "bg-muted text-muted-foreground cursor-not-allowed"}`}
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === "payment" && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <button onClick={() => setStep("address")} className="text-sm text-muted-foreground hover:text-foreground transition-colors">← Back</button>
                  <h2 className="font-heading text-2xl font-semibold">Payment Method</h2>
                </div>

                <div className="space-y-3">
                  {/* COD */}
                  <label className={`flex items-center gap-4 p-5 border cursor-pointer transition-colors ${paymentMethod === "cod" ? "border-foreground bg-muted/20" : "border-border hover:border-muted-foreground"}`}>
                    <input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} className="accent-foreground" />
                    <div className="flex items-center gap-3">
                      <span className="text-xl">💵</span>
                      <div>
                        <p className="font-medium text-sm uppercase tracking-wider">Cash on Delivery</p>
                        <p className="text-xs text-muted-foreground">Pay when your order arrives</p>
                      </div>
                    </div>
                  </label>

                  {/* SSLCommerz — disabled */}
                  <div className={`flex items-center gap-4 p-5 border border-border bg-muted/30 opacity-60 cursor-not-allowed`}>
                    <input type="radio" name="payment" disabled className="opacity-40" />
                    <div className="flex items-center gap-3">
                      <span className="text-xl">💳</span>
                      <div>
                        <p className="font-medium text-sm uppercase tracking-wider">
                          Pay Online — SSLCommerz
                          <span className="ml-3 text-[10px] bg-muted border border-border px-2 py-0.5 rounded-full uppercase tracking-widest font-medium">Coming Soon</span>
                        </p>
                        <p className="text-xs text-muted-foreground">Bkash, Nagad, Cards — Enable from admin panel</p>
                      </div>
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="bg-destructive/10 border border-destructive/30 text-destructive text-sm px-4 py-3 rounded">
                    {error}
                  </div>
                )}

                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className={`w-full h-14 font-medium text-sm tracking-widest uppercase transition-all ${loading ? "bg-muted text-muted-foreground cursor-wait" : "bg-foreground text-background hover:bg-gold"}`}
                >
                  {loading ? "Placing Your Order…" : `Place Order — ৳${total.toLocaleString()}`}
                </button>

                <p className="text-xs text-center text-muted-foreground">
                  By placing your order you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            )}
          </div>

          {/* Right — Order Summary */}
          <div className="lg:col-span-2">
            <div className="border border-border p-6 space-y-6 sticky top-24">
              <h2 className="font-heading text-xl font-semibold">Order Summary</h2>

              <div className="space-y-4 max-h-[40vh] overflow-y-auto">
                {items.map(item => (
                  <div key={`${item.product_id}-${item.size}-${item.color}`} className="flex gap-3">
                    <div className="relative w-16 h-20 bg-muted flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                      <span className="absolute -top-1 -right-1 w-5 h-5 text-[10px] font-bold bg-foreground text-background rounded-full flex items-center justify-center">{item.quantity}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground line-clamp-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.size} / {item.color}</p>
                      <p className="text-sm font-medium mt-1">৳{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span>৳{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Delivery</span>
                  <span>{deliveryFee === 0 ? <span className="text-green-600 font-medium">Free</span> : `৳${deliveryFee}`}</span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-xs text-muted-foreground">Add ৳{(FREE_SHIPPING_THRESHOLD - subtotal).toLocaleString()} more for free shipping</p>
                )}
              </div>

              <div className="border-t border-border pt-4 flex justify-between font-semibold text-base">
                <span>Total</span>
                <span>৳{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
