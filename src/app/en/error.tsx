"use client";

import { ErrorSitio } from "@/components/sitio/error-sitio";

export default function ErrorPagina({ retry }: { error: Error; retry: () => void }) {
  return <ErrorSitio idioma="en" retry={retry} />;
}
