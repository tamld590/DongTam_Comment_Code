"use client";
import Image from "next/image";
import React, { useRef } from "react";
//Định nghĩa interface IProps chứa các props của component OCRFileAvatarUpload
interface IProps {
  preview?: string;
  disabled: boolean;
  value?: File;
  onChange: (value: File) => void;
}

const OCRFileAvatarUpload = ({
  preview,
  disabled,
  value,
  onChange,
}: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  //Khởi tạo ref cho input file
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Lấy danh sách các file được chọn từ sự kiện
    const files = event.target.files;
    
    // Kiểm tra xem có file nào được chọn không
    // Nếu không có file thì dừng hàm
    if (!files) return;
    
    // Gọi hàm onChange (được truyền từ component cha) 
    // và truyền vào file đầu tiên trong danh sách
    onChange(files[0]);
  }; // Xử lý khi chọn file (thay đổi file)

  const handleClick = () => {
    inputRef.current?.click();
  };//Xử lý khi click vào nút upload

  const urlImage = (): string => {
    if (value) {
      return URL.createObjectURL(value);//Tạo URL của file
    } else if (preview) {
      return preview;
    } else {
      return "/images/avatar.jpg";
    }
  };//Lấy URL của ảnh

  return (//OCR upload ảnh đại diện của người dùng
    <div className="relative w-[210px] h-[210px] bg-neutral-300 rounded-full flex justify-center items-center">
      <Image
        width={200}
        height={200}
        alt="avatar"
        className="rounded-full object-cover w-[200px] border-[4px] border-white h-[200px]"
        src={urlImage()}
      />{/*Hiển thị ảnh*/}

      <input
        ref={inputRef}
        type="file"
        accept="image/png, image/jpeg"
        className="hidden"
        onChange={handleInputChange}
        disabled={disabled}
      />{/*Hiển thị input file*/}

      {!disabled && (/*Hiển thị logo edit bên phải dưới ảnh đại diện khi nút edit được bật*/
        <button
          type="button"
          onClick={handleClick}
          className="transition-all absolute z-10 bg-blue-700 bottom-4 right-1 rounded-full w-8 h-8 flex items-center justify-center"
        >
          <Image
            src={"/icons/icon-edit.svg"}
            width={16}
            height={16}
            alt="icon-edit"
          />
        </button>
      )}
    </div>
  );
};

export default OCRFileAvatarUpload;
