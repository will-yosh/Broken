import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1 whitespace-nowrap font-medium transition-all disabled:pointer-events-none disabled:opacity-50 disabled:bg-[#f1efec] [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-[#1a1917] text-[#f7f6f4] hover:bg-[#4e4b46] active:bg-[#6a6660] focus-visible:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.4),0px_0px_0px_1px_#18181b,0px_0px_0px_2px_white,0px_0px_0px_4px_rgba(26,25,23,0.6)]",
        destructive:
          "bg-[#e11d48] text-[#f7f6f4] hover:bg-[#be123c] active:bg-[#9f1239] focus-visible:shadow-[0px_1px_2px_0px_rgba(190,18,60,0.4),0px_0px_0px_1px_#be123c,0px_0px_0px_2px_white,0px_0px_0px_4px_rgba(26,25,23,0.6)]",
        outline:
          "bg-white border border-[#f1efec] text-[#1a1917] hover:bg-[#f1efec] hover:border-[#e4e1dd] active:bg-[#e4e1dd] focus-visible:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.12),0px_0px_0px_1px_#f1efec,0px_0px_0px_2px_white,0px_0px_0px_4px_rgba(26,25,23,0.6)]",
        secondary:
          "bg-white border border-[#f1efec] text-[#1a1917] hover:bg-[#f1efec] hover:border-[#e4e1dd] active:bg-[#e4e1dd] focus-visible:shadow-[0px_1px_2px_0px_rgba(0,0,0,0.12),0px_0px_0px_1px_#f1efec,0px_0px_0px_2px_white,0px_0px_0px_4px_rgba(26,25,23,0.6)]",
        tertiary:
          "text-[#1a1917] hover:bg-black/5 active:bg-black/10",
        ghost:
          "text-[#1a1917] hover:bg-[#f1efec] active:bg-[#e4e1dd]",
        link: "text-[#1a1917] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-8 px-3 py-1.5 text-sm rounded-lg",
        sm: "h-6 px-2 py-1 text-xs rounded-md gap-1",
        lg: "h-10 px-4 py-2 text-base rounded-lg",
        icon: "size-8 rounded-lg",
        "icon-sm": "size-6 rounded-md",
        "icon-lg": "size-10 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
