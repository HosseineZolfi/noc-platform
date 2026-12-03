import { initialsOf } from "@/lib/format";

export default function AttendanceTable({ rows = [], loading }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-right text-sm">
        <thead>
          <tr className="border-b border-border/70 text-[11px] text-muted-foreground">
            <th className="px-4 py-2 font-normal">کارشناس</th>
            <th className="px-4 py-2 font-normal">ورود امروز</th>
            <th className="px-4 py-2 font-normal">خروج امروز</th>
            <th className="px-4 py-2 font-normal">تعداد ورود (این ماه)</th>
            <th className="px-4 py-2 font-normal">تعداد خروج (این ماه)</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-xs text-muted-foreground">
                در حال بارگذاری…
              </td>
            </tr>
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-xs text-muted-foreground">
                کارشناس فعالی ثبت نشده است.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id} className="border-b border-border/40 last:border-0 hover:bg-secondary/30">
                <td className="px-4 py-3">
                  <span className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-[10px] font-bold text-primary">
                      {initialsOf(row.name)}
                    </span>
                    <span className="text-foreground">{row.name}</span>
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-foreground">
                  {row.checkIn ?? "—"}
                  {row.open ? (
                    <span className="ms-1.5 inline-block h-1.5 w-1.5 rounded-full bg-success align-middle" />
                  ) : null}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-foreground">{row.checkOut ?? "—"}</td>
                <td className="px-4 py-3">
                  <span className="rounded bg-success/10 px-2 py-0.5 font-mono text-xs text-success">
                    {row.entries}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="rounded bg-warning/10 px-2 py-0.5 font-mono text-xs text-warning">
                    {row.exits}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
