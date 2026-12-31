"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { api } from "./lib/api";
import { isNew, sortNewestFirst } from "./lib/leads";

const LeadsContext = createContext(null);

/**
 * One copy of the leads for the whole admin, so the count in the menu, the
 * overview and the enquiries page never disagree. Refreshes when the tab
 * becomes visible again, because people leave this open all day.
 */
export function LeadsProvider({ children }) {
  const [leads, setLeads] = useState(null);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const latestRequest = useRef(0);

  const reload = useCallback(async () => {
    const request = ++latestRequest.current;
    setRefreshing(true);
    try {
      const data = await api("leads");
      if (request !== latestRequest.current) return;
      setLeads(sortNewestFirst(data ?? []));
      setError(null);
    } catch (reason) {
      if (request === latestRequest.current) setError(reason.message);
    } finally {
      if (request === latestRequest.current) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    reload();
    const onVisible = () => document.visibilityState === "visible" && reload();
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [reload]);

  const setStatus = useCallback(async (lead, status) => {
    const apply = (value) =>
      setLeads((all) => all.map((item) => (item.id === lead.id ? { ...item, status: value } : item)));
    const previous = lead.status;
    latestRequest.current++; // a refresh already in flight would bring back the old status
    setRefreshing(false);
    apply(status);
    try {
      await api(`leads/${lead.id}`, { method: "PUT", json: { status } });
      return true;
    } catch (reason) {
      apply(previous);
      toast.error(`${lead.name || "The enquiry"} wasn't updated. ${reason.message}`);
      return false;
    }
  }, []);

  const value = useMemo(
    () => ({
      leads,
      error,
      refreshing,
      reload,
      setStatus,
      newCount: leads ? leads.filter(isNew).length : null,
    }),
    [leads, error, refreshing, reload, setStatus]
  );

  return <LeadsContext.Provider value={value}>{children}</LeadsContext.Provider>;
}

export function useLeads() {
  return useContext(LeadsContext);
}
