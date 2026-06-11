import type {
  Contrato,
  Cultivo,
  Cliente,
  Hibrido,
  Campana,
  Lote,
} from "./mock-data";

export type ContratoFull = Contrato;
export type CatalogoCultivo = Cultivo;
export type CatalogoCliente = Cliente;
export type CatalogoHibrido = Hibrido;
export type CatalogoCampana = Campana;
export type LoteConPropiedad = Lote & { propiedad: any };

export type Catalogos = {
  cultivos: Cultivo[];
  clientes: Cliente[];
  hibridos: Hibrido[];
  campanas: Campana[];
};
