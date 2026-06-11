"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Rocket } from "lucide-react";
import { modulos } from "@/lib/modulos";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-16 shrink-0 flex-col items-center gap-1 border-r bg-surface py-4">
      <Link
        href="/"
        className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-fg shadow-sm transition hover:bg-primary-dark"
        title="Menú"
      >
        <Rocket className="h-5 w-5" />
      </Link>

      <NavIcon href="/" icon={Home} label="Inicio" active={pathname === "/"} />

      <div className="my-1 h-px w-8 bg-border" />

      {modulos.map((m) => (
        <NavIcon
          key={m.slug}
          href={`/${m.slug}`}
          icon={m.icon}
          label={m.nombre}
          active={pathname.startsWith(`/${m.slug}`)}
          dimmed={!m.activo}
        />
      ))}
    </aside>
  );
}

function NavIcon({
  href,
  icon: Icon,
  label,
  active,
  dimmed,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  dimmed?: boolean;
}) {
  return (
    <Link
      href={href}
      title={label}
      className={cn(
        "group relative flex h-11 w-11 items-center justify-center rounded-xl transition",
        active
          ? "bg-primary-light text-primary-dark"
          : "text-sidebar-fg hover:bg-primary-light/60 hover:text-primary-dark",
        dimmed && !active && "opacity-50",
      )}
    >
      {active && (
        <span className="absolute -left-2.5 h-6 w-1 rounded-full bg-primary" />
      )}
      <Icon className="h-5 w-5" />
      <span className="pointer-events-none absolute left-14 z-50 hidden whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-white shadow-lg group-hover:block">
        {label}
      </span>
    </Link>
  );
}
