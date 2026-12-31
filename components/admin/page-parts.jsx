import { CircleAlert, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PageHeader({ title, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <h1 className="heading text-3xl lg:text-4xl">{title}</h1>
      {children}
    </div>
  );
}

export function Spinner({ className }) {
  return <LoaderCircle aria-hidden className={cn("size-4 animate-sc-spin", className)} />;
}

export function ErrorNotice({ title, message, onRetry, busy, className }) {
  return (
    <div role="alert" className={cn("flex flex-wrap items-center gap-x-4 gap-y-3 bg-danger-light p-4", className)}>
      <CircleAlert aria-hidden className="size-5 shrink-0 text-danger" />
      <div className="min-w-0 flex-1 basis-48">
        <p className="font-semibold">{title}</p>
        <p>{message}</p>
      </div>
      {onRetry && (
        <Button variant="outline" onClick={onRetry} disabled={busy}>
          {busy && <Spinner />}
          Try again
        </Button>
      )}
    </div>
  );
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="flex flex-col items-start gap-2 py-12">
      <p className="heading text-xl">{title}</p>
      {children && <p className="max-w-prose text-muted">{children}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
