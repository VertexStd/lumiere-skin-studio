import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full resize-none rounded-sm border border-line bg-[color:var(--surface)] px-4 py-3.5 text-[14.5px] text-[color:var(--text)] shadow-[var(--card-shadow)] transition-all duration-200 placeholder:text-bodytext/60 focus:border-gold focus:shadow-[0_0_0_3px_rgba(200,169,106,0.15)] focus:outline-none",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
