const STATUS_MAP = {
  working: { label: "در حال کار", className: "border-success/30 bg-success/10 text-success", dot: "bg-success" },
  finished: { label: "پایان شیفت", className: "border-border bg-muted text-muted-foreground", dot: "bg-muted-foreground" },
  not_started: { label: "هنوز شروع نشده", className: "border-warning/30 bg-warning/10 text-warning", dot: "bg-warning" },
  oncall: { label: "آنکال", className: "border-destructive/30 bg-destructive/10 text-destructive", dot: "bg-destructive" },
};

export default function StatusPill({ status, className = "" }) {
  const item = STATUS_MAP[status] ?? STATUS_MAP.finished;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] ${item.className} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
      {item.label}
    </span>
  );
}
