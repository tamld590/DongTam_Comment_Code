"use client"

import * as React from "react"
import * as LabelPrimitive from "@radix-ui/react-label"

import { cn } from "@/lib/utils"

/**
 * A reusable Label component built on top of Radix UI's Label primitive.
 * Provides accessible form field labels with consistent styling.
 * 
 * @component
 * @example
 * <Label htmlFor="username">Username</Label>
 * <Input id="username" />
 */
function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        // Base styles for the label
        "flex items-center gap-2 text-sm leading-none font-medium select-none",
        // Disabled state styles
        "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50",
        // Peer disabled state (when the associated input is disabled)
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        // Allow for custom class overrides
        className
      )}
      {...props}
    />
  )
}

export { Label }
