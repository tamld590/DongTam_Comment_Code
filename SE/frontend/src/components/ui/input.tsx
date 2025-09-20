import * as React from "react"

import { cn } from "@/lib/utils"
/**
 * Component Input đa năng
 * - Hỗ trợ tất cả các thuộc tính của thẻ input HTML thông thường
 * - Có thể tùy chỉnh thông qua className
 * - Hỗ trợ dark mode và các trạng thái focus, disabled, invalid
 */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"// Định danh cho việc testing/styling
      className={cn(
        // Base styles
        "flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base",
        // File input
        "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "file:text-foreground placeholder:text-muted-foreground ",
        // Selection
        "selection:bg-primary selection:text-primary-foreground",
        // Dark mode
        "dark:bg-input/30 border-input",
        // Focus
        "focus-visible:border-ring focus-visible:ring-blue-500 focus-visible:ring-[1px]",
        // Invalid
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        // Shadow and transition
        "shadow-xs transition-[color,box-shadow] outline-none",
        // Disabled
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        // Responsive text size
        "md:text-sm",
        // Custom className
        className
      )}
      {...props}
    />
  )
}

export { Input }
