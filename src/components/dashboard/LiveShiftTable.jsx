import { Radio } from "lucide-react";
import StatusPill from "@/components/common/StatusPill";
import { SHIFT_STYLES } from "@/lib/shiftStyles";
import { initialsOf } from "@/lib/format";

export default function LiveShiftTable({ rows = [], dateLabel }) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Radio className="h-4 w-4 text-success" />
          شیفت زنده امروز
          <span className="font-mono text-[11px] font-normal text-muted-foreground">{dateLabel}</span>
        </h2>
        <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">LIVE FEED</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-right text-sm">
          <thead>
            <tr className="border-b border-border/70 text-[11px] text-muted-foreground">
              <th className="px-4 py-2 font-normal">نام</th>
              <th className="px-4 py-2 font-normal">شیفت</th>
              <th className="px-4 py-2 font-normal">وضعیت</th>
              <th className="px-4 py-2 font-normal">از ساعت</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-xs text-muted-foreground">
                  برای امروز شیفتی ثبت نشده است.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="border-b border-border/40 last:border-0 hover:bg-secondary/30">
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/10 text-[10px] font-bold text-primary">
                        {initialsOf(row.employee_name)}
                      </span>
                      <span className="text-foreground">{row.employee_name}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{SHIFT_STYLES[row.shift_type]?.label ?? row.shift_type}</td>
                  <td className="px-4 py-3">
                    <StatusPill status={row.status} />
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-foreground">{row.check_in ?? "—"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
