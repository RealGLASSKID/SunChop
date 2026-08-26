"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRegisterVendor, useCampuses } from "@/hooks/useCatalogue";
import { toast } from "sonner";

export default function VendorRegisterPage() {
  const campuses = useCampuses();
  const register = useRegisterVendor();
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    phone: "",
    email: "",
    description: "",
    campus: "",
    address: "",
    opensAt: "08:00",
    closesAt: "21:00",
    categories: [] as string[],
  });

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register.mutateAsync({ ...form, categories: form.categories.length ? form.categories : ["Meals"] });
      toast.success("Application submitted! We'll review shortly.");
      setForm({ businessName: "", ownerName: "", phone: "", email: "", description: "", campus: "", address: "", opensAt: "08:00", closesAt: "21:00", categories: [] });
    } catch {
      toast.error("Could not submit application.");
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-8 pb-24">
      <h1 className="font-display text-2xl font-extrabold">Sell on Ziva</h1>
      <p className="mt-1 text-sm text-muted-foreground">Join UNIOSUN&apos;s campus food network. Frontend form only — no backend.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {(["businessName", "ownerName", "phone", "email", "address"] as const).map((k) => (
          <div key={k}>
            <label className="text-sm font-medium capitalize">{k.replace(/([A-Z])/g, " $1")}</label>
            <Input className="mt-1" required value={form[k]} onChange={(e) => set(k, e.target.value)} />
          </div>
        ))}
        <div>
          <label className="text-sm font-medium">Campus</label>
          <select
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            required
            value={form.campus}
            onChange={(e) => set("campus", e.target.value)}
          >
            <option value="">Select campus</option>
            {campuses.data?.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Description</label>
          <textarea
            className="mt-1 w-full rounded-md border border-input bg-background p-3 text-sm"
            rows={3}
            required
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium">Opens</label>
            <Input type="time" className="mt-1" value={form.opensAt} onChange={(e) => set("opensAt", e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium">Closes</label>
            <Input type="time" className="mt-1" value={form.closesAt} onChange={(e) => set("closesAt", e.target.value)} />
          </div>
        </div>
        <Button type="submit" className="w-full rounded-full" size="lg" disabled={register.isPending}>
          {register.isPending ? "Submitting..." : "Submit application"}
        </Button>
      </form>
    </div>
  );
}
