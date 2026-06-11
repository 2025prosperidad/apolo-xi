import Link from "next/link";
import { Topbar } from "@/components/topbar";
import { modulos } from "@/lib/modulos";
import { getContratos, getCampanas } from "@/lib/queries";
import { ArrowRight } from "lucide-react";
import { formatHa } from "@/lib/utils";

export default async function MenuPage() {
  const contratos = await getContratos();
  const campanas = await getCampanas();

  const totalContratos = contratos.length;
  const areaAgg = contratos.reduce((sum, c) => sum + c.areaContrato, 0);
  const campana = campanas[0];

  return (
    <>
      <Topbar crumbs={[{ label: "Menú" }]} />
      <main className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto max-w-6xl">
          {/* Hero */}
          <div className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-accent p-7 text-primary-fg shadow-sm">
            <p className="text-sm font-medium opacity-90">Agripac Boliviana</p>
            <h1 className="mt-1 text-3xl font-bold">
              Producción de semilla híbrida
            </h1>
            <p className="mt-1 max-w-xl text-sm opacity-90">
              Plataforma integral de planificación, siembra, cosecha y
              beneficiamiento bajo estándares de certificación de semillas.
            </p>
            <div className="mt-5 flex flex-wrap gap-6">
              <Stat label="Contratos" value={totalContratos.toString()} />
              <Stat
                label="Área planificada"
                value={formatHa(areaAgg)}
              />
              <Stat label="Campaña activa" value={campana?.nombre ?? "—"} />
            </div>
          </div>

          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
            Módulos
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modulos.map((m) => {
              const Icon = m.icon;
              return (
                <Link
                  key={m.slug}
                  href={`/${m.slug}`}
                  className="group relative flex flex-col rounded-2xl border bg-surface p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary-dark">
                      <Icon className="h-6 w-6" />
                    </span>
                    {!m.activo && (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                        Próximamente
                      </span>
                    )}
                    {m.activo && (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-600 ring-1 ring-emerald-600/20">
                        Activo
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {m.nombre}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{m.descripcion}</p>
                  <span className="mt-4 flex items-center gap-1 text-sm font-medium text-primary-dark opacity-0 transition group-hover:opacity-100">
                    Abrir <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs opacity-90">{label}</p>
    </div>
  );
}
