"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  MapPin,
  CheckCircle2,
  ClipboardCheck,
  Trash2,
  Sprout,
  Download,
} from "lucide-react";
import {
  Sheet,
  Field,
  Input,
  Select,
  Textarea,
  Button,
  DataRow,
} from "@/components/ui";
import { cn, formatDate, formatHa } from "@/lib/utils";
import {
  estadoColor,
  estadoLabel,
  tipoTrabajoLabel,
  usoLabel,
  categoriaLabel,
} from "@/lib/labels";
import {
  crearContrato,
  cambiarEstadoContrato,
  asignarPropiedad,
  eliminarAsignacion,
} from "@/lib/actions";
import type {
  ContratoFull,
  Catalogos,
  LoteConPropiedad,
} from "@/lib/types";

function areaPlanificada(c: ContratoFull) {
  return c.asignaciones.reduce((s, a) => s + a.areaAsignada, 0);
}

export function RegistroClient({
  contratos,
  catalogos,
  lotes,
}: {
  contratos: ContratoFull[];
  catalogos: Catalogos;
  lotes: LoteConPropiedad[];
}) {
  const [search, setSearch] = useState("");
  const [fEstado, setFEstado] = useState("");
  const [fCultivo, setFCultivo] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contratos.filter((c) => {
      if (fEstado && c.estado !== fEstado) return false;
      if (fCultivo && c.cultivoId !== fCultivo) return false;
      if (!q) return true;
      return (
        c.codigo.toLowerCase().includes(q) ||
        c.hibrido.nombre.toLowerCase().includes(q) ||
        c.cliente.nombre.toLowerCase().includes(q) ||
        c.cultivo.nombre.toLowerCase().includes(q)
      );
    });
  }, [contratos, search, fEstado, fCultivo]);

  const selected = contratos.find((c) => c.id === selectedId) ?? null;

  const totalArea = filtered.reduce((s, c) => s + c.areaContrato, 0);
  const totalPlan = filtered.reduce((s, c) => s + areaPlanificada(c), 0);

  return (
    <div className="flex h-full flex-col">
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 px-6 pt-5 lg:grid-cols-4">
        <Kpi label="Contratos" value={filtered.length.toString()} />
        <Kpi
          label="Completos"
          value={filtered.filter((c) => c.estado === "COMPLETA").length.toString()}
          accent
        />
        <Kpi label="Área contratada" value={formatHa(totalArea)} />
        <Kpi label="Área asignada" value={formatHa(totalPlan)} />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 px-6 py-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            placeholder="Buscar contrato, híbrido, cliente…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={fCultivo} onChange={(e) => setFCultivo(e.target.value)} className="w-auto">
          <option value="">Todos los cultivos</option>
          {catalogos.cultivos.map((c) => (
            <option key={c.id} value={c.id}>
              {c.icono} {c.nombre}
            </option>
          ))}
        </Select>
        <Select value={fEstado} onChange={(e) => setFEstado(e.target.value)} className="w-auto">
          <option value="">Todos los estados</option>
          <option value="BORRADOR">Borrador</option>
          <option value="COMPLETA">Completa</option>
          <option value="FINALIZADO">Finalizado</option>
        </Select>
        <Button onClick={() => setShowNew(true)}>
          <Plus className="h-4 w-4" /> Nuevo
        </Button>
      </div>

      {/* Tabla */}
      <div className="flex-1 overflow-auto px-6 pb-6">
        <div className="overflow-hidden rounded-xl border bg-surface shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-background/60 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                <th className="px-4 py-3">Fecha</th>
                <th className="px-4 py-3">Estado</th>
                <th className="px-4 py-3">Contrato</th>
                <th className="px-4 py-3">Tipo</th>
                <th className="px-4 py-3">Cultivo</th>
                <th className="px-4 py-3">Híbrido</th>
                <th className="px-4 py-3">Cliente</th>
                <th className="px-4 py-3">Uso</th>
                <th className="px-4 py-3 text-right">Área</th>
                <th className="px-4 py-3 text-right">Asignado</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const plan = areaPlanificada(c);
                return (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedId(c.id)}
                    className={cn(
                      "cursor-pointer border-b last:border-0 transition hover:bg-primary-light/40",
                      selectedId === c.id && "bg-primary-light/60",
                    )}
                  >
                    <td className="whitespace-nowrap px-4 py-3 text-muted">
                      {formatDate(c.fechaRegistro)}
                    </td>
                    <td className="px-4 py-3">
                      <EstadoBadge estado={c.estado} />
                    </td>
                    <td className="px-4 py-3 font-semibold text-foreground">
                      {c.codigo}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted">
                      {tipoTrabajoLabel[c.tipoTrabajo]}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className="mr-1">{c.cultivo.icono}</span>
                      {c.cultivo.nombre}
                    </td>
                    <td className="px-4 py-3">{c.hibrido.nombre}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted">
                      {c.cliente.nombre}
                    </td>
                    <td className="px-4 py-3 text-muted">{usoLabel[c.uso]}</td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      {c.areaContrato}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      <span
                        className={cn(
                          plan >= c.areaContrato
                            ? "text-emerald-600"
                            : plan > 0
                              ? "text-amber-600"
                              : "text-muted",
                        )}
                      >
                        {plan}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-4 py-12 text-center text-muted">
                    No hay contratos que coincidan con el filtro.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detalle */}
      {selected && (
        <ContratoDetalle
          contrato={selected}
          lotes={lotes}
          onClose={() => setSelectedId(null)}
        />
      )}

      {/* Nuevo */}
      {showNew && (
        <NuevoContratoForm
          catalogos={catalogos}
          onClose={() => setShowNew(false)}
        />
      )}
    </div>
  );
}

function Kpi({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-xl border bg-surface px-4 py-3 shadow-sm">
      <p className={cn("text-2xl font-bold", accent ? "text-primary-dark" : "text-foreground")}>
        {value}
      </p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}

function EstadoBadge({ estado }: { estado: ContratoFull["estado"] }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ring-1",
        estadoColor[estado],
      )}
    >
      {estado === "COMPLETA" && <CheckCircle2 className="h-3 w-3" />}
      {estadoLabel[estado]}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Detalle del contrato
// ---------------------------------------------------------------------------
function ContratoDetalle({
  contrato,
  lotes,
  onClose,
}: {
  contrato: ContratoFull;
  lotes: LoteConPropiedad[];
  onClose: () => void;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [showAsignar, setShowAsignar] = useState(false);
  const [showPrint, setShowPrint] = useState(false);
  const plan = areaPlanificada(contrato);
  const restante = contrato.areaContrato - plan;

  function finalizar() {
    startTransition(async () => {
      await cambiarEstadoContrato(contrato.id, "FINALIZADO");
      router.refresh();
      onClose();
    });
  }

  function quitarAsignacion(id: string) {
    startTransition(async () => {
      await eliminarAsignacion(id);
      router.refresh();
    });
  }

  return (
    <Sheet
      open
      onClose={onClose}
      title={contrato.codigo}
      subtitle={`${contrato.cultivo.icono} ${contrato.cultivo.nombre} · ${contrato.hibrido.nombre}`}
      footer={
        <div className="flex items-center justify-between gap-2">
          <EstadoBadge estado={contrato.estado} />
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={() => setShowPrint(true)}
            >
              <Download className="h-4 w-4" /> PDF
            </Button>
            <Button variant="secondary" onClick={() => setShowAsignar(true)}>
              <MapPin className="h-4 w-4" /> Asignar propiedad
            </Button>
            {contrato.estado !== "FINALIZADO" && (
              <Button onClick={finalizar} disabled={pending}>
                <ClipboardCheck className="h-4 w-4" /> Finalizar contrato
              </Button>
            )}
          </div>
        </div>
      }
    >
      {/* Resumen de área */}
      <div className="mb-4 grid grid-cols-3 gap-2 rounded-xl bg-background p-3">
        <MiniStat label="Contratada" value={formatHa(contrato.areaContrato)} />
        <MiniStat label="Asignada" value={formatHa(plan)} />
        <MiniStat
          label="Restante"
          value={formatHa(restante)}
          warn={restante > 0}
        />
      </div>

      <dl className="divide-y">
        <DataRow label="Fecha de registro" value={formatDate(contrato.fechaRegistro)} />
        <DataRow label="Tipo de trabajo" value={tipoTrabajoLabel[contrato.tipoTrabajo]} />
        <DataRow label="Pedigree HxM" value={contrato.hibrido.pedigree} />
        <DataRow label="Obtentor" value={contrato.hibrido.obtentor?.nombre} />
        <DataRow label="Cliente" value={contrato.cliente.nombre} />
        <DataRow label="Uso" value={usoLabel[contrato.uso]} />
        <DataRow
          label="Categoría"
          value={contrato.categoria ? categoriaLabel[contrato.categoria] : null}
        />
        <DataRow label="Campaña" value={contrato.campana?.nombre} />
        <DataRow
          label="Ratio Hembra:Macho"
          value={contrato.ratioHembraMacho}
        />
        <DataRow
          label="Distancia de aislamiento"
          value={contrato.distanciaAislamiento ? `${contrato.distanciaAislamiento} m` : null}
        />
        <DataRow
          label="Densidad"
          value={contrato.densidad ? `${contrato.densidad.toLocaleString("es-BO")} pl/ha` : null}
        />
      </dl>

      {/* Lotes asignados */}
      <div className="mt-6">
        <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sprout className="h-4 w-4 text-primary" /> Lotes asignados
          <span className="text-muted">({contrato.asignaciones.length})</span>
        </h3>
        {contrato.asignaciones.length === 0 ? (
          <p className="rounded-lg border border-dashed px-3 py-4 text-center text-sm text-muted">
            Aún no hay lotes asignados a este contrato.
          </p>
        ) : (
          <ul className="space-y-2">
            {contrato.asignaciones.map((a) => (
              <li
                key={a.id}
                className="flex items-center gap-3 rounded-lg border bg-surface px-3 py-2 text-sm"
              >
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <div className="flex-1">
                  <p className="font-medium text-foreground">
                    {a.lote.propiedad.nombre} · {a.lote.nombre}
                  </p>
                  <p className="text-xs text-muted">
                    {a.lote.propiedad.zona} · {formatHa(a.areaAsignada)}
                    {a.ratioHembraMacho ? ` · H:M ${a.ratioHembraMacho}` : ""}
                  </p>
                </div>
                <button
                  onClick={() => quitarAsignacion(a.id)}
                  className="rounded p-1 text-muted transition hover:bg-red-50 hover:text-danger"
                  title="Quitar"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {showAsignar && (
        <AsignarForm
          contrato={contrato}
          lotes={lotes}
          onClose={() => setShowAsignar(false)}
        />
      )}

      {showPrint && (
        <PrintModal contrato={contrato} onClose={() => setShowPrint(false)} />
      )}
    </Sheet>
  );
}

function MiniStat({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="text-center">
      <p className={cn("text-sm font-bold", warn ? "text-amber-600" : "text-foreground")}>
        {value}
      </p>
      <p className="text-[11px] uppercase tracking-wide text-muted">{label}</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Formulario: asignar propiedad
// ---------------------------------------------------------------------------
function AsignarForm({
  contrato,
  lotes,
  onClose,
}: {
  contrato: ContratoFull;
  lotes: LoteConPropiedad[];
  onClose: () => void;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("contratoId", contrato.id);
    startTransition(async () => {
      const res = await asignarPropiedad(fd);
      if (res.ok) {
        router.refresh();
        onClose();
      } else {
        setError(res.error);
      }
    });
  }

  return (
    <Sheet open onClose={onClose} title="Asignar propiedad" subtitle={contrato.codigo} width="max-w-md">
      <form onSubmit={onSubmit} className="space-y-4">
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>
        )}
        <Field label="Lote / Propiedad">
          <Select name="loteId" required defaultValue="">
            <option value="" disabled>
              Seleccione un lote…
            </option>
            {lotes.map((l) => (
              <option key={l.id} value={l.id}>
                {l.propiedad.nombre} · {l.nombre} ({l.superficie} ha · {l.propiedad.zona})
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Área asignada (ha)">
          <Input name="areaAsignada" type="number" step="0.1" min="0.1" required />
        </Field>
        <Field label="Ratio Hembra:Macho" hint="Surcos hembra por surcos macho">
          <Input name="ratioHembraMacho" defaultValue={contrato.ratioHembraMacho ?? ""} placeholder="4:1" />
        </Field>
        <Field label="Fecha de siembra hembra">
          <Input name="fechaSiembraHembra" type="date" />
        </Field>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Guardando…" : "Asignar"}
          </Button>
        </div>
      </form>
    </Sheet>
  );
}

// ---------------------------------------------------------------------------
// Formulario: nuevo contrato
// ---------------------------------------------------------------------------
function NuevoContratoForm({
  catalogos,
  onClose,
}: {
  catalogos: Catalogos;
  onClose: () => void;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [cultivoId, setCultivoId] = useState("");

  const hibridosFiltrados = catalogos.hibridos.filter(
    (h) => !cultivoId || h.cultivoId === cultivoId,
  );

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await crearContrato(fd);
      if (res.ok) {
        router.refresh();
        onClose();
      } else {
        setError(res.error);
      }
    });
  }

  return (
    <Sheet open onClose={onClose} title="Nuevo contrato" subtitle="Registro de planificación">
      <form onSubmit={onSubmit} className="space-y-4">
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-danger">{error}</p>
        )}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Código de contrato">
            <Input name="codigo" required placeholder="AAG-2025-10" />
          </Field>
          <Field label="Fecha de registro">
            <Input name="fechaRegistro" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} />
          </Field>
        </div>

        <Field label="Tipo de trabajo">
          <Select name="tipoTrabajo" required defaultValue="PRODUCCION_HIBRIDO">
            <option value="PRODUCCION_HIBRIDO">Producción de híbrido</option>
            <option value="PRODUCCION_VARIEDAD">Producción de variedad</option>
            <option value="PRODUCCION_LINEA_A">Producción de línea A</option>
            <option value="PRODUCCION_LINEA_B">Producción de línea B</option>
          </Select>
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Cultivo">
            <Select
              name="cultivoId"
              required
              value={cultivoId}
              onChange={(e) => setCultivoId(e.target.value)}
            >
              <option value="" disabled>
                Seleccione…
              </option>
              {catalogos.cultivos.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icono} {c.nombre}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Híbrido / Variedad">
            <Select name="hibridoId" required defaultValue="">
              <option value="" disabled>
                Seleccione…
              </option>
              {hibridosFiltrados.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.nombre}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Cliente / Obtentor">
            <Select name="clienteId" required defaultValue="">
              <option value="" disabled>
                Seleccione…
              </option>
              {catalogos.clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Uso">
            <Select name="uso" required defaultValue="SEMILLA_H">
              <option value="SEMILLA_H">Semilla.H</option>
              <option value="PARENTAL">Parental</option>
              <option value="GRANO">Grano</option>
            </Select>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Área del contrato (ha)">
            <Input name="areaContrato" type="number" step="0.1" min="0.1" required />
          </Field>
          <Field label="Campaña">
            <Select name="campanaId" defaultValue={catalogos.campanas[0]?.id ?? ""}>
              <option value="">—</option>
              {catalogos.campanas.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <details className="rounded-lg border bg-background/40 px-3 py-2">
          <summary className="cursor-pointer text-sm font-semibold text-muted">
            Parámetros de producción (opcional)
          </summary>
          <div className="mt-3 grid grid-cols-2 gap-4">
            <Field label="Ratio H:M">
              <Input name="ratioHembraMacho" placeholder="4:1" />
            </Field>
            <Field label="Categoría">
              <Select name="categoria" defaultValue="">
                <option value="">—</option>
                <option value="FUNDACION">Fundación</option>
                <option value="BASICA">Básica</option>
                <option value="REGISTRADA">Registrada</option>
                <option value="CERTIFICADA">Certificada</option>
              </Select>
            </Field>
            <Field label="Aislamiento (m)">
              <Input name="distanciaAislamiento" type="number" min="0" placeholder="200" />
            </Field>
            <Field label="Densidad (pl/ha)">
              <Input name="densidad" type="number" min="0" placeholder="65000" />
            </Field>
          </div>
        </details>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={pending}>
            {pending ? "Guardando…" : "Crear contrato"}
          </Button>
        </div>
      </form>
    </Sheet>
  );
}

// ---------------------------------------------------------------------------
// Modal: impresión / descarga PDF
// ---------------------------------------------------------------------------
function PrintModal({
  contrato,
  onClose,
}: {
  contrato: ContratoFull;
  onClose: () => void;
}) {
  const plan = contrato.asignaciones.reduce((s, a) => s + a.areaAsignada, 0);

  return (
    <Sheet
      open
      onClose={onClose}
      title={`Reporte: ${contrato.codigo}`}
      subtitle="Presiona Ctrl+P o usa el botón de imprimir"
      width="max-w-2xl"
      footer={
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cerrar
          </Button>
          <Button onClick={() => window.print()}>
            <Download className="h-4 w-4" /> Imprimir / Descargar PDF
          </Button>
        </div>
      }
    >
      <div
        style={{
          fontFamily: "system-ui, -apple-system, sans-serif",
          lineHeight: "1.6",
          color: "#333",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <h1 style={{ fontSize: 24, color: "#4ba32f", margin: "10px 0" }}>
            APOLO XI
          </h1>
          <p style={{ fontSize: 14, color: "#666" }}>Reporte de Planificación</p>
          <p style={{ fontSize: 12, color: "#999" }}>{formatDate(new Date())}</p>
        </div>

        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 12, fontWeight: "bold", color: "#4ba32f", textTransform: "uppercase", marginBottom: 10 }}>
            Contrato
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15 }}>
            <div>
              <p style={{ fontSize: 10, color: "#999", marginBottom: 3 }}>Código</p>
              <p style={{ fontSize: 14, fontWeight: "bold" }}>{contrato.codigo}</p>
            </div>
            <div>
              <p style={{ fontSize: 10, color: "#999", marginBottom: 3 }}>Estado</p>
              <p style={{ fontSize: 14 }}>{estadoLabel[contrato.estado]}</p>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 12, fontWeight: "bold", color: "#4ba32f", textTransform: "uppercase", marginBottom: 10 }}>
            Cultivo e Híbrido
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15 }}>
            <div>
              <p style={{ fontSize: 10, color: "#999", marginBottom: 3 }}>Cultivo</p>
              <p style={{ fontSize: 14 }}>
                {contrato.cultivo.icono} {contrato.cultivo.nombre}
              </p>
            </div>
            <div>
              <p style={{ fontSize: 10, color: "#999", marginBottom: 3 }}>Híbrido</p>
              <p style={{ fontSize: 14 }}>{contrato.hibrido.nombre}</p>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 12, fontWeight: "bold", color: "#4ba32f", textTransform: "uppercase", marginBottom: 10 }}>
            Área Planificada
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 15 }}>
            <div>
              <p style={{ fontSize: 10, color: "#999", marginBottom: 3 }}>Contratada</p>
              <p style={{ fontSize: 14, fontWeight: "bold" }}>
                {formatHa(contrato.areaContrato)}
              </p>
            </div>
            <div>
              <p style={{ fontSize: 10, color: "#999", marginBottom: 3 }}>Asignada</p>
              <p style={{ fontSize: 14, fontWeight: "bold", color: "#2f7d32" }}>
                {formatHa(plan)}
              </p>
            </div>
            <div>
              <p style={{ fontSize: 10, color: "#999", marginBottom: 3 }}>Restante</p>
              <p style={{ fontSize: 14 }}>{formatHa(contrato.areaContrato - plan)}</p>
            </div>
          </div>
        </div>

        {contrato.asignaciones.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 12, fontWeight: "bold", color: "#4ba32f", textTransform: "uppercase", marginBottom: 10 }}>
              Lotes Asignados
            </h3>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: 12,
              }}
            >
              <thead>
                <tr style={{ background: "#4ba32f", color: "white" }}>
                  <th style={{ padding: 8, textAlign: "left" }}>Propiedad</th>
                  <th style={{ padding: 8, textAlign: "left" }}>Lote</th>
                  <th style={{ padding: 8, textAlign: "left" }}>Zona</th>
                  <th style={{ padding: 8, textAlign: "right" }}>Área</th>
                </tr>
              </thead>
              <tbody>
                {contrato.asignaciones.map((a, i) => (
                  <tr
                    key={a.id}
                    style={{
                      background: i % 2 === 0 ? "#f9f9f9" : "white",
                      borderBottom: "1px solid #e0e0e0",
                    }}
                  >
                    <td style={{ padding: 8 }}>{a.lote.propiedad.nombre}</td>
                    <td style={{ padding: 8 }}>{a.lote.nombre}</td>
                    <td style={{ padding: 8 }}>{a.lote.propiedad.zona || "—"}</td>
                    <td style={{ padding: 8, textAlign: "right" }}>
                      {formatHa(a.areaAsignada)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div
          style={{
            marginTop: 30,
            paddingTop: 15,
            borderTop: "1px solid #e0e0e0",
            fontSize: 10,
            color: "#999",
            textAlign: "center",
          }}
        >
          APOLO XI · Reporte de Planificación · {contrato.codigo} ·{" "}
          {formatDate(new Date())}
        </div>

        <style>{`
          @media print {
            body { margin: 0; padding: 20px; }
            .no-print { display: none !important; }
          }
        `}</style>
      </div>
    </Sheet>
  );
}
