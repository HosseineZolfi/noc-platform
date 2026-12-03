import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useCollection } from "@/hooks/useCollection";
import { jalaliMonthDays, jalaliMonthName, jalaliString, pad2, toJalali } from "@/lib/jalali";
import PageHeader from "@/components/common/PageHeader";
import ShiftLegend from "@/components/schedule/ShiftLegend";
import ShiftGrid from "@/components/schedule/ShiftGrid";
import OnCallTable from "@/components/schedule/OnCallTable";
import AddShiftDialog from "@/components/schedule/AddShiftDialog";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authed/schedule")({
  head: () => ({ meta: [{ title: "برنامه شیفت | پلتفرم عملیات NOC" }] }),
  component: SchedulePage,
});

function SchedulePage() {
  const now = new Date();
  const today = toJalali(now);
  const todayJalali = jalaliString(now);
  const [cursor, setCursor] = useState({ year: today.year, month: today.month });

  const days = useMemo(() => jalaliMonthDays(cursor.year, cursor.month), [cursor.year, cursor.month]);
  const prefix = `${cursor.year}/${pad2(cursor.month)}/`;

  const { data: shifts, loading, reload } = useCollection(
    () => base44.entities.Shift.filter({ jalali_date: { $regex: `^${prefix}` } }, { limit: 500 }),
    [prefix],
  );
  const { data: employees } = useCollection(
    () => base44.entities.Employee.filter({ is_active: true }, { sort: "full_name", limit: 100 }),
    [],
  );
  const { data: onCalls } = useCollection(
    () => base44.entities.OnCall.list({ sort: "-created_date", limit: 20 }),
    [],
  );

  const changeMonth = (delta) =>
    setCursor((current) => {
      const month = current.month + delta;
      if (month < 1) return { year: current.year - 1, month: 12 };
      if (month > 12) return { year: current.year + 1, month: 1 };
      return { ...current, month };
    });

  const dayOptions = days.map((day) => ({
    value: day.jalali,
    label: `${day.day} ${jalaliMonthName(cursor.month)}`,
  }));

  return (
    <div className="space-y-4">
      <PageHeader
        title="برنامه شیفت"
        subtitle="تقویم ماهانه تیم عملیات شبکه داخلی شرکت"
        action={
          <>
            <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => changeMonth(-1)}
                aria-label="ماه قبل"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <span className="min-w-[7.5rem] text-center text-xs font-medium">
                {jalaliMonthName(cursor.month)} {cursor.year}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => changeMonth(1)}
                aria-label="ماه بعد"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </div>
            <AddShiftDialog employees={employees} days={dayOptions} onSaved={reload} />
          </>
        }
      />

      <ShiftLegend />

      {loading ? (
        <div className="rounded-xl border border-border bg-card p-10 text-center text-xs text-muted-foreground">
          در حال بارگذاری تقویم…
        </div>
      ) : (
        <ShiftGrid days={days} employees={employees} shifts={shifts} todayJalali={todayJalali} />
      )}

      <OnCallTable rows={onCalls} />
    </div>
  );
}
