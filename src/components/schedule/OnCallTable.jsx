export default function OnCallTable({ rows = [] }) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border/70 px-4 py-3">
        <h2 className="text-sm font-semibold">آنکال این ماه (لایه ۲ و ۳)</h2>
        <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">ON-CALL</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-right text-sm">
          <thead>
            <tr className="border-b border-border/70 text-[11px] text-muted-foreground">
              <th className="px-4 py-2 font-normal">از تاریخ</th>
              <th className="px-4 py-2 font-normal">تا تاریخ</th>
              <th className="px-4 py-2 font-normal">لایه</th>
              <th className="px-4 py-2 font-normal">تیم</th>
              <th className="px-4 py-2 font-normal">فرد</th>
              <th className="px-4 py-2 font-normal">شماره</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-xs text-muted-foreground">
                  آنکالی برای این ماه ثبت نشده است.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="border-b border-border/40 last:border-0 hover:bg-secondary/30">
                  <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{row.from_date ?? "—"}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{row.to_date ?? "—"}</td>
                  <td className="px-4 py-2.5">
                    <span className="rounded-md border border-border bg-background/60 px-1.5 py-0.5 font-mono text-[10px] text-primary">
                      {row.layer ?? "—"}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">{row.team ?? "—"}</td>
                  <td className="px-4 py-2.5 text-foreground">{row.person}</td>
                  <td className="px-4 py-2.5">
                    <a href={`tel:${row.phone}`} className="font-mono text-xs text-primary hover:underline">
                      {row.phone ?? "—"}
                    </a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
