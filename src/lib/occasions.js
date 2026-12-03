export const OCCASIONS = [
  { month: 9, day: 12, title: "روز جهانی معلولان" },
  { month: 9, day: 13, title: "روز بیمه" },
  { month: 9, day: 15, title: "روز حسابدار" },
  { month: 9, day: 16, title: "روز دانشجو" },
  { month: 9, day: 30, title: "شب یلدا" },
  { month: 10, day: 5, title: "روز ایمنی در برابر زلزله" },
  { month: 10, day: 15, title: "روز هوای پاک" },
];

/** Occasions from today onwards, across the coming months. */
export function upcomingOccasions(jalali, count = 4) {
  return OCCASIONS.filter(
    (item) => item.month > jalali.month || (item.month === jalali.month && item.day >= jalali.day),
  )
    .sort((a, b) => a.month - b.month || a.day - b.day)
    .slice(0, count)
    .map((item) => ({
      title: item.title,
      date: `1405/${String(item.month).padStart(2, "0")}/${String(item.day).padStart(2, "0")}`,
    }));
}
