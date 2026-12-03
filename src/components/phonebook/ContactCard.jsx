import { Mail, Phone } from "lucide-react";
import { initialsOf } from "@/lib/format";

export default function ContactCard({ contact }) {
  return (
    <article className="rounded-xl border border-border bg-card p-4 transition hover:border-primary/30">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
          {initialsOf(contact.full_name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{contact.full_name}</p>
          <p className="truncate text-[11px] text-muted-foreground">{contact.role_title || "—"}</p>
        </div>
        <span className="rounded-md border border-border bg-background/60 px-1.5 py-0.5 font-mono text-[10px] text-primary">
          {contact.layer ?? "—"}
        </span>
      </div>

      <div className="mt-3 space-y-1.5 text-[11px]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">تیم</span>
          <span className="text-foreground">{contact.team ?? "—"}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">همراه</span>
          <a
            href={contact.phone ? `tel:${contact.phone}` : undefined}
            className="flex items-center gap-1 font-mono text-primary hover:underline"
            dir="ltr"
          >
            <Phone className="h-3 w-3" />
            {contact.phone || "—"}
          </a>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-muted-foreground">داخلی</span>
          <span className="font-mono text-foreground" dir="ltr">
            {contact.internal_ext || "—"}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="shrink-0 text-muted-foreground">ایمیل</span>
          <span className="flex min-w-0 items-center gap-1 truncate text-foreground" dir="ltr">
            <Mail className="h-3 w-3 shrink-0 text-muted-foreground" />
            <span className="truncate">{contact.email || "—"}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
