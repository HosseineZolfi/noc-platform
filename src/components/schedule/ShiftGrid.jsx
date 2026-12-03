import { useMemo } from "react";
import { SHIFT_STYLES, WEEKDAY_LETTERS } from "@/lib/shiftStyles";

export default function ShiftGrid({ days = [], employees = [], shifts = [], todayJalali }) {
  const byKey = useMemo(() => {
    const map = new Map();
    shifts.forEach((shift) => map.set(`${shift.employee_name}|${shift.jalali_date}`, shift));
    return map;
  }, [shifts]);

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full border-collapse text-center text-xs">
        <thead>
          <tr className="border-b border-border/70 bg-secondary/30">
            <th className="sticky right-0 z-20 min-w-[9.5rem] border-e border-border/70 bg-card px-3 py-2 text-right text-[11px] font-medium text-muted-foreground">
              کارشناس
            </th>
            {days.map((day) => (
              <th
                key={day.jalali}
                className={`min-w-[38px] px-1 py-1.5 font-normal ${
                  day.jalali === todayJalali ? "bg-primary/10 text-primary" : "text-muted-foreground"
                }`}
              >
                <span className="block text-[9px] opacity-70">{WEEKDAY_LETTERS[day.weekday]}</span>
                <span className="block font-mono text-[11px]">{day.day}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan={days.length + 1} className="px-4 py-10 text-center text-xs text-muted-foreground">
                هنوز کارشناسی ثبت نشده است. از دفترچه تلفن کارشناس اضافه کنید.
              </td>
            </tr>
          ) : (
            employees.map((employee) => (
              <tr key={employee.id} className="border-b border-border/40 last:border-0">
                <td className="sticky right-0 z-10 border-e border-border/70 bg-card px-3 py-1.5 text-right">
                  <span className="block truncate text-[12px] text-foreground">{employee.full_name}</span>
                  <span className="block text-[10px] text-muted-foreground">{employee.team}</span>
                </td>
                {days.map((day) => {
                  const shift = byKey.get(`${employee.full_name}|${day.jalali}`);
                  const style = shift ? SHIFT_STYLES[shift.shift_type] : null;
                  return (
                    <td
                      key={day.jalali}
                      className={`p-0.5 ${day.jalali === todayJalali ? "bg-primary/[0.05]" : ""}`}
                    >
                      {style ? (
                        <span
                          title={`${style.label}${shift.check_in ? ` · ورود ${shift.check_in}` : ""}`}
                          className={`mx-auto flex h-6 w-6 items-center justify-center rounded-md border text-[10px] font-medium ${style.className}`}
                        >
                          {style.letter}
                        </span>
                      ) : (
                        <span className="block text-[10px] text-muted-foreground/25">·</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
