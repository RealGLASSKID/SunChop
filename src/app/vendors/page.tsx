"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { VendorCard } from "@/components/vendor/VendorCard";
import { useVendors } from "@/hooks/useCatalogue";

export default function VendorsPage() {
  const [search, setSearch] = useState("");
  const vendors = useVendors({ search: search || undefined });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold">Campus vendors</h1>
      <p className="mt-1 text-sm text-muted-foreground">Verified food spots across UNIOSUN campuses.</p>
      <div className="relative mt-6 max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search vendors..."
          className="h-11 rounded-full pl-10"
        />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vendors.isLoading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-2xl" />)
          : vendors.data?.map((v) => <VendorCard key={v.id} vendor={v} />)}
      </div>
    </div>
  );
}
