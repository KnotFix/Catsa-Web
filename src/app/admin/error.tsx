"use client";

import { ErrorPanel } from "@/components/layout/panel/error-panel";

// Atrapa lo que falla en los layouts de admin, como la barra lateral sin API.
export default function ErrorAdmin({ retry }: { error: Error; retry: () => void }) {
  return (
    <main className="flex flex-1 items-center justify-center bg-catsa-field p-4">
      <ErrorPanel retry={retry} />
    </main>
  );
}
