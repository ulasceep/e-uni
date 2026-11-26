export default function Logo({ beyaz = false }: { beyaz?: boolean }) {
  return (
    <span translate="no" className="flex items-center gap-2 text-2xl font-extrabold tracking-tight">
      <span className="grid h-9 w-9 rotate-[-6deg] place-items-center rounded-xl bg-gradient-to-br from-mavi-400 to-mavi-600 text-lg text-white shadow-kabarik">e</span>
      <span className={beyaz ? "text-white" : "text-mavi-900"}>
        e-<span className="text-mavi-600">üni</span>
      </span>
    </span>
  );
}
