"use client"

import * as React from "react"
import * as PopoverPrimitive from "@radix-ui/react-popover"

import { cn } from "@/lib/utils"
//Nơi menu điều hướng phụ (cái dropdown hiện lên sau khi click vào nút or avatar)
/**
 * Component Popover gốc cung cấp ngữ cảnh cho popover.
 * Bản thân nó không render gì nhưng cung cấp trạng thái cho popover.
 * 
 * @component
 * @example
 * <Popover>
 *   <PopoverTrigger>Open</PopoverTrigger>
 *   <PopoverContent>Content</PopoverContent>
 * </Popover>
 */
function Popover({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}

/**
 * Phần tử kích hoạt để mở/đóng popover.
 * Thường là một nút hoặc phần tử có thể nhấp mà người dùng tương tác.
 * 
 * @component
 * @example
 * <PopoverTrigger>Click me</PopoverTrigger>
 */
function PopoverTrigger({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

/**
 * Phần tử chứa nội dung hiển thị khi popover mở.
 * Bao gồm các hiệu ứng chuyển động và logic định vị.
 * 
 * @component
 * @param {string} [className] - Các class CSS bổ sung
 * @param {'start'|'center'|'end'} [align='center'] - Căn chỉnh nội dung so với phần tử kích hoạt
 * @param {number} [sideOffset=4] - Khoảng cách tính bằng pixel từ phần tử kích hoạt
 * @example
 * <PopoverContent>Popover content goes here</PopoverContent>
 */
function PopoverContent({
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          // Kiểu dáng cơ bản
          "bg-popover text-popover-foreground z-50 w-72 rounded-md border p-4 shadow-md outline-hidden",
          // Hiệu ứng chuyển động
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          // Hiệu ứng mờ dần
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          // Hiệu ứng phóng to/thu nhỏ
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          // Hiệu ứng trượt theo hướng
          "data-[side=bottom]:slide-in-from-top-2",
          "data-[side=left]:slide-in-from-right-2",
          "data-[side=right]:slide-in-from-left-2",
          "data-[side=top]:slide-in-from-bottom-2",
          // Điểm gốc cho hiệu ứng chuyển động
          "origin-(--radix-popover-content-transform-origin)",
          // Cho phép ghi đè class tùy chỉnh
          className
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  )
}

/**
 * Phần tử neo tùy chọn mà popover sẽ định vị tương đối.
 * Nếu không được cung cấp, popover sẽ định vị tương đối so với phần tử kích hoạt.
 * 
 * @component
 * @example
 * <Popover>
 *   <PopoverAnchor asChild>
 *     <div>Reference element</div>
 *   </PopoverAnchor>
 *   <PopoverContent>Content</PopoverContent>
 * </Popover>
 */
function PopoverAnchor({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor }
