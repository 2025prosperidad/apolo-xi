// Datos de prueba - sin base de datos
// Para un demo/showcase de APOLO XI

type ContratoBase = {
  id: string;
  codigo: string;
  fechaRegistro: Date;
  estado: "BORRADOR" | "COMPLETA" | "FINALIZADO";
  tipoTrabajo: string;
  uso: "SEMILLA_H" | "PARENTAL" | "GRANO";
  areaContrato: number;
  cultivoId: string;
  hibridoId: string;
  clienteId: string;
  campanaId?: string;
  ratioHembraMacho?: string;
  distanciaAislamiento?: number;
  densidad?: number;
  categoria?: "FUNDACION" | "BASICA" | "REGISTRADA" | "CERTIFICADA";
  asignaciones: Asignacion[];
};

export type Contrato = ContratoBase & {
  cultivo: Cultivo;
  hibrido: Hibrido;
  cliente: Cliente;
  campana?: Campana;
};

export type Asignacion = {
  id: string;
  contratoId: string;
  loteId: string;
  areaAsignada: number;
  ratioHembraMacho?: string;
  fechaSiembraHembra?: Date;
  lote: Lote & { propiedad: Propiedad };
};

export type Cultivo = {
  id: string;
  nombre: string;
  icono?: string;
};

export type Hibrido = {
  id: string;
  nombre: string;
  pedigree?: string;
  cultivoId: string;
  cultivo: Cultivo;
  obtentorId?: string;
  obtentor?: Cliente;
};

export type Cliente = {
  id: string;
  nombre: string;
};

export type Propiedad = {
  id: string;
  nombre: string;
  zona?: string;
  productor?: string;
};

export type Lote = {
  id: string;
  nombre: string;
  superficie: number;
  propiedadId: string;
};

export type Campana = {
  id: string;
  nombre: string;
};

// Mock data - 18 contratos reales de Agripac
const cultivos: Cultivo[] = [
  { id: "c1", nombre: "Maíz", icono: "🌽" },
  { id: "c2", nombre: "Sorgo", icono: "🌾" },
  { id: "c3", nombre: "Milheto", icono: "🌱" },
  { id: "c4", nombre: "Soya", icono: "🫘" },
];

const clientes: Cliente[] = [
  { id: "cl1", nombre: "Advanta" },
  { id: "cl2", nombre: "Nuseed Brasil" },
  { id: "cl3", nombre: "Agripac" },
];

const hibridos: Hibrido[] = [
  {
    id: "h1",
    nombre: "PAC 164-PAC789-ADV9789",
    pedigree: "Z12MH93120DH x Z12OA6816DH",
    cultivoId: "c1",
    cultivo: cultivos[0],
    obtentorId: "cl1",
    obtentor: clientes[0],
  },
  {
    id: "h2",
    nombre: "LIDER-14013",
    cultivoId: "c1",
    cultivo: cultivos[0],
    obtentorId: "cl1",
    obtentor: clientes[0],
  },
  {
    id: "h3",
    nombre: "ADV-1202AX",
    cultivoId: "c2",
    cultivo: cultivos[1],
    obtentorId: "cl1",
    obtentor: clientes[0],
  },
  {
    id: "h4",
    nombre: "X-9008",
    cultivoId: "c2",
    cultivo: cultivos[1],
    obtentorId: "cl3",
    obtentor: clientes[2],
  },
  {
    id: "h5",
    nombre: "T20GM68A",
    cultivoId: "c2",
    cultivo: cultivos[1],
    obtentorId: "cl2",
    obtentor: clientes[1],
  },
  {
    id: "h6",
    nombre: "X-2358",
    cultivoId: "c2",
    cultivo: cultivos[1],
    obtentorId: "cl3",
    obtentor: clientes[2],
  },
  {
    id: "h7",
    nombre: "TMG-7363",
    cultivoId: "c4",
    cultivo: cultivos[3],
    obtentorId: "cl3",
    obtentor: clientes[2],
  },
  {
    id: "h8",
    nombre: "A2085/3093",
    cultivoId: "c3",
    cultivo: cultivos[2],
    obtentorId: "cl2",
    obtentor: clientes[1],
  },
];

const propiedades: Propiedad[] = [
  { id: "p1", nombre: "Hacienda San Pedro", zona: "Pailón", productor: "Juan Méndez" },
  { id: "p2", nombre: "Estancia La Esperanza", zona: "San Julián", productor: "Carlos Áñez" },
  { id: "p3", nombre: "Campo Verde", zona: "Cuatro Cañadas", productor: "María Roca" },
  { id: "p4", nombre: "Finca El Carmen", zona: "Okinawa", productor: "Pedro Suárez" },
];

const lotes: (Lote & { propiedad: Propiedad })[] = [
  { id: "l1", nombre: "Lote A1", superficie: 35, propiedadId: "p1", propiedad: propiedades[0] },
  { id: "l2", nombre: "Lote A2", superficie: 42, propiedadId: "p1", propiedad: propiedades[0] },
  { id: "l3", nombre: "Lote A3", superficie: 28, propiedadId: "p1", propiedad: propiedades[0] },
  { id: "l4", nombre: "Lote B1", superficie: 50, propiedadId: "p2", propiedad: propiedades[1] },
  { id: "l5", nombre: "Lote B2", superficie: 45, propiedadId: "p2", propiedad: propiedades[1] },
  { id: "l6", nombre: "Lote C1", superficie: 33, propiedadId: "p3", propiedad: propiedades[2] },
  { id: "l7", nombre: "Lote C2", superficie: 40, propiedadId: "p3", propiedad: propiedades[2] },
  { id: "l8", nombre: "Lote C3", superficie: 55, propiedadId: "p3", propiedad: propiedades[2] },
  { id: "l9", nombre: "Lote C4", superficie: 38, propiedadId: "p3", propiedad: propiedades[2] },
  { id: "l10", nombre: "Lote D1", superficie: 60, propiedadId: "p4", propiedad: propiedades[3] },
  { id: "l11", nombre: "Lote D2", superficie: 47, propiedadId: "p4", propiedad: propiedades[3] },
];

const campana: Campana = {
  id: "camp1",
  nombre: "2024-2025",
};

// Contratos - datos reales de capturas de APOLO XI
export const contratos: ContratoBase[] = [
  {
    id: "con1",
    codigo: "AAG-2025-08",
    fechaRegistro: new Date("2025-02-18"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 585,
    cultivoId: "c1",
    hibridoId: "h1",
    clienteId: "cl1",
    campanaId: "camp1",
    ratioHembraMacho: "4:1",
    distanciaAislamiento: 200,
    densidad: 65000,
    categoria: "CERTIFICADA",
    asignaciones: [
      {
        id: "as1",
        contratoId: "con1",
        loteId: "l1",
        areaAsignada: 35,
        ratioHembraMacho: "4:1",
        fechaSiembraHembra: new Date("2025-02-18"),
        lote: lotes[0],
      },
    ],
  },
  {
    id: "con2",
    codigo: "AAG-2025-03",
    fechaRegistro: new Date("2025-02-18"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 470,
    cultivoId: "c1",
    hibridoId: "h1",
    clienteId: "cl1",
    campanaId: "camp1",
    ratioHembraMacho: "4:1",
    densidad: 65000,
    asignaciones: [],
  },
  {
    id: "con3",
    codigo: "AAG-2025-02",
    fechaRegistro: new Date("2025-02-17"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 100,
    cultivoId: "c1",
    hibridoId: "h2",
    clienteId: "cl1",
    campanaId: "camp1",
    asignaciones: [],
  },
  {
    id: "con4",
    codigo: "AAG-2024-30",
    fechaRegistro: new Date("2025-02-17"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 210,
    cultivoId: "c1",
    hibridoId: "h1",
    clienteId: "cl1",
    campanaId: "camp1",
    asignaciones: [],
  },
  {
    id: "con5",
    codigo: "AGP-2024-01",
    fechaRegistro: new Date("2025-02-13"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de variedad",
    uso: "GRANO",
    areaContrato: 100,
    cultivoId: "c4",
    hibridoId: "h7",
    clienteId: "cl3",
    campanaId: "camp1",
    asignaciones: [],
  },
  {
    id: "con6",
    codigo: "PROV-09",
    fechaRegistro: new Date("2025-01-28"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 3,
    cultivoId: "c2",
    hibridoId: "h6",
    clienteId: "cl3",
    campanaId: "camp1",
    asignaciones: [],
  },
  {
    id: "con7",
    codigo: "PROV-08",
    fechaRegistro: new Date("2025-01-28"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 3,
    cultivoId: "c2",
    hibridoId: "h6",
    clienteId: "cl3",
    campanaId: "camp1",
    asignaciones: [],
  },
  {
    id: "con8",
    codigo: "PROV-07",
    fechaRegistro: new Date("2025-01-23"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de línea A",
    uso: "PARENTAL",
    areaContrato: 3,
    cultivoId: "c3",
    hibridoId: "h8",
    clienteId: "cl2",
    campanaId: "camp1",
    asignaciones: [],
  },
  {
    id: "con9",
    codigo: "AAG-2024-04",
    fechaRegistro: new Date("2024-12-05"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 100,
    cultivoId: "c2",
    hibridoId: "h5",
    clienteId: "cl1",
    campanaId: "camp1",
    ratioHembraMacho: "6:2",
    distanciaAislamiento: 300,
    densidad: 180000,
    asignaciones: [
      {
        id: "as2",
        contratoId: "con9",
        loteId: "l7",
        areaAsignada: 50,
        ratioHembraMacho: "6:2",
        lote: lotes[6],
      },
    ],
  },
  {
    id: "con10",
    codigo: "PROV-03",
    fechaRegistro: new Date("2024-12-04"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 50,
    cultivoId: "c2",
    hibridoId: "h4",
    clienteId: "cl3",
    campanaId: "camp1",
    ratioHembraMacho: "6:2",
    distanciaAislamiento: 300,
    densidad: 180000,
    asignaciones: [
      {
        id: "as3",
        contratoId: "con10",
        loteId: "l7",
        areaAsignada: 50,
        ratioHembraMacho: "6:2",
        lote: lotes[6],
      },
    ],
  },
  {
    id: "con11",
    codigo: "PROV-01",
    fechaRegistro: new Date("2024-11-24"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de variedad",
    uso: "PARENTAL",
    areaContrato: 3,
    cultivoId: "c2",
    hibridoId: "h5",
    clienteId: "cl2",
    campanaId: "camp1",
    asignaciones: [
      {
        id: "as4",
        contratoId: "con11",
        loteId: "l6",
        areaAsignada: 3,
        lote: lotes[5],
      },
    ],
  },
  {
    id: "con12",
    codigo: "AAG-2024-20",
    fechaRegistro: new Date("2024-10-29"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 210,
    cultivoId: "c2",
    hibridoId: "h3",
    clienteId: "cl1",
    campanaId: "camp1",
    asignaciones: [
      {
        id: "as5",
        contratoId: "con12",
        loteId: "l8",
        areaAsignada: 50,
        lote: lotes[7],
      },
    ],
  },
  {
    id: "con13",
    codigo: "AAG-2024-19",
    fechaRegistro: new Date("2024-11-07"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 200,
    cultivoId: "c2",
    hibridoId: "h5",
    clienteId: "cl1",
    campanaId: "camp1",
    asignaciones: [
      {
        id: "as6",
        contratoId: "con13",
        loteId: "l9",
        areaAsignada: 50,
        lote: lotes[8],
      },
    ],
  },
  {
    id: "con14",
    codigo: "AAG-2024-10",
    fechaRegistro: new Date("2024-10-10"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 225,
    cultivoId: "c1",
    hibridoId: "h1",
    clienteId: "cl1",
    campanaId: "camp1",
    ratioHembraMacho: "4:1",
    asignaciones: [
      {
        id: "as7",
        contratoId: "con14",
        loteId: "l2",
        areaAsignada: 50,
        lote: lotes[1],
      },
    ],
  },
  {
    id: "con15",
    codigo: "AAG-2024-09",
    fechaRegistro: new Date("2024-10-10"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 90,
    cultivoId: "c1",
    hibridoId: "h2",
    clienteId: "cl1",
    campanaId: "camp1",
    asignaciones: [
      {
        id: "as8",
        contratoId: "con15",
        loteId: "l3",
        areaAsignada: 50,
        lote: lotes[2],
      },
    ],
  },
  {
    id: "con16",
    codigo: "PROV-05",
    fechaRegistro: new Date("2024-09-23"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 100,
    cultivoId: "c2",
    hibridoId: "h5",
    clienteId: "cl2",
    campanaId: "camp1",
    asignaciones: [],
  },
  {
    id: "con17",
    codigo: "AAG-2024-03",
    fechaRegistro: new Date("2024-09-21"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 100,
    cultivoId: "c2",
    hibridoId: "h5",
    clienteId: "cl1",
    campanaId: "camp1",
    asignaciones: [],
  },
  {
    id: "con18",
    codigo: "AGP-2024-04",
    fechaRegistro: new Date("2024-08-12"),
    estado: "COMPLETA",
    tipoTrabajo: "Producción de híbrido",
    uso: "SEMILLA_H",
    areaContrato: 75,
    cultivoId: "c2",
    hibridoId: "h5",
    clienteId: "cl2",
    campanaId: "camp1",
    asignaciones: [
      {
        id: "as9",
        contratoId: "con18",
        loteId: "l10",
        areaAsignada: 50,
        lote: lotes[9],
      },
    ],
  },
];

function enriquecerContrato(c: any): Contrato {
  return {
    ...c,
    cultivo: cultivos.find((cu) => cu.id === c.cultivoId) || cultivos[0],
    hibrido: hibridos.find((h) => h.id === c.hibridoId) || hibridos[0],
    cliente: clientes.find((cl) => cl.id === c.clienteId) || clientes[0],
    campana: c.campanaId === campana.id ? campana : undefined,
  };
}

export function getContratos(): Contrato[] {
  return contratos
    .map(enriquecerContrato)
    .sort((a, b) => b.fechaRegistro.getTime() - a.fechaRegistro.getTime());
}

export function getContrato(id: string): Contrato | undefined {
  const c = contratos.find((c) => c.id === id);
  return c ? enriquecerContrato(c) : undefined;
}

export function getCultivos(): Cultivo[] {
  return cultivos;
}

export function getClientes(): Cliente[] {
  return clientes;
}

export function getHibridos(): Hibrido[] {
  return hibridos;
}

export function getCampanas(): Campana[] {
  return [campana];
}

export function getLotes(): (Lote & { propiedad: Propiedad })[] {
  return lotes;
}
