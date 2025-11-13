"use client";

import * as React from "react";
import { cn } from "@/lib/utils"; // optional — see below

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-full font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2";
    const variants = {
      default: "bg-white text-black hover:bg-gray-200",
      outline:
        "border border-white text-white hover:bg-white hover:text-black",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], "px-6 py-2", className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
