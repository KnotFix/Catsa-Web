import { LogoCatsa } from "@/components/sitio/logo-catsa";

// Pantallas de acceso al panel: sin barra lateral, tarjeta centrada.
export default function AccesoLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex flex-1 items-center justify-center bg-catsa-cream px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-sm">
        <LogoCatsa alto={56} className="mb-2" />
        {children}
      </div>
    </main>
  );
}
