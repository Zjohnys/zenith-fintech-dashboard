import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "secondary" | "white"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-2xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
          {
            "bg-[var(--color-zenith-cyan)] text-white hover:bg-[var(--color-zenith-cyan-dark)]": variant === "default",
            "border-2 border-[var(--color-zenith-text-dark)] bg-transparent hover:bg-black/5": variant === "outline",
            "bg-[var(--color-zenith-gray-100)] text-[var(--color-zenith-text-dark)] hover:bg-[var(--color-zenith-gray-200)]": variant === "secondary",
            "hover:bg-[var(--color-zenith-gray-100)] text-[var(--color-zenith-text-dark)]": variant === "ghost",
            "bg-white text-[var(--color-zenith-text-dark)] hover:bg-gray-50 shadow-sm": variant === "white",
            "h-12 px-4 py-2": size === "default",
            "h-9 rounded-xl px-3": size === "sm",
            "h-14 rounded-3xl px-8 text-base": size === "lg",
            "h-12 w-12": size === "icon",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
