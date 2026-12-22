import { adminGerekli } from "@/lib/uyelik";
import AdminSekmeler from "@/components/admin/AdminSekmeler";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await adminGerekli();
  return (
    <div className="kapsayici py-10">
      <div className="yazdirmada-gizle flex flex-wrap items-end justify-between gap-3">
        <h1 className="baslik text-4xl">Yönetim</h1>
      </div>
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[210px_minmax(0,1fr)] lg:items-start lg:gap-8">
        <aside className="yazdirmada-gizle"><AdminSekmeler /></aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
