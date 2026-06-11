"use server";

import { contratos } from "./mock-data";
import { revalidatePath } from "next/cache";

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

// Nota: En modo demo sin BD, las acciones simulan guardado pero no persisten entre reloads
// Para un proyecto real, estas conectarían a una BD

export async function crearContrato(formData: FormData): Promise<ActionResult> {
  const codigo = formData.get("codigo") as string;
  const areaContrato = parseFloat(formData.get("areaContrato") as string);

  if (!codigo || !areaContrato) {
    return { ok: false, error: "Datos inválidos" };
  }

  if (contratos.find((c) => c.codigo === codigo)) {
    return { ok: false, error: `El contrato ${codigo} ya existe` };
  }

  // En un demo, solo simulamos el guardado
  const newId = "new-" + Math.random().toString(36).substr(2, 9);
  console.log("✓ Contrato simulado creado (sin persistencia):", codigo);

  revalidatePath("/planificacion/registro");
  return { ok: true, id: newId };
}

export async function cambiarEstadoContrato(
  id: string,
  estado: "BORRADOR" | "COMPLETA" | "FINALIZADO"
): Promise<ActionResult> {
  const contrato = contratos.find((c) => c.id === id);
  if (!contrato) return { ok: false, error: "Contrato no encontrado" };

  contrato.estado = estado;
  console.log("✓ Estado actualizado (sin persistencia):", id, estado);
  revalidatePath("/planificacion/registro");
  return { ok: true };
}

export async function asignarPropiedad(formData: FormData): Promise<ActionResult> {
  const contratoId = formData.get("contratoId") as string;
  const loteId = formData.get("loteId") as string;
  const areaAsignada = parseFloat(formData.get("areaAsignada") as string);

  if (!contratoId || !loteId || !areaAsignada) {
    return { ok: false, error: "Datos inválidos" };
  }

  console.log("✓ Propiedad asignada (sin persistencia):", { contratoId, loteId, areaAsignada });

  revalidatePath("/planificacion/registro");
  return { ok: true };
}

export async function eliminarAsignacion(id: string): Promise<ActionResult> {
  console.log("✓ Asignación eliminada (sin persistencia):", id);
  revalidatePath("/planificacion/registro");
  return { ok: true };
}
