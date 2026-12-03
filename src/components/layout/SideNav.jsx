import { Link } from "@tanstack/react-router";
import { Radio } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/navItems";
import { APP_VERSION } from "@/lib/version";

export default function SideNav() {
  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 flex-col border-e border-border/70 px-3 py-5 lg:flex">
      <p className="px-3 pb-3 font-mono text-[10px] tracking-[0.25em] text-muted-foreground">CONSOLE</p>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, exact }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: Boolean(exact) }}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition hover:bg-secondary/60 hover:text-foreground"
            activeProps={{ className: "bg-primary/10 text-primary ring-1 ring-inset ring-primary/25" }}
          >
            <Icon className="h-[18px] w-[18px]" />
            <span className="font-medium">{label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto rounded-xl border border-border/70 bg-card/60 p-3">
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <Radio className="h-3.5 w-3.5 text-success" />
          وضعیت مرکز عملیات
        </div>
        <p className="mt-1 font-mono text-sm text-foreground">ONLINE · 24/7</p>
        <p className="mt-2 border-t border-border/60 pt-2 font-mono text-[10px] text-muted-foreground">
          v{APP_VERSION}
        </p>
      </div>
    </aside>
  );
}
