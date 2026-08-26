"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminSettingsPage() {
  const [platformName, setPlatformName] = useState("Ziva");
  const [deliveryFee, setDeliveryFee] = useState("300");
  const [openCampus, setOpenCampus] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <div>
      <h1 className="font-display text-2xl font-extrabold">Settings</h1>
      <p className="text-sm text-muted-foreground">Platform configuration (UI only)</p>
      <div className="mt-6 max-w-xl space-y-6">
        <section className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold">General</h2>
          <div>
            <label className="text-sm">Platform name</label>
            <Input className="mt-1" value={platformName} onChange={(e) => setPlatformName(e.target.value)} />
          </div>
          <div>
            <label className="text-sm">Default delivery fee (₦)</label>
            <Input className="mt-1" value={deliveryFee} onChange={(e) => setDeliveryFee(e.target.value)} />
          </div>
        </section>
        <section className="rounded-2xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold">Operations</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Accept new orders</p>
              <p className="text-xs text-muted-foreground">Pause campus-wide ordering</p>
            </div>
            <Switch checked={openCampus} onCheckedChange={setOpenCampus} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Admin email alerts</p>
              <p className="text-xs text-muted-foreground">New applications & failed payments</p>
            </div>
            <Switch checked={notifications} onCheckedChange={setNotifications} />
          </div>
        </section>
        <Button className="rounded-full" onClick={() => toast.success("Settings saved (mock)")}>
          Save changes
        </Button>
      </div>
    </div>
  );
}
