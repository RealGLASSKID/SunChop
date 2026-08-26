"use client";

import { useVendors } from "@/hooks/useCatalogue";
import { formatNaira } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function AdminVendorsPage() {
  const vendors = useVendors();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold">Vendors</h1>
          <p className="text-sm text-muted-foreground">Manage campus food vendors</p>
        </div>
        <Button className="rounded-full" disabled>Add vendor</Button>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {vendors.isLoading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)
          : vendors.data?.map((v) => (
              <div key={v.id} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold">{v.name}</h3>
                    <p className="text-xs text-muted-foreground">{v.campus}</p>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${v.status === "open" ? "bg-success/20 text-success" : "bg-muted"}`}>
                    {v.status}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{v.description}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span>★ {v.rating}</span>
                  <span>{formatNaira(v.deliveryFee)} delivery</span>
                  <span>Min {formatNaira(v.minimumOrder)}</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="outline" className="rounded-full" disabled>Edit</Button>
                  <Button size="sm" variant="ghost" className="rounded-full" disabled>Suspend</Button>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
