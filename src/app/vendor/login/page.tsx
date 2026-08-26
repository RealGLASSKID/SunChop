"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/brand/Logo";
import { toast } from "sonner";

export default function VendorLoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    toast.success("Vendor signed in (demo)");
    router.push("/vendor/dashboard");
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="mb-8 text-center">
        <Logo className="justify-center" size="lg" />
        <h1 className="mt-4 font-display text-2xl font-extrabold">Vendor portal</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage menu, prices and orders</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div>
          <label className="text-sm font-medium">Business email</label>
          <Input className="mt-1" type="email" required placeholder="kitchen@vendor.com" />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <Input className="mt-1" type="password" required />
        </div>
        <Button type="submit" className="w-full rounded-full" size="lg" disabled={loading}>
          {loading ? "Signing in..." : "Sign in to dashboard"}
        </Button>
        <p className="text-center text-xs text-muted-foreground">Demo UI — backend handles real vendor accounts.</p>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Not listed yet?{" "}
        <Link href="/vendor/register" className="font-semibold text-primary">Apply to sell</Link>
      </p>
    </div>
  );
}
