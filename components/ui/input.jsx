import { cn } from "@/lib/utils";

const fieldClasses =
  "w-full min-w-0 border border-field bg-white px-3 text-base transition-colors hover:border-ink focus-visible:border-ink focus-visible:outline-offset-0 [&[readonly]]:border-line [&[readonly]]:bg-hall-light disabled:opacity-50 aria-invalid:border-danger md:text-[0.9375rem]";

function Input({ className, ...props }) {
  return <input data-slot="input" className={cn(fieldClasses, "h-10", className)} {...props} />;
}

export { Input, fieldClasses };
