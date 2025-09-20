import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Định nghĩa các biến thể (variants) của button sử dụng class-variance-authority
 * - Cung cấp nhiều kiểu dáng và kích thước khác nhau cho button
 * - Hỗ trợ responsive và dark mode
 */
const buttonVariants = cva(
  // Base styles áp dụng cho tất cả các button
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    // Các biến thể (variants) của button
    variants: {
      // Các kiểu dáng (variant) khác nhau
      variant: {
        // Kiểu mặc định - nút chính với màu nền chính
        default:
          "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        
        // Kiểu nguy hiểm - thường dùng cho các hành động xóa hoặc hủy
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        
        // Kiểu viền - có viền và nền trong suốt
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        
        // Kiểu thứ cấp - ít nổi bật hơn kiểu mặc định
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        
        // Kiểu ghost - không có nền, chỉ hiển thị khi hover
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        
        // Kiểu liên kết - giống một liên kết văn bản
        link: "text-primary underline-offset-4 hover:underline",
      },
      
      // Các kích thước (size) khác nhau
      size: {
        // Kích thước mặc định
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        
        // Kích thước nhỏ
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        
        // Kích thước lớn
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        
        // Kích thước icon vuông
        icon: "size-9",
      },
    },
    
    // Giá trị mặc định cho các biến thể
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/**
 * Component Button chính
 * - Component linh hoạt với nhiều kiểu dáng và kích thước
 * - Hỗ trợ render như một button thông thường hoặc một component tùy chỉnh thông qua prop `asChild`
 * - Tích hợp với hệ thống theme và hỗ trợ dark mode
 */
function Button({
  className,
  variant,
  size,
  asChild = false, // Cho phép render như một component tùy chỉnh
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  // Sử dụng Slot nếu asChild=true, ngược lại sử dụng thẻ button mặc định
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      // Kết hợp các class từ buttonVariants với className được truyền vào
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
