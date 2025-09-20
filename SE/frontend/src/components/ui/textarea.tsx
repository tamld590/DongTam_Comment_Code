import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Component Textarea tạo một ô nhập văn bản nhiều dòng.
 * Hỗ trợ tùy chỉnh giao diện và có các trạng thái focus, disabled, invalid.
 * 
 * @component
 * @param {string} [className] - Các class CSS tùy chỉnh
 * @param {React.TextareaHTMLAttributes<HTMLTextAreaElement>} props - Các thuộc tính HTML textarea
 * 
 * @example
 * // Sử dụng cơ bản
 * <Textarea placeholder="Nhập nội dung..." />
 * 
 * @example
 * // Sử dụng với form và validation
 * <form>
 *   <Textarea 
 *     placeholder="Mô tả chi tiết"
 *     className="min-h-[100px]"
 *     aria-invalid={!!errors.description}
 *     {...register('description')}
 *   />
 * </form>
 */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        // Base styles
        "border-input flex min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base",
        // Placeholder style
        "placeholder:text-muted-foreground",
        // Focus state
        "focus-visible:border-ring focus-visible:ring-blue-500 focus-visible:ring-[1px]",
        // Invalid state
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        "aria-invalid:border-destructive",
        // Disabled state
        "disabled:cursor-not-allowed disabled:opacity-50",
        // Dark mode
        "dark:bg-input/30",
        // Other utilities
        "shadow-xs transition-[color,box-shadow] outline-none",
        // Responsive
        "md:text-sm",
        // Allow custom classes
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
