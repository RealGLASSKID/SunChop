import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-3xl font-extrabold">About Ziva</h1>
      <p className="mt-4 text-muted-foreground leading-relaxed">
        Ziva is the campus food platform built for <strong>Osun State University (UNIOSUN)</strong>.
        We connect students and staff with verified vendors across Main Campus, Okuku, Ikire, Ejigbo and Ipetu-Ijesa —
        so you can order jollof, small chops, shawarma and more without leaving your hostel or lecture hall.
      </p>
      <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
        <li>· Clear delivery fees and prep times before you checkout</li>
        <li>· Verified campus vendors only</li>
        <li>· Orders and account history behind sign-in</li>
        <li>· Vendor tools for menus and pricing</li>
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild className="rounded-full"><Link href="/explore">Start ordering</Link></Button>
        <Button asChild variant="outline" className="rounded-full"><Link href="/vendor/register">Become a vendor</Link></Button>
      </div>
    </div>
  );
}
