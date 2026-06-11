import Link from "next/link";
import { Topbar } from "@/components/topbar";
import { ClipboardList, CalendarRange, ChevronRight } from "lucide-react";
import { getContratos, getCampanas } from "@/lib/queries";

export default async function PlanificacionPage() {
  const [contratosList, campanasList] = await Promise.all([
    getContratos(),
    getCampanas(),
  ]);

  const contratos = contratosList.length;
  const campanas = campanasList.length;

  const items = [
    {
      href: "/planificacion/registro",
      titulo: "Registro de Planificación",
      desc: "Alta y seguimiento de contratos de producción",
      icon: ClipboardList,
      meta: `${contratos} contratos`,
    },
    {
      href: "/planificacion/campana",
      titulo: "Planificación por Campaña",
      desc: "Resumen de áreas por cultivo y cliente",
      icon: CalendarRange,
      meta: `${campanas} campaña(s)`,
    },
  ];

  return (
    <>
      <Topbar
        crumbs={[
          { label: "Menú", href: "/" },
          { label: "Planificación" },
        ]}
      />
      <main className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto max-w-3xl">
          <h1 className="mb-1 text-2xl font-bold text-foreground">
            Planificación
          </h1>
          <p className="mb-6 text-sm text-muted">
            Gestione los contratos de producción de semilla por campaña.
          </p>
          <div className="space-y-3">
            {items.map((it) => {
              const Icon = it.icon;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className="group flex items-center gap-4 rounded-xl border bg-surface p-4 shadow-sm transition hover:border-primary/40 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary-dark">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{it.titulo}</h3>
                    <p className="text-sm text-muted">{it.desc}</p>
                  </div>
                  <span className="text-xs text-muted">{it.meta}</span>
                  <ChevronRight className="h-5 w-5 text-muted transition group-hover:translate-x-0.5 group-hover:text-primary" />
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}
