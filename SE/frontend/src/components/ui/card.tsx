import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Component Card chính - Container chứa toàn bộ card
 * - Tạo một thẻ card với nền, viền và đổ bóng
 * - Hỗ trợ tùy chỉnh thông qua className
 * - Sử dụng flex layout với chiều dọc
 */
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        // Base styles cho card
        "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm",
        className
      )}
      {...props}
    />
  )
}

/**
 * Component CardHeader - Phần đầu của card
 * - Chứa tiêu đề, mô tả và có thể có nút hành động
 * - Sử dụng grid layout để sắp xếp các phần tử con
 * - Hỗ trợ responsive với container queries
 */
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        // Grid layout với 2 hàng tự động và các cột linh hoạt
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      )}
      {...props}
    />
  )
}

/**
 * Component CardTitle - Tiêu đề của card
 * - Chữ đậm và có kích thước lớn hơn
 * - Có thể tùy chỉnh thông qua className
 */
function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  )
}

/**
 * Component CardDescription - Mô tả cho card
 * - Chữ nhỏ hơn và có màu nhạt hơn so với tiêu đề
 * - Thường nằm ngay dưới tiêu đề
 */
function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

/**
 * Component CardAction - Chứa các nút hành động của card
 * - Thường nằm ở góc trên bên phải của card
 * - Tự động căn phải và có thể chứa nhiều nút
 */
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        // Vị trí trong grid của CardHeader
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

/**
 * Component CardContent - Phần nội dung chính của card
 * - Chứa nội dung chính của card
 * - Có padding ngang để tạo khoảng cách với viền
 */
function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-6", className)}
      {...props}
    />
  )
}

/**
 * Component CardFooter - Phần chân của card
 * - Thường chứa các nút hoặc thông tin bổ sung
 * - Có thể có đường viền phía trên
 * - Căn giữa các phần tử con theo chiều ngang
 */
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
