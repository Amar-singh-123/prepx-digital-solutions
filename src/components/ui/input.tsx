import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-md border border-[#D5D1C8] bg-white px-4 py-2.5 text-sm text-[#14171C] ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#14171C] placeholder:text-[#7B838E] focus-visible:outline-none focus-visible:border-[#0F4C5C] focus-visible:ring-2 focus-visible:ring-[#0F4C5C]/20 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
