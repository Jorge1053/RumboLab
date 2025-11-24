// app/page.jsx
import Container from "../components/Container";
import { getServerSupabase } from "../lib/supabaseServer";

async function getFeaturedCareers() {
  const supabase = getServerSupabase();

  const { data, error } = await supabase
    .from("careers")
    .select("slug, name, field, description")
    .order("created_at", { ascending: true })
    .limit(6);

  if (error) {
    console.error("Error fetching careers:", error);
    return [];
  }

  return data ?? [];
}

export default async function HomePage() {
  const careers = await getFeaturedCareers();

  return (
    <div className="pb-20 bg-slate-50">
      {/* HERO */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-sky-50 via-white to-sky-50">
        <Container className="py-10 sm:py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Texto principal */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] text-slate-600 mb-4 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Datos reales · Reportes anónimos · LATAM
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-[2.8rem] leading-[1.1] mb-4 font-semibold text-slate-900">
                Decide tu futuro con{" "}
                <span className="bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
                  números reales
                </span>{" "}
                y experiencias honestas.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 mb-6 max-w-md">
                RumboLab reúne sueldos reales, tiempos de formación y nivel de
                estrés de distintas carreras para que no elijas a ciegas y
                tengas una brújula clara para tu vida profesional.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                <a
                  href="#carreras"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-sm font-medium text-white transition shadow-sm"
                >
                  Explorar carreras destacadas
                </a>
                <p className="text-xs text-slate-500 max-w-xs">
                  Empieza por ver cuánto gana un dev front-end, un QA o un
                  piloto en tu país y cuánto tarda en llegar a esos salarios.
                </p>
              </div>
            </div>

            {/* Tarjeta de ejemplos rápidos */}
            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs uppercase tracking-wide text-slate-500">
                  Ejemplos rápidos
                </p>
                <span className="text-[11px] px-2 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-100">
                  Vista previa del dato
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <ExampleLink
                  title="Dev Front-End Jr en Buenos Aires"
                  subtitle="Tecnología · Primeros pasos en remoto"
                  href="/argentina/desarrollador-front-end/junior/buenos-aires"
                />
                <ExampleLink
                  title="QA Tester Jr en Bogotá"
                  subtitle="Tecnología · Control de calidad"
                  href="/colombia/qa-tester/junior/bogota"
                />
                <ExampleLink
                  title="Piloto A320 en Colombia"
                  subtitle="Aviación · Alta responsabilidad"
                  href="/colombia/piloto-a320/senior/bogota"
                />
              </div>

              <p className="text-[11px] text-slate-500">
                Son solo ejemplos. Podrás combinar{" "}
                <span className="font-medium text-slate-700">
                  carrera + nivel + país + ciudad
                </span>{" "}
                para ver datos cada vez más específicos.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Carreras iniciales */}
      <section
        id="carreras"
        className="mt-10 bg-white border-y border-slate-100"
      >
        <Container className="py-10">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-slate-900">
                Carreras iniciales en RumboLab
              </h2>
              <p className="text-sm text-slate-600">
                Empezamos con un set curado de carreras clave. Podrás ampliar el
                catálogo según la tracción y los reportes que vayan llegando.
              </p>
            </div>
            <span className="hidden sm:inline-flex text-[11px] px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              MVP · Datos en construcción
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {careers.map((career) => (
              <a
                key={career.slug}
                href={`/argentina/${career.slug}/junior/buenos-aires`}
                className="group bg-white border border-slate-200 rounded-2xl p-4 hover:border-sky-400/70 hover:shadow-md hover:bg-sky-50/40 transition transform hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm font-semibold mb-1 text-slate-900">
                    {career.name}
                  </h3>
                  <p className="text-[11px] inline-flex items-center gap-1 text-slate-500 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                    {career.field}
                  </p>
                  <p className="text-xs text-slate-600 line-clamp-3">
                    {career.description}
                  </p>
                </div>
                <span className="inline-flex text-[11px] mt-3 text-sky-700 items-center gap-1">
                  Ver ejemplo en Argentina
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="bg-white">
        <Container className="py-12">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold mb-1 text-slate-900">
                Cómo funciona RumboLab
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl">
                La idea es simple: usar datos reales de la comunidad para que
                miles de personas tomen mejores decisiones sobre qué estudiar,
                en qué trabajar y qué esperar de su salario.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <Step
              number="1"
              title="Definimos el mapa"
              body="Para cada carrera y país se crea una página que combina sueldo, tiempo de formación, nivel de estrés y satisfacción."
            />
            <Step
              number="2"
              title="La comunidad completa"
              body="Personas en esos puestos comparten su sueldo, años de experiencia y cómo viven el trabajo, todo de forma anónima."
            />
            <Step
              number="3"
              title="Tú decides con contexto"
              body="Con el tiempo, cada página se llena de datos y voces reales. Google empieza a enviar tráfico orgánico y RumboLab se vuelve tu brújula."
            />
          </div>
        </Container>
      </section>
    </div>
  );
}

function ExampleLink({ title, subtitle, href }) {
  return (
    <a
      href={href}
      className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-sky-400/80 hover:bg-white transition"
    >
      <div className="flex flex-col">
        <span className="text-xs font-medium text-slate-900">{title}</span>
        {subtitle && (
          <span className="text-[11px] text-slate-500">{subtitle}</span>
        )}
      </div>
      <span className="text-[11px] text-sky-600">Ver</span>
    </a>
  );
}

function Step({ number, title, body }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col gap-2">
      <div className="inline-flex items-center gap-2 text-[11px] text-slate-500">
        <span className="w-5 h-5 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center text-[11px] text-sky-700">
          {number}
        </span>
        Paso {number}
      </div>
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="text-xs text-slate-600">{body}</p>
    </div>
  );
}
