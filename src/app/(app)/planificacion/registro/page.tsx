import { Topbar } from "@/components/topbar";
import { RegistroClient } from "./registro-client";
import {
  getContratos,
  getCatalogos,
  getLotesDisponibles,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function RegistroPage() {
  const [contratos, catalogos, lotes] = await Promise.all([
    getContratos(),
    getCatalogos(),
    getLotesDisponibles(),
  ]);

  return (
    <>
      <Topbar
        crumbs={[
          { label: "Menú", href: "/" },
          { label: "Planificación", href: "/planificacion" },
          { label: "Registro" },
        ]}
      />
      <RegistroClient contratos={contratos} catalogos={catalogos} lotes={lotes} />
    </>
  );
}
