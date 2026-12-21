"use client";

import { useCallback, useEffect, useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { avisarFallo } from "@/components/shared/avisar-fallo";
import { AvisoAlSalir } from "@/components/shared/aviso-al-salir";
import { Etiqueta } from "@/components/shared/etiqueta";
import { Confirmar } from "@/components/shared/confirmar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Resultado } from "@/lib/api/resultado";
import type { Color } from "@/lib/api/tipos";

const COLORES: Record<Color, string> = { verde: "Verde", cafe: "Café", ambar: "Ámbar", neutro: "Neutro" };

export type EtiquetaEditable = {
  id: number;
  nombre: string;
  color?: Color;
  orden?: number;
  visible?: boolean;
};
type Cambios = Omit<EtiquetaEditable, "id">;

/**
 * Lista editable de categorías de noticias o áreas de puestos: nombre, color de
 * la paleta, orden y (en categorías) si se muestra como filtro en el sitio.
 */
export function GestorEtiquetas({
  items,
  conVisible,
  nombreSingular,
  guardar,
  eliminar,
}: {
  items: EtiquetaEditable[];
  conVisible?: boolean;
  nombreSingular: string;
  guardar: (id: number | null, datos: Cambios) => Promise<Resultado<unknown>>;
  eliminar: (id: number) => Promise<Resultado>;
}) {
  // Filas con cambios sin guardar: mientras haya alguna, salir de la página pide confirmar.
  const [sucias, setSucias] = useState<ReadonlySet<string>>(new Set());
  const marcar = useCallback((fila: string, sucia: boolean) => {
    setSucias((actuales) => {
      if (actuales.has(fila) === sucia) return actuales;
      const nuevas = new Set(actuales);
      if (sucia) nuevas.add(fila);
      else nuevas.delete(fila);
      return nuevas;
    });
  }, []);

  return (
    <div className="grid max-w-3xl gap-3">
      <AvisoAlSalir activo={sucias.size > 0} />
      {/* Títulos de las columnas; en el celular cada campo se apila y su nombre va en el aria-label. */}
      <div
        className="hidden gap-3 px-3 text-xs font-semibold text-catsa-muted tablet:grid tablet:grid-cols-[1fr_9rem_5rem_5.5rem_7rem]"
        aria-hidden
      >
        <span>Nombre</span>
        <span>Color</span>
        <span>Orden</span>
      </div>
      {items.map((item) => (
        <Fila
          key={item.id}
          item={item}
          conVisible={conVisible}
          guardar={guardar}
          eliminar={eliminar}
          marcar={marcar}
        />
      ))}
      <Fila
        key={`nueva-${items.length}`}
        item={{ id: 0, nombre: "", color: "verde", orden: items.length, visible: true }}
        nueva
        nombreSingular={nombreSingular}
        conVisible={conVisible}
        guardar={guardar}
        marcar={marcar}
      />
    </div>
  );
}

function Fila({
  item,
  nueva,
  nombreSingular,
  conVisible,
  guardar,
  eliminar,
  marcar,
}: {
  item: EtiquetaEditable;
  nueva?: boolean;
  nombreSingular?: string;
  conVisible?: boolean;
  guardar: (id: number | null, datos: Cambios) => Promise<Resultado<unknown>>;
  eliminar?: (id: number) => Promise<Resultado>;
  marcar: (fila: string, sucia: boolean) => void;
}) {
  const [datos, setDatos] = useState<Cambios>(item);
  const [error, setError] = useState<string>();
  const [ocupado, iniciar] = useTransition();
  const cambiado = (["nombre", "color", "orden", "visible"] as const).some((c) => datos[c] !== item[c]);
  const prefijo = nueva ? "nueva" : `item-${item.id}`;
  // Una fila nueva cuenta como cambio solo cuando ya tiene nombre.
  const sucia = nueva ? datos.nombre.trim() !== "" : cambiado;

  useEffect(() => {
    marcar(prefijo, sucia);
    return () => marcar(prefijo, false);
  }, [marcar, prefijo, sucia]);

  function enviar() {
    iniciar(async () => {
      const { nombre, color, orden, visible } = datos;
      const resultado = await guardar(nueva ? null : item.id, {
        nombre,
        color,
        orden,
        ...(conVisible && { visible }),
      });
      if (!resultado.ok) return setError(resultado.campos?.nombre ?? resultado.error);
      setError(undefined);
      toast.success(nueva ? `${nombreSingular} creada` : "Cambios guardados");
    });
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        enviar();
      }}
      className="grid items-center gap-3 rounded-xl border bg-card p-3 tablet:grid-cols-[1fr_9rem_5rem_5.5rem_7rem]"
      aria-label={nueva ? `Nueva ${nombreSingular?.toLowerCase()}` : item.nombre}
    >
      <div className="grid gap-1">
        <Input
          aria-label="Nombre"
          placeholder={nueva ? `Nueva ${nombreSingular?.toLowerCase()}` : undefined}
          value={datos.nombre}
          maxLength={40}
          required
          onChange={(e) => setDatos({ ...datos, nombre: e.target.value })}
          aria-invalid={Boolean(error) || undefined}
        />
        {error && <p className="text-sm text-catsa-danger">{error}</p>}
      </div>
      {/* En el celular no hay títulos de columna: cada campo lleva el suyo a la vista. */}
      <div className="grid gap-1">
        <span aria-hidden className="text-xs font-semibold text-catsa-muted tablet:hidden">
          Color
        </span>
        <Select value={datos.color} onValueChange={(color) => setDatos({ ...datos, color: color as Color })}>
          <SelectTrigger aria-label="Color" className="w-full">
            {/* El valor va explícito: Radix lo pinta solo después de abrir la lista una vez. */}
            <SelectValue>
              {datos.color && <Etiqueta color={datos.color}>{COLORES[datos.color]}</Etiqueta>}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(COLORES) as Color[]).map((c) => (
              <SelectItem key={c} value={c}>
                <Etiqueta color={c}>{COLORES[c]}</Etiqueta>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-1">
        <span aria-hidden className="text-xs font-semibold text-catsa-muted tablet:hidden">
          Orden
        </span>
        <Input
          aria-label="Orden"
          type="number"
          min={0}
          value={datos.orden ?? 0}
          onChange={(e) => setDatos({ ...datos, orden: Number(e.target.value) })}
        />
      </div>
      {conVisible ? (
        <label
          htmlFor={`${prefijo}-visible`}
          className="flex min-h-11 items-center gap-2 text-sm movil:min-h-6"
        >
          <Checkbox
            id={`${prefijo}-visible`}
            checked={datos.visible}
            onCheckedChange={(v) => setDatos({ ...datos, visible: v === true })}
          />
          Visible
        </label>
      ) : (
        <span />
      )}
      <div className="flex gap-1">
        <Button
          type="submit"
          size="sm"
          variant={nueva ? "default" : "outline"}
          disabled={ocupado || (!nueva && !cambiado)}
        >
          {nueva ? "Agregar" : "Guardar"}
        </Button>
        {eliminar && (
          <Confirmar
            pregunta={`¿Eliminar «${item.nombre}»?`}
            detalle="Deja de aparecer en el panel y en el sitio. Si todavía tiene elementos asignados, no se elimina: primero cámbielos de grupo."
            confirmar="Eliminar"
            peligro
            onConfirmar={() =>
              iniciar(async () => {
                const resultado = await eliminar(item.id);
                if (!resultado.ok) avisarFallo(resultado);
              })
            }
          >
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label={`Eliminar ${item.nombre}`}
              disabled={ocupado}
            >
              <Trash2 />
            </Button>
          </Confirmar>
        )}
      </div>
    </form>
  );
}
