// Especificación funcional sugerida para cada módulo (estándares de
// producción y certificación de semilla). Se muestra como "vista previa"
// en los módulos aún no implementados.

export type CampoSpec = { campo: string; desc: string };
export type ModuloSpec = {
  intro: string;
  flujo: string[]; // pasos del proceso
  campos: CampoSpec[];
  indicadores: string[];
};

export const moduloSpecs: Record<string, ModuloSpec> = {
  siembras: {
    intro:
      "Registro de la siembra en campo de cada lote asignado, controlando la sincronización de floración entre líneas hembra y macho.",
    flujo: [
      "Selección del lote asignado en planificación",
      "Siembra de la hembra (línea madre)",
      "Siembras escalonadas del macho (polinizador) para sincronizar floración",
      "Control de emergencia y stand de plantas",
    ],
    campos: [
      { campo: "Lote / contrato", desc: "Referencia a la asignación de planificación" },
      { campo: "Fecha de siembra hembra", desc: "Inicio del ciclo productivo" },
      { campo: "Fechas escalonadas de macho", desc: "1ª, 2ª y 3ª época del polinizador" },
      { campo: "Ratio Hembra:Macho", desc: "Surcos hembra por surcos macho (ej. 4:1)" },
      { campo: "Densidad de siembra", desc: "Semillas/ha y plantas logradas" },
      { campo: "% de emergencia", desc: "Stand inicial vs. esperado" },
      { campo: "Distancia de aislamiento", desc: "Verificación en campo (m)" },
      { campo: "Responsable de campo", desc: "Técnico que registra la labor" },
    ],
    indicadores: ["Ha sembradas", "% emergencia promedio", "Sincronización lograda"],
  },
  cosecha: {
    intro:
      "Registro de la cosecha de la línea hembra por lote, con peso de campo y humedad de entrada para liquidación al productor.",
    flujo: [
      "Eliminación del macho antes de cosecha (despanojado en maíz)",
      "Cosecha de la hembra por lote",
      "Pesaje en báscula y muestreo de humedad",
      "Generación de guía de remisión a planta",
    ],
    campos: [
      { campo: "Lote / contrato", desc: "Origen del producto cosechado" },
      { campo: "Fecha de cosecha", desc: "Fin del ciclo de campo" },
      { campo: "Peso bruto de campo", desc: "kg cosechados (mazorca/grano)" },
      { campo: "Humedad de cosecha", desc: "% de humedad al ingreso" },
      { campo: "N° de guía de remisión", desc: "Trazabilidad al transporte" },
      { campo: "Rendimiento", desc: "kg/ha del lote" },
    ],
    indicadores: ["kg cosechados", "Humedad promedio", "Rendimiento kg/ha"],
  },
  secado: {
    intro:
      "Control del secado de la semilla hasta humedad de almacenamiento, registrando merma y curva de temperatura para preservar germinación.",
    flujo: [
      "Ingreso del lote a secadora",
      "Registro de humedad inicial",
      "Control de temperatura del aire (máx. para semilla)",
      "Humedad final objetivo (~12 %) y registro de merma",
    ],
    campos: [
      { campo: "Lote / partida", desc: "Identificación de la partida en secado" },
      { campo: "Humedad inicial", desc: "% al ingreso a secadora" },
      { campo: "Humedad final", desc: "% objetivo de almacenamiento" },
      { campo: "Temperatura de secado", desc: "°C del aire (límite para semilla)" },
      { campo: "Peso húmedo / seco", desc: "Cálculo de merma" },
      { campo: "% de merma", desc: "Pérdida de peso por secado" },
      { campo: "Tiempo de secado", desc: "Horas en secadora" },
    ],
    indicadores: ["Humedad final", "% merma", "Partidas secadas"],
  },
  beneficiamiento: {
    intro:
      "Procesamiento de la semilla en la UBS (Unidad de Beneficiamiento de Semillas): trillado, limpieza, clasificación por tamaño y tratamiento.",
    flujo: [
      "Trilla / desgrane del lote seco",
      "Prelimpieza y limpieza (zarandas, mesa densimétrica)",
      "Clasificación por tamaño / calibre",
      "Tratamiento (fungicida/insecticida) y envasado",
    ],
    campos: [
      { campo: "Lote / partida", desc: "Partida que se beneficia" },
      { campo: "Peso de entrada", desc: "kg de semilla bruta" },
      { campo: "Peso de salida", desc: "kg de semilla beneficiada" },
      { campo: "% de descarte", desc: "Material eliminado en limpieza" },
      { campo: "Calibre / tamaño", desc: "Clasificación de la semilla" },
      { campo: "Tratamiento aplicado", desc: "Producto, dosis y color" },
      { campo: "N° de lote final", desc: "Lote comercial trazable" },
    ],
    indicadores: ["kg beneficiados", "% rendimiento de beneficio", "Lotes envasados"],
  },
  las: {
    intro:
      "Laboratorio de Análisis de Semillas: control de calidad que determina si un lote alcanza la categoría de certificación (germinación, pureza, humedad y vigor).",
    flujo: [
      "Muestreo representativo del lote beneficiado",
      "Análisis de pureza física y germinación",
      "Determinación de humedad y vigor",
      "Aprobación / rechazo y asignación de categoría",
    ],
    campos: [
      { campo: "N° de lote", desc: "Lote analizado" },
      { campo: "% germinación", desc: "Estándar mínimo según especie" },
      { campo: "% pureza física", desc: "Semilla pura vs. materia inerte" },
      { campo: "% humedad", desc: "Humedad de almacenamiento" },
      { campo: "Vigor", desc: "Prueba de envejecimiento/frío" },
      { campo: "Sanidad", desc: "Presencia de patógenos" },
      { campo: "Categoría resultante", desc: "Básica / Registrada / Certificada" },
      { campo: "Resultado", desc: "Aprobado / Rechazado" },
    ],
    indicadores: ["% germinación promedio", "Lotes aprobados", "Lotes rechazados"],
  },
  fumigaciones: {
    intro:
      "Control fitosanitario de la semilla almacenada en la UBS, registrando fumigaciones, productos, dosis y periodo de carencia.",
    flujo: [
      "Inspección de almacén / detección de plagas",
      "Aplicación del producto (fosfina, etc.)",
      "Registro de dosis y tiempo de exposición",
      "Periodo de carencia y reingreso seguro",
    ],
    campos: [
      { campo: "Almacén / silo", desc: "Ubicación tratada" },
      { campo: "Lotes incluidos", desc: "Partidas bajo fumigación" },
      { campo: "Producto", desc: "Ingrediente activo (ej. fosfina)" },
      { campo: "Dosis", desc: "Cantidad por tonelada / m³" },
      { campo: "Fecha de aplicación", desc: "Inicio del tratamiento" },
      { campo: "Periodo de carencia", desc: "Días hasta reingreso seguro" },
      { campo: "Responsable", desc: "Aplicador certificado" },
    ],
    indicadores: ["Fumigaciones activas", "Almacenes tratados", "Carencia vigente"],
  },
};
