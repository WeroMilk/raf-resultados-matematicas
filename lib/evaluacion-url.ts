import type { ModoVista } from "@/types/raf";

export function appendQueryParams(
  href: string,
  params: Record<string, string | number | null | undefined>
): string {
  const [path, existingQuery] = href.split("?");
  const search = new URLSearchParams(existingQuery ?? "");
  for (const [key, value] of Object.entries(params)) {
    if (value != null && value !== "") {
      search.set(key, String(value));
    }
  }
  const qs = search.toString();
  return qs ? `${path}?${qs}` : path;
}

export function appendEvalParam(href: string, evalMode: ModoVista): string {
  if (evalMode === "despegue-2025") return href;
  return appendQueryParams(href, { eval: evalMode });
}

function appendListParam(href: string, key: string, values: string[]): string {
  const [path, existingQuery] = href.split("?");
  const search = new URLSearchParams(existingQuery ?? "");
  search.delete(key);
  for (const value of values) search.append(key, value);
  const qs = search.toString();
  return qs ? `${path}?${qs}` : path;
}

export function appendNavParams(
  href: string,
  opts: { evalMode?: ModoVista; zona?: number | number[] | null; sub?: string | null; cct?: string | string[] | null; from?: string | null }
): string {
  let out = href;
  if (opts.sub) {
    out = appendQueryParams(out, { sub: opts.sub });
  }
  if (Array.isArray(opts.zona)) {
    out = appendListParam(out, "zona", opts.zona.map(String));
  } else if (opts.zona != null) {
    out = appendQueryParams(out, { zona: opts.zona });
  }
  if (Array.isArray(opts.cct)) {
    out = appendListParam(out, "cct", opts.cct);
  } else if (opts.cct) {
    out = appendQueryParams(out, { cct: opts.cct });
  }
  if (opts.evalMode && opts.evalMode !== "despegue-2025") {
    out = appendQueryParams(out, { eval: opts.evalMode });
  }
  if (opts.from) {
    out = appendQueryParams(out, { from: opts.from });
  }
  return out;
}

export function withReturnTo(href: string, returnTo: string): string {
  return appendQueryParams(href, { from: returnTo });
}

export function backLabelFromReturnTo(from: string | null | undefined): string {
  if (!from) return "Regresar";
  const path = from.split("?")[0];
  if (path === "/") return "Inicio";
  if (path === "/escuelas") return "Escuelas";
  if (path.includes("/grupo/")) return "Grupo";
  if (path.startsWith("/escuela/")) return "Escuela";
  if (path === "/por-nivel") return "Por nivel";
  return "Regresar";
}
