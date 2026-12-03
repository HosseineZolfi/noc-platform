import { useState } from "react";
import { toast } from "sonner";
import { Fingerprint, LogIn, LogOut } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useCollection } from "@/hooks/useCollection";
import { jalaliMonthName, jalaliString, pad2, toJalali } from "@/lib/jalali";
import { Button } from "@/components/ui/button";
import AttendanceTable from "@/components/dashboard/AttendanceTable";

function clockTime() {
  const now = new Date();
  return `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
}

export default function AttendancePanel() {
  const now = new Date();
  const today = jalaliString(now);
  const { year, month } = toJalali(now);
  const monthPrefix = `${year}/${pad2(month)}`;

  const { data: employees } = useCollection(
    () => base44.entities.Employee.list({ sort: "full_name", limit: 100 }),
    [],
  );

  const { data: records, loading, reload } = useCollection(
    () =>
      base44.entities.Attendance.filter(
        { jalali_date: { $regex: `^${monthPrefix}/` } },
        { limit: 500 },
      ),
    [monthPrefix],
  );

  const [selected, setSelected] = useState("");
  const [saving, setSaving] = useState(false);

  const active = employees.filter((employee) => employee.is_active !== false);
  const todayRecords = records.filter((row) => row.jalali_date === today);

  const rows = active.map((employee) => {
    const mine = records.filter((row) => row.employee_name === employee.full_name);
    const todayMine = todayRecords.filter((row) => row.employee_name === employee.full_name);
    const checkIns = todayMine.filter((row) => row.check_in);
    const checkOuts = todayMine.filter((row) => row.check_out);
    return {
      id: employee.id,
      name: employee.full_name,
      entries: mine.filter((row) => row.check_in).length,
      exits: mine.filter((row) => row.check_out).length,
      checkIn: checkIns.length ? checkIns[checkIns.length - 1].check_in : null,
      checkOut: checkOuts.length ? checkOuts[checkOuts.length - 1].check_out : null,
      open: todayMine.some((row) => row.check_in && !row.check_out),
    };
  });

  const openRecordFor = (name) =>
    todayRecords.find((row) => row.employee_name === name && row.check_in && !row.check_out);

  const registerIn = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      if (openRecordFor(selected)) {
        toast.error("ورود این کارشناس هنوز باز است؛ ابتدا خروج را ثبت کنید.");
        return;
      }
      await base44.entities.Attendance.create({
        employee_name: selected,
        jalali_date: today,
        check_in: clockTime(),
      });
      toast.success(`ورود ${selected} ثبت شد`);
      reload();
    } catch (error) {
      console.error(error);
      toast.error("ثبت ورود ناموفق بود");
    } finally {
      setSaving(false);
    }
  };

  const registerOut = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      const open = openRecordFor(selected);
      if (!open) {
        toast.error("برای این کارشناس ورودی بازی ثبت نشده است.");
        return;
      }
      await base44.entities.Attendance.update(open.id, { check_out: clockTime() });
      toast.success(`خروج ${selected} ثبت شد`);
      reload();
    } catch (error) {
      console.error(error);
      toast.error("ثبت خروج ناموفق بود");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Fingerprint className="h-4 w-4 text-primary" />
          ثبت ورود و خروج کارشناسان
          <span className="font-mono text-[11px] font-normal text-muted-foreground">{today}</span>
        </h2>
        <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
          {jalaliMonthName(month)} {year}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-border/70 px-4 py-3">
        <select
          value={selected}
          onChange={(event) => setSelected(event.target.value)}
          className="h-9 min-w-[200px] rounded-md border border-input bg-transparent px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          <option value="">انتخاب کارشناس…</option>
          {active.map((employee) => (
            <option key={employee.id} value={employee.full_name}>
              {employee.full_name}
            </option>
          ))}
        </select>
        <Button size="sm" onClick={registerIn} disabled={saving || !selected}>
          <LogIn className="h-4 w-4" />
          ثبت ورود
        </Button>
        <Button size="sm" variant="outline" onClick={registerOut} disabled={saving || !selected}>
          <LogOut className="h-4 w-4" />
          ثبت خروج
        </Button>
      </div>

      <AttendanceTable rows={rows} loading={loading} />
    </section>
  );
}
