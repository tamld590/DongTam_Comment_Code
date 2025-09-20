import { cn } from "@/lib/utils"

/**
 * Component Skeleton tạo hiệu ứng tải nội dung với các khối nhấp nháy.
 * Thường được sử dụng để hiển thị khi đang tải dữ liệu, giúp cải thiện trải nghiệm người dùng.
 * 
 * @component
 * @param {string} className - Các class CSS tùy chỉnh để thay đổi kiểu dáng
 * @param {React.HTMLAttributes<HTMLDivElement>} props - Các thuộc tính HTML div bổ sung
 * 
 * @example
 * // Sử dụng cơ bản
 * <Skeleton className="h-4 w-[250px]" />
 * 
 * @example
 * // Sử dụng cho avatar
 * <Skeleton className="h-10 w-10 rounded-full" />
 * 
 * @example
 * // Sử dụng cho card
 * <div className="space-y-2">
 *   <Skeleton className="h-4 w-[250px]" />
 *   <Skeleton className="h-4 w-[200px]" />
 * </div>
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      // Sử dụng animate-pulse để tạo hiệu ứng nhấp nháy(trắng xám)
      // bg-accent là màu nền mặc định(màu xám), có thể ghi đè bằng className
      className={cn("bg-accent animate-pulse rounded-md", className)}
      {...props}
    />
  )
}

export { Skeleton }
