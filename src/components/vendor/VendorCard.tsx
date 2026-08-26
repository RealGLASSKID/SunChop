import Link from "next/link";
import { Bike, Clock, Star } from "lucide-react";
import { formatNaira } from "@/lib/format";
import type { Vendor } from "@/types";

export function VendorCard({ vendor }: { vendor: Vendor }) {
  return (
    <Link
      href={`/vendors/${vendor.slug}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={vendor.coverUrl}
          alt={`${vendor.name} storefront`}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold ${
            vendor.status === "open"
              ? "bg-success text-success-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {vendor.status === "open" ? "Open now" : "Closed"}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-bold">{vendor.name}</h3>
          <span className="flex shrink-0 items-center gap-1 text-xs font-semibold">
            <Star className="size-3.5 fill-warning text-warning" />
            {vendor.rating}
            <span className="font-normal text-muted-foreground">({vendor.reviewCount})</span>
          </span>
        </div>
        <p className="line-clamp-2 text-xs text-muted-foreground">{vendor.description}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" />
            {vendor.deliveryTimeMinutes[0]}–{vendor.deliveryTimeMinutes[1]} min
          </span>
          <span className="flex items-center gap-1">
            <Bike className="size-3.5" />
            {formatNaira(vendor.deliveryFee)}
          </span>
          <span>{vendor.campus}</span>
        </div>
      </div>
    </Link>
  );
}
