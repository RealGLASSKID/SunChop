"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useOrder } from "@/hooks/useCatalogue";
import { formatNaira, formatDate, formatTime } from "@/lib/format";

export default function OrderDetailPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = use(params);
  const order = useOrder(orderId);

  if (order.isLoading) return <div className="mx-auto max-w-2xl px-4 py-8"><Skeleton className="h-64 rounded-2xl" /></div>;
  if (!order.data) return <div className="p-16 text-center text-muted-foreground">Order not found.</div>;

  const o = order.data;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 pb-24">
      <Link href="/orders" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground">
        <ArrowLeft className="size-4" /> Orders
      </Link>
      <h1 className="font-display text-2xl font-extrabold">Order #{o.id.slice(-6).toUpperCase()}</h1>
      <p className="text-sm text-muted-foreground">{o.vendorName} · {formatDate(o.createdAt)} {formatTime(o.createdAt)}</p>

      <div className="mt-6 rounded-2xl border border-border bg-card p-4">
        <h2 className="font-semibold">Status timeline</h2>
        <ol className="mt-3 space-y-3">
          {o.timeline?.map((t) => (
            <li key={t.status} className="flex gap-3 text-sm">
              <span className={`mt-1 size-2.5 shrink-0 rounded-full ${t.timestamp ? "bg-primary" : "bg-muted"}`} />
              <div>
                <p className="font-medium">{t.label}</p>
                {t.timestamp && <p className="text-xs text-muted-foreground">{formatTime(t.timestamp)}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-4 rounded-2xl border border-border bg-card p-4">
        <h2 className="font-semibold">Items</h2>
        <ul className="mt-3 space-y-2">
          {o.items.map((i, idx) => (
            <li key={idx} className="flex justify-between text-sm">
              <span>{i.quantity}× {i.name}</span>
              <span>{formatNaira(i.unitPrice * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex justify-between border-t border-border pt-3 font-bold">
          <span>Total</span>
          <span className="text-primary">{formatNaira(o.total)}</span>
        </div>
      </div>
    </div>
  );
}
