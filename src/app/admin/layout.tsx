import { adminGerekli } from "@/lib/uyelik";
import AdminSekmeler from "@/components/admin/AdminSekmeler";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await adminGerekli();
  return (
    <div className="kapsayici py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="baslik text-4xl">Yönetim</h1>
      </div>
      <AdminSekmeler />
      <div className="mt-8">{children}</div>
    </div>
  );
}
