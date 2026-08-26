"use client";

import { useState } from "react";
import { useOrders } from "@/hooks/useCatalogue";
import { formatNaira, formatDate } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function AdminOrdersPage() {
  const orders = useOrders();
  const [q, setQ] = useState("");
  const list = (orders.data ?? []).filter(
    (o) => !q || o.vendorName.toLowerCase().includes(q.toLowerCase()) || o.id.includes(q),
  );

  return (
    <div>
      <h1 className="font-display text-2xl font-extrabold">Orders</h1>
      <p className="text-sm text-muted-foreground">All campus orders (mock data)</p>
      <Input className="mt-4 max-w-sm" placeholder="Search orders..." value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Vendor</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {orders.isLoading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}><td colSpan={5} className="p-4"><Skeleton className="h-6 w-full" /></td></tr>
                ))
              : list.map((o) => (
                  <tr key={o.id} className="hover:bg-muted/30">
                    <td className="px-4 py-3 font-mono text-xs">#{o.id.slice(-8)}</td>
                    <td className="px-4 py-3 font-medium">{o.vendorName}</td>
                    <td className="px-4 py-3">
                      <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold capitalize", "bg-primary/10 text-primary")}>
                        {o.status.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{formatDate(o.createdAt)}</td>
                    <td className="px-4 py-3 text-right font-semibold">{formatNaira(o.total)}</td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
