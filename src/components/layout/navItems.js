import { ArrowRightLeft, CalendarDays, Gauge, LayoutDashboard, Phone } from "lucide-react";

export const NAV_ITEMS = [
  { to: "/", label: "صفحه اصلی", icon: LayoutDashboard, exact: true },
  { to: "/handover", label: "تحویل شیفت", icon: ArrowRightLeft },
  { to: "/schedule", label: "برنامه شیفت", icon: CalendarDays },
  { to: "/performance", label: "ارزیابی عملکرد", icon: Gauge },
  { to: "/phonebook", label: "دفترچه تلفن", icon: Phone },
];
