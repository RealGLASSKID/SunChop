"use client";

import { useVendorApplications } from "@/hooks/useCatalogue";
import { formatDate } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export default function AdminApplicationsPage() {
  const apps = useVendorApplications();

  return (
    <div>
      <h1 className="font-display text-2xl font-extrabold">Vendor applications</h1>
      <p className="text-sm text-muted-foreground">Pending and reviewed applications (mock)</p>
      <div className="mt-6 space-y-4">
        {apps.isLoading
          ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
          : (apps.data ?? []).map((a) => (
              <div key={a.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold">{a.businessName}</h3>
                    <p className="text-sm text-muted-foreground">{a.ownerName} · {a.phone} · {a.email}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{a.campus} · {a.address}</p>
                    <p className="mt-2 text-sm">{a.description}</p>
                    <p className="mt-2 text-xs text-muted-foreground">Submitted {formatDate(a.submittedAt)}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                    a.status === "pending" ? "bg-warning/20 text-warning-foreground" :
                    a.status === "approved" ? "bg-success/20 text-success" : "bg-destructive/15 text-destructive"
                  }`}>{a.status}</span>
                </div>
                {a.status === "pending" && (
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="rounded-full" disabled>Approve</Button>
                    <Button size="sm" variant="outline" className="rounded-full" disabled>Reject</Button>
                  </div>
                )}
              </div>
            ))}
        {!apps.isLoading && (apps.data?.length ?? 0) === 0 && (
          <p className="py-12 text-center text-muted-foreground">No applications yet.</p>
        )}
      </div>
    </div>
  );
}
