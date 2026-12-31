"use client";

import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function ToggleGroup({ className, ...props }) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      type="single"
      className={cn("inline-flex h-10 overflow-hidden rounded-sweep border border-field bg-white", className)}
      {...props}
    />
  );
}

function ToggleGroupItem({ className, ...props }) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(
        "flex-1 px-3.5 font-semibold whitespace-nowrap transition-colors last:pr-5 hover:bg-hall focus-visible:-outline-offset-4 disabled:opacity-50 data-[state=on]:bg-ink data-[state=on]:text-white data-[state=on]:focus-visible:outline-white",
        className
      )}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
