import React from "react";
import { Button } from "../ui/button";

interface IProps {
  id?: string;
  index: number;
  fileName: string;
  fileSize: number;
  onRemove?: (index: number) => void;
}
const OCRItemFileUpload = ({ index, fileName, fileSize, onRemove }: IProps) => {
  const handleRemoveFile = () => {
    if (onRemove) {
      onRemove(index);//Hành động xóa file khỏi upload
    }
  };

  return (//Trang Upload File, nơi hiển thị file đã upload trong trang item
    <div
      key={index}
      className="flex justify-between gap-2 items-center border px-3 py-2 rounded-md"
    >
      <div className="flex flex-col max-w-[200px] text-sm">
        <span className="font-medium truncate text-neutral-900">
          {fileName/*Tên file đã upload */}
        </span>
        <span className="text-xs text-neutral-500">
          {/* {(file.size / 1024).toFixed(1)} KB */}
          {fileSize} KB {/*Kích thước file đã upload */}
        </span>
      </div>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="ghost"
          className="text-red-500 hover:bg-red-50"
          onClick={handleRemoveFile/*Hành động xóa file */}
        >
          Remove {/*Nút remove file */}
        </Button>
      </div>
    </div>
  );
};

export default OCRItemFileUpload;
