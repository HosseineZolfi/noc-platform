import { Link } from "@tanstack/react-router";
import { ArrowRightLeft, CalendarDays, ChevronLeft, Gauge } from "lucide-react";

const TILES = [
  { to: "/handover", label: "تحویل شیفت", desc: "ثبت گزارش پایان شیفت", icon: ArrowRightLeft },
  { to: "/schedule", label: "برنامه شیفت", desc: "تقویم ماهانه تیم", icon: CalendarDays },
  { to: "/performance", label: "ارزیابی عملکرد", desc: "امتیازدهی و بازخورد", icon: Gauge },
];

export default function QuickAccess() {
  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between pb-3">
        <h2 className="text-sm font-semibold">دسترسی سریع</h2>
        <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">SHORTCUTS</span>
      </div>
      <div className="grid gap-2">
        {TILES.map(({ to, label, desc, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="group flex items-center gap-3 rounded-lg border border-border/80 bg-background/40 p-3 transition hover:border-primary/40 hover:bg-primary/[0.06]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-inset ring-primary/20">
              <Icon className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-foreground">{label}</span>
              <span className="block text-[11px] text-muted-foreground">{desc}</span>
            </span>
            <ChevronLeft className="h-4 w-4 text-muted-foreground transition group-hover:text-primary" />
          </Link>
        ))}
      </div>
    </section>
  );
}
