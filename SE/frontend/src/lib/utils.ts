import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
//Hỗ trợ merge class và quản lý class CSS khi sử dụng Tailwind CSS
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))//Trả về class string merge từ các class input
}
