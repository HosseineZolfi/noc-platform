import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useCollection } from "@/hooks/useCollection";
import PageHeader from "@/components/common/PageHeader";
import ContactCard from "@/components/phonebook/ContactCard";
import NewContactDialog from "@/components/phonebook/NewContactDialog";

export const Route = createFileRoute("/_authed/phonebook")({
  head: () => ({ meta: [{ title: "دفترچه تلفن | پلتفرم عملیات NOC" }] }),
  component: PhonebookPage,
});

function PhonebookPage() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const { data: contacts, loading, reload } = useCollection(
    () =>
      base44.entities.Employee.filter(query ? { full_name: { $regex: query } } : {}, {
        sort: "full_name",
        limit: 100,
      }),
    [query],
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="دفترچه تلفن"
        subtitle="تماس سریع با کارشناسان تیم عملیات شبکه"
        action={<NewContactDialog onSaved={reload} />}
      />

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="جستجوی نام کارشناس…"
            className="h-10 w-full rounded-lg border border-input bg-background/60 pr-9 pl-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/50 focus:ring-1 focus:ring-primary/30"
          />
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">{contacts.length} کارشناس</span>
      </div>

      {loading ? (
        <div className="rounded-xl border border-border bg-card p-10 text-center text-xs text-muted-foreground">
          در حال بارگذاری مخاطبان…
        </div>
      ) : contacts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/50 p-10 text-center text-xs text-muted-foreground">
          مخاطبی پیدا نشد. با «افزودن کارشناس» تیم را ثبت کنید.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      )}
    </div>
  );
}
