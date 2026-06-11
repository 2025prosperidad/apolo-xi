import { Topbar } from "@/components/topbar";
import { getContratos, getCampanas } from "@/lib/queries";
import { formatHa } from "@/lib/utils";
import { CalendarRange } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CampanaPage() {
  const contratos = await getContratos();
  const campanas = await getCampanas();

  // Agrupar contratos por campaña
  const campanasConContratos = campanas.map((c) => ({
    ...c,
    contratos: contratos.filter((con) => con.campanaId === c.id),
  }));

  return (
    <>
      <Topbar
        crumbs={[
          { label: "Menú", href: "/" },
          { label: "Planificación", href: "/planificacion" },
          { label: "Por campaña" },
        ]}
      />
      <main className="flex-1 overflow-y-auto px-6 py-6">
        <div className="mx-auto max-w-5xl space-y-8">
          {campanasConContratos.map((camp) => {
            const totalArea = camp.contratos.reduce((s, c) => s + c.areaContrato, 0);
            const totalAsignada = camp.contratos.reduce(
              (s, c) => s + c.asignaciones.reduce((x, a) => x + a.areaAsignada, 0),
              0,
            );

            // Agrupar por cultivo
            const porCultivo = new Map<
              string,
              { icono: string; area: number; contratos: number }
            >();
            for (const c of camp.contratos) {
              const k = c.cultivo.nombre;
              const prev = porCultivo.get(k) ?? {
                icono: c.cultivo.icono ?? "🌾",
                area: 0,
                contratos: 0,
              };
              prev.area += c.areaContrato;
              prev.contratos += 1;
              porCultivo.set(k, prev);
            }

            // Agrupar por cliente
            const porCliente = new Map<string, number>();
            for (const c of camp.contratos) {
              porCliente.set(
                c.cliente.nombre,
                (porCliente.get(c.cliente.nombre) ?? 0) + c.areaContrato,
              );
            }

            return (
              <section key={camp.id}>
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary-dark">
                    <CalendarRange className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">
                      Campaña {camp.nombre}
                      <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600 ring-1 ring-emerald-600/20">
                        Activa
                      </span>
                    </h2>
                    <p className="text-sm text-muted">
                      {camp.contratos.length} contratos · {formatHa(totalArea)}{" "}
                      contratadas · {formatHa(totalAsignada)} asignadas
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {/* Por cultivo */}
                  <div className="rounded-xl border bg-surface p-4 shadow-sm">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
                      Por cultivo
                    </h3>
                    <div className="space-y-3">
                      {[...porCultivo.entries()]
                        .sort((a, b) => b[1].area - a[1].area)
                        .map(([nombre, d]) => {
                          const pct =
                            totalArea > 0 ? (d.area / totalArea) * 100 : 0;
                          return (
                            <div key={nombre}>
                              <div className="mb-1 flex justify-between text-sm">
                                <span className="font-medium text-foreground">
                                  {d.icono} {nombre}{" "}
                                  <span className="text-muted">({d.contratos})</span>
                                </span>
                                <span className="tabular-nums text-muted">
                                  {formatHa(d.area)}
                                </span>
                              </div>
                              <div className="h-2 overflow-hidden rounded-full bg-background">
                                <div
                                  className="h-full rounded-full bg-primary"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  {/* Por cliente */}
                  <div className="rounded-xl border bg-surface p-4 shadow-sm">
                    <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
                      Por cliente
                    </h3>
                    <div className="space-y-3">
                      {[...porCliente.entries()]
                        .sort((a, b) => b[1] - a[1])
                        .map(([nombre, area]) => {
                          const pct =
                            totalArea > 0 ? (area / totalArea) * 100 : 0;
                          return (
                            <div key={nombre}>
                              <div className="mb-1 flex justify-between text-sm">
                                <span className="font-medium text-foreground">
                                  {nombre}
                                </span>
                                <span className="tabular-nums text-muted">
                                  {formatHa(area)}
                                </span>
                              </div>
                              <div className="h-2 overflow-hidden rounded-full bg-background">
                                <div
                                  className="h-full rounded-full bg-accent"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </>
  );
}
