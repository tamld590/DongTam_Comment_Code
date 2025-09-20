"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, ToasterProps } from "sonner"

/**
 * Component Toaster hiển thị thông báo dạng toast (thông báo nổi).
 * Được xây dựng dựa trên thư viện Sonner, hỗ trợ cả chế độ sáng/tối.
 * 
 * @component
 * @param {ToasterProps} props - Các thuộc tính của Toaster
 * @param {string} [props.position="bottom-right"] - Vị trí hiển thị toast
 * @param {number} [props.duration=3000] - Thời gian hiển thị (ms)
 * @param {boolean} [props.richColors=false] - Sử dụng màu sắc phong phú hơn
 * 
 * @example
 * // Sử dụng mặc định
 * <Toaster />
 * 
 * @example
 * // Tùy chỉnh vị trí và thời gian hiển thị
 * <Toaster position="top-center" duration={5000} />
 * 
 * @example
 * // Sử dụng trong component
 * import { toast } from 'sonner'
 * 
 * function MyComponent() {
 *   return (
 *     <button onClick={() => toast.success('Thành công!')}>
 *       Hiển thị thông báo
 *     </button>
 *   )
 * }
 */
const Toaster = ({ ...props }: ToasterProps) => {
  // Sử dụng theme hiện tại (sáng/tối) từ next-themes
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      // Áp dụng theme hiện tại cho toast
      theme={theme as ToasterProps["theme"]}
      // Class CSS tùy chỉnh
      className="toaster group"
      // Tùy chỉnh màu sắc thông qua CSS variables
      style={
        {
          "--normal-bg": "var(--popover)",         // Màu nền
          "--normal-text": "var(--popover-foreground)", // Màu chữ
          "--normal-border": "var(--border)",       // Màu viền
        } as React.CSSProperties
      }
      // Các props khác được truyền vào
      {...props}
    />
  )
}

export { Toaster }
