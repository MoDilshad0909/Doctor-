import { cn } from "@/lib/utils";
import { forwardRef } from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, glass, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border text-card-foreground",
        glass ? "glass" : "bg-white dark:bg-slate-800 shadow-sm border-gray-100 dark:border-slate-700",
        className
      )}
      {...props}
    />
  )
);
Card.displayName = "Card";

export { Card };
