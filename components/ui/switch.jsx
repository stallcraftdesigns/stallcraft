"use client";

import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function Switch({ className, ...props }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-field transition-colors before:absolute before:-inset-2.5 disabled:opacity-50 data-[state=checked]:bg-live",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="block size-4.5 translate-x-[3px] rounded-full bg-white transition-transform data-[state=checked]:translate-x-[23px]" />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
