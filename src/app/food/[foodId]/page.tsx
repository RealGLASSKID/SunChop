"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useFood } from "@/hooks/useCatalogue";
import { useCart } from "@/context/CartContext";
import { formatNaira } from "@/lib/format";
import type { FoodAddon } from "@/types";
import { toast } from "sonner";

export default function FoodDetailPage({ params }: { params: Promise<{ foodId: string }> }) {
  const { foodId } = use(params);
  const food = useFood(foodId);
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [addons, setAddons] = useState<FoodAddon[]>([]);
  const [note, setNote] = useState("");

  if (food.isLoading) return <div className="mx-auto max-w-3xl px-4 py-8"><Skeleton className="h-72 rounded-2xl" /></div>;
  if (!food.data) return <div className="p-16 text-center text-muted-foreground">Food not found. <Link href="/explore" className="text-primary">Explore</Link></div>;

  const f = food.data;
  const addonTotal = addons.reduce((s, a) => s + a.price, 0);
  const total = (f.price + addonTotal) * qty;

  const toggleAddon = (a: FoodAddon) => {
    setAddons((prev) => (prev.some((x) => x.id === a.id) ? prev.filter((x) => x.id !== a.id) : [...prev, a]));
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 pb-24">
      <Link href="/explore" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Back
      </Link>
      <div className="overflow-hidden rounded-2xl border border-border">
        <img src={f.imageUrl} alt={f.name} className="aspect-[16/10] w-full object-cover" />
      </div>
      <div className="mt-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-extrabold">{f.name}</h1>
            <Link href={`/vendors/${f.vendorId}`} className="text-sm text-primary">{f.vendorName}</Link>
          </div>
          <span className="flex items-center gap-1 text-sm font-semibold">
            <Star className="size-4 fill-warning text-warning" /> {f.rating}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
        <p className="mt-3 font-display text-xl font-bold text-primary">{formatNaira(f.price)}</p>

        {f.addons && f.addons.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold">Add-ons</h3>
            <div className="mt-2 space-y-2">
              {f.addons.map((a) => (
                <label key={a.id} className="flex cursor-pointer items-center justify-between rounded-xl border border-border p-3">
                  <span className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={addons.some((x) => x.id === a.id)}
                      onChange={() => toggleAddon(a)}
                      className="size-4 accent-[var(--primary)]"
                    />
                    {a.name}
                  </span>
                  <span className="text-sm text-muted-foreground">+{formatNaira(a.price)}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <label className="text-sm font-semibold">Special instructions</label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. extra spicy, no onions..."
            className="mt-2 w-full rounded-xl border border-border bg-background p-3 text-sm"
            rows={2}
          />
        </div>

        <div className="mt-8 flex items-center gap-4">
          <div className="flex items-center gap-3 rounded-full border border-border px-2 py-1">
            <Button size="icon" variant="ghost" className="size-8 rounded-full" onClick={() => setQty((q) => Math.max(1, q - 1))}>
              <Minus className="size-4" />
            </Button>
            <span className="w-6 text-center font-bold">{qty}</span>
            <Button size="icon" variant="ghost" className="size-8 rounded-full" onClick={() => setQty((q) => q + 1)}>
              <Plus className="size-4" />
            </Button>
          </div>
          <Button
            className="flex-1 rounded-full"
            size="lg"
            disabled={!f.available}
            onClick={() => {
              addItem(f, { quantity: qty, addons, specialInstructions: note || undefined });
              toast.success(`Added ${qty}× ${f.name} to cart`);
            }}
          >
            Add to cart · {formatNaira(total)}
          </Button>
        </div>
      </div>
    </div>
  );
}
