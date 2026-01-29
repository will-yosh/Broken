"use client"

import * as React from "react"
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

import { cn } from "@/lib/utils"

const TooltipProvider = TooltipPrimitive.Provider

const Tooltip = TooltipPrimitive.Root

const TooltipTrigger = TooltipPrimitive.Trigger

const TooltipContent = React.forwardRef<
  React.ComponentRef<typeof TooltipPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 4, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      className={cn(
        "z-50 max-w-[280px] overflow-hidden rounded-xs bg-[#1a1917] px-2 py-1 text-xs leading-4 text-[#f7f6f4] animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )}
      {...props}
    />
  </TooltipPrimitive.Portal>
))
TooltipContent.displayName = TooltipPrimitive.Content.displayName

/**
 * TooltipTitle - For tooltips with a title and description (vertical layout)
 */
const TooltipTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-xs leading-4 text-[#f7f6f4]", className)}
    {...props}
  />
))
TooltipTitle.displayName = "TooltipTitle"

/**
 * TooltipDescription - For secondary/muted text in tooltips
 */
const TooltipDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-xs leading-4 text-[#9e9b95]", className)}
    {...props}
  />
))
TooltipDescription.displayName = "TooltipDescription"

/**
 * TooltipRow - For horizontal layouts with label + value
 */
const TooltipRow = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center gap-2", className)}
    {...props}
  />
))
TooltipRow.displayName = "TooltipRow"

/**
 * TooltipLabel - For muted labels in horizontal layouts
 */
const TooltipLabel = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn("shrink-0 text-xs leading-4 text-[#9e9b95]", className)}
    {...props}
  />
))
TooltipLabel.displayName = "TooltipLabel"

/**
 * TooltipValue - For primary values in horizontal layouts
 */
const TooltipValue = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={cn("text-xs leading-4 text-[#f7f6f4]", className)}
    {...props}
  />
))
TooltipValue.displayName = "TooltipValue"

export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
  TooltipTitle,
  TooltipDescription,
  TooltipRow,
  TooltipLabel,
  TooltipValue,
}
