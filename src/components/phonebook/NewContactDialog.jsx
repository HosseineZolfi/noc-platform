import { useState } from "react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { fieldClass } from "@/lib/shiftStyles";

const EMPTY = {
  full_name: "",
  role_title: "",
  team: "شبکه",
  layer: "L1",
  phone: "",
  internal_ext: "",
  email: "",
};

export default function NewContactDialog({ onSaved }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (!form.full_name.trim()) {
      toast.error("نام کارشناس را وارد کنید");
      return;
    }
    setSaving(true);
    try {
      await base44.entities.Employee.create({ ...form, is_active: true });
      toast.success("کارشناس اضافه شد");
      setOpen(false);
      setForm(EMPTY);
      onSaved?.();
    } catch (error) {
      console.error(error);
      toast.error("افزودن کارشناس انجام نشد");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">افزودن کارشناس</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>کارشناس جدید</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">نام و نام خانوادگی</label>
              <Input value={form.full_name} onChange={update("full_name")} placeholder="مثلاً آریا کریمی" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">عنوان شغلی</label>
              <Input value={form.role_title} onChange={update("role_title")} placeholder="کارشناس شبکه" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">تیم</label>
              <select className={fieldClass} value={form.team} onChange={update("team")}>
                {["شبکه", "دواپس", "امنیت", "سیستم‌ها", "پشتیبانی"].map((team) => (
                  <option key={team} value={team}>
                    {team}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">لایه</label>
              <select className={fieldClass} value={form.layer} onChange={update("layer")}>
                {["L1", "L2", "L3"].map((layer) => (
                  <option key={layer} value={layer}>
                    {layer}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">شماره همراه</label>
              <Input value={form.phone} onChange={update("phone")} placeholder="0912…" dir="ltr" className="font-mono" />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted-foreground">داخلی</label>
              <Input
                value={form.internal_ext}
                onChange={update("internal_ext")}
                placeholder="2201"
                dir="ltr"
                className="font-mono"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted-foreground">ایمیل سازمانی</label>
            <Input value={form.email} onChange={update("email")} placeholder="name@company.ir" dir="ltr" />
          </div>
          <DialogFooter className="gap-2 pt-1">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              انصراف
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? "در حال ثبت…" : "افزودن"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
