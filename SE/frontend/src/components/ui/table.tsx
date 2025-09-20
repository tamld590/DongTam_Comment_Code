"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Component Table chính bao bọc toàn bộ bảng
 * - Tạo một container với khả năng cuộn ngang khi nội dung vượt quá chiều rộng
 * - Chứa các thành phần con như header, body, footer của bảng
 */
function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div
      data-slot="table-container"
      className="relative w-full overflow-x-auto"
    >
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

/**
 * Component TableHeader - Phần tiêu đề của bảng
 * - Chứa các cột tiêu đề (thường là các TableHead)
 * - Tự động thêm đường viền dưới cho dòng tiêu đề
 */
function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-b", className)}
      {...props}
    />
  )
}

/**
 * Component TableBody - Phần thân chính của bảng
 * - Chứa các dòng dữ liệu (TableRow)
 * - Tự động loại bỏ đường viền dưới cùng của dòng cuối cùng
 */
function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}

/**
 * Component TableFooter - Phần chân của bảng
 * - Thường chứa thông tin tổng kết hoặc phân trang
 * - Có màu nền nhạt và đường viền trên
 */
function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "bg-muted/50 border-t font-medium [&>tr]:last:border-b-0",
        className
      )}
      {...props}
    />
  )
}

/**
 * Component TableRow - Đại diện cho một dòng trong bảng
 * - Tự động thêm hiệu ứng hover khi di chuột qua
 * - Có thể được chọn (selected state)
 * - Tự động thêm đường viền dưới
 */
function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      )}
      {...props}
    />
  )
}

/**
 * Component TableHead - Ô tiêu đề của cột
 * - Định dạng chữ đậm và căn trái
 * - Có chiều cao cố định và padding
 * - Hỗ trợ checkbox trong ô tiêu đề
 */
function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      {...props}
    />
  )
}

/**
 * Component TableCell - Ô dữ liệu trong bảng
 * - Căn giữa theo chiều dọc
 * - Tự động xuống dòng nếu nội dung quá dài (trừ khi bị ghi đè)
 * - Hỗ trợ checkbox trong ô
 */
function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      )}
      {...props}
    />
  )
}

/**
 * Component TableCaption - Chú thích cho bảng
 * - Thường dùng để mô tả nội dung bảng
 * - Được định vị ở dưới cùng của bảng
 */
function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("text-muted-foreground mt-4 text-sm", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
