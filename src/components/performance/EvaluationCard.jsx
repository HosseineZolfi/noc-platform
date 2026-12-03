const CRITERIA = [
  { key: "punctuality", label: "نظم و حضور" },
  { key: "technical", label: "دانش فنی" },
  { key: "teamwork", label: "کار تیمی" },
  { key: "communication", label: "ارتباطات" },
];

export default function EvaluationCard({ item }) {
  const values = CRITERIA.map((criterion) => Number(item[criterion.key]) || 0);
  const average = values.reduce((sum, value) => sum + value, 0) / CRITERIA.length;
  const tone =
    average >= 4.5
      ? "text-success"
      : average >= 3.5
        ? "text-primary"
        : average >= 2.5
          ? "text-warning"
          : "text-destructive";

  return (
    <article className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">{item.employee_name}</p>
          <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">دوره {item.period}</p>
        </div>
        <div className="text-left">
          <p className={`font-mono text-2xl font-semibold ${tone}`}>{average.toFixed(1)}</p>
          <p className="text-[10px] text-muted-foreground">از 5</p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {CRITERIA.map((criterion) => {
          const value = Number(item[criterion.key]) || 0;
          return (
            <div key={criterion.key} className="flex items-center gap-2">
              <span className="w-20 shrink-0 text-[11px] text-muted-foreground">{criterion.label}</span>
              <span className="flex flex-1 gap-1">
                {[1, 2, 3, 4, 5].map((step) => (
                  <span
                    key={step}
                    className={`h-1.5 flex-1 rounded-full ${step <= value ? "bg-primary/70" : "bg-border"}`}
                  />
                ))}
              </span>
              <span className="w-6 shrink-0 text-left font-mono text-[11px] text-muted-foreground">{value}</span>
            </div>
          );
        })}
      </div>

      {item.notes ? (
        <p className="mt-3 whitespace-pre-line rounded-lg border border-border/70 bg-background/40 p-2.5 text-xs leading-5 text-muted-foreground">
          {item.notes}
        </p>
      ) : null}
    </article>
  );
}
