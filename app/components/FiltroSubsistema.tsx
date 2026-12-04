"use client";

import { useCallback, useEffect, useId, useRef, useState, useTransition } from "react";
import { createPortal } from "react-dom";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import {
  SUBSISTEMAS,
  escuelasDelFiltro,
  etiquetaZona,
  parseSubsistema,
  parseZonasParam,
  zonasDeSubsistema,
  type SubsistemaId,
} from "@/lib/zonas";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 text-foreground/50 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function ListaFiltro({
  label,
  placeholder,
  disabled,
  options,
  selected,
  multiple,
  onPick,
  onApply,
}: {
  label: string;
  placeholder: string;
  disabled?: boolean;
  options: { value: string; label: string }[];
  selected: string[];
  multiple?: boolean;
  onPick?: (value: string) => void;
  onApply?: (values: string[]) => void;
}) {
  const listId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [menuRect, setMenuRect] = useState<{ top: number; left: number; width: number } | null>(null);
  const [draftSelected, setDraftSelected] = useState(selected);
  const activeSelected = multiple ? draftSelected : selected;

  const updateLayout = useCallback(() => {
    const mobile = window.matchMedia("(max-width: 639px)").matches;
    setIsMobile(mobile);
    if (!mobile && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setMenuRect({ top: rect.bottom + 6, left: rect.left, width: Math.max(rect.width, 220) });
    } else {
      setMenuRect(null);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    window.addEventListener("resize", updateLayout);
    window.addEventListener("scroll", updateLayout, true);
    return () => {
      window.removeEventListener("resize", updateLayout);
      window.removeEventListener("scroll", updateLayout, true);
    };
  }, [open, updateLayout]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = isMobile ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, isMobile]);

  const varios = label === "Zona" ? "zonas" : label === "Escuela" ? "escuelas" : label.toLowerCase();
  const resumen =
    selected.length === 0
      ? placeholder
      : selected.length === 1
        ? (options.find((o) => o.value === selected[0])?.label ?? selected[0])
        : `${selected.length} ${varios}`;

  const lista = (
    <ul role="listbox" aria-multiselectable={multiple || undefined} id={listId} aria-label={label} className="m-0 list-none p-1.5">
      {multiple && (
        <li role="presentation">
          <button
            type="button"
            className="dropdown-ios__option flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-medium text-foreground hover:bg-[var(--fill-tertiary)] sm:py-2.5"
            onClick={() => setDraftSelected([])}
          >
            <span>{placeholder}</span>
            {activeSelected.length === 0 && <span className="text-[#7b2d3e]"><Check /></span>}
          </button>
        </li>
      )}
      {options.map((opt) => {
        const activo = activeSelected.includes(opt.value);
        return (
          <li key={opt.value} role="presentation">
            <button
              type="button"
              role="option"
              aria-selected={activo}
              onClick={() => {
                if (multiple) {
                  setDraftSelected((current) =>
                    current.includes(opt.value)
                      ? current.filter((value) => value !== opt.value)
                      : [...current, opt.value]
                  );
                } else {
                  onPick?.(opt.value);
                  setOpen(false);
                }
              }}
              className={`dropdown-ios__option flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-medium transition-colors sm:py-2.5 ${
                activo ? "bg-[#7b2d3e]/10 text-[#7b2d3e]" : "text-foreground hover:bg-[var(--fill-tertiary)]"
              }`}
            >
              <span className="min-w-0 truncate">{opt.label}</span>
              {activo && <span className="text-[#7b2d3e]"><Check /></span>}
            </button>
          </li>
        );
      })}
    </ul>
  );

  const contenidoMenu = (
    <div className="flex min-h-0 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto">{lista}</div>
      {multiple && (
        <div className="flex shrink-0 gap-2 border-t border-border/60 bg-card p-2.5">
          <button
            type="button"
            className="min-h-10 flex-1 rounded-xl border border-border px-3 text-sm font-semibold text-foreground"
            onClick={() => {
              setDraftSelected(selected);
              setOpen(false);
            }}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="min-h-10 flex-1 rounded-xl bg-[#7b2d3e] px-3 text-sm font-semibold text-white"
            onClick={() => {
              setOpen(false);
              onApply?.(draftSelected);
            }}
          >
            Aplicar
          </button>
        </div>
      )}
    </div>
  );

  const menu =
    open &&
    typeof document !== "undefined" &&
    createPortal(
      <>
        <div className="dropdown-ios__backdrop fixed inset-0 z-[9998] bg-black/25 backdrop-blur-[2px]" onClick={() => setOpen(false)} aria-hidden />
        {isMobile ? (
          <div className="fixed inset-0 z-[9999] flex items-end justify-center p-3 sm:items-center" onClick={() => setOpen(false)}>
            <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={label}>
              <p className="border-b border-border/60 px-4 py-3 text-center text-xs font-semibold uppercase tracking-wide text-foreground/50">{label}</p>
              <div className="max-h-[min(70dvh,520px)]">{contenidoMenu}</div>
            </div>
          </div>
        ) : (
          menuRect && (
            <div className="dropdown-ios__panel fixed z-[9999] overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl" style={{ top: menuRect.top, left: menuRect.left, width: menuRect.width }}>
              <div className="max-h-[min(420px,calc(100dvh-120px))]">{contenidoMenu}</div>
            </div>
          )
        )}
      </>,
      document.body
    );

  return (
    <div className="filtros-globales__campo">
      <span className="filtros-globales__etiqueta" id={`${listId}-label`}>{label}</span>
      <button
        ref={triggerRef}
        type="button"
        id={listId.replace(/:/g, "") + "-btn"}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${listId}-label`}
        onClick={() => {
          if (!open) {
            setDraftSelected(selected);
            updateLayout();
          }
          setOpen((current) => !current);
        }}
        className="dropdown-ios__trigger flex w-full min-h-10 items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2 text-left text-sm font-medium text-foreground shadow-sm hover:border-[#7b2d3e]/30 disabled:opacity-55"
      >
        <span className="min-w-0 flex-1 truncate">{resumen}</span>
        <Chevron open={open} />
      </button>
      {menu}
    </div>
  );
}

export default function FiltroSubsistema() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  if (pathname !== "/" && pathname !== "/escuelas" && pathname !== "/por-nivel") return null;
  const sub = parseSubsistema(searchParams.get("sub"));
  const zonasDisponibles = zonasDeSubsistema(sub);
  const zonasSel = parseZonasParam(searchParams.getAll("zona")).filter((z) => zonasDisponibles.includes(z));

  const ir = (next: { sub: string; zonas: number[]; ccts: string[] }) => {
    const q = new URLSearchParams(searchParams.toString());
    if (next.sub) q.set("sub", next.sub);
    else q.delete("sub");
    q.delete("zona");
    for (const z of next.zonas) q.append("zona", String(z));
    q.delete("cct");
    for (const c of next.ccts) q.append("cct", c);
    const qs = q.toString();
    startTransition(() => {
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    });
  };

  const escuelasDeZonas = (subId: SubsistemaId | null, zs: number[]) => {
    if (!subId) return [] as string[];
    if (zs.length === 0) return escuelasDelFiltro(subId, null);
    const set = new Set<string>();
    for (const z of zs) for (const c of escuelasDelFiltro(subId, z)) set.add(c);
    return [...set].sort();
  };
  const escuelas = escuelasDeZonas(sub, zonasSel);
  const cctsValidos = searchParams
    .getAll("cct")
    .map((c) => c.toUpperCase())
    .filter((c) => escuelas.includes(c));

  return (
    <div className="filtros-globales">
      <ListaFiltro
        label="Subsistema"
        placeholder="Todos"
        options={[{ value: "", label: "Todos" }, ...SUBSISTEMAS.map((s) => ({ value: s.id, label: s.label }))]}
        selected={sub ? [sub] : [""]}
        onPick={(value) => ir({ sub: value, zonas: [], ccts: [] })}
      />
      <ListaFiltro
        label="Zona"
        placeholder={sub ? "Todas las zonas" : "Elige subsistema"}
        disabled={!sub}
        multiple
        options={zonasDisponibles.map((z) => ({ value: String(z), label: etiquetaZona(z) }))}
        selected={zonasSel.map(String)}
        onApply={(values) => {
          const next = values.map(Number).filter((value) => zonasDisponibles.includes(value));
          const permitidas = new Set(escuelasDeZonas(sub, next));
          ir({ sub: sub ?? "", zonas: next, ccts: cctsValidos.filter((c) => permitidas.has(c)) });
        }}
      />
      <ListaFiltro
        label="Escuela"
        placeholder={sub ? "Todas las escuelas" : "Elige subsistema"}
        disabled={!sub}
        multiple
        options={escuelas.map((id) => ({ value: id, label: id }))}
        selected={cctsValidos}
        onApply={(values) => {
          const permitidas = new Set(escuelas);
          ir({
            sub: sub ?? "",
            zonas: zonasSel,
            ccts: values.filter((value) => permitidas.has(value)),
          });
        }}
      />
    </div>
  );
}
