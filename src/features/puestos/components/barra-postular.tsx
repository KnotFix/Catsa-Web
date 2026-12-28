"use client";

import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * En el celular, la ficha con el botón queda debajo de todo el texto. Esta
 * barra lo deja a mano mientras se lee, y se esconde cuando la ficha
 * (#postular) o el cierre de la página están a la vista, para no repetirlo ni
 * tapar los botones del cierre. Desde tablet no aparece: la ficha acompaña el scroll.
 */
export function BarraPostular({ titulo, href }: { titulo: string; href: string }) {
  const [oculta, setOculta] = useState(false);

  useEffect(() => {
    const vigilados = [document.getElementById("postular"), document.querySelector(".cta-final")].filter(
      (el): el is HTMLElement => el !== null,
    );
    const visibles = new Set<Element>();
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
      setOculta(visibles.size > 0);
    });
    vigilados.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-3 z-40 flex items-center gap-3 rounded-2xl bg-catsa-green-d p-2.5 pl-4 shadow-xl shadow-catsa-foot/30 transition-[translate,opacity] duration-300 ease-catsa motion-reduce:transition-none tablet:hidden",
        oculta && "pointer-events-none translate-y-[140%] opacity-0",
      )}
      inert={oculta}
    >
      <p className="min-w-0 flex-1 truncate text-sm font-semibold text-catsa-cream">{titulo}</p>
      <a
        href={href}
        data-postular
        className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-catsa-sprout px-4 py-2.5 text-sm font-bold text-catsa-green-d"
      >
        <Mail className="size-4" aria-hidden />
        Postularme
      </a>
    </div>
  );
}
