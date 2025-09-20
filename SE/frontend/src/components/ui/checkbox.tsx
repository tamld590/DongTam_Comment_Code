"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Component Checkbox tùy chỉnh
 * - Xây dựng dựa trên Checkbox của Radix UI
 * - Hỗ trợ trạng thái checked/unchecked
 * - Có thể tùy chỉnh giao diện thông qua className
 * - Hỗ trợ dark mode
 * 
 * @param {React.ComponentProps<typeof CheckboxPrimitive.Root>} props - Các props của Checkbox
 * @returns {JSX.Element} Component Checkbox
 */
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        // Base styles
        "peer size-4 shrink-0 rounded-[4px] border shadow-xs transition-all outline-none",
        
        // Trạng thái bình thường
        "border-input dark:bg-input/30",
        
        // Khi được chọn
        "data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary",
        
        // Focus và focus-visible states
        "focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring",
        
        // Trạng thái lỗi
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        
        // Trạng thái disabled
        "disabled:cursor-not-allowed disabled:opacity-50",
        
        // Class tùy chỉnh từ người dùng
        className
      )}
      {...props}
    >
      {/* Indicator hiển thị khi checkbox được chọn */}
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current transition-none"
      >
        {/* Icon dấu tích */}
        <CheckIcon className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
