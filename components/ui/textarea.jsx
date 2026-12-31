import { cn } from "@/lib/utils";
import { fieldClasses } from "@/components/ui/input";

function Textarea({ className, ...props }) {
  return (
    <textarea data-slot="textarea" className={cn(fieldClasses, "min-h-24 py-2", className)} {...props} />
  );
}

export { Textarea };
