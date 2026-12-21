import type { LucideIcon } from "lucide-react";
import type { Traductor } from "@/config/idioma";
import { Bus, HeartHandshake, Stethoscope, UtensilsCrossed } from "lucide-react";

/** Los que publica Recursos Humanos en catsa.net (Nuestro Departamento). */
export const beneficios = (t: Traductor): { titulo: string; texto: string; icono: LucideIcon }[] => [
  {
    titulo: t("Transporte", "Transport"),
    texto: t("Servicio de transporte para nuestros colaboradores.", "Transport service for our employees."),
    icono: Bus,
  },
  {
    titulo: t("Comedor subvencionado", "Subsidized cafeteria"),
    texto: t("Alimentación a precio subvencionado en la empresa.", "Subsidized meals on site."),
    icono: UtensilsCrossed,
  },
  {
    titulo: t("Médico de empresa", "Company doctor"),
    texto: t("Atención médica en las instalaciones de CATSA.", "Medical care at CATSA's facilities."),
    icono: Stethoscope,
  },
  {
    titulo: "ASECATSA",
    texto: t("Nuestra Asociación Solidarista de colaboradores.", "Our employees' solidarity association."),
    icono: HeartHandshake,
  },
];
