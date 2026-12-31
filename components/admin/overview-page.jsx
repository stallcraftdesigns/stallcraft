"use client";

import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { ContactActions } from "./contact-actions";
import { CONTENT_TYPES, isLive } from "./content-types";
import { useLeads } from "./leads-context";
import { ago, toDate } from "./lib/dates";
import { briefSummary, isNew } from "./lib/leads";
import { useContent } from "./lib/use-content";
import { ErrorNotice } from "./page-parts";
import { StoredImage } from "./stored-image";

const SHOWN = 6;

export function OverviewPage() {
  return (
    <div className="grid gap-14 px-4 pt-6 pb-16 lg:px-10 lg:pt-9">
      <NewEnquiries />
      <WebsiteContent />
    </div>
  );
}

function headline(count) {
  if (count === 0) return "No new enquiries";
  return `${count} new ${count === 1 ? "enquiry" : "enquiries"}`;
}

function NewEnquiries() {
  const { leads, error, refreshing, reload, setStatus } = useLeads();

  if (!leads) {
    return (
      <section>
        <h1 className="heading text-3xl lg:text-5xl">Enquiries</h1>
        {error ? (
          <ErrorNotice className="mt-6" title="Enquiries didn't load" message={error} onRetry={reload} busy={refreshing} />
        ) : (
          <div role="status" aria-label="Loading enquiries" className="mt-8 grid gap-5">
            {[0, 1, 2].map((row) => (
              <Skeleton key={row} className="h-12" />
            ))}
          </div>
        )}
      </section>
    );
  }

  const waiting = leads.filter(isNew);
  const oldest = waiting.length > 1 ? toDate(waiting.findLast((lead) => toDate(lead.createdOn))?.createdOn) : null;

  const markContacted = async (lead) => {
    if (await setStatus(lead, "contacted")) {
      toast(`${lead.name || "Enquiry"} marked as contacted`, {
        action: { label: "Undo", onClick: () => setStatus({ ...lead, status: "contacted" }, "new") },
      });
    }
  };

  return (
    <section aria-labelledby="new-enquiries">
      <h1 id="new-enquiries" className="heading text-4xl lg:text-5xl">
        {headline(waiting.length)}
      </h1>
      <p className="mt-3 text-muted">
        {waiting.length === 0 && leads.length > 0 && "Everyone who wrote in has been contacted. "}
        {leads.length === 0 && "Enquiries sent from the website’s contact form appear here. "}
        {oldest && `Oldest received: ${ago(oldest)}. `}
        {leads.length > 0 && (
          <Link href="/admin/leads" className="font-semibold text-ink underline underline-offset-4 hover:decoration-2">
            See all {leads.length}
          </Link>
        )}
      </p>
      {error && (
        <ErrorNotice className="mt-6" title="This list may be out of date" message={error} onRetry={reload} busy={refreshing} />
      )}

      {waiting.length > 0 && (
        <ul className="mt-7 divide-y divide-line border-y border-ink">
          {waiting.slice(0, SHOWN).map((lead) => (
            <li
              key={lead.id}
              className="relative grid gap-x-6 gap-y-3 py-3.5 hover:bg-hall-light md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
            >
              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-4 md:justify-start">
                  <Link
                    href={`/admin/leads?id=${encodeURIComponent(lead.id)}`}
                    className="truncate text-base font-bold after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-ink"
                  >
                    {lead.name || "No name given"}
                  </Link>
                  <span className="shrink-0 text-sm text-muted">{ago(toDate(lead.createdOn))}</span>
                </div>
                <p className="truncate text-muted">{briefSummary(lead.message) || "No message"}</p>
              </div>
              <div className="relative flex items-center gap-1.5">
                <ContactActions lead={lead} compact />
                <Button
                  variant="outline"
                  className="ml-auto"
                  aria-label={`Mark contacted: ${lead.name || "no name given"}`}
                  onClick={() => markContacted(lead)}
                >
                  Mark contacted
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {waiting.length > SHOWN && (
        <Button asChild className="mt-5">
          <Link href="/admin/leads">See all {waiting.length} new</Link>
        </Button>
      )}
    </section>
  );
}

function WebsiteContent() {
  return (
    <section aria-labelledby="website-content">
      <h2 id="website-content" className="heading mb-6 text-2xl lg:text-3xl">
        On the website
      </h2>
      <div className="grid gap-x-8 gap-y-10 lg:grid-cols-6">
        <Section type={CONTENT_TYPES.home} className="lg:col-span-3">
          {([first]) => <StoredImage src={first.image} spec={CONTENT_TYPES.home.image} sizes="(min-width: 64rem) 40vw, 100vw" />}
        </Section>
        <Section type={CONTENT_TYPES.portfolio} className="lg:col-span-3">
          {(items) => (
            <div className="grid grid-cols-3 gap-1.5">
              {items.slice(0, 6).map((item) => (
                <StoredImage key={item.id} src={item.image} spec={CONTENT_TYPES.portfolio.image} sizes="14rem" />
              ))}
            </div>
          )}
        </Section>
        <Section type={CONTENT_TYPES.services} className="lg:col-span-2">
          {(items) => (
            <p className="line-clamp-4 text-lg leading-snug font-semibold">{items.map(CONTENT_TYPES.services.name).join(", ")}</p>
          )}
        </Section>
        <Section type={CONTENT_TYPES.brands} className="lg:col-span-2">
          {(items) => (
            <div className="grid grid-cols-3 gap-1.5">
              {items.slice(0, 6).map((item) => (
                <StoredImage key={item.id} src={item.image} spec={CONTENT_TYPES.brands.image} sizes="8rem" />
              ))}
            </div>
          )}
        </Section>
        <Section type={CONTENT_TYPES.testimonials} className="lg:col-span-2">
          {([first]) => (
            <figure className="border-l-4 border-orange pl-4">
              <blockquote className="line-clamp-3 text-base">{first.message}</blockquote>
              <figcaption className="mt-1.5 font-semibold">{CONTENT_TYPES.testimonials.name(first)}</figcaption>
            </figure>
          )}
        </Section>
      </div>
    </section>
  );
}

/** One kind of content: real counts, and a preview of what visitors see. */
function Section({ type, className, children }) {
  const { items, error, loading, reload } = useContent(type.endpoint);
  const live = items?.filter(isLive) ?? [];
  const hidden = (items?.length ?? 0) - live.length;
  return (
    <div className={cn("min-w-0", className)}>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h3>
          <Link href={type.href} className="text-base font-bold underline underline-offset-4 hover:decoration-2">
            {type.title}
          </Link>
        </h3>
        {items && (
          <p className="text-sm text-muted tabular-nums">
            {live.length} shown{hidden > 0 && `, ${hidden} hidden`}
          </p>
        )}
      </div>
      {error && !items && <ErrorNotice title="Didn’t load" message={error} onRetry={reload} busy={loading} />}
      {!items && !error && <Skeleton className="h-32" />}
      {items && live.length === 0 && <p className="text-muted">Visitors don’t see any yet.</p>}
      {live.length > 0 && children(live)}
    </div>
  );
}
