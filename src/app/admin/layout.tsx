import type { Metadata } from "next";
import { ValidacionEnEspanol } from "@/components/shared/validacion-en-espanol";

export const metadata: Metadata = {
  title: { default: "Panel", template: "%s · Panel CATSA" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <ValidacionEnEspanol />
      {children}
    </>
  );
}
