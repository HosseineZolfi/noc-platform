import { createFileRoute } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import { useCollection } from "@/hooks/useCollection";
import PageHeader from "@/components/common/PageHeader";
import HandoverCard from "@/components/handover/HandoverCard";
import NewHandoverDialog from "@/components/handover/NewHandoverDialog";

export const Route = createFileRoute("/_authed/handover")({
  head: () => ({ meta: [{ title: "تحویل شیفت | پلتفرم عملیات NOC" }] }),
  component: HandoverPage,
});

function HandoverPage() {
  const { data: handovers, loading, reload } = useCollection(
    () => base44.entities.Handover.list({ sort: "-created_date", limit: 50 }),
    [],
  );
  const { data: employees } = useCollection(
    () => base44.entities.Employee.filter({ is_active: true }, { sort: "full_name", limit: 100 }),
    [],
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="تحویل شیفت"
        subtitle="گزارش وضعیت شبکه داخلی در پایان هر شیفت"
        action={<NewHandoverDialog employees={employees} onSaved={reload} />}
      />

      {loading ? (
        <div className="rounded-xl border border-border bg-card p-10 text-center text-xs text-muted-foreground">
          در حال بارگذاری گزارش‌ها…
        </div>
      ) : handovers.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/50 p-10 text-center text-xs text-muted-foreground">
          هنوز گزارشی ثبت نشده است. با «گزارش جدید» اولین تحویل شیفت را ثبت کنید.
        </div>
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {handovers.map((item) => (
            <HandoverCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
