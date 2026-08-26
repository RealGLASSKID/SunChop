import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo size="sm" />
          <p className="text-sm text-muted-foreground">
            Campus food delivery for Osun State University. Hot meals from trusted vendors to your hostel or faculty.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Order</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link href="/explore" className="hover:text-foreground">Browse food</Link></li>
            <li><Link href="/vendors" className="hover:text-foreground">Vendors</Link></li>
            <li><Link href="/cart" className="hover:text-foreground">Cart</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Account</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link href="/login" className="hover:text-foreground">Sign in</Link></li>
            <li><Link href="/signup" className="hover:text-foreground">Sign up</Link></li>
            <li><Link href="/account/orders" className="hover:text-foreground">My orders</Link></li>
            <li><Link href="/vendor/login" className="hover:text-foreground">Vendor login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Support</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><Link href="/about" className="hover:text-foreground">About Ziva</Link></li>
            <li><Link href="/help" className="hover:text-foreground">Help centre</Link></li>
            <li><Link href="/vendor/register" className="hover:text-foreground">Sell on Ziva</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Ziva · UNIOSUN campuses · Frontend demo only
      </div>
    </footer>
  );
}
