import { SHIFT_STYLES } from "@/lib/shiftStyles";

export default function HandoverCard({ item }) {
  return (
    <article className="rounded-xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[11px] text-primary">
          {item.jalali_date}
        </span>
        <span className="rounded-md border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
          {SHIFT_STYLES[item.shift_type]?.label ?? "شیفت"}
        </span>
        <span className="text-xs text-muted-foreground">
          از <span className="text-foreground">{item.from_name}</span> به{" "}
          <span className="text-foreground">{item.to_name}</span>
        </span>
      </div>
      <p className="mt-3 whitespace-pre-line text-sm leading-6 text-foreground">{item.summary}</p>
      {item.open_issues ? (
        <div className="mt-3 rounded-lg border border-warning/25 bg-warning/[0.06] p-3">
          <p className="mb-1 text-[11px] font-medium text-warning">موارد باز</p>
          <p className="whitespace-pre-line text-xs leading-5 text-muted-foreground">{item.open_issues}</p>
        </div>
      ) : null}
    </article>
  );
}
