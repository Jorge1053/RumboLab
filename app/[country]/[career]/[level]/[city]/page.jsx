"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Container from "../../../../../components/Container";
import StatCard from "../../../../../components/StatCard";
import SalaryReportForm from "../../../../../components/SalaryReportForm";
import { supabase } from "../../../../../lib/supabaseClient";

function toTitle(text = "") {
  return text
    .split("-")
    .map((p) => (p ? p.charAt(0).toUpperCase() + p.slice(1) : ""))
    .join(" ");
}

function computeStats(reports) {
  if (!reports || !reports.length) return null;

  const count = reports.length;
  const salaries = reports
    .map((r) => Number(r.monthly_salary))
    .filter((n) => !Number.isNaN(n));
  if (!salaries.length) return null;

  const years = reports
    .map((r) => Number(r.years_experience || 0))
    .filter((n) => !Number.isNaN(n));

  const min = Math.min(...salaries);
  const max = Math.max(...salaries);
  const avg = salaries.reduce((sum, v) => sum + v, 0) / salaries.length;

  const avgYears =
    years.length > 0
      ? years.reduce((sum, v) => sum + v, 0) / years.length
      : null;

  const currency = reports[0]?.currency_code || "";

  return {
    count,
    min,
    max,
    avg,
    currency,
    avgYears,
  };
}

export default function CareerDetailPage() {
  const params = useParams();

  // Normalizamos por si Next devuelve string o array
  const countrySlug = Array.isArray(params?.country)
    ? params.country[0]
    : params?.country || "";
  const careerSlug = Array.isArray(params?.career)
    ? params.career[0]
    : params?.career || "";
  const levelSlug = Array.isArray(params?.level)
    ? params.level[0]
    : params?.level || "";
  const citySlug = Array.isArray(params?.city)
    ? params.city[0]
    : params?.city || "";

  const countryName = toTitle(countrySlug.replace(/-/g, " "));
  const cityName = toTitle(citySlug.replace(/-/g, " "));
  const levelName = toTitle(levelSlug.replace(/-/g, " "));

  const [careerData, setCareerData] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!careerSlug || !countrySlug || !citySlug || !levelSlug) return;

    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);

        const [
          { data: careerRes, error: careerErr },
          { data: reportsRes, error: reportsErr },
        ] = await Promise.all([
          supabase
            .from("careers")
            .select("*")
            .eq("slug", careerSlug)
            .maybeSingle(),
          supabase
            .from("salary_reports")
            .select("*")
            .eq("career_slug", careerSlug)
            .eq("country_slug", countrySlug)
            .eq("city_slug", citySlug)
            .eq("level", levelSlug)
            .order("created_at", { ascending: false }),
        ]);

        if (cancelled) return;

        if (careerErr) {
          console.error("Error careers:", careerErr);
        } else {
          setCareerData(careerRes || null);
        }

        if (reportsErr) {
          console.error("Error salary_reports:", reportsErr);
          setReports([]);
        } else {
          setReports(reportsRes || []);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Error cargando datos:", err);
          setReports([]);
          setCareerData(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [careerSlug, countrySlug, citySlug, levelSlug]);

  const stats = useMemo(() => computeStats(reports), [reports]);

  const title = useMemo(() => {
    const baseName = careerData?.name || toTitle(careerSlug || "");
    return `${baseName} ${levelName} en ${cityName}, ${countryName}`;
  }, [careerData, careerSlug, levelName, cityName, countryName]);

  return (
    <div className="pb-16 bg-slate-50">
      {/* cabecera con gradiente MUY suave */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-sky-50 via-white to-sky-50">
        <Container className="py-8 sm:py-12 space-y-6">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-wide text-slate-500">
              Carrera · {countryName || "—"} · {cityName || "—"}
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight text-slate-900">
              {title}
            </h1>
            {careerData?.description && (
              <p className="text-sm text-slate-600 max-w-2xl">
                {careerData.description}
              </p>
            )}
          </div>

          <div className="grid sm:grid-cols-4 gap-3">
            <StatCard
              label="Reportes recibidos"
              value={
                loading ? "Cargando..." : stats ? stats.count : "Sin datos aún"
              }
              hint={
                stats
                  ? "Cantidad de personas que compartieron su sueldo en este contexto."
                  : "Cuando lleguen los primeros datos, verás el resumen acá."
              }
            />
            <StatCard
              label="Sueldo promedio"
              value={
                !stats
                  ? "—"
                  : `${stats.currency} ${Math.round(
                      stats.avg
                    ).toLocaleString()}`
              }
              hint={
                stats
                  ? "Promedio aproximado según los reportes recibidos."
                  : "Necesitamos algunos reportes para calcular un promedio."
              }
            />
            <StatCard
              label="Rango habitual"
              value={
                !stats
                  ? "—"
                  : `${stats.currency} ${Math.round(
                      stats.min
                    ).toLocaleString()} – ${Math.round(
                      stats.max
                    ).toLocaleString()}`
              }
              hint={
                stats
                  ? "Valores mínimos y máximos informados."
                  : "Aún no hay datos suficientes."
              }
            />
            <StatCard
              label="Experiencia media"
              value={
                stats?.avgYears != null
                  ? `${stats.avgYears.toFixed(1)} años`
                  : "—"
              }
              hint={
                stats?.avgYears != null
                  ? "Promedio de años de experiencia entre quienes reportan."
                  : "Necesitamos más reportes con años de experiencia."
              }
            />
          </div>
        </Container>
      </section>

      {/* contenido + formulario, todo en claro */}
      <section className="mt-6 bg-white">
        <Container className="py-8">
          <div className="grid md:grid-cols-[minmax(0,2fr),minmax(0,1.3fr)] gap-6">
            <div>
              <h2 className="text-sm font-semibold mb-2 text-slate-900">
                Qué significa esto para tu vida real
              </h2>
              <p className="text-sm text-slate-600 mb-3">
                El objetivo de RumboLab no es solo mostrar un número frío, sino
                ayudarte a imaginar qué implica vivir como{" "}
                <span className="font-semibold">{title}</span>:
              </p>
              <ul className="text-sm text-slate-600 list-disc list-inside space-y-1">
                <li>
                  Qué sueldo puedes esperar al inicio y cómo podría crecer.
                </li>
                <li>
                  Cuántos años suele tomar llegar a ese nivel profesional.
                </li>
                <li>
                  Cómo perciben quienes ya están ahí el estrés y la
                  satisfacción.
                </li>
              </ul>

              {!loading && reports.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold mb-2 text-slate-900">
                    Voces reales en este camino
                  </h3>
                  <div className="space-y-3">
                    {reports
                      .filter((r) => !!r.story)
                      .slice(0, 4)
                      .map((r) => (
                        <div
                          key={r.id}
                          className="bg-white border border-slate-200 rounded-2xl p-3 text-xs text-slate-700 shadow-sm"
                        >
                          <p className="italic mb-1">“{r.story}”</p>
                          <p className="text-[11px] text-slate-500">
                            {r.currency_code}{" "}
                            {Math.round(
                              Number(r.monthly_salary)
                            ).toLocaleString()}{" "}
                            · {r.years_experience || 0} años de experiencia ·{" "}
                            {r.work_modality || "—"}
                          </p>
                        </div>
                      ))}
                    {reports.filter((r) => !!r.story).length === 0 && (
                      <p className="text-xs text-slate-500">
                        Aún no hay historias escritas, pero puedes ser la
                        primera persona en contar cómo es tu día a día.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {!loading && reports.length === 0 && (
                <p className="mt-4 text-xs text-slate-500">
                  Esta página está en blanco esperando los primeros datos.
                  Cuando lleguen reportes, verás aquí un resumen realista.
                </p>
              )}
            </div>

            <div>
              <SalaryReportForm
                careerSlug={careerSlug}
                careerName={careerData?.name || toTitle(careerSlug || "")}
                countrySlug={countrySlug}
                countryName={countryName}
                citySlug={citySlug}
                cityName={cityName}
                level={levelSlug}
                onSubmitted={null}
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
