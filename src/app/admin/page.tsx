"use client";

import { ShoppingBag, Store, Users, Banknote, TrendingUp, Clock } from "lucide-react";
import { useOrders, useVendors, useFoods } from "@/hooks/useCatalogue";
import { formatNaira } from "@/lib/format";
import Link from "next/link";

export default function AdminOverviewPage() {
  const orders = useOrders();
  const vendors = useVendors();
  const foods = useFoods();

  const orderList = orders.data ?? [];
  const revenue = orderList.reduce((s, o) => s + (o.total ?? 0), 0);
  const pending = orderList.filter((o) => !["delivered", "cancelled"].includes(o.status)).length;

  const stats = [
    { label: "Total orders", value: orderList.length, icon: ShoppingBag, href: "/admin/orders" },
    { label: "Active vendors", value: vendors.data?.length ?? 0, icon: Store, href: "/admin/vendors" },
    { label: "Food items", value: foods.data?.length ?? 0, icon: TrendingUp, href: "/admin/foods" },
    { label: "Revenue (mock)", value: formatNaira(revenue), icon: Banknote, href: "/admin/reports" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">UNIOSUN campus food operations overview</p>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <Clock className="size-3.5" /> {pending} active orders
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href} className="rounded-2xl border border-border bg-card p-5 shadow-soft transition-shadow hover:shadow-lift">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">{label}</p>
              <span className="rounded-lg bg-primary/10 p-2 text-primary"><Icon className="size-4" /></span>
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold">{value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm text-primary">View all</Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {orderList.slice(0, 5).map((o) => (
              <li key={o.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-medium">{o.vendorName}</p>
                  <p className="text-xs text-muted-foreground capitalize">{o.status.replace(/_/g, " ")}</p>
                </div>
                <span className="font-semibold text-primary">{formatNaira(o.total)}</span>
              </li>
            ))}
            {orderList.length === 0 && <li className="py-6 text-center text-muted-foreground">No orders yet</li>}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Top vendors</h2>
            <Link href="/admin/vendors" className="text-sm text-primary">Manage</Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {(vendors.data ?? []).slice(0, 5).map((v) => (
              <li key={v.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-medium">{v.name}</p>
                  <p className="text-xs text-muted-foreground">{v.campus}</p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${v.status === "open" ? "bg-success/20 text-success" : "bg-muted"}`}>
                  {v.status}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
