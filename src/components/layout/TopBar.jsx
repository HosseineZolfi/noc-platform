import { Link } from "@tanstack/react-router";
import { Activity, Bell, LogOut } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { initialsOf } from "@/lib/format";

export default function TopBar() {
  const { user, logout } = useAuth();
  const name = user?.full_name || "مهندس شیفت";

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1680px] items-center gap-3 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/30">
            <Activity className="h-5 w-5 text-primary" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 animate-pulse rounded-full bg-success" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold">پلتفرم عملیات NOC</span>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
              NETWORK OPS
            </span>
          </span>
        </Link>

        <div className="mx-2 hidden items-center gap-3 rounded-full border border-border/80 bg-card/60 px-3 py-1.5 md:flex">
          <span className="flex items-center gap-1.5 text-[11px] text-success">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
            شبکه پایدار
          </span>
          <span className="h-3 w-px bg-border" />
          <span className="font-mono text-[11px] text-warning">2 هشدار فعال</span>
        </div>

        <div className="ms-auto flex items-center gap-2">
          <span className="hidden rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[11px] text-primary sm:inline">
            مهندس شیفت
          </span>
          <button
            type="button"
            className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:text-foreground"
            aria-label="اعلان‌ها"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-destructive" />
          </button>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card/60 px-2 py-1.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/15 text-[10px] font-bold text-primary">
              {initialsOf(name)}
            </span>
            <span className="hidden max-w-[9rem] truncate text-xs text-foreground sm:block">{name}</span>
          </div>
          <button
            type="button"
            onClick={() => logout()}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition hover:border-destructive/40 hover:text-destructive"
            aria-label="خروج"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
