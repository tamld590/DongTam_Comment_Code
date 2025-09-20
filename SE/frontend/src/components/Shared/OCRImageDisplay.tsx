import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";

export interface IProps {
  page: number;
  enable: boolean;
  imageUrl: string;
  onClick: (page: number) => void;
}
// Hiển thị ảnh trong trang invoice ngay bên trái Final Result
const OCRImageDisplay = ({ page, enable, imageUrl, onClick }: IProps) => {
  const handleChangePage = () => {
    if (onClick) {
      onClick(page);
    }
  };
  return (
    <div
      onClick={handleChangePage}//Khi click vào ảnh bên trái trên cùng sẽ thay đổi trang
      className={cn(
        "relative flex items-center justify-center border p-2 border-blue-500 rounded-lg w-[72px] h-[96px]",
        enable ? "border-blue-500" : "border-neutral-200"
      )}
    >
      {enable && (
        <div className="p-1 text-white text-xs bg-blue-800 rounded-sm absolute top-1 left-1">
          # {page + 1}
        </div>
      )}

      <Image
        src={imageUrl}
        alt="example"
        className="object-cover"
        width={48}
        height={64}
      />
    </div>
  );
};

export default OCRImageDisplay;
