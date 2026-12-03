import { Clock, Sparkles } from "lucide-react";

export default function GreetingBanner({
  greeting,
  name,
  jalali,
  weekday,
  occasion,
  shiftStart,
  shiftEnd,
  checkIn,
  checkOut,
}) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-card">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,hsl(var(--primary)/0.18),transparent_58%)]" />
      <div className="relative grid md:grid-cols-[1.5fr_1fr]">
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary">
              {jalali}
            </span>
            <span className="text-[11px] text-muted-foreground">{weekday}</span>
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            {greeting}، {name}
          </h1>
          <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
            به کنسول عملیات شبکه خوش آمدید. وضعیت شیفت، تیم و رویدادهای پیش‌رو در یک نگاه.
          </p>
          {occasion ? (
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border bg-background/50 px-3 py-1.5 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-warning" />
              {occasion}
            </div>
          ) : null}
        </div>

        <div className="border-t border-border/70 p-5 sm:p-6 md:border-s md:border-t-0">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              شیفت امروز
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] text-success">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
              فعال
            </span>
          </div>
          <p className="mt-2 font-mono text-3xl font-semibold tracking-tight" dir="ltr">
            {shiftStart}
            <span className="mx-1.5 text-muted-foreground">–</span>
            {shiftEnd}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-border bg-background/40 p-2.5">
              <p className="text-[10px] text-muted-foreground">شروع شیفت</p>
              <p className="font-mono text-sm text-success">{checkIn ?? "—"}</p>
            </div>
            <div className="rounded-lg border border-border bg-background/40 p-2.5">
              <p className="text-[10px] text-muted-foreground">پایان شیفت</p>
              <p className="font-mono text-sm text-foreground">{checkOut ?? "—"}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
