import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "w-full rounded-sm border border-line bg-[color:var(--surface)] px-4 py-3.5 text-[14.5px] text-[color:var(--text)] shadow-[var(--card-shadow)] transition-all duration-200 placeholder:text-bodytext/60 focus:border-gold focus:shadow-[0_0_0_3px_rgba(200,169,106,0.15)] focus:outline-none",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
