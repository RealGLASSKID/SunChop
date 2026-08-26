"use client";

import { useOrders, useVendors, useFoods } from "@/hooks/useCatalogue";
import { formatNaira } from "@/lib/format";
import { BarChart3, TrendingUp, ShoppingBag, Store } from "lucide-react";

export default function AdminReportsPage() {
  const orders = useOrders();
  const vendors = useVendors();
  const foods = useFoods();
  const list = orders.data ?? [];
  const revenue = list.reduce((s, o) => s + o.total, 0);
  const avg = list.length ? revenue / list.length : 0;

  const cards = [
    { label: "Gross revenue", value: formatNaira(revenue), icon: TrendingUp },
    { label: "Orders placed", value: String(list.length), icon: ShoppingBag },
    { label: "Avg order value", value: formatNaira(avg), icon: BarChart3 },
    { label: "Active vendors", value: String(vendors.data?.length ?? 0), icon: Store },
  ];

  // Simple mock weekly bars
  const weeks = [
    { label: "Mon", h: 40 },
    { label: "Tue", h: 65 },
    { label: "Wed", h: 50 },
    { label: "Thu", h: 80 },
    { label: "Fri", h: 95 },
    { label: "Sat", h: 70 },
    { label: "Sun", h: 55 },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-extrabold">Reports & analytics</h1>
      <p className="text-sm text-muted-foreground">Mock metrics for demonstration only</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{label}</p>
              <Icon className="size-4 text-primary" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-border bg-card p-6">
        <h2 className="font-display text-lg font-bold">Orders this week (mock)</h2>
        <div className="mt-6 flex h-48 items-end gap-3">
          {weeks.map((w) => (
            <div key={w.label} className="flex flex-1 flex-col items-center gap-2">
              <div className="w-full rounded-t-lg bg-primary/80 transition-all" style={{ height: `${w.h}%` }} />
              <span className="text-xs text-muted-foreground">{w.label}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Catalogue size: {foods.data?.length ?? 0} items · Frontend-only charts — wire to your analytics API later.
      </p>
    </div>
  );
}
