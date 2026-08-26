"use client";

import Link from "next/link";
import { useFoods, useOrders } from "@/hooks/useCatalogue";
import { formatNaira } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/Logo";
import { Skeleton } from "@/components/ui/skeleton";

export default function VendorDashboardPage() {
  const foods = useFoods();
  const orders = useOrders();
  const menu = (foods.data ?? []).slice(0, 6);
  const recent = (orders.data ?? []).slice(0, 5);

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Logo size="sm" />
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Vendor demo</span>
            <Button asChild variant="outline" size="sm" className="rounded-full">
              <Link href="/">Back to store</Link>
            </Button>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
        <div>
          <h1 className="font-display text-2xl font-extrabold">Vendor dashboard</h1>
          <p className="text-sm text-muted-foreground">Menu, pricing & recent orders — wire to API later</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Menu items", value: menu.length || "—" },
            { label: "Open orders", value: recent.filter((o) => o.status !== "delivered").length },
            { label: "Today (mock)", value: formatNaira(recent.reduce((s, o) => s + o.total, 0)) },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-2 font-display text-2xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>

        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Your menu & prices</h2>
            <Button size="sm" className="rounded-full" disabled>Add item</Button>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {foods.isLoading
              ? Array.from({ length: 4 }).map((_, i) => <li key={i} className="py-3"><Skeleton className="h-8 w-full" /></li>)
              : menu.map((f) => (
                  <li key={f.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                    <div className="flex items-center gap-3">
                      <img src={f.imageUrl} alt="" className="size-10 rounded-lg object-cover" />
                      <div>
                        <p className="font-medium">{f.name}</p>
                        <p className="text-xs text-muted-foreground">{f.available ? "Available" : "Unavailable"}</p>
                      </div>
                    </div>
                    <span className="font-semibold">{formatNaira(f.price)}</span>
                  </li>
                ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="font-display text-lg font-bold">Recent orders</h2>
          <ul className="mt-4 divide-y divide-border">
            {recent.map((o) => (
              <li key={o.id} className="flex justify-between py-3 text-sm">
                <div>
                  <p className="font-medium">#{o.id.slice(-6).toUpperCase()}</p>
                  <p className="text-xs capitalize text-muted-foreground">{o.status.replace(/_/g, " ")}</p>
                </div>
                <span className="font-semibold text-primary">{formatNaira(o.total)}</span>
              </li>
            ))}
            {recent.length === 0 && <li className="py-6 text-center text-muted-foreground">No orders yet</li>}
          </ul>
        </section>
      </div>
    </div>
  );
}
