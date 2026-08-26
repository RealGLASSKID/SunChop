"use client";

import Link from "next/link";
import { User, MapPin, Heart, Bell, LayoutDashboard } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/useCatalogue";

export default function ProfilePage() {
  const user = useCurrentUser();

  if (user.isLoading) return <div className="mx-auto max-w-lg px-4 py-8"><Skeleton className="h-40 rounded-2xl" /></div>;
  const u = user.data;

  return (
    <div className="mx-auto max-w-lg px-4 py-8 pb-24">
      <h1 className="font-display text-2xl font-extrabold">Profile</h1>
      <div className="mt-6 flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/15 text-primary">
          <User className="size-7" />
        </div>
        <div>
          <p className="font-display text-lg font-bold">{u?.fullName ?? "Guest"}</p>
          <p className="text-sm text-muted-foreground">{u?.email}</p>
          <p className="text-xs text-muted-foreground">{u?.matricNumber} · {u?.campus}</p>
        </div>
      </div>

      <ul className="mt-6 space-y-2">
        {[
          { icon: MapPin, label: "Delivery locations", href: "#" },
          { icon: Heart, label: "Favorites", href: "#" },
          { icon: Bell, label: "Notifications", href: "#" },
          { icon: LayoutDashboard, label: "Admin dashboard", href: "/admin" },
        ].map(({ icon: Icon, label, href }) => (
          <li key={label}>
            <Link href={href} className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-medium hover:bg-muted/50">
              <Icon className="size-4 text-primary" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
