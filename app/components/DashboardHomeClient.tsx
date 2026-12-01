"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ResultadosMultiRAF, EscuelaResumen } from "@/types/raf";
import { etiquetaZona, filtrarEscuelasPorSubsistema, getZonaFromCct, parseSubsistema } from "@/lib/zonas";
import { EVALUACION_ATERRIZAJE_2026, EVALUACION_DESPEGUE_2025, EVALUACIONES_META, parseModoVista } from "@/lib/evaluaciones";
import { getEscuelasForEval } from "@/lib/resultados-utils";
import { agregarGlobal, porcentajesReactivosGlobales } from "@/lib/comparativa";
import { appendNavParams, withReturnTo } from "@/lib/evaluacion-url";
import PageHeader from "@/app/components/PageHeader";
import ScrollOnlyWhenNeeded from "@/app/components/ScrollOnlyWhenNeeded";
import ChartPastelNiveles from "@/app/components/ChartPastelNiveles";
import ChartBarrasReactivos from "@/app/components/ChartBarrasReactivos";
import FiltroSubsistema from "@/app/components/FiltroSubsistema";
import SelectorEvaluacion from "@/app/components/SelectorEvaluacion";
import KpiNivelCard from "@/app/components/KpiNivelCard";
import EmptyState from "@/app/components/EmptyState";
import { nivelComparativaHref } from "@/app/components/KPIComparativa";
import DashboardResultadosMat from "@/app/components/DashboardResultadosMat";
import { COLORS } from "@/types/raf";
import { RAF_CONFIG } from "@/lib/raf-config";

const NUM_REACTIVOS = 20;

function formatActualizacion(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Hermosillo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d);
  const pick = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value ?? "";
  let hour = Number(pick("hour"));
  const suffix = hour >= 12 ? "p.m." : "a.m.";
  hour = hour % 12;
  if (hour === 0) hour = 12;
  return `${pick("day")}/${pick("month")}/${pick("year")}, ${hour}:${pick("minute")}:${pick("second")} ${suffix}`;
}

function useIsMdUp() {
  const [isMdUp, setIsMdUp] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsMdUp(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isMdUp;
}

interface Props {
  data: ResultadosMultiRAF;
  cobertura: { escuelasConDatos: number; escuelasTotales: number; totalAlumnos2026: number };
  isSuper: boolean;
  zonaForced?: number;
}

function filtrarZona(escuelas: EscuelaResumen[], zona: number | null) {
  if (zona == null) return escuelas;
  return escuelas.filter((e) => {
    const z = getZonaFromCct(e.cct);
    return zona === 0 ? z == null || z === 0 : z === zona;
  });
}

export default function DashboardHomeClient({ data, cobertura, isSuper, zonaForced }: Props) {
  const isMdUp = useIsMdUp();
  const searchParams = useSearchParams();
  const evalMode = (() => {
    const parsed = parseModoVista(searchParams.get("eval"));
    return parsed === "comparar" ? "resultados" : parsed;
  })();
  const sub = parseSubsistema(searchParams.get("sub"));
  const zonaParam = searchParams.get("zona");
  const zonaParsed = zonaParam != null && zonaParam !== "" ? parseInt(zonaParam, 10) : null;
  const zonaFromUrl = zonaParsed != null && !isNaN(zonaParsed) ? zonaParsed : null;
  const zonaSeleccionada = zonaForced ?? (isSuper ? zonaFromUrl : null);
  const cct = (searchParams.get("cct") ?? "").toUpperCase();

  const aplicar = (list: EscuelaResumen[]) => {
    let out = filtrarZona(filtrarEscuelasPorSubsistema(list, sub), zonaSeleccionada);
    if (cct) out = out.filter((e) => e.cct.toUpperCase() === cct);
    return out;
  };

  const escuelas2025 = useMemo(
    () => aplicar(getEscuelasForEval(data, EVALUACION_DESPEGUE_2025)),
    [data, zonaSeleccionada, sub, cct]
  );
  const escuelas2026 = useMemo(
    () => aplicar(getEscuelasForEval(data, EVALUACION_ATERRIZAJE_2026)),
    [data, zonaSeleccionada, sub, cct]
  );

  const escuelas = evalMode === "aterrizaje-2026" ? escuelas2026 : escuelas2025;
  const evalId = evalMode === "aterrizaje-2026" ? EVALUACION_ATERRIZAJE_2026 : EVALUACION_DESPEGUE_2025;
  const evalNombre = evalMode === "aterrizaje-2026" ? EVALUACIONES_META[EVALUACION_ATERRIZAJE_2026].nombre : EVALUACIONES_META[EVALUACION_DESPEGUE_2025].nombre;

  const navHref = (path: string) => appendNavParams(path, { evalMode, zona: zonaSeleccionada, sub, cct });
  const compararNavHref = (path: string) => appendNavParams(path, { evalMode: "comparar", zona: zonaSeleccionada, sub, cct });
  const inicioHref = navHref("/");
  const resultadosInicioHref = appendNavParams("/", { evalMode: "resultados", zona: zonaSeleccionada, sub, cct });

  const totalAlumnos = escuelas.reduce((s, e) => s + e.totalEstudiantes, 0);
  const totalReq = escuelas.reduce((s, e) => s + e.requiereApoyo, 0);
  const totalDes = escuelas.reduce((s, e) => s + e.enDesarrollo, 0);
  const totalEsp = escuelas.reduce((s, e) => s + e.esperado, 0);
  const pctReq = totalAlumnos ? Math.round((totalReq / totalAlumnos) * 100) : 0;
  const pctDes = totalAlumnos ? Math.round((totalDes / totalAlumnos) * 100) : 0;
  const pctEsp = totalAlumnos ? Math.round((totalEsp / totalAlumnos) * 100) : 0;

  const porcentajesGlobales = useMemo(() => porcentajesReactivosGlobales(escuelas, NUM_REACTIVOS), [escuelas]);

  const comparativa = useMemo(() => {
    const ccts = [...new Set([...escuelas2025.map((e) => e.cct), ...escuelas2026.map((e) => e.cct)])];
    return agregarGlobal(data, ccts);
  }, [data, escuelas2025, escuelas2026]);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden gap-1 animate-fade-in p-2 lg:gap-4 lg:p-0">
      <PageHeader
        belowLogoOnMobile={<SelectorEvaluacion compact />}
        centerContent={
          isSuper && zonaForced == null ? (
            <FiltroSubsistema />
          ) : undefined
        }
      >
        <div className="page-header-text page-header-text--compact">
          <h1 className="page-title text-base lg:text-xl">RAF Matemáticas</h1>
          <p className="page-subtitle text-xs lg:text-sm">{RAF_CONFIG.nombrePlural}</p>
        </div>
      </PageHeader>

      <ScrollOnlyWhenNeeded className="flex min-h-0 flex-1 flex-col overflow-x-hidden pb-3">
        {escuelas.length === 0 && evalMode !== "resultados" ? (
          <EmptyState
            title={
              evalMode === "aterrizaje-2026"
                ? "Sin datos de Aterrizaje 2027"
                : zonaSeleccionada != null
                  ? `Sin escuelas en ${zonaSeleccionada === 0 ? "Sin asignar" : etiquetaZona(zonaSeleccionada)}`
                  : "Sin datos cargados"
            }
            description={
              evalMode === "aterrizaje-2026"
                ? "Aún no hay resultados para esta selección."
                : "Prueba otra zona o evaluación."
            }
          />
        ) : (
          <>
            {evalMode === "resultados" ? (
              <section className="shrink-0">
                <DashboardResultadosMat
                  comparativa={comparativa}
                  getNivelHref={(key) =>
                    withReturnTo(nivelComparativaHref(compararNavHref, key), resultadosInicioHref)
                  }
                />
              </section>
            ) : (
              <div className="shrink-0">
                <section className="grid min-w-0 grid-cols-3 gap-2 lg:gap-4">
                  <KpiNivelCard
                    href={withReturnTo(navHref("/por-nivel?nivel=REQUIERE_APOYO"), inicioHref)}
                    count={totalReq}
                    label="Requieren apoyo"
                    pct={pctReq}
                    baseColor={COLORS.requiereApoyo}
                    variant="apoyo"
                  />
                  <KpiNivelCard
                    href={withReturnTo(navHref("/por-nivel?nivel=EN_DESARROLLO"), inicioHref)}
                    count={totalDes}
                    label="En desarrollo"
                    pct={pctDes}
                    baseColor={COLORS.enDesarrollo}
                    variant="desarrollo"
                  />
                  <KpiNivelCard
                    href={withReturnTo(navHref("/por-nivel?nivel=ESPERADO"), inicioHref)}
                    count={totalEsp}
                    label="Esperado"
                    pct={pctEsp}
                    baseColor={COLORS.esperado}
                    variant="esperado"
                  />
                </section>
                <section className="card-ios my-2 rounded-2xl border border-border bg-card p-3 lg:my-3 lg:p-4">
                  <p className="text-sm font-semibold lg:text-base">
                    <span className="tabular-nums">{totalAlumnos.toLocaleString("es-MX")}</span> alumnos evaluados ·{" "}
                    <span className="tabular-nums">{escuelas.length}</span> escuelas · {evalNombre}
                    {zonaSeleccionada != null && ` · Zona ${zonaSeleccionada}`}
                  </p>
                </section>
              </div>
            )}

            {evalMode !== "resultados" && (
            <section className="grid shrink-0 gap-2 lg:grid-cols-2 lg:gap-4">
              <Link href={navHref("/escuelas")} className="nav-link-card link-ios">
                Ver por escuela
                <span className="nav-link-card__arrow" aria-hidden>
                  →
                </span>
              </Link>
              <Link href={navHref("/por-nivel")} className="nav-link-card link-ios">
                Ver por nivel
                <span className="nav-link-card__arrow" aria-hidden>
                  →
                </span>
              </Link>
            </section>
            )}

            <section className="grid shrink-0 grid-cols-1 gap-3 pt-2 md:min-h-0 md:flex-1 md:grid-cols-2 md:gap-4 md:pt-3">
              {evalMode === "resultados" ? null : (
                <>
                  <section className="chart-card flex shrink-0 flex-col p-3 md:min-h-0 md:shrink md:flex-1">
                    <ChartBarrasReactivos fillHeight={isMdUp} porcentajes={porcentajesGlobales} evalId={evalId} title="Aciertos por reactivo" />
                  </section>
                  <section className="chart-card flex shrink-0 flex-col p-3 md:min-h-0 md:shrink md:flex-1">
                    <ChartPastelNiveles fillHeight={isMdUp} requiereApoyo={totalReq} enDesarrollo={totalDes} esperado={totalEsp} title="Por nivel" />
                  </section>
                </>
              )}
            </section>

            <p className="mt-3 shrink-0 px-1 pb-1 text-center text-[10px] text-foreground/50 md:mt-1 md:text-left">
              Última actualización: <span suppressHydrationWarning>{formatActualizacion(data.generado)}</span>
            </p>
          </>
        )}
      </ScrollOnlyWhenNeeded>
    </div>
  );
}
