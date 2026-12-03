import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SHIFT_OPTIONS, fieldClass } from "@/lib/shiftStyles";

export default function AddShiftDialog({ employees = [], days = [], onSaved }) {
  const [open, setOpen] = useState(false);
  const [employee, setEmployee] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("morning");
  const [saving, setSaving] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!employee || !date) {
      toast.error("کارشناس و تاریخ را انتخاب کنید");
      return;
    }
    const option = SHIFT_OPTIONS.find((item) => item.value === type);
    setSaving(true);
    try {
      const found = await base44.entities.Shift.filter(
        { employee_name: employee, jalali_date: date },
        { limit: 1 },
      );
      const existing = Array.isArray(found) ? found : found?.items ?? [];
      const payload = {
        shift_type: type,
        start_time: option.start,
        end_time: option.end,
      };
      if (existing.length > 0) {
        await base44.entities.Shift.update(existing[0].id, payload);
      } else {
        await base44.entities.Shift.create({
          employee_name: employee,
          jalali_date: date,
          status: "not_started",
          ...payload,
        });
      }
      toast.success("شیفت ثبت شد");
      setOpen(false);
      setEmployee("");
      setDate("");
      onSaved?.();
    } catch (error) {
      console.error(error);
      toast.error("ثبت شیفت انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          افزودن شیفت
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>افزودن شیفت</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="mb-1.5 block text-xs text-muted-foreground">کارشناس</label>
            <select className={fieldClass} value={employee} onChange={(event) => setEmployee(event.target.value)}>
              <option value="">انتخاب کنید…</option>
              {employees.map((item) => (
                <option key={item.id} value={item.full_name}>
                  {item.full_name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted-foreground">تاریخ</label>
            <select className={fieldClass} value={date} onChange={(event) => setDate(event.target.value)}>
              <option value="">انتخاب کنید…</option>
              {days.map((day) => (
                <option key={day.value} value={day.value}>
                  {day.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted-foreground">نوع شیفت</label>
            <select className={fieldClass} value={type} onChange={(event) => setType(event.target.value)}>
              {SHIFT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          <DialogFooter className="gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "در حال ثبت…" : "ثبت شیفت"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
