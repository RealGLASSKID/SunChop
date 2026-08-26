"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { formatNaira } from "@/lib/format";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center">
        <ShoppingBag className="size-12 text-muted-foreground" />
        <h1 className="mt-4 font-display text-xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">Browse campus vendors and add something delicious.</p>
        <Button asChild className="mt-6 rounded-full">
          <Link href="/explore">Explore food</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 pb-28">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold">Your cart</h1>
        <Button variant="ghost" size="sm" onClick={clear}>Clear</Button>
      </div>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item.id} className="flex gap-3 rounded-2xl border border-border bg-card p-3">
            <img src={item.imageUrl} alt="" className="size-20 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-semibold">{item.name}</h3>
              <p className="text-xs text-muted-foreground">{item.vendorName}</p>
              {item.addons.length > 0 && (
                <p className="text-xs text-muted-foreground">+ {item.addons.map((a) => a.name).join(", ")}</p>
              )}
              <div className="mt-2 flex items-center justify-between">
                <span className="font-bold text-primary">{formatNaira(item.unitPrice * item.quantity)}</span>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="outline" className="size-7 rounded-full" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus className="size-3" />
                  </Button>
                  <span className="w-5 text-center text-sm font-bold">{item.quantity}</span>
                  <Button size="icon" variant="outline" className="size-7 rounded-full" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus className="size-3" />
                  </Button>
                  <Button size="icon" variant="ghost" className="size-7 text-destructive" onClick={() => removeItem(item.id)}>
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-2xl border border-border bg-card p-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-bold">{formatNaira(subtotal)}</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">Delivery fee calculated at checkout.</p>
        <Button asChild className="mt-4 w-full rounded-full" size="lg">
          <Link href="/checkout">Proceed to checkout</Link>
        </Button>
      </div>
    </div>
  );
}
