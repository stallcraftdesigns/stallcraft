"use client";

import { useMemo, useRef, useState } from "react";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ConfirmDialog } from "./confirm-dialog";
import { ContentForm } from "./content-form";
import { ContentLayout, ContentSkeleton } from "./content-layouts";
import { CONTENT_TYPES, isLive } from "./content-types";
import { api } from "./lib/api";
import { useContent } from "./lib/use-content";
import { EmptyState, ErrorNotice, PageHeader } from "./page-parts";

const FILTERS = [
  { value: "all", label: "All", test: () => true },
  { value: "live", label: "On website", test: isLive },
  { value: "hidden", label: "Hidden", test: (item) => !isLive(item) },
];

/** Browse, add, edit, show or hide, and delete for one entry of CONTENT_TYPES. */
export function ContentManager({ kind }) {
  const type = CONTENT_TYPES[kind];
  const { items, setItems, error, loading, reload } = useContent(type.endpoint);
  const [filter, setFilter] = useState("all");
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(undefined); // undefined: closed, null: adding
  const [deleting, setDeleting] = useState(null);
  const [deleteState, setDeleteState] = useState({ busy: false, error: null });
  const [switching, setSwitching] = useState([]);
  const heading = useRef(null);

  const groupField = type.fields.find((field) => field.name === type.groupBy);
  const groupLabel = (item) =>
    groupField?.options.find((option) => option.value === item[type.groupBy])?.label ?? item[type.groupBy];

  const visible = useMemo(() => {
    const { test } = FILTERS.find((option) => option.value === filter);
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return (items ?? []).filter((item) => {
      const text = `${type.name(item) ?? ""} ${item[type.detail] ?? ""}`.toLowerCase();
      return (
        test(item) &&
        (group === "all" || item[type.groupBy] === group) &&
        words.every((word) => text.includes(word))
      );
    });
  }, [items, filter, group, query, type]);

  const filtered = filter !== "all" || group !== "all" || query.trim() !== "";
  const clearFilters = () => {
    setFilter("all");
    setGroup("all");
    setQuery("");
  };

  const setLive = async (item, live) => {
    const status = live ? "active" : "inactive";
    const apply = (value) =>
      setItems((all) => all.map((other) => (other.id === item.id ? { ...other, status: value } : other)));
    setSwitching((ids) => [...ids, item.id]);
    apply(status);
    try {
      const request = { method: "PUT" };
      if (type.image) {
        request.form = new FormData();
        request.form.append("status", status);
      } else {
        request.json = { status };
      }
      await api(`${type.endpoint}/${item.id}`, request);
      toast(`${type.name(item)} is ${live ? "on the website" : "hidden"}`);
    } catch (reason) {
      apply(item.status);
      toast.error(`${type.name(item)} wasn't changed. ${reason.message}`);
    } finally {
      setSwitching((ids) => ids.filter((id) => id !== item.id));
    }
  };

  const remove = async () => {
    setDeleteState({ busy: true, error: null });
    try {
      await api(`${type.endpoint}/${deleting.id}`, { method: "DELETE" });
      setItems((all) => all.filter((item) => item.id !== deleting.id));
      toast(`${type.name(deleting)} deleted`);
      setDeleting(null);
      setDeleteState({ busy: false, error: null });
      // The button that opened the dialog is gone, so give focus somewhere to go.
      setTimeout(() => heading.current?.focus(), 50);
    } catch (reason) {
      setDeleteState({ busy: false, error: `Not deleted. ${reason.message}` });
    }
  };

  const addButton = (
    <Button onClick={() => setEditing(null)}>
      <Plus aria-hidden />
      Add {type.one}
    </Button>
  );

  return (
    <div className="px-4 pt-6 pb-16 lg:px-10 lg:pt-9">
      <div ref={heading} tabIndex={-1} className="outline-none">
        <PageHeader title={type.title}>{addButton}</PageHeader>
      </div>
      {type.intro && <p className="-mt-3 mb-6 max-w-prose text-muted">{type.intro}</p>}

      {error && (
        <ErrorNotice
          className="mb-6"
          title={items ? "This list may be out of date" : `${type.title} didn't load`}
          message={error}
          onRetry={reload}
          busy={loading}
        />
      )}

      {items?.length === 0 && (
        <EmptyState title="Nothing here yet" action={addButton}>
          {type.emptyText}
        </EmptyState>
      )}

      {items?.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-3">
          <ToggleGroup
            value={filter}
            onValueChange={(value) => value && setFilter(value)}
            aria-label="Filter by visibility"
            className="flex w-full sm:w-auto"
          >
            {FILTERS.map(({ value, label, test }) => (
              <ToggleGroupItem key={value} value={value}>
                {label} <span className="font-normal tabular-nums">{items.filter(test).length}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          {groupField && (
            <Select value={group} onValueChange={setGroup}>
              <SelectTrigger aria-label={`Filter by ${groupField.label.toLowerCase()}`} className="w-full sm:w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types of work</SelectItem>
                {groupField.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <div className="relative w-full sm:ml-auto sm:w-64">
            <Search aria-hidden className="pointer-events-none absolute top-3 left-3 size-4 text-muted" />
            <Input
              type="search"
              aria-label={`Search ${type.title.toLowerCase()}`}
              placeholder="Search"
              className="pl-9"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>
      )}

      {!items && !error && <ContentSkeleton type={type} />}

      {items?.length > 0 && visible.length === 0 && filtered && (
        <EmptyState
          title="No matches"
          action={
            <Button variant="outline" onClick={clearFilters}>
              Show all {items.length}
            </Button>
          }
        >
          No {type.one} fits this search and filter.
        </EmptyState>
      )}

      {visible.length > 0 && (
        <ContentLayout
          type={type}
          items={visible}
          nameOf={(item) => type.name(item) || "Untitled"}
          groupLabel={groupLabel}
          actions={{
            switching,
            setLive,
            edit: setEditing,
            remove: (item) => {
              setDeleteState({ busy: false, error: null });
              setDeleting(item);
            },
          }}
        />
      )}

      {editing !== undefined && (
        <ContentForm
          key={editing?.id ?? "new"}
          type={type}
          item={editing}
          onClose={() => setEditing(undefined)}
          onSaved={(name) => {
            toast(editing ? `${name} saved` : `${name} added`);
            setEditing(undefined);
            reload();
          }}
        />
      )}

      <ConfirmDialog
        open={deleting !== null}
        title={`Delete ${deleting ? type.name(deleting) || "this item" : ""}?`}
        description={`This removes the ${type.one}${type.image ? " and its picture" : ""} for good. To take it off the website but keep it, hide it instead.`}
        error={deleteState.error}
        busy={deleteState.busy}
        cancel="Keep it"
        confirm={`Delete ${type.one}`}
        onCancel={() => setDeleting(null)}
        onConfirm={remove}
      />
    </div>
  );
}
