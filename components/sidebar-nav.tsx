"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { InterviewRole } from "@/lib/types";
import { cn } from "@/lib/utils";

function NavItem({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors",
        "hover:bg-card/70 hover:text-foreground",
        active && "bg-card text-foreground shadow-sm ring-1 ring-border/80",
      )}
    >
      {label}
    </Link>
  );
}

export function SidebarNav({ roles }: { roles: InterviewRole[] }) {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 border-r border-border/70 bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/40">
      <div className="flex h-14 items-center gap-2 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm">
          Q
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-foreground">inter-prep</div>
          <div className="text-xs text-muted-foreground">Modules</div>
        </div>
      </div>

      <div className="px-3 pb-5">
        <div className="px-3 pt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Navigation
        </div>
        <div className="mt-2 space-y-1">
          <NavItem href="/" label="Home" active={pathname === "/"} />
          <NavItem href="/roles" label="Modules" active={pathname.startsWith("/roles")} />
          <NavItem href="/practice" label="All questions" active={pathname === "/practice"} />
          <NavItem href="/roadmap" label="Roadmap" active={pathname === "/roadmap"} />
        </div>

        <div className="px-3 pt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Quick modules
        </div>
        <div className="mt-2 space-y-1">
          {roles.map((role) => (
            <NavItem
              key={role.slug}
              href={`/roles/${role.slug}`}
              label={role.name}
              active={pathname === `/roles/${role.slug}`}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

