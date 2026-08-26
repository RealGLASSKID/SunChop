"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/brand/Logo";
import { CAMPUSES } from "@/data/mock";
import { toast } from "sonner";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    toast.success("Account created (demo)");
    router.push("/explore");
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="mb-8 text-center">
        <Logo className="justify-center" size="lg" />
        <h1 className="mt-4 font-display text-2xl font-extrabold">Create your account</h1>
        <p className="mt-1 text-sm text-muted-foreground">Order faster across UNIOSUN campuses</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div>
          <label className="text-sm font-medium">Full name</label>
          <Input className="mt-1" required placeholder="Adebayo Oladipo" />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input className="mt-1" type="email" required placeholder="you@uniosun.edu.ng" />
        </div>
        <div>
          <label className="text-sm font-medium">Phone</label>
          <Input className="mt-1" type="tel" required placeholder="0803 000 0000" />
        </div>
        <div>
          <label className="text-sm font-medium">Campus</label>
          <select required className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
            <option value="">Select campus</option>
            {CAMPUSES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <Input className="mt-1" type="password" required minLength={6} placeholder="Min 6 characters" />
        </div>
        <Button type="submit" className="w-full rounded-full" size="lg" disabled={loading}>
          {loading ? "Creating..." : "Sign up"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary">Sign in</Link>
      </p>
    </div>
  );
}
