"use client";

import { useRef, useState, useTransition } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { avisarFallo } from "@/components/shared/avisar-fallo";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { crearEnlaceClave } from "../actions";
import type { UsuarioPanel } from "../types";

/**
 * Enlace de un solo uso para que la persona cree su contraseña, cuando el correo
 * no le llega. Crear y copiar son dos clics: el navegador solo deja copiar justo
 * después de uno, y la respuesta del servidor puede tardar más que eso.
 */
export function EnlaceClave({ usuario }: { usuario: UsuarioPanel }) {
  const [abierto, setAbierto] = useState(false);
  const [enlace, setEnlace] = useState<string>();
  const [copiado, setCopiado] = useState(false);
  const [ocupado, iniciar] = useTransition();
  const campo = useRef<HTMLInputElement>(null);

  function alCambiar(abrir: boolean) {
    setAbierto(abrir);
    // Al abrir de nuevo se empieza de cero: el enlace no se queda en pantalla.
    if (abrir) {
      setEnlace(undefined);
      setCopiado(false);
    }
  }

  function crear() {
    iniciar(async () => {
      const resultado = await crearEnlaceClave(usuario.id);
      if (!resultado.ok) return void avisarFallo(resultado);
      setEnlace(resultado.datos.enlace);
    });
  }

  async function copiar() {
    if (!enlace) return;
    try {
      await navigator.clipboard.writeText(enlace);
      setCopiado(true);
    } catch {
      campo.current?.select();
      toast.error("El navegador no dejó copiar. El enlace quedó seleccionado: cópielo con Ctrl + C.");
    }
  }

  return (
    <Dialog open={abierto} onOpenChange={alCambiar}>
      <DialogTrigger asChild>
        <Button variant="outline">Enlace para crear contraseña</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="leading-snug">
            {enlace ? "Enlace listo" : `¿Crear un enlace para ${usuario.nombre}?`}
          </DialogTitle>
          <DialogDescription>
            {enlace
              ? `Envíelo solo a ${usuario.nombre}: quien lo abra puede crear la contraseña de esta cuenta. Sirve una vez y vence en 3 días.`
              : "Con él la persona crea su contraseña sin esperar un correo. Si ya tiene una, le sigue sirviendo hasta que use el enlace."}
          </DialogDescription>
        </DialogHeader>
        {enlace && (
          <Input
            ref={campo}
            readOnly
            value={enlace}
            aria-label="Enlace para crear contraseña"
            onFocus={(e) => e.target.select()}
          />
        )}
        <p className="sr-only" aria-live="polite">
          {copiado ? "Enlace copiado" : ""}
        </p>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">{enlace ? "Cerrar" : "Cancelar"}</Button>
          </DialogClose>
          {enlace ? (
            <Button onClick={copiar}>
              {copiado ? <Check aria-hidden /> : <Copy aria-hidden />}
              {copiado ? "Copiado" : "Copiar enlace"}
            </Button>
          ) : (
            <Button onClick={crear} disabled={ocupado}>
              {ocupado ? "Creando…" : "Crear enlace"}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
