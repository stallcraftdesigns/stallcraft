"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, RefreshCw, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";
import { ContactActions } from "./contact-actions";
import { useLeads } from "./leads-context";
import { ago, formatDateTime, toDate } from "./lib/dates";
import { briefSummary, isNew, leadStatus, matchesSearch, parseBrief, parseFootprint } from "./lib/leads";
import { EmptyState, ErrorNotice } from "./page-parts";

const FILTERS = [
  { value: "new", label: "New", test: isNew },
  { value: "contacted", label: "Contacted", test: (lead) => leadStatus(lead) === "contacted" },
  { value: "all", label: "All", test: () => true },
];

export function LeadsPage() {
  const { leads, error, refreshing, reload, setStatus } = useLeads();
  const params = useSearchParams();
  const openId = params.get("id");
  const [filter, setFilter] = useState("new");
  const [query, setQuery] = useState("");
  const detailHeading = useRef(null);

  const visible = useMemo(() => {
    if (!leads) return [];
    const { test } = FILTERS.find((item) => item.value === filter);
    return leads.filter((lead) => test(lead) && matchesSearch(lead, query));
  }, [leads, filter, query]);

  const openLead = leads?.find((lead) => lead.id === openId);
  // With nothing opened, wide screens preview the first row; phones show the list.
  const shown = openLead ?? visible[0];

  // Next.js picks these up in useSearchParams without a trip to the server.
  const open = (id) => {
    const url = id ? `?id=${encodeURIComponent(id)}` : window.location.pathname;
    window.history[openId ? "replaceState" : "pushState"](null, "", url);
  };

  // On a phone the enquiry replaces the list, so move focus along with it.
  const previousId = useRef(openId);
  useEffect(() => {
    if (previousId.current === openId) return;
    const closed = previousId.current;
    previousId.current = openId;
    if (window.matchMedia("(min-width: 64rem)").matches) return;
    window.scrollTo(0, 0);
    if (openId) detailHeading.current?.focus();
    else document.getElementById(`lead-${closed}`)?.focus();
  }, [openId]);

  const changeStatus = async (lead, status) => {
    const before = leadStatus(lead);
    open(lead.id); // keep it on screen even if it has just left this filter
    if (await setStatus(lead, status)) {
      toast(`${lead.name || "Enquiry"} marked as ${status}`, {
        action: { label: "Undo", onClick: () => setStatus({ ...lead, status }, before) },
      });
    }
  };

  return (
    <div className="lg:grid lg:h-dvh lg:grid-cols-[minmax(20rem,26rem)_minmax(0,1fr)]">
      <section
        aria-label="Enquiry list"
        className={cn("flex min-h-0 flex-col lg:flex lg:border-r lg:border-line", openLead && "hidden")}
      >
        <div className="grid gap-4 border-b border-line px-4 pt-6 pb-4 lg:px-6">
          <div className="flex items-center justify-between">
            <h1 className="heading text-3xl">Enquiries</h1>
            <Button variant="ghost" size="icon" onClick={reload} disabled={refreshing} aria-label="Refresh enquiries" title="Refresh">
              <RefreshCw className={cn(refreshing && "animate-sc-spin")} />
            </Button>
          </div>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute top-3 left-3 size-4 text-muted" />
            <Input
              type="search"
              aria-label="Search enquiries"
              placeholder="Name, brand, phone, show"
              className="pl-9"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
          <ToggleGroup
            value={filter}
            onValueChange={(value) => {
              if (!value) return;
              setFilter(value);
              if (openId) open(null);
            }}
            aria-label="Filter by status"
            className="flex"
          >
            {FILTERS.map(({ value, label, test }) => (
              <ToggleGroupItem key={value} value={value}>
                {label} {leads && <span className="font-normal tabular-nums">{leads.filter(test).length}</span>}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="min-h-0 flex-1 lg:overflow-y-auto">
          {error && (
            <ErrorNotice
              className="m-4"
              title={leads ? "This list may be out of date" : "Enquiries didn't load"}
              message={error}
              onRetry={reload}
              busy={refreshing}
            />
          )}
          {!leads && !error && <ListSkeleton />}
          {leads && visible.length === 0 && (
            <div className="px-4 lg:px-6">
              <NothingToList total={leads.length} filter={filter} query={query} setFilter={setFilter} setQuery={setQuery} />
            </div>
          )}
          <p className="sr-only" role="status">
            {leads && `${visible.length} ${visible.length === 1 ? "enquiry" : "enquiries"} listed`}
          </p>
          <ul className="divide-y divide-line">
            {visible.map((lead) => (
              <li key={lead.id}>
                <LeadRow lead={lead} current={shown?.id === lead.id} onOpen={() => open(lead.id)} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-label="Enquiry"
        className={cn("min-w-0 lg:block lg:overflow-y-auto", !openLead && "hidden")}
      >
        {shown && (
          <LeadDetail
            key={shown.id}
            lead={shown}
            headingRef={detailHeading}
            onBack={() => open(null)}
            onStatus={(status) => changeStatus(shown, status)}
          />
        )}
      </section>
    </div>
  );
}

function LeadRow({ lead, current, onOpen }) {
  const received = toDate(lead.createdOn);
  const unread = isNew(lead);
  return (
    <button
      type="button"
      id={`lead-${lead.id}`}
      onClick={onOpen}
      aria-current={current ? "true" : undefined}
      className={cn(
        "grid w-full grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-0.5 px-4 py-3 text-left transition-colors hover:bg-hall-light focus-visible:-outline-offset-2 lg:px-6",
        current && "lg:bg-hall lg:hover:bg-hall"
      )}
    >
      <span className={cn("relative flex min-w-0 items-center gap-2 text-base", unread && "font-bold")}>
        <span className="truncate">{lead.name || "No name given"}</span>
        {unread && (
          <span className="size-2 shrink-0 rounded-full bg-orange">
            <span className="sr-only">, new</span>
          </span>
        )}
      </span>
      <span className="text-sm text-muted">{ago(received)}</span>
      <span className="col-span-2 truncate text-muted">{briefSummary(lead.message) || "No message"}</span>
    </button>
  );
}

function LeadDetail({ lead, headingRef, onBack, onStatus }) {
  const { details, text } = parseBrief(lead.message);
  const status = leadStatus(lead);
  return (
    <article className="px-4 pt-4 pb-12 lg:px-10 lg:pt-8">
      <Button variant="ghost" className="mb-4 -ml-4 lg:hidden" onClick={onBack}>
        <ArrowLeft aria-hidden />
        All enquiries
      </Button>

      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <h2 ref={headingRef} tabIndex={-1} className="heading text-3xl break-words outline-none lg:text-4xl">
            {lead.name || "No name given"}
          </h2>
          <p className="mt-2 text-muted">Received {formatDateTime(toDate(lead.createdOn))}</p>
        </div>
        <ToggleGroup value={status} onValueChange={(value) => value && onStatus(value)} aria-label="Status">
          <ToggleGroupItem value="new">New</ToggleGroupItem>
          <ToggleGroupItem value="contacted">Contacted</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <ContactActions lead={lead} />
      </div>

      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-base">
        <span className="break-all">{lead.phoneNo || <span className="text-muted">No phone number</span>}</span>
        <span className="break-all">{lead.email || <span className="text-muted">No email</span>}</span>
      </div>

      {details.length > 0 && <Brief details={details} />}

      <div className={cn("mt-9 max-w-[65ch]", details.length === 0 && "border-l-4 border-orange pl-5")}>
        {details.length > 0 && text && <h3 className="heading mb-3 text-xl">In their words</h3>}
        {text ? (
          <p className="text-lg leading-relaxed break-words whitespace-pre-line">{text}</p>
        ) : (
          details.length === 0 && <p className="text-muted">No message was written.</p>
        )}
      </div>
    </article>
  );
}

/** The facts a customer gave, set out like a job sheet, with the stall drawn to scale. */
function Brief({ details }) {
  const footprint = details.map((detail) => /size/i.test(detail.label) && parseFootprint(detail.value)).find(Boolean);
  return (
    <div className={cn("mt-8 grid items-center gap-8 bg-hall-light p-5 sm:p-7", footprint && "xl:grid-cols-[minmax(0,1fr)_17rem]")}>
      <dl className="grid gap-x-8 gap-y-5 min-[30rem]:grid-cols-2">
        {details.map((detail, index) => (
          <div key={index} className="min-w-0">
            <dt className="text-sm text-muted">{detail.label}</dt>
            <dd className="mt-0.5 text-lg leading-snug font-bold break-words">{detail.value}</dd>
          </div>
        ))}
      </dl>
      {footprint && <Footprint {...footprint} />}
    </div>
  );
}

function Footprint({ width, depth, unit, area }) {
  const longest = Math.max(width, depth);
  // One square per metre; feet and very large stands use a wider grid to stay readable.
  const step = longest > 40 ? 10 : longest > 20 ? 5 : 1;
  const line = longest / 220;
  return (
    <figure className="max-w-68">
      <svg
        viewBox={`${-line} ${-line} ${width + 2 * line} ${depth + 2 * line}`}
        role="img"
        aria-label={`Floor plan, ${width} by ${depth} ${unit}`}
        className="max-h-52 w-full"
        preserveAspectRatio="xMinYMid meet"
      >
        <rect width={width} height={depth} className="fill-carpet" />
        <g className="stroke-white/25" strokeWidth={line}>
          {Array.from({ length: Math.ceil(width / step) - 1 }, (_, i) => (
            <line key={`x${i}`} x1={(i + 1) * step} x2={(i + 1) * step} y1={0} y2={depth} />
          ))}
          {Array.from({ length: Math.ceil(depth / step) - 1 }, (_, i) => (
            <line key={`y${i}`} y1={(i + 1) * step} y2={(i + 1) * step} x1={0} x2={width} />
          ))}
        </g>
      </svg>
      <figcaption className="mt-2 text-sm text-muted">
        {area} {unit ? `sq ${unit}` : "in area"}, one square is {step} {unit}
      </figcaption>
    </figure>
  );
}

function NothingToList({ total, filter, query, setFilter, setQuery }) {
  if (query) {
    return (
      <EmptyState
        title="No matches"
        action={
          <Button variant="outline" onClick={() => (filter === "all" ? setQuery("") : setFilter("all"))}>
            {filter === "all" ? "Clear search" : "Search all enquiries"}
          </Button>
        }
      >
        Nothing under this filter matches “{query}”.
      </EmptyState>
    );
  }
  if (!total) {
    return <EmptyState title="No enquiries yet">Enquiries sent from the website’s contact form appear here.</EmptyState>;
  }
  return (
    <EmptyState
      title={filter === "new" ? "No new enquiries" : "None contacted yet"}
      action={
        <Button variant="outline" onClick={() => setFilter("all")}>
          Show all {total}
        </Button>
      }
    >
      {filter === "new" ? "Everyone who wrote in has been contacted." : "Mark an enquiry as contacted and it moves here."}
    </EmptyState>
  );
}

function ListSkeleton() {
  return (
    <div role="status" aria-label="Loading enquiries" className="divide-y divide-line">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="grid gap-2 px-4 py-3.5 lg:px-6">
          <Skeleton className="h-4 w-2/5" />
          <Skeleton className="h-3.5 w-4/5" />
        </div>
      ))}
    </div>
  );
}
