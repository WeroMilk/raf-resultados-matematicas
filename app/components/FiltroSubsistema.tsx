"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  SUBSISTEMAS,
  escuelasDelFiltro,
  etiquetaZona,
  parseSubsistema,
  zonasDeSubsistema,
} from "@/lib/zonas";

export default function FiltroSubsistema() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sub = parseSubsistema(searchParams.get("sub"));
  const zonaRaw = searchParams.get("zona");
  const zona = zonaRaw != null && zonaRaw !== "" && !Number.isNaN(Number(zonaRaw)) ? Number(zonaRaw) : null;
  const cct = (searchParams.get("cct") ?? "").toUpperCase();
  const zonas = zonasDeSubsistema(sub);
  const escuelas = escuelasDelFiltro(sub, zona);

  const ir = (next: { sub: string; zona: string; cct: string }) => {
    const q = new URLSearchParams(searchParams.toString());
    if (next.sub) q.set("sub", next.sub);
    else q.delete("sub");
    q.delete("zona");
    if (next.zona !== "") q.set("zona", next.zona);
    if (next.cct) q.set("cct", next.cct);
    else q.delete("cct");
    const qs = q.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <label className="flex items-center gap-1 text-xs">
        <span className="shrink-0 text-foreground/70">Subsistema</span>
        <select
          className="max-w-[9.5rem] rounded-lg border border-border bg-card px-2 py-1.5 text-sm"
          value={sub ?? ""}
          aria-label="Filtrar por subsistema"
          onChange={(e) => ir({ sub: e.target.value, zona: "", cct: "" })}
        >
          <option value="">Todos</option>
          {SUBSISTEMAS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-1 text-xs">
        <span className="shrink-0 text-foreground/70">Zona</span>
        <select
          className="max-w-[8.5rem] rounded-lg border border-border bg-card px-2 py-1.5 text-sm disabled:opacity-50"
          value={zona != null && zonas.includes(zona) ? String(zona) : ""}
          aria-label="Filtrar por zona"
          disabled={!sub}
          onChange={(e) => ir({ sub: sub ?? "", zona: e.target.value, cct: "" })}
        >
          <option value="">{sub ? "Todas las zonas" : "Elige subsistema"}</option>
          {zonas.map((z) => (
            <option key={z} value={z}>
              {etiquetaZona(z)}
            </option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-1 text-xs">
        <span className="shrink-0 text-foreground/70">Escuela</span>
        <select
          className="max-w-[9.5rem] rounded-lg border border-border bg-card px-2 py-1.5 text-sm disabled:opacity-50"
          value={escuelas.includes(cct) ? cct : ""}
          aria-label="Filtrar por escuela"
          disabled={!sub}
          onChange={(e) => ir({ sub: sub ?? "", zona: zona != null ? String(zona) : "", cct: e.target.value })}
        >
          <option value="">{sub ? "Todas las escuelas" : "Elige subsistema"}</option>
          {escuelas.map((id) => (
            <option key={id} value={id}>
              {id}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
