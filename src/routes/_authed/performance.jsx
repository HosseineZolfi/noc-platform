import { createFileRoute } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import { useCollection } from "@/hooks/useCollection";
import PageHeader from "@/components/common/PageHeader";
import EvaluationCard from "@/components/performance/EvaluationCard";
import NewEvaluationDialog from "@/components/performance/NewEvaluationDialog";

export const Route = createFileRoute("/_authed/performance")({
  head: () => ({ meta: [{ title: "ارزیابی عملکرد | پلتفرم عملیات NOC" }] }),
  component: PerformancePage,
});

function PerformancePage() {
  const { data: evaluations, loading, reload } = useCollection(
    () => base44.entities.Evaluation.list({ sort: "-created_date", limit: 60 }),
    [],
  );
  const { data: employees } = useCollection(
    () => base44.entities.Employee.filter({ is_active: true }, { sort: "full_name", limit: 100 }),
    [],
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="ارزیابی عملکرد"
        subtitle="امتیازدهی دوره‌ای به کارشناسان پشتیبانی IT"
        action={<NewEvaluationDialog employees={employees} onSaved={reload} />}
      />

      {loading ? (
        <div className="rounded-xl border border-border bg-card p-10 text-center text-xs text-muted-foreground">
          در حال بارگذاری ارزیابی‌ها…
        </div>
      ) : evaluations.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/50 p-10 text-center text-xs text-muted-foreground">
          هنوز ارزیابی‌ای ثبت نشده است. با «ارزیابی جدید» شروع کنید.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {evaluations.map((item) => (
            <EvaluationCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
