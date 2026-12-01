"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SUBSISTEMAS, parseSubsistema } from "@/lib/zonas";

export default function FiltroSubsistema({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const actual = parseSubsistema(searchParams.get("sub")) ?? "";

  const cambiar = (id: string) => {
    const q = new URLSearchParams(searchParams.toString());
    if (id) q.set("sub", id);
    else q.delete("sub");
    q.delete("zona");
    const qs = q.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <label className={`flex items-center gap-1 ${compact ? "text-xs" : "text-sm"}`}>
      <span className="shrink-0 text-foreground/70">Subsistema</span>
      <select
        className="max-w-[9.5rem] rounded-lg border border-border bg-card px-2 py-1.5 text-sm"
        value={actual}
        onChange={(e) => cambiar(e.target.value)}
        aria-label="Filtrar por subsistema"
      >
        <option value="">Todos</option>
        {SUBSISTEMAS.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  );
}
