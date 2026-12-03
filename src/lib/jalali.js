const PERSIAN_MONTHS = [
  "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
  "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند",
];

export const WEEKDAYS = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];

const formatter = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

export function pad2(value) {
  return String(value).padStart(2, "0");
}

export function toJalali(date = new Date()) {
  const parts = formatter.formatToParts(date);
  const pick = (type) => Number(parts.find((part) => part.type === type)?.value ?? 0);
  return { year: pick("year"), month: pick("month"), day: pick("day") };
}

/** Persian week starts on Saturday → 0 */
export function weekdayIndex(date = new Date()) {
  return (date.getDay() + 1) % 7;
}

export function weekdayName(date = new Date()) {
  return WEEKDAYS[weekdayIndex(date)];
}

export function jalaliString(date = new Date()) {
  const { year, month, day } = toJalali(date);
  return `${year}/${pad2(month)}/${pad2(day)}`;
}

export function jalaliMonthName(month) {
  return PERSIAN_MONTHS[month - 1] ?? "";
}

/** Every day of a Jalali month, in order, with its weekday column (Saturday = 0). */
export function jalaliMonthDays(year, month) {
  const today = new Date();
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 45);
  const days = [];
  for (let i = 0; i < 95; i += 1) {
    const date = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + i);
    const jalali = toJalali(date);
    if (jalali.year === year && jalali.month === month) {
      days.push({
        day: jalali.day,
        weekday: weekdayIndex(date),
        jalali: `${jalali.year}/${pad2(jalali.month)}/${pad2(jalali.day)}`,
      });
    }
  }
  return days;
}
