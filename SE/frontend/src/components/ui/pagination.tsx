import * as React from "react"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
/**
 * Component Pagination
 * - Component gốc để tạo thanh phân trang
 * - Cung cấp ngữ cảnh và bố cục cơ bản
 * - Hỗ trợ tùy chỉnh className và các thuộc tính khác của thẻ nav
 */
function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}
/**
 * Component PaginationContent
 * - Container chứa các phần tử phân trang
 * - Quản lý bố cục và khoảng cách giữa các nút
 * - Hỗ trợ tùy chỉnh thông qua className
 */
function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-row items-center gap-1", className)}
      {...props}
    />
  )
}
/**
 * Component PaginationItem
 * - Đại diện cho một mục trong thanh phân trang
 * - Có thể chứa PaginationLink, PaginationEllipsis, v.v.
 * - Hỗ trợ tùy chỉnh thông qua className
 */
function PaginationItem({ ...props }: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />
}
/**
 * Props cho component PaginationLink
 * @property {boolean} [isActive] - Trạng thái active của nút phân trang
 * @property {string} [size] - Kích thước của nút (kế thừa từ Button)
 */
type PaginationLinkProps = {
  isActive?: boolean
} & Pick<React.ComponentProps<typeof Button>, "size"> &
  React.ComponentProps<"a">
/**
 * Component PaginationLink
 * - Tạo một liên kết phân trang có thể nhấn
 * - Tự động thay đổi style khi ở trạng thái active
 * - Hỗ trợ các thuộc tính của thẻ a và Button
 */
function PaginationLink({
  className,
  isActive,
  size = "icon",
  ...props
}: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(
        buttonVariants({
          variant: isActive ? "outline" : "ghost",
          size,
        }),
        className
      )}
      {...props}
    />
  )
}
/**
 * Component PaginationPrevious
 * - Nút điều hướng về trang trước
 * - Tự động vô hiệu hóa khi ở trang đầu tiên
 * - Bao gồm icon mũi tên trái
 */
function PaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size="default"
      className={cn("gap-1 px-2.5 sm:pl-2.5", className)}
      {...props}
    >
      <ChevronLeftIcon />
      <span className="hidden sm:block">Previous</span>
    </PaginationLink>
  )
}
/**
 * Component PaginationNext
 * - Nút điều hướng đến trang tiếp theo
 * - Tự động vô hiệu hóa khi ở trang cuối cùng
 * - Bao gồm icon mũi tên phải
 */
function PaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size="default"
      className={cn("gap-1 px-2.5 sm:pr-2.5", className)}
      {...props}
    >
      <span className="hidden sm:block">Next</span>
      <ChevronRightIcon />
    </PaginationLink>
  )
}
/**
 * Component PaginationEllipsis
 * - Hiển thị dấu ba chấm (...) khi có nhiều trang
 * - Dùng để chỉ ra rằng còn nhiều trang không hiển thị
 * - Hữu ích cho việc phân trang lớn
 */
function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("flex size-9 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontalIcon className="size-4" />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
}
