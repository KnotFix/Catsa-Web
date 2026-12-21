"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { avisarFallo, cerrarAvisoDeSesion } from "@/components/shared/avisar-fallo";
import { AvisoAlSalir } from "@/components/shared/aviso-al-salir";
import { AvisoConflicto } from "@/components/shared/aviso-conflicto";
import { Campo, conError } from "@/components/shared/campo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { Idioma } from "@/config/idioma";
import { SelectorMedio } from "@/features/medios/components/selector-medio";
import type { Medio } from "@/features/medios/types";
import { guardarEspacio } from "../actions";
import type { CampoEspacio, EspacioPanel } from "../types";

type Valor = string | Medio | null;

/**
 * Formulario de un espacio editable, armado con los campos que declara Django.
 * Si nunca se editó, arranca con el texto del diseño que hoy se ve en el sitio.
 *
 * Los textos van en dos pestañas, Español e Inglés, y se guardan juntos. Las
 * imágenes están solo en Español: son las mismas en los dos idiomas. Los
 * espacios de páginas que no existen en inglés (noticias, puestos) llegan sin
 * `ingles` y no llevan pestañas.
 */
export function FormularioEspacio({
  espacio,
  porDefecto,
  ingles,
  imagenes,
  puedeSubir,
}: {
  espacio: EspacioPanel;
  porDefecto: Record<string, unknown>;
  /** La traducción del diseño. Sin ella, el espacio se edita solo en español. */
  ingles?: Record<string, unknown>;
  /** Medios de los campos de imagen, por clave del campo. */
  imagenes: Record<string, Medio>;
  puedeSubir: boolean;
}) {
  const deTexto = espacio.campos.filter((c) => c.tipo !== "imagen");
  const [valores, setValores] = useState<Record<string, Valor>>(() =>
    Object.fromEntries(
      espacio.campos.map((c) => [
        c.clave,
        c.tipo === "imagen"
          ? (imagenes[c.clave] ?? null)
          : String((espacio.datos ?? porDefecto)[c.clave] ?? ""),
      ]),
    ),
  );
  const [enIngles, setEnIngles] = useState<Record<string, string>>(() =>
    Object.fromEntries(deTexto.map((c) => [c.clave, String((espacio.datos_en ?? ingles)?.[c.clave] ?? "")])),
  );
  const [pestana, setPestana] = useState<Idioma>("es");
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [sucio, setSucio] = useState<Record<Idioma, boolean>>({ es: false, en: false });
  const [ocupado, iniciar] = useTransition();
  // La versión sobre la que se edita. Si otra persona guarda mientras tanto, Django no sobrescribe (409).
  const [marca, setMarca] = useState(espacio.actualizado_en);
  const [conflicto, setConflicto] = useState<string | null>(null);
  const haySinGuardar = sucio.es || sucio.en;

  const cambiar = (clave: string, v: Valor) => {
    setValores((actual) => ({ ...actual, [clave]: v }));
    setSucio((s) => ({ ...s, es: true }));
  };
  const cambiarIngles = (clave: string, v: string) => {
    setEnIngles((actual) => ({ ...actual, [clave]: v }));
    setSucio((s) => ({ ...s, en: true }));
  };

  function guardar(reemplazar = false) {
    const datos = Object.fromEntries(
      Object.entries(valores).map(([clave, v]) => [clave, v !== null && typeof v === "object" ? v.id : v]),
    );
    iniciar(async () => {
      // El inglés solo se manda si se tocó: si no, sigue con la traducción del diseño.
      const resultado = await guardarEspacio(
        espacio.clave,
        datos,
        sucio.en ? enIngles : undefined,
        reemplazar ? undefined : marca,
      );
      if (!resultado.ok) {
        if (resultado.motivo === "conflicto") return void setConflicto(resultado.error);
        const campos = resultado.campos ?? {};
        setErrores(campos);
        // Que el campo con el error quede a la vista, aunque esté en la otra pestaña.
        const claves = Object.keys(campos);
        if (claves.length > 0) setPestana(claves.every((c) => c.endsWith("_en")) ? "en" : "es");
        return void avisarFallo(resultado);
      }
      setMarca(resultado.datos.actualizado_en);
      cerrarAvisoDeSesion();
      setConflicto(null);
      setErrores({});
      setSucio({ es: false, en: false });
      toast.success("Guardado. El sitio ya muestra el cambio.", {
        description:
          ingles && sucio.es && !sucio.en
            ? "Cambió solo el español. Revise si la versión en inglés también necesita el cambio."
            : undefined,
      });
    });
  }

  const camposEnEspanol = espacio.campos.map((campo) => {
    if (campo.tipo !== "imagen") {
      return (
        <CampoTexto
          key={campo.clave}
          campo={campo}
          id={`campo-${campo.clave}`}
          valor={String(valores[campo.clave] ?? "")}
          error={errores[campo.clave]}
          onCambio={(v) => cambiar(campo.clave, v)}
        />
      );
    }
    const id = `campo-${campo.clave}`;
    const error = errores[campo.clave];
    return (
      <Campo
        key={campo.clave}
        id={id}
        etiqueta={campo.etiqueta}
        ayuda={campo.ayuda || undefined}
        error={error}
      >
        <SelectorMedio
          id={id}
          tipo="imagen"
          valor={valores[campo.clave] as Medio | null}
          onCambio={(v) => cambiar(campo.clave, v)}
          puedeSubir={puedeSubir}
          invalido={Boolean(error)}
        />
      </Campo>
    );
  });

  return (
    <form
      className="grid max-w-2xl gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        guardar();
      }}
    >
      <AvisoAlSalir activo={haySinGuardar} />
      {conflicto && (
        <AvisoConflicto mensaje={conflicto} ocupado={ocupado} onReemplazar={() => guardar(true)} />
      )}
      {ingles ? (
        <Tabs value={pestana} onValueChange={(v) => setPestana(v as Idioma)} className="gap-6">
          <TabsList aria-label="Idioma del texto">
            <TabsTrigger value="es" className="px-4">
              Español
            </TabsTrigger>
            <TabsTrigger value="en" className="px-4">
              Inglés
            </TabsTrigger>
          </TabsList>
          <TabsContent value="es" className="grid gap-6">
            {camposEnEspanol}
          </TabsContent>
          <TabsContent value="en" className="grid gap-6">
            <p className="text-sm text-catsa-muted">
              Lo que se ve en la versión en inglés del sitio.
              {deTexto.length < espacio.campos.length && " La imagen es la misma que en español."}
            </p>
            {deTexto.map((campo) => (
              <CampoTexto
                key={campo.clave}
                campo={campo}
                id={`campo-${campo.clave}-en`}
                lang="en"
                valor={enIngles[campo.clave]}
                error={errores[`${campo.clave}_en`]}
                onCambio={(v) => cambiarIngles(campo.clave, v)}
              />
            ))}
          </TabsContent>
        </Tabs>
      ) : (
        camposEnEspanol
      )}
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={ocupado || !haySinGuardar}>
          {ocupado ? "Guardando…" : "Guardar y publicar"}
        </Button>
        {!(pestana === "en" ? espacio.datos_en : espacio.datos) && !haySinGuardar && (
          <span className="text-sm text-catsa-muted">
            {pestana === "en"
              ? "Muestra la traducción del diseño original."
              : "Muestra el texto del diseño original."}
          </span>
        )}
      </div>
    </form>
  );
}

function CampoTexto({
  campo,
  id,
  valor,
  error,
  lang,
  onCambio,
}: {
  campo: CampoEspacio;
  id: string;
  valor: string;
  error?: string;
  /** Para que el corrector del navegador revise en el idioma del texto. */
  lang?: string;
  onCambio: (valor: string) => void;
}) {
  const Control = campo.tipo === "parrafo" ? Textarea : Input;
  return (
    <Campo
      id={id}
      etiqueta={campo.etiqueta}
      ayuda={campo.ayuda || undefined}
      error={error}
      largo={valor.length}
      maximo={campo.maximo ?? undefined}
    >
      <Control
        id={id}
        lang={lang}
        value={valor}
        maxLength={campo.maximo ?? undefined}
        required={campo.requerido}
        {...(campo.tipo === "parrafo" && { rows: 4 })}
        onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onCambio(e.target.value)}
        {...conError(id, error)}
      />
    </Campo>
  );
}
