"use client"

import * as React from "react"
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

import { cn } from "@/lib/utils"
// Nơi tạo vùng cuộn tùy chỉnh giúp người dùng di chuyển screen sang chỗ nội dung dài bị che khuất bên rìa màn hình
/**
 * Component ScrollArea tạo vùng cuộn tùy chỉnh.
 * Cung cấp thanh cuộn tùy chỉnh với hiệu ứng mượt mà.
 * 
 * @component
 * @param {string} className - Các class CSS tùy chỉnh
 * @param {React.ReactNode} children - Nội dung bên trong vùng cuộn
 * @example
 * <ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
 *   Nội dung dài ở đây...
 * </ScrollArea>
 */
function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      {/* Viewport chứa nội dung có thể cuộn */}
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="focus-visible:ring-ring/50 size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:outline-1"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      
      {/* Thanh cuộn tùy chỉnh */}
      <ScrollBar />
      
      {/* Góc giữa thanh cuộn ngang và dọc (nếu có) */}
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

/**
 * Component ScrollBar tạo thanh cuộn tùy chỉnh.
 * Hỗ trợ cả hướng dọc và ngang.
 * 
 * @component
 * @param {string} className - Các class CSS tùy chỉnh
 * @param {'vertical'|'horizontal'} [orientation='vertical'] - Hướng của thanh cuộn
 */
function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        // Kiểu dáng cơ bản cho thanh cuộn
        "flex touch-none p-px transition-colors select-none",
        // Kiểu dáng khi thanh cuộn dọc
        orientation === "vertical" &&
          "h-full w-2.5 border-l border-l-transparent",
        // Kiểu dáng khi thanh cuộn ngang
        orientation === "horizontal" &&
          "h-2.5 flex-col border-t border-t-transparent",
        // Cho phép ghi đè class tùy chỉnh
        className
      )}
      {...props}
    >
      {/* Phần thanh cuộn có thể kéo */}
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className="bg-border relative flex-1 rounded-full"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  )
}

export { ScrollArea, ScrollBar }
