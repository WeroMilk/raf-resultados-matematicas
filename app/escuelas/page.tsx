import { cookies } from "next/headers";
import BackButton from "@/app/components/BackButton";
import PageHeader from "@/app/components/PageHeader";
import ScrollOnlyWhenNeeded from "@/app/components/ScrollOnlyWhenNeeded";
import EscuelasContent from "./EscuelasContent";
import FiltroSubsistema from "@/app/components/FiltroSubsistema";
import SelectorEvaluacion from "@/app/components/SelectorEvaluacion";
import { getEscuelasSync, getEscuelasConCobertura, getResultadosMultiSync } from "@/lib/data-server";
import { getSession } from "@/lib/auth";
import { filtrarEscuelasPorSubsistema, filtrarEscuelasPorZona, parseSubsistema, parseZonasParam } from "@/lib/zonas";
import { EVALUACION_ATERRIZAJE_2026, EVALUACION_DESPEGUE_2025, parseModoVista } from "@/lib/evaluaciones";

export default async function EscuelasPage({
  searchParams,
}: {
  searchParams: Promise<{ zona?: string | string[]; eval?: string; sub?: string; cct?: string | string[] }>;
}) {
  const params = await searchParams;
  const evalMode = parseModoVista(params.eval ?? null);
  const cookieStore = await cookies();
  const session = await getSession(cookieStore.get("raf_session")?.value ?? null);
  const isSuper = session?.tipo === "super";
  const zonaForced = session?.tipo === "zona" ? session.zona : undefined;
  const sub = parseSubsistema(params.sub);
  const zonas = zonaForced != null ? [zonaForced] : isSuper ? parseZonasParam(params.zona) : [];
  const ccts = (Array.isArray(params.cct) ? params.cct : params.cct ? [params.cct] : []).map((c) => c.toUpperCase());

  const evalId = evalMode === "aterrizaje-2026" ? EVALUACION_ATERRIZAJE_2026 : EVALUACION_DESPEGUE_2025;
  let escuelas = filtrarEscuelasPorZona(filtrarEscuelasPorSubsistema(getEscuelasSync(evalId), sub), zonas);
  if (ccts.length) escuelas = escuelas.filter((e) => ccts.includes(e.cct.toUpperCase()));

  const backQs = [
    sub ? `sub=${sub}` : "",
    ...zonas.map((z) => `zona=${z}`),
    ...ccts.map((c) => `cct=${c}`),
    evalMode !== "despegue-2025" ? `eval=${evalMode}` : "",
  ].filter(Boolean).join("&");
  const backHref = backQs ? `/?${backQs}` : "/";

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-hidden p-2">
      <PageHeader
        leadingOnMobile={<BackButton href={backHref} label="Inicio" />}
        belowLogoOnMobile={<SelectorEvaluacion compact />}
        centerContent={
          isSuper && zonaForced == null ? (
            <FiltroSubsistema />
          ) : undefined
        }
      >
        <h1 className="mt-0.5 text-base font-bold">Por escuela</h1>
        <p className="text-xs text-foreground/80">Selecciona una escuela.</p>
      </PageHeader>

      {escuelas.length === 0 ? (
        <p className="text-xs text-foreground/60">
          {zonas.length ? "No hay escuelas en esa selección." : "No hay escuelas cargadas."}
        </p>
      ) : (
        <ScrollOnlyWhenNeeded className="min-h-0 flex-1 overflow-x-hidden">
          <EscuelasContent
            escuelas={escuelas}
            coberturas={getEscuelasConCobertura()}
            dataMulti={getResultadosMultiSync()}
          />
        </ScrollOnlyWhenNeeded>
      )}
    </div>
  );
}
