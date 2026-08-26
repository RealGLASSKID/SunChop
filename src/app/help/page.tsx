import Link from "next/link";

const faqs = [
  { q: "Where do you deliver?", a: "Across UNIOSUN campuses — hostels, faculties and common student areas. Select your campus when searching." },
  { q: "How do I track my order?", a: "Sign in and open My orders. Status updates from placed → preparing → out for delivery → delivered." },
  { q: "How do payments work?", a: "Checkout supports Paystack, Remita or cash on delivery. This demo does not process real payments." },
  { q: "I want to sell food", a: "Apply via Sell on Ziva. Once approved, use Vendor login to manage menu and prices." },
  { q: "Is this the live backend?", a: "No — this is the frontend only. Your backend developer will connect APIs, auth and storage." },
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-display text-3xl font-extrabold">Help centre</h1>
      <p className="mt-2 text-muted-foreground">Quick answers for students and vendors</p>
      <div className="mt-8 space-y-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-semibold">{f.q}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Still stuck?{" "}
        <Link href="/login" className="text-primary">Sign in</Link> or email support@Ziva.ng (placeholder).
      </p>
    </div>
  );
}
