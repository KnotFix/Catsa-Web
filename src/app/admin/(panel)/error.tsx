"use client";

import { ErrorPanel } from "@/components/layout/panel/error-panel";

export default function ErrorPaginaPanel({ retry }: { error: Error; retry: () => void }) {
  return <ErrorPanel retry={retry} />;
}
