"use client";
import Image from "next/image";
import React, { useRef } from "react";

interface IProps {
  preview?: string;
  disabled: boolean;
  value?: File;
  onChange: (value: File) => void;
}
// User's avatar upload component
const OCRFileAvatarUpload = ({
  preview,
  disabled,
  value,
  onChange,
}: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;
    onChange(files[0]);
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const urlImage = (): string => {
    if (value) {
      return URL.createObjectURL(value);
    } else if (preview) {
      return preview;
    } else {
      return "/images/avatar.jpg";
    }
  };

  return (//User's avatar at bottom left of Dashboard Screen, bottom of the Sidebar
    <div className="relative w-[210px] h-[210px] bg-neutral-300 rounded-full flex justify-center items-center">
      <Image
        width={200}
        height={200}
        alt="avatar"
        className="rounded-full object-cover w-[200px] border-[4px] border-white h-[200px]"
        src={urlImage()}
      />

      <input
        ref={inputRef}
        type="file"
        accept="image/png, image/jpeg"
        className="hidden"
        onChange={handleInputChange}
        disabled={disabled}
      />

      {!disabled && (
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
