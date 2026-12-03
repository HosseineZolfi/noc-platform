import { useState } from "react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { fieldClass } from "@/lib/shiftStyles";
import { jalaliString } from "@/lib/jalali";
import { SHIFT_STYLES } from "@/lib/shiftStyles";

export default function NewHandoverDialog({ employees = [], onSaved }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    shift_type: "morning",
    from_name: "",
    to_name: "",
    summary: "",
    open_issues: "",
  });
  const [saving, setSaving] = useState(false);

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.from_name || !form.to_name || !form.summary.trim()) {
      toast.error("تحویل‌دهنده، تحویل‌گیرنده و خلاصه وضعیت الزامی است");
      return;
    }
    setSaving(true);
    try {
      await base44.entities.Handover.create({
        ...form,
        jalali_date: jalaliString(new Date()),
        status: "published",
      });
      toast.success("گزارش تحویل شیفت ثبت شد");
      setOpen(false);
      setForm({ shift_type: "morning", from_name: "", to_name: "", summary: "", open_issues: "" });
      onSaved?.();
    } catch (error) {
      console.error(error);
      toast.error("ثبت گزارش انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">گزارش جدید</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>تحویل شیفت</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">شیفت</label>
              <select className={fieldClass} value={form.shift_type} onChange={update("shift_type")}>
                {["morning", "evening", "night"].map((key) => (
                  <option key={key} value={key}>
                    {SHIFT_STYLES[key].label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">تحویل‌دهنده</label>
              <select className={fieldClass} value={form.from_name} onChange={update("from_name")}>
                <option value="">انتخاب…</option>
                {employees.map((item) => (
                  <option key={item.id} value={item.full_name}>
                    {item.full_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">تحویل‌گیرنده</label>
              <select className={fieldClass} value={form.to_name} onChange={update("to_name")}>
                <option value="">انتخاب…</option>
                {employees.map((item) => (
                  <option key={item.id} value={item.full_name}>
                    {item.full_name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted-foreground">خلاصه وضعیت شبکه</label>
            <Textarea
              rows={4}
              value={form.summary}
              onChange={update("summary")}
              placeholder="وضعیت کلی سرویس‌ها، رخدادهای شیفت و اقدامات انجام‌شده…"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted-foreground">موارد باز و پیگیری‌ها</label>
            <Textarea
              rows={3}
              value={form.open_issues}
              onChange={update("open_issues")}
              placeholder="هر موردی که شیفت بعدی باید پیگیری کند…"
            />
          </div>
          <DialogFooter className="gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "در حال ثبت…" : "ثبت گزارش"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
