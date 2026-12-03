import { Link } from "@tanstack/react-router";
import { NAV_ITEMS } from "@/components/layout/navItems";

export default function MobileNav() {
  return (
    <div className="sticky top-16 z-30 border-b border-border/70 bg-background/95 px-3 py-2 backdrop-blur lg:hidden">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, exact }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: Boolean(exact) }}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground"
            activeProps={{ className: "border-primary/40 bg-primary/10 text-primary" }}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
