import type { LucideIcon } from "lucide-react";
import { Bus, HeartHandshake, Stethoscope, UtensilsCrossed } from "lucide-react";

/** Los que publica Recursos Humanos en catsa.net (Nuestro Departamento). */
export const BENEFICIOS: { titulo: string; texto: string; icono: LucideIcon }[] = [
  { titulo: "Transporte", texto: "Servicio de transporte para nuestros colaboradores.", icono: Bus },
  {
    titulo: "Comedor subvencionado",
    texto: "Alimentación a precio subvencionado en la empresa.",
    icono: UtensilsCrossed,
  },
  {
    titulo: "Médico de empresa",
    texto: "Atención médica en las instalaciones de CATSA.",
    icono: Stethoscope,
  },
  { titulo: "ASECATSA", texto: "Nuestra Asociación Solidarista de colaboradores.", icono: HeartHandshake },
];
