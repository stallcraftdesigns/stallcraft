import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-sweep font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-orange text-ink hover:bg-orange-hover",
        ink: "bg-ink text-white hover:bg-carpet",
        outline: "border border-field bg-white text-ink hover:border-ink hover:bg-hall-light",
        ghost: "text-ink hover:bg-hall",
        destructive: "bg-danger text-white hover:bg-[#8f1d17]",
      },
      size: {
        default: "h-10 pr-5 pl-4",
        lg: "h-12 pr-7 pl-5 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

function Button({ className, variant, size, asChild = false, type, ...props }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      type={asChild ? undefined : type ?? "button"}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
