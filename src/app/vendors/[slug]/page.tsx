"use client";

import { use } from "react";
import Link from "next/link";
import { Bike, Clock, Star, ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { FoodCard } from "@/components/food/FoodCard";
import { useVendor, useVendorMenu } from "@/hooks/useCatalogue";
import { formatNaira } from "@/lib/format";

export default function VendorDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const vendor = useVendor(slug);
  const menu = useVendorMenu(vendor.data?.id ?? "");

  if (vendor.isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Skeleton className="h-56 w-full rounded-2xl" />
        <Skeleton className="mt-6 h-8 w-64" />
      </div>
    );
  }

  if (!vendor.data) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">
        <p className="text-muted-foreground">Vendor not found.</p>
        <Link href="/vendors" className="mt-4 inline-block text-primary">Back to vendors</Link>
      </div>
    );
  }

  const v = vendor.data;

  return (
    <div>
      <div className="relative h-48 sm:h-64">
        <img src={v.coverUrl} alt="" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <Link href="/vendors" className="absolute left-4 top-4 rounded-full bg-background/80 p-2 backdrop-blur">
          <ArrowLeft className="size-5" />
        </Link>
      </div>
      <div className="mx-auto max-w-6xl px-4 -mt-12 relative">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-lift">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl font-extrabold">{v.name}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{v.description}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Star className="size-3.5 fill-warning text-warning" /> {v.rating} ({v.reviewCount})</span>
                <span className="flex items-center gap-1"><Clock className="size-3.5" /> {v.deliveryTimeMinutes[0]}–{v.deliveryTimeMinutes[1]} min</span>
                <span className="flex items-center gap-1"><Bike className="size-3.5" /> {formatNaira(v.deliveryFee)} delivery</span>
                <span>{v.campus}</span>
              </div>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${v.status === "open" ? "bg-success text-success-foreground" : "bg-muted"}`}>
              {v.status === "open" ? "Open now" : "Closed"}
            </span>
          </div>
        </div>

        <h2 className="mt-8 font-display text-xl font-bold">Menu</h2>
        <div className="mt-4 grid grid-cols-2 gap-4 pb-16 lg:grid-cols-4">
          {menu.isLoading
            ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />)
            : menu.data?.map((f) => <FoodCard key={f.id} food={f} />)}
        </div>
      </div>
    </div>
  );
}
