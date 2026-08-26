"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/brand/Logo";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    toast.success("Signed in (demo) — backend will validate credentials later");
    router.push("/account/orders");
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12">
      <div className="mb-8 text-center">
        <Logo className="justify-center" size="lg" />
        <h1 className="mt-4 font-display text-2xl font-extrabold">Customer sign in</h1>
        <p className="mt-1 text-sm text-muted-foreground">Access your orders and saved addresses</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div>
          <label className="text-sm font-medium">Email or matric number</label>
          <Input className="mt-1" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@uniosun.edu.ng" />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <Input className="mt-1" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </div>
        <Button type="submit" className="w-full rounded-full" size="lg" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </Button>
        <p className="text-center text-xs text-muted-foreground">Frontend demo only — no real auth yet.</p>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        New here?{" "}
        <Link href="/signup" className="font-semibold text-primary">Create an account</Link>
      </p>
      <p className="mt-2 text-center text-sm">
        <Link href="/vendor/login" className="text-muted-foreground hover:text-foreground">Are you a vendor? Sign in here</Link>
      </p>
    </div>
  );
}
