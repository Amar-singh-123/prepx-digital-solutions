import * as React from "react";

import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[100px] w-full rounded-md border border-[#D5D1C8] bg-white px-4 py-3 text-sm text-[#14171C] ring-offset-background placeholder:text-[#7B838E] focus-visible:outline-none focus-visible:border-[#0F4C5C] focus-visible:ring-2 focus-visible:ring-[#0F4C5C]/20 disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
