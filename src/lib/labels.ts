type EstadoContrato = "BORRADOR" | "COMPLETA" | "FINALIZADO";
type TipoTrabajo = string;
type UsoSemilla = "SEMILLA_H" | "PARENTAL" | "GRANO";
type CategoriaSemilla = "FUNDACION" | "BASICA" | "REGISTRADA" | "CERTIFICADA";

export const estadoLabel: Record<EstadoContrato, string> = {
  BORRADOR: "Borrador",
  COMPLETA: "Completa",
  FINALIZADO: "Finalizado",
};

export const estadoColor: Record<EstadoContrato, string> = {
  BORRADOR: "bg-amber-50 text-amber-700 ring-amber-600/20",
  COMPLETA: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  FINALIZADO: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

export const tipoTrabajoLabel: Record<TipoTrabajo, string> = {
  PRODUCCION_HIBRIDO: "Producción de híbrido",
  PRODUCCION_VARIEDAD: "Producción de variedad",
  PRODUCCION_LINEA_A: "Producción de línea A",
  PRODUCCION_LINEA_B: "Producción de línea B",
};

export const usoLabel: Record<UsoSemilla, string> = {
  SEMILLA_H: "Semilla.H",
  PARENTAL: "Parental",
  GRANO: "Grano",
};

export const categoriaLabel: Record<CategoriaSemilla, string> = {
  FUNDACION: "Fundación",
  BASICA: "Básica",
  REGISTRADA: "Registrada",
  CERTIFICADA: "Certificada",
};
