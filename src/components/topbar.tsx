import Link from "next/link";
import { Rocket, ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

export function Topbar({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b bg-surface/80 px-5 backdrop-blur">
      <Link href="/" className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-fg md:hidden">
          <Rocket className="h-4 w-4" />
        </span>
        <span className="text-lg font-bold tracking-tight text-foreground">
          APOLO <span className="text-primary">XI</span>
        </span>
      </Link>

      <nav className="flex items-center gap-1.5 text-sm text-muted">
        {crumbs.map((c, i) => (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-50" />}
            {c.href ? (
              <Link href={c.href} className="transition hover:text-primary-dark">
                {c.label}
              </Link>
            ) : (
              <span className="font-semibold text-foreground">{c.label}</span>
            )}
          </span>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-3">
        <span className="hidden text-xs text-muted sm:block">Campaña 2024-2025</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-fg">
          AB
        </div>
      </div>
    </header>
  );
}
