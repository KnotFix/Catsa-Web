import type { Metadata } from "next";
import { CLAVE_BARRA } from "@/components/layout/panel/barra-mini";
import { ValidacionEnEspanol } from "@/components/shared/validacion-en-espanol";

export const metadata: Metadata = {
  title: { default: "Panel", template: "%s · Panel CATSA" },
  robots: { index: false, follow: false },
};

// Antes de pintar: si la persona dejó la barra lateral minimizada, la página ya
// sale así y no se encoge a la vista. Va aquí y no en (panel) para que se
// ejecute una sola vez, al abrir el panel o el login.
const recordarBarra = `try{if(localStorage.getItem("${CLAVE_BARRA}")==="mini")document.documentElement.dataset.barra="mini"}catch{}`;

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: recordarBarra }} />
      <ValidacionEnEspanol />
      {children}
    </>
  );
}
