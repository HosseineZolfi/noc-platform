import { createFileRoute } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { useCollection } from "@/hooks/useCollection";
import { greeting } from "@/lib/format";
import { jalaliString, toJalali, weekdayName } from "@/lib/jalali";
import { upcomingOccasions } from "@/lib/occasions";
import GreetingBanner from "@/components/dashboard/GreetingBanner";
import QuickAccess from "@/components/dashboard/QuickAccess";
import UpcomingEvents from "@/components/dashboard/UpcomingEvents";
import LiveShiftTable from "@/components/dashboard/LiveShiftTable";
import AttendancePanel from "@/components/dashboard/AttendancePanel";

export const Route = createFileRoute("/_authed/")({
  head: () => ({ meta: [{ title: "صفحه اصلی | پلتفرم عملیات NOC" }] }),
  component: DashboardPage,
});

function DashboardPage() {
  const { user } = useAuth();
  const now = new Date();
  const jalali = toJalali(now);
  const today = jalaliString(now);
  const events = upcomingOccasions(jalali, 4);

  const { data: shifts } = useCollection(
    () => base44.entities.Shift.filter({ jalali_date: today }, { limit: 50 }),
    [today],
  );

  const mine = shifts.find((item) => item.employee_name === user?.full_name);
  const current = mine ?? shifts.find((item) => item.status === "working") ?? shifts[0] ?? null;

  return (
    <div className="space-y-5">
      <GreetingBanner
        greeting={greeting(now)}
        name={user?.full_name || "مهندس شیفت"}
        jalali={today}
        weekday={weekdayName(now)}
        occasion={events[0]?.title}
        shiftStart={current?.start_time || "—"}
        shiftEnd={current?.end_time || "—"}
        checkIn={current?.check_in}
        checkOut={current?.check_out}
      />

      <div className="grid gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <UpcomingEvents items={events} />
        </div>
        <div className="xl:col-span-5">
          <QuickAccess />
        </div>
      </div>

      <LiveShiftTable rows={shifts} dateLabel={today} />

      <AttendancePanel />
    </div>
  );
}
