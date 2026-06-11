import {
  ClipboardList,
  Sprout,
  Sun,
  Wheat,
  Wind,
  Factory,
  FlaskConical,
  SprayCan,
  type LucideIcon,
} from "lucide-react";

export type Modulo = {
  slug: string;
  nombre: string;
  descripcion: string;
  icon: LucideIcon;
  activo: boolean; // true = funcional, false = navegable (próximamente)
};

export const modulos: Modulo[] = [
  {
    slug: "planificacion",
    nombre: "Planificación",
    descripcion: "Contratos, híbridos y asignación de propiedades",
    icon: ClipboardList,
    activo: true,
  },
  {
    slug: "siembras",
    nombre: "Siembras",
    descripcion: "Registro de siembra, ratio H:M y emergencia",
    icon: Sprout,
    activo: false,
  },
  {
    slug: "cosecha",
    nombre: "Cosecha",
    descripcion: "Rendimiento de campo y humedad por lote",
    icon: Wheat,
    activo: false,
  },
  {
    slug: "secado",
    nombre: "Secado",
    descripcion: "Humedad inicial/final, temperatura y merma",
    icon: Sun,
    activo: false,
  },
  {
    slug: "beneficiamiento",
    nombre: "Beneficiamiento",
    descripcion: "Limpieza, clasificación y tratamiento (UBS)",
    icon: Factory,
    activo: false,
  },
  {
    slug: "las",
    nombre: "LAS",
    descripcion: "Laboratorio de Análisis de Semillas",
    icon: FlaskConical,
    activo: false,
  },
  {
    slug: "fumigaciones",
    nombre: "Fumigaciones UBS",
    descripcion: "Control de plagas en almacén y carencia",
    icon: SprayCan,
    activo: false,
  },
];

export function getModulo(slug: string) {
  return modulos.find((m) => m.slug === slug);
}
