"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { FoodCard } from "@/components/food/FoodCard";
import { useCategories, useFoods } from "@/hooks/useCatalogue";
import { cn } from "@/lib/utils";

function ExploreContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const initialCat = searchParams.get("category") ?? "";
  const [search, setSearch] = useState(initialQ);
  const [categoryId, setCategoryId] = useState(initialCat);
  const categories = useCategories();
  const foods = useFoods({
    search: search || undefined,
    categoryId: categoryId || undefined,
    sort: "popular",
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold">Explore food</h1>
      <p className="mt-1 text-sm text-muted-foreground">Find meals, snacks and drinks across UNIOSUN.</p>

      <div className="relative mt-6 max-w-md">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dishes or vendors..."
          className="h-11 rounded-full pl-10"
        />
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setCategoryId("")}
          className={cn(
            "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
            !categoryId ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
          )}
        >
          All
        </button>
        {categories.data?.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategoryId(c.id)}
            className={cn(
              "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              categoryId === c.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
            )}
          >
            {c.emoji} {c.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {foods.isLoading
          ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />)
          : foods.data?.map((f) => <FoodCard key={f.id} food={f} />)}
      </div>
      {!foods.isLoading && foods.data?.length === 0 && (
        <p className="py-16 text-center text-muted-foreground">No dishes match your filters.</p>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
