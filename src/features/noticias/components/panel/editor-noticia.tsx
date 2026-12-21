"use client";

import { useCallback, useEffect, useId, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { ArrowLeft, Eye } from "lucide-react";
import { toast } from "sonner";
import { avisarFallo, cerrarAvisoDeSesion } from "@/components/shared/avisar-fallo";
import { AvisoAlSalir } from "@/components/shared/aviso-al-salir";
import { AvisoConflicto } from "@/components/shared/aviso-conflicto";
import { Campo, conError } from "@/components/shared/campo";
import { Confirmar } from "@/components/shared/confirmar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { SelectorMedio } from "@/features/medios/components/selector-medio";
import type { Medio } from "@/features/medios/types";
import { archivarNoticia, eliminarNoticia, guardarNoticia, publicarNoticia } from "../../actions";
import {
  estadosNoticia,
  type BloqueEntrada,
  type CategoriaPanel,
  type NoticiaDetallePanel,
  type NoticiaEntrada,
} from "../../types";
import { EditorBloques, incompleto, type BloqueEnEdicion } from "./editor-bloques";

const SIN_CATEGORIA = "ninguna";
const ESPERA_AUTOGUARDADO = 3000;

/**
 * Lo que se manda a Django. Un bloque a medio llenar (texto vacío, imagen sin
 * elegir) se queda en el editor pero el autoguardado no lo manda: así no falla
 * mientras se escribe. Al guardar a mano o publicar, `incompleto()` lo detiene
 * y lo marca, para que no se pierda sin aviso.
 */
function aEntrada(bloque: BloqueEnEdicion): BloqueEntrada[] {
  const { clave, ...b } = bloque;
  switch (b.tipo) {
    case "texto":
      return incompleto(bloque) ? [] : [b];
    case "cita":
      return b.texto.trim() ? [b] : [];
    case "cifras": {
      const items = b.items.filter((c) => c.valor.trim() && c.etiqueta.trim());
      return items.length ? [{ ...b, items }] : [];
    }
    case "imagen":
      return b.medio ? [{ tipo: "imagen", medio: b.medio.id, pie: b.pie }] : [];
  }
}

/**
 * Editor de una noticia. Un borrador se guarda solo mientras se escribe; una
 * publicada no, porque cada guardado cambia el sitio: ahí se guarda a mano.
 */
export function EditorNoticia({
  noticia: inicial,
  categorias,
  imagenes,
  puedeSubir,
}: {
  noticia: NoticiaDetallePanel;
  categorias: CategoriaPanel[];
  /** Medios de los bloques de imagen, por id, para mostrarlos. */
  imagenes: Record<number, Medio>;
  puedeSubir: boolean;
}) {
  const id = useId();
  const [noticia, setNoticia] = useState(inicial);
  const [titulo, setTitulo] = useState(inicial.titulo);
  const [resumen, setResumen] = useState(inicial.resumen);
  const [autor, setAutor] = useState(inicial.autor);
  const [categoria, setCategoria] = useState<number | null>(inicial.categoria?.id ?? null);
  const [portada, setPortada] = useState<Medio | null>(inicial.portada);
  const [bloques, setBloques] = useState<BloqueEnEdicion[]>(() =>
    // Clave fija y no aleatoria: este estado se calcula en el servidor y otra vez
    // en el navegador, y los id de los campos salen de ella (si no, no calzan al
    // hidratar). Los bloques que se agregan después sí usan randomUUID.
    inicial.bloques.map((b, i) =>
      b.tipo === "imagen"
        ? { ...b, clave: `inicial-${i}`, medio: imagenes[b.medio] ?? null }
        : { ...b, clave: `inicial-${i}` },
    ),
  );
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [sucio, setSucio] = useState(false);
  // El último guardado no llegó: se dice y se ofrece reintentar, también en el automático.
  const [fallo, setFallo] = useState(false);
  const [guardadoEn, setGuardadoEn] = useState<Date | null>(null);
  const [ocupado, iniciar] = useTransition();
  const version = useRef(0);
  // La versión de Django sobre la que se edita. Si otra persona guarda después,
  // Django no sobrescribe (409) y aquí se avisa.
  const marca = useRef(inicial.actualizado_en);
  const [conflicto, setConflicto] = useState<string | null>(null);
  // Los guardados van uno detrás de otro: cada uno manda la versión que dejó el anterior.
  const cola = useRef<Promise<unknown>>(Promise.resolve());
  // Tras intentar publicar con bloques a medio llenar, se marcan en rojo.
  const [revisarBloques, setRevisarBloques] = useState(false);

  const esBorrador = noticia.estado === "borrador";

  function marcar<T>(set: (valor: T) => void) {
    return (valor: T) => {
      set(valor);
      version.current += 1;
      setSucio(true);
      setFallo(false);
    };
  }

  const datos = useCallback(
    (): NoticiaEntrada => ({
      titulo,
      resumen,
      autor,
      categoria,
      portada: portada?.id ?? null,
      bloques: bloques.flatMap(aEntrada),
    }),
    [titulo, resumen, autor, categoria, portada, bloques],
  );

  const guardarAhora = useCallback(
    async (avisos: "todos" | "errores" | "ninguno", reemplazar: boolean) => {
      const enviada = version.current;
      const entrada = { ...datos(), ...(!reemplazar && { editado_desde: marca.current }) };
      const resultado = await guardarNoticia(noticia.id, entrada).catch((error: unknown) => {
        unstable_rethrow(error);
        return { ok: false as const, error: "No hay conexión. Revise su internet e intente de nuevo." };
      });
      if (!resultado.ok) {
        setErrores("campos" in resultado ? (resultado.campos ?? {}) : {});
        // Si mientras tanto siguió escribiendo, otro guardado viene en camino.
        if (version.current === enviada) setFallo(true);
        if ("motivo" in resultado && resultado.motivo === "conflicto") setConflicto(resultado.error);
        // La sesión vencida se avisa siempre, también en el autoguardado: si no, se sigue escribiendo en vano.
        else if (avisos !== "ninguno" || ("motivo" in resultado && resultado.motivo === "sesion"))
          avisarFallo(resultado);
        return false;
      }
      marca.current = resultado.datos.actualizado_en;
      cerrarAvisoDeSesion();
      setConflicto(null);
      setErrores({});
      setFallo(false);
      setNoticia(resultado.datos);
      setGuardadoEn(new Date());
      // Si se siguió escribiendo mientras se guardaba, queda pendiente.
      if (version.current === enviada) setSucio(false);
      if (avisos === "todos")
        toast.success(
          resultado.datos.estado === "publicada"
            ? "Guardado. El sitio ya muestra el cambio."
            : "Cambios guardados",
        );
      return true;
    },
    [noticia.id, datos],
  );

  const guardar = useCallback(
    /**
     * `avisos`: "todos", solo los "errores" (antes de publicar) o "ninguno" (automático).
     * `reemplazar`: guarda aunque otra persona haya guardado después (lo elige quien edita).
     */
    (avisos: "todos" | "errores" | "ninguno" = "todos", reemplazar = false): Promise<boolean> => {
      // Al publicar o guardar lo publicado, un bloque a medio llenar se marca en vez
      // de perderse sin aviso. Un borrador sigue guardando lo completo mientras se escribe.
      if ((avisos === "errores" || (avisos === "todos" && !esBorrador)) && bloques.some(incompleto)) {
        setRevisarBloques(true);
        toast.error("Hay bloques sin completar. Complételos o quítelos para continuar.");
        document.querySelector("[data-bloque-incompleto]")?.scrollIntoView({ block: "center" });
        return Promise.resolve(false);
      }
      const tarea = cola.current.then(() => guardarAhora(avisos, reemplazar));
      cola.current = tarea.catch(() => undefined);
      return tarea;
    },
    [bloques, esBorrador, guardarAhora],
  );

  // Autoguardado de borradores.
  useEffect(() => {
    if (!sucio || !esBorrador || !titulo.trim() || conflicto) return;
    const espera = setTimeout(() => void guardar("ninguno"), ESPERA_AUTOGUARDADO);
    return () => clearTimeout(espera);
  }, [sucio, esBorrador, titulo, guardar, conflicto]);

  function publicar() {
    iniciar(async () => {
      if (!(await guardar("errores"))) return;
      const resultado = await publicarNoticia(noticia.id);
      if (!resultado.ok) {
        setErrores(resultado.campos ?? {});
        return void avisarFallo(resultado);
      }
      marca.current = resultado.datos.actualizado_en;
      setNoticia(resultado.datos);
      toast.success("Noticia publicada. Ya se ve en el sitio.");
    });
  }

  function archivar() {
    iniciar(async () => {
      const resultado = await archivarNoticia(noticia.id);
      if (!resultado.ok) return void avisarFallo(resultado);
      marca.current = resultado.datos.actualizado_en;
      setNoticia(resultado.datos);
      toast.success("Noticia archivada. Salió del listado; su enlace sigue funcionando.");
    });
  }

  function eliminar() {
    iniciar(async () => {
      const resultado = await eliminarNoticia(noticia.id);
      if (resultado && !resultado.ok) avisarFallo(resultado);
    });
  }

  return (
    <div className="grid gap-8">
      <AvisoAlSalir activo={sucio} />
      <h1 className="sr-only">Editar noticia: {noticia.titulo || "sin título"}</h1>
      <div className="sticky top-[68px] z-10 -mx-4 -mt-4 flex flex-wrap items-center justify-between gap-3 border-b bg-catsa-field/95 px-4 py-3 backdrop-blur movil:-mx-6 movil:-mt-6 movil:px-6 tablet:top-0 tablet:-mx-8 tablet:-mt-8 tablet:px-8">
        <div className="flex w-full flex-wrap items-center gap-3 movil:w-auto">
          <Button asChild variant="ghost" size="sm">
            <Link href="/admin/noticias">
              <ArrowLeft aria-hidden />
              Noticias
            </Link>
          </Button>
          <Badge variant={noticia.estado === "publicada" ? "default" : "secondary"}>
            {estadosNoticia[noticia.estado]}
          </Badge>
          <span
            className={cn("text-xs", fallo ? "text-catsa-danger" : "text-catsa-muted")}
            aria-live="polite"
          >
            {fallo
              ? "No se pudo guardar"
              : sucio
                ? esBorrador
                  ? "Guardando pronto…"
                  : "Cambios sin guardar"
                : guardadoEn
                  ? `Guardado a las ${guardadoEn.toLocaleTimeString("es-CR", { hour: "2-digit", minute: "2-digit" })}`
                  : null}
          </span>
          {fallo && (
            <Button
              variant="outline"
              size="sm"
              disabled={ocupado}
              onClick={() => iniciar(async () => void (await guardar()))}
            >
              Reintentar
            </Button>
          )}
          <Button asChild variant="ghost" size="sm" className="ml-auto movil:ml-0">
            <Link href={`/admin/noticias/${noticia.id}/vista-previa`} target="_blank">
              <Eye aria-hidden />
              {/* En el teléfono, solo el icono: con el texto, la barra ocupaba tres filas. */}
              <span className="sr-only movil:not-sr-only">Vista previa</span>
            </Link>
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {noticia.publicada_en === null && (
            <Confirmar
              pregunta="¿Eliminar este borrador?"
              detalle="Se borra para siempre. No se puede deshacer."
              confirmar="Eliminar"
              peligro
              onConfirmar={eliminar}
            >
              <Button variant="destructive" size="sm" disabled={ocupado}>
                Eliminar
              </Button>
            </Confirmar>
          )}
          {noticia.estado === "publicada" && (
            <Button variant="outline" size="sm" disabled={ocupado} onClick={archivar}>
              Archivar
            </Button>
          )}
          {!esBorrador && (
            <Button
              size="sm"
              variant={noticia.estado === "publicada" ? "default" : "outline"}
              disabled={ocupado || !sucio}
              onClick={() => iniciar(async () => void (await guardar()))}
            >
              {noticia.estado === "publicada" ? "Guardar y publicar" : "Guardar cambios"}
            </Button>
          )}
          {noticia.estado !== "publicada" && (
            // Publicar cambia el sitio en el acto y lo publicado ya no se puede eliminar: se confirma.
            <Confirmar
              pregunta={
                noticia.estado === "archivada"
                  ? "¿Publicar de nuevo esta noticia?"
                  : "¿Publicar esta noticia?"
              }
              detalle={
                noticia.estado === "archivada"
                  ? "Vuelve al listado de noticias del sitio en este momento."
                  : "Se verá en el sitio en este momento y su dirección quedará fija. Después podrá archivarla, pero no eliminarla."
              }
              confirmar={noticia.estado === "archivada" ? "Publicar de nuevo" : "Publicar"}
              onConfirmar={publicar}
            >
              <Button size="sm" disabled={ocupado}>
                {noticia.estado === "archivada" ? "Publicar de nuevo" : "Publicar"}
              </Button>
            </Confirmar>
          )}
        </div>
      </div>

      {conflicto && (
        <AvisoConflicto
          mensaje={conflicto}
          ocupado={ocupado}
          onReemplazar={() => iniciar(async () => void (await guardar("todos", true)))}
        />
      )}

      {noticia.estado === "publicada" && (
        <p className="rounded-lg bg-catsa-amber-bg px-4 py-3 text-sm text-catsa-amber-ink">
          Esta noticia está publicada: los cambios se ven en el sitio al guardarlos.
        </p>
      )}

      <div className="grid gap-8 nav:grid-cols-[1fr_20rem]">
        <div className="grid content-start gap-6">
          <Campo
            id={`${id}-titulo`}
            etiqueta="Título"
            error={errores.titulo}
            largo={titulo.length}
            maximo={120}
          >
            <Input
              id={`${id}-titulo`}
              value={titulo}
              maxLength={120}
              required
              className="h-11 text-lg"
              onChange={(e) => marcar(setTitulo)(e.target.value)}
              {...conError(`${id}-titulo`, errores.titulo)}
            />
          </Campo>
          <Campo
            id={`${id}-resumen`}
            etiqueta="Resumen"
            ayuda="Se ve en el listado y al compartir la noticia en redes."
            error={errores.resumen}
            largo={resumen.length}
            maximo={240}
          >
            <Textarea
              id={`${id}-resumen`}
              rows={3}
              value={resumen}
              maxLength={240}
              onChange={(e) => marcar(setResumen)(e.target.value)}
              {...conError(`${id}-resumen`, errores.resumen)}
            />
          </Campo>
          <div className="grid gap-2">
            <h2 className="text-lg text-catsa-ink">Contenido</h2>
            <EditorBloques
              bloques={bloques}
              onCambio={marcar(setBloques)}
              puedeSubir={puedeSubir}
              error={errores.bloques}
              marcarIncompletos={revisarBloques}
            />
          </div>
        </div>

        <aside className="grid content-start gap-6">
          <Campo
            id={`${id}-portada`}
            etiqueta="Imagen destacada"
            ayuda="Encabeza la noticia y la tarjeta del listado."
            error={errores.portada}
          >
            <SelectorMedio
              id={`${id}-portada`}
              tipo="imagen"
              valor={portada}
              onCambio={marcar(setPortada)}
              puedeSubir={puedeSubir}
              invalido={Boolean(errores.portada)}
            />
          </Campo>
          <Campo id={`${id}-categoria`} etiqueta="Categoría" error={errores.categoria}>
            <Select
              value={categoria === null ? SIN_CATEGORIA : String(categoria)}
              onValueChange={(v) => marcar(setCategoria)(v === SIN_CATEGORIA ? null : Number(v))}
            >
              <SelectTrigger id={`${id}-categoria`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={SIN_CATEGORIA}>Sin categoría</SelectItem>
                {categorias.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.nombre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Campo>
          <Campo
            id={`${id}-autor`}
            etiqueta="Autor visible (opcional)"
            ayuda="Ej.: Comunicación CATSA"
            error={errores.autor}
          >
            <Input
              id={`${id}-autor`}
              value={autor}
              maxLength={80}
              onChange={(e) => marcar(setAutor)(e.target.value)}
              {...conError(`${id}-autor`, errores.autor)}
            />
          </Campo>
          {noticia.publicada_en && (
            <p className="text-xs text-catsa-muted">
              Dirección: <span className="font-mono">/noticias/{noticia.slug}</span>
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
