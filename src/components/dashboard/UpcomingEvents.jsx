import { CalendarRange } from "lucide-react";

export default function UpcomingEvents({ items = [] }) {
  return (
    <section className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between pb-3">
        <h2 className="text-sm font-semibold">مناسبت‌های پیش‌رو</h2>
        <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
          <CalendarRange className="h-3.5 w-3.5" />
          CALENDAR
        </span>
      </div>

      {items.length === 0 ? (
        <p className="py-6 text-center text-xs text-muted-foreground">مناسبتی برای روزهای آینده ثبت نشده است.</p>
      ) : (
        <ul className="divide-y divide-border/70">
          {items.map((item) => (
            <li key={`${item.date}-${item.title}`} className="flex items-center gap-3 py-2.5">
              <span className="rounded-md border border-border bg-background/60 px-2 py-1 font-mono text-[11px] text-primary">
                {item.date}
              </span>
              <span className="flex-1 text-sm text-foreground">{item.title}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
