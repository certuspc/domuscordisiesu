import { esPendiente } from "@/lib/pendiente";

export function PendienteTexto({ children }: { children: string }) {
  if (esPendiente(children)) {
    return <span className="pendiente">{children}</span>;
  }
  return <>{children}</>;
}
