import "server-only";
import {
  getContratos as getMockContratos,
  getContrato as getMockContrato,
  getCultivos,
  getClientes,
  getHibridos,
  getCampanas as getMockCampanas,
  getLotes,
} from "./mock-data";

export async function getContratos() {
  return getMockContratos();
}

export type ContratoConRelaciones = Awaited<
  ReturnType<typeof getContratos>
>[number];

export async function getContrato(id: string) {
  return getMockContrato(id);
}

export async function getCatalogos() {
  return {
    cultivos: getCultivos(),
    clientes: getClientes(),
    hibridos: getHibridos(),
    campanas: getMockCampanas(),
  };
}

export async function getLotesDisponibles() {
  return getLotes();
}

export async function getCampanas() {
  return getMockCampanas();
}

export async function getResumenCampana() {
  return getMockContratos();
}
