import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }) {
  return <div data-slot="skeleton" className={cn("animate-sc-pulse bg-hall", className)} {...props} />;
}

export { Skeleton };
