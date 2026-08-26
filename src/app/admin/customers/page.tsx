"use client";

import { useCurrentUser } from "@/hooks/useCatalogue";
import { Skeleton } from "@/components/ui/skeleton";

// mock may export currentUser only - fall back
const mockCustomers = [
  { id: "u1", name: "Adebayo Oladipo", email: "adebayo@uniosun.edu.ng", campus: "Main Campus, Osogbo", orders: 12, role: "student" },
  { id: "u2", name: "Chioma Nwosu", email: "chioma@uniosun.edu.ng", campus: "Okuku Campus", orders: 8, role: "student" },
  { id: "u3", name: "Ibrahim Yusuf", email: "ibrahim@uniosun.edu.ng", campus: "Ikire Campus", orders: 5, role: "student" },
  { id: "u4", name: "Funke Adeleke", email: "funke@uniosun.edu.ng", campus: "Main Campus, Osogbo", orders: 21, role: "staff" },
  { id: "u5", name: "Tunde Bakare", email: "tunde@uniosun.edu.ng", campus: "Ejigbo Campus", orders: 3, role: "student" },
];

export default function AdminCustomersPage() {
  const me = useCurrentUser();

  return (
    <div>
      <h1 className="font-display text-2xl font-extrabold">Customers</h1>
      <p className="text-sm text-muted-foreground">Registered students and staff (mock)</p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-border bg-muted/50 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Campus</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3 text-right">Orders</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockCustomers.map((c) => (
              <tr key={c.id} className="hover:bg-muted/30">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{c.email}</td>
                <td className="px-4 py-3">{c.campus}</td>
                <td className="px-4 py-3 capitalize">{c.role}</td>
                <td className="px-4 py-3 text-right font-semibold">{c.orders}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {me.data && (
        <p className="mt-4 text-xs text-muted-foreground">
          Logged-in mock user: {me.data.fullName} ({me.data.email})
        </p>
      )}
    </div>
  );
}
