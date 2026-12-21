"use client";

import type { ReactNode } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

/**
 * La pregunta antes de una acción que no conviene hacer por error. Con `peligro`
 * el botón de confirmar va en rojo: lo que borra, desactiva o pierde cambios no
 * se puede ver igual que lo que publica.
 *
 * `children` es el botón que la abre. Sin él, se controla con `abierto`.
 */
export function Confirmar({
  children,
  pregunta,
  detalle,
  confirmar,
  cancelar = "Cancelar",
  peligro,
  abierto,
  onAbierto,
  onConfirmar,
}: {
  children?: ReactNode;
  pregunta: string;
  detalle: string;
  confirmar: string;
  cancelar?: string;
  peligro?: boolean;
  abierto?: boolean;
  onAbierto?: (abierto: boolean) => void;
  onConfirmar: () => void;
}) {
  return (
    <AlertDialog open={abierto} onOpenChange={onAbierto}>
      {children && <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>}
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{pregunta}</AlertDialogTitle>
          <AlertDialogDescription>{detalle}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelar}</AlertDialogCancel>
          <AlertDialogAction variant={peligro ? "destructive" : "default"} onClick={onConfirmar}>
            {confirmar}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
