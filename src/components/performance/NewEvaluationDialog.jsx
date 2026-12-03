import { useState } from "react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import ScorePicker from "@/components/performance/ScorePicker";
import { fieldClass } from "@/lib/shiftStyles";
import { pad2, toJalali } from "@/lib/jalali";

export default function NewEvaluationDialog({ employees = [], onSaved }) {
  const jalali = toJalali(new Date());
  const defaultPeriod = `${jalali.year}/${pad2(jalali.month)}`;
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    employee_name: "",
    period: defaultPeriod,
    punctuality: 4,
    technical: 4,
    teamwork: 4,
    communication: 4,
    notes: "",
  });
  const [saving, setSaving] = useState(false);

  const setScore = (key) => (value) => setForm((prev) => ({ ...prev, [key]: value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.employee_name) {
      toast.error("کارشناس را انتخاب کنید");
      return;
    }
    setSaving(true);
    try {
      await base44.entities.Evaluation.create({
        ...form,
        punctuality: Number(form.punctuality),
        technical: Number(form.technical),
        teamwork: Number(form.teamwork),
        communication: Number(form.communication),
      });
      toast.success("ارزیابی ثبت شد");
      setOpen(false);
      setForm({ ...form, employee_name: "", notes: "" });
      onSaved?.();
    } catch (error) {
      console.error(error);
      toast.error("ثبت ارزیابی انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">ارزیابی جدید</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>ارزیابی عملکرد</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">کارشناس</label>
              <select
                className={fieldClass}
                value={form.employee_name}
                onChange={(event) => setForm((prev) => ({ ...prev, employee_name: event.target.value }))}
              >
                <option value="">انتخاب کنید…</option>
                {employees.map((item) => (
                  <option key={item.id} value={item.full_name}>
                    {item.full_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">دوره</label>
              <Input
                value={form.period}
                onChange={(event) => setForm((prev) => ({ ...prev, period: event.target.value }))}
                className="font-mono"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <ScorePicker label="نظم و حضور" value={form.punctuality} onChange={setScore("punctuality")} />
            <ScorePicker label="دانش فنی" value={form.technical} onChange={setScore("technical")} />
            <ScorePicker label="کار تیمی" value={form.teamwork} onChange={setScore("teamwork")} />
            <ScorePicker label="ارتباطات" value={form.communication} onChange={setScore("communication")} />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-muted-foreground">بازخورد</label>
            <Textarea
              rows={3}
              value={form.notes}
              onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
              placeholder="نقاط قوت و موارد قابل بهبود…"
            />
          </div>

          <DialogFooter className="gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "در حال ثبت…" : "ثبت ارزیابی"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
