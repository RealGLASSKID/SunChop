"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart, SERVICE_FEE, DEFAULT_DELIVERY_FEE } from "@/context/CartContext";
import { useCreateOrder, useCurrentUser } from "@/hooks/useCatalogue";
import { formatNaira } from "@/lib/format";
import { toast } from "sonner";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const user = useCurrentUser();
  const createOrder = useCreateOrder();
  const router = useRouter();
  const [payment, setPayment] = useState<"paystack" | "remita" | "cash">("paystack");
  const [address, setAddress] = useState("");
  const deliveryFee = DEFAULT_DELIVERY_FEE;
  const serviceFee = SERVICE_FEE;
  const total = subtotal + deliveryFee + serviceFee;

  if (items.length === 0) {
    return (
      <div className="p-16 text-center">
        <p className="text-muted-foreground">Cart is empty.</p>
        <Link href="/explore" className="text-primary">Explore food</Link>
      </div>
    );
  }

  const placeOrder = async () => {
    try {
      const order = await createOrder.mutateAsync({
        customerName: user.data?.fullName ?? "Guest Student",
        customerPhone: user.data?.phone ?? "08000000000",
        campus: user.data?.campus ?? "Main Campus, Osogbo",
        deliveryLocation: address || user.data?.deliveryLocations[0]?.addressLine || "Hostel",
        paymentMethod: payment,
        items,
        subtotal,
        deliveryFee,
        serviceFee,
        total,
      });
      clear();
      toast.success("Order placed!");
      router.push(`/orders/${order.id}`);
    } catch {
      toast.error("Could not place order (mock). Try again.");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 pb-24">
      <h1 className="font-display text-2xl font-extrabold">Checkout</h1>
      <div className="mt-6 space-y-6">
        <section className="rounded-2xl border border-border bg-card p-4">
          <h2 className="font-semibold">Delivery details</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {user.data?.fullName} · {user.data?.phone}
          </p>
          <Input
            className="mt-3"
            placeholder="Hostel / faculty / landmark"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </section>
        <section className="rounded-2xl border border-border bg-card p-4">
          <h2 className="font-semibold">Payment method</h2>
          <div className="mt-3 space-y-2">
            {(["paystack", "remita", "cash"] as const).map((m) => (
              <label key={m} className="flex cursor-pointer items-center gap-3 rounded-xl border border-border p-3">
                <input type="radio" name="pay" checked={payment === m} onChange={() => setPayment(m)} />
                <span className="text-sm capitalize">{m === "cash" ? "Cash on delivery" : m}</span>
              </label>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-border bg-card p-4 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatNaira(subtotal)}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span>{formatNaira(deliveryFee)}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Service fee</span><span>{formatNaira(serviceFee)}</span></div>
          <div className="flex justify-between border-t border-border pt-2 font-bold text-base">
            <span>Total</span><span className="text-primary">{formatNaira(total)}</span>
          </div>
        </section>
        <Button className="w-full rounded-full" size="lg" onClick={placeOrder} disabled={createOrder.isPending}>
          {createOrder.isPending ? "Placing order..." : `Place order · ${formatNaira(total)}`}
        </Button>
        <p className="text-center text-xs text-muted-foreground">Frontend mock only — no real payment is processed.</p>
      </div>
    </div>
  );
}
