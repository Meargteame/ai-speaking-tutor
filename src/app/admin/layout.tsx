import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/admin/access";
import { openAlertCount } from "@/lib/admin/alerts";

export const metadata: Metadata = { title: { template: "%s · Voquilo admin", default: "Voquilo admin" }, robots: { index: false } };

/* The internal console. Everything, sidebar included, renders only after the admin check. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}

async function Gate({ children }: { children: React.ReactNode }) {
  const me = await requireAdmin();
  const alerts = await openAlertCount();
  return (
    <div className="flex min-h-dvh bg-bg text-ink">
      <AdminNav email={me.email} alerts={alerts} />
      <main className="min-w-0 flex-1 px-6 py-8 lg:px-10">{children}</main>
    </div>
  );
}
