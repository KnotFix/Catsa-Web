import { Titular } from "@/components/sitio/titular";

const PASOS = [
  {
    titulo: "Revise el puesto",
    texto: "Lea la descripción, los requisitos y lo que ofrecemos, y confirme la fecha de cierre.",
  },
  {
    titulo: "Envíe su currículum",
    texto: "Al correo que indica cada puesto, con el nombre del puesto en el asunto.",
  },
  {
    titulo: "Recursos Humanos le contacta",
    texto: "Si su perfil se ajusta al puesto, le escribimos para coordinar los siguientes pasos.",
  },
];

/**
 * Cómo postularse, en tres pasos numerados unidos por una línea (en escritorio).
 * El texto del tercer paso falta confirmarlo con Recursos Humanos de CATSA.
 */
export function PasosPostulacion() {
  return (
    <section aria-label="Cómo postularse" className="py-20 tablet:py-24">
      <div className="wrap">
        <div data-reveal>
          <p className="lead-lab">Cómo postularse</p>
          <Titular
            texto="Tres pasos para postularse"
            className="text-[clamp(26px,3.2vw,36px)] font-semibold text-catsa-green"
          />
        </div>
        <ol className="relative mt-10 grid gap-8 tablet:grid-cols-3 tablet:gap-10">
          {/* La línea que une los números pasa por el centro de los círculos. */}
          <span
            className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-catsa-line tablet:block"
            aria-hidden
          />
          {PASOS.map((paso, i) => (
            <li
              key={paso.titulo}
              className="relative flex gap-5 tablet:flex-col tablet:items-center tablet:text-center"
              data-reveal
            >
              <span className="relative flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-catsa-green bg-catsa-paper font-heading text-xl font-bold text-catsa-green shadow-[0_0_0_8px_var(--catsa-paper)]">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-catsa-ink tablet:mt-5">{paso.titulo}</h3>
                <p className="mt-1.5 max-w-[34ch] text-[1.0625rem] leading-relaxed text-catsa-muted">
                  {paso.texto}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
