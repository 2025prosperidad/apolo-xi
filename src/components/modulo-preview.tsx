import { Topbar } from "@/components/topbar";
import { getModulo } from "@/lib/modulos";
import { moduloSpecs } from "@/lib/modulo-specs";
import { ArrowRight, Sparkles } from "lucide-react";

export function ModuloPreview({ slug }: { slug: string }) {
  const modulo = getModulo(slug);
  const spec = moduloSpecs[slug];
  if (!modulo || !spec) return null;
  const Icon = modulo.icon;

  return (
    <>
      <Topbar
        crumbs={[{ label: "Menú", href: "/" }, { label: modulo.nombre }]}
      />
      <main className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto max-w-4xl">
          {/* Encabezado */}
          <div className="mb-6 flex items-start gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-light text-primary-dark">
              <Icon className="h-7 w-7" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">{modulo.nombre}</h1>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                  Próximamente
                </span>
              </div>
              <p className="mt-1 max-w-2xl text-sm text-muted">{spec.intro}</p>
            </div>
          </div>

          {/* Indicadores */}
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {spec.indicadores.map((i) => (
              <div
                key={i}
                className="rounded-xl border border-dashed bg-surface/60 px-4 py-3"
              >
                <p className="text-lg font-bold text-muted/70">—</p>
                <p className="text-xs text-muted">{i}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Flujo del proceso */}
            <div className="rounded-2xl border bg-surface p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted">
                <Sparkles className="h-4 w-4 text-primary" /> Flujo del proceso
              </h2>
              <ol className="space-y-3">
                {spec.flujo.map((paso, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary-dark">
                      {i + 1}
                    </span>
                    <span className="text-sm text-foreground">{paso}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Campos del modelo */}
            <div className="rounded-2xl border bg-surface p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted">
                <ArrowRight className="h-4 w-4 text-primary" /> Datos a registrar
              </h2>
              <dl className="divide-y">
                {spec.campos.map((c) => (
                  <div key={c.campo} className="py-2">
                    <dt className="text-sm font-medium text-foreground">{c.campo}</dt>
                    <dd className="text-xs text-muted">{c.desc}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <p className="mt-6 rounded-xl bg-primary-light/50 px-4 py-3 text-sm text-primary-dark">
            Esta es la estructura propuesta del módulo según estándares de
            producción y certificación de semilla. El módulo de{" "}
            <strong>Planificación</strong> ya está funcional y alimenta a este
            proceso.
          </p>
        </div>
      </main>
    </>
  );
}
