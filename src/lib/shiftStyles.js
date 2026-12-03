export const SHIFT_STYLES = {
  morning: { letter: "ص", label: "صبح", time: "08:00–16:00", className: "border-sky-500/25 bg-sky-500/15 text-sky-300" },
  evening: { letter: "ع", label: "عصر", time: "16:00–00:00", className: "border-amber-500/25 bg-amber-500/15 text-amber-300" },
  night: { letter: "ش", label: "شب", time: "00:00–08:00", className: "border-indigo-500/25 bg-indigo-500/15 text-indigo-300" },
  off: { letter: "ا", label: "استراحت", time: "—", className: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300" },
  oncall: { letter: "آ", label: "آنکال", time: "—", className: "border-destructive/30 bg-destructive/15 text-destructive" },
};

export const SHIFT_OPTIONS = [
  { value: "morning", label: "صبح (08:00–16:00)", start: "08:00", end: "16:00" },
  { value: "evening", label: "عصر (16:00–00:00)", start: "16:00", end: "00:00" },
  { value: "night", label: "شب (00:00–08:00)", start: "00:00", end: "08:00" },
  { value: "off", label: "استراحت", start: "", end: "" },
];

export const WEEKDAY_LETTERS = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

export const fieldClass =
  "h-10 w-full rounded-lg border border-input bg-background/60 px-3 text-sm text-foreground outline-none transition focus:border-primary/50 focus:ring-1 focus:ring-primary/30";
