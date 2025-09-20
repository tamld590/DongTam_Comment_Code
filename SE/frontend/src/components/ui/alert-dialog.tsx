"use client"

import * as React from "react"
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

/**
 * Component AlertDialog chính - Root component của hộp thoại cảnh báo
 * - Quản lý trạng thái mở/đóng của dialog
 * - Cung cấp ngữ cảnh cho các component con
 */
function AlertDialog({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

/**
 * Component AlertDialogTrigger - Nút kích hoạt hiển thị dialog
 * - Thường là một button mà khi click sẽ mở dialog
 * - Có thể là bất kỳ element nào có thể tương tác
 */
function AlertDialogTrigger({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return (
    <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
  )
}

/**
 * Component AlertDialogPortal - Render dialog ra khỏi DOM gốc
 * - Đảm bảo dialog luôn hiển thị đúng vị trí
 * - Thường được sử dụng nội bộ bởi AlertDialogContent
 */
function AlertDialogPortal({
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Portal>) {
  return (
    <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
  )
}

/**
 * Component AlertDialogOverlay - Lớp phủ mờ phía sau dialog
 * - Tạo hiệu ứng tập trung vào dialog
 * - Tự động đóng dialog khi click vào overlay (tùy cấu hình)
 */
function AlertDialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
  return (
    <AlertDialogPrimitive.Overlay
      data-slot="alert-dialog-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      )}
      {...props}
    />
  )
}

/**
 * Component AlertDialogContent - Nội dung chính của dialog
 * - Chứa toàn bộ nội dung hiển thị trong dialog
 * - Tự động căn giữa màn hình
 * - Có hiệu ứng mở/đóng mượt mà
 */
function AlertDialogContent({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content>) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        )}
        {...props}
      />
    </AlertDialogPortal>
  )
}

/**
 * Component AlertDialogHeader - Phần đầu của dialog
 * - Thường chứa tiêu đề và mô tả
 * - Căn chỉnh nội dung theo chiều dọc
 */
function AlertDialogHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  )
}

/**
 * Component AlertDialogFooter - Phần chân của dialog
 * - Thường chứa các nút hành động (xác nhận/hủy)
 * - Tự động đảo thứ tự các nút trên mobile để nút chính nằm dưới cùng
 */
function AlertDialogFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )}
      {...props}
    />
  )
}

/**
 * Component AlertDialogTitle - Tiêu đề của dialog
 * - Hiển thị văn bản tiêu đề nổi bật
 * - Có thể tùy chỉnh kiểu dáng
 */
function AlertDialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn("text-lg font-semibold", className)}
      {...props}
    />
  )
}

/**
 * Component AlertDialogDescription - Mô tả chi tiết
 * - Hiển thị nội dung mô tả cho dialog
 * - Có màu chữ nhạt hơn so với tiêu đề
 */
function AlertDialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  )
}

/**
 * Component AlertDialogAction - Nút hành động chính
 * - Thường là nút xác nhận (như "Xóa", "Lưu")
 * - Có kiểu dáng nổi bật để thu hút sự chú ý
 */
function AlertDialogAction({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action>) {
  return (
    <AlertDialogPrimitive.Action
      className={cn(buttonVariants(), className)}
      {...props}
    />
  )
}

/**
 * Component AlertDialogCancel - Nút hủy
 * - Đóng dialog khi nhấn
 * - Có kiểu dáng phụ để phân biệt với nút hành động chính
 */
function AlertDialogCancel({
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel>) {
  return (
    <AlertDialogPrimitive.Cancel
      className={cn(buttonVariants({ variant: "outline" }), className)}
      {...props}
    />
  )
}

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
}
