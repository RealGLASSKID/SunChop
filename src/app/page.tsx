"use client";

import Link from "next/link";
import { ArrowRight, Bike, Search, ShieldCheck, Timer, Star } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { FoodCard } from "@/components/food/FoodCard";
import { VendorCard } from "@/components/vendor/VendorCard";
import { useCategories, useFoods, useVendors } from "@/hooks/useCatalogue";
import { CAMPUSES } from "@/data/mock";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [campus, setCampus] = useState("");
  const router = useRouter();
  const categories = useCategories();
  const popular = useFoods({ sort: "popular" });
  const vendors = useVendors();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-orange-50/80 to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              <Star className="size-3.5 fill-primary" /> Campus meals · clear delivery fees
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[3.25rem]">
              Order local food on{" "}
              <span className="text-primary">UNIOSUN</span> campuses
            </h1>
            <p className="mt-4 max-w-lg text-sm text-muted-foreground sm:text-base">
              Jollof, small chops, shawarma, pastries and chilled drinks from vendors you already trust — delivered to your hostel or faculty.
            </p>

            <form
              className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center"
              onSubmit={(e) => {
                e.preventDefault();
                const q = new URLSearchParams();
                if (search) q.set("q", search);
                if (campus) q.set("campus", campus);
                router.push(`/explore${q.toString() ? `?${q}` : ""}`);
              }}
            >
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Find food near you"
                  className="h-12 rounded-full border-border bg-background pl-10 shadow-soft"
                />
              </div>
              <select
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
                className="h-12 rounded-full border border-input bg-background px-4 text-sm"
              >
                <option value="">All campuses</option>
                {CAMPUSES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <Button type="submit" size="lg" className="h-12 rounded-full px-6">
                Search <ArrowRight className="size-4" />
              </Button>
            </form>

            <p className="mt-3 text-xs text-muted-foreground">
              Compare prep times, ratings, delivery fees and minimum order before checkout.
            </p>

            <div className="mt-6 flex flex-wrap gap-5 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Timer className="size-4 text-primary" /> 20–40 min</span>
              <span className="flex items-center gap-2"><Bike className="size-4 text-primary" /> Campus delivery</span>
              <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-primary" /> Verified vendors</span>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="overflow-hidden rounded-3xl border border-border shadow-lift">
              <img src="/assets/hero-food.jpg" alt="Campus meals" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="font-display text-xl font-bold">Browse by category</h2>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
          {categories.isLoading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-24 w-28 shrink-0 rounded-2xl" />)
            : categories.data?.map((c) => (
                <Link
                  key={c.id}
                  href={`/explore?category=${c.id}`}
                  className="flex w-28 shrink-0 flex-col items-center gap-1 rounded-2xl border border-border bg-card p-3 text-center shadow-soft transition-shadow hover:shadow-lift"
                >
                  <span className="text-2xl">{c.emoji}</span>
                  <span className="text-sm font-semibold">{c.name}</span>
                  <span className="text-[11px] text-muted-foreground">{c.itemCount} items</span>
                </Link>
              ))}
        </div>
      </section>

      {/* Featured vendors */}
      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">Featured vendors</p>
            <h2 className="font-display text-xl font-bold">Popular around campus</h2>
          </div>
          <Button asChild variant="ghost" size="sm" className="rounded-full">
            <Link href="/vendors">Browse all vendors <ArrowRight className="size-4" /></Link>
          </Button>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {vendors.isLoading
            ? Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-72 rounded-2xl" />)
            : vendors.data?.slice(0, 6).map((v) => <VendorCard key={v.id} vendor={v} />)}
        </div>
      </section>

      {/* Popular food */}
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-xl font-bold">Popular right now</h2>
          <Button asChild variant="ghost" size="sm" className="rounded-full">
            <Link href="/explore">See all <ArrowRight className="size-4" /></Link>
          </Button>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {popular.isLoading
            ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-64 rounded-2xl" />)
            : popular.data?.slice(0, 8).map((f) => <FoodCard key={f.id} food={f} />)}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold">Sell on Ziva</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Reach UNIOSUN students across campuses. Apply as a vendor — backend team connects live data later.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/vendor/register">Become a vendor</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link href="/vendor/login">Vendor login</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
