/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { IProject } from "@/types/project";
import Image from "next/image";
import { useRouter } from "next/navigation"; // ✅ Sửa tại đây
import React, { useState } from "react";
import { OCRPopover } from "./OCRPopover";
import { OCRAlertDialog } from "./OCRAlertDialog";
import {
  formatDateTimeVN,
  formatDateVN,
  formatSizeStorage,
} from "@/utils/utils";
import { cn } from "@/lib/utils";
import OCRDialog from "./OCRDialog";

interface IProps {
  item: IProject;
  isAlignVertical: boolean;
  isView?: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const OCRProjectItem = ({
  item,
  isAlignVertical,
  isView,
  onEdit,
  onDelete,
}: IProps) => {
  const router = useRouter();
  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [openDialogInfo, setOpenDialogInfo] = useState<boolean>(false);
  const [openPopover, setOpenPopover] = useState<boolean>(false);

  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();

    if (isView) {
      router.push(
        `/admin/account/user/project/${item?._id}?name=${encodeURIComponent(
          item?.name
        )}`
      );//Nếu là admin, show tất cả item trong project nhưng ko thể sửa đổi thông tin project
    } else {
      router.push(
        `/project/${item?._id}?name=${encodeURIComponent(item?.name)}`
      );//Nếu không phải admin, show tất cả item trong project và có thể sửa đổi thông tin project
    }
  };

  const handleEdit = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit(item._id);//Sửa đổi thông tin project
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(item._id);//Xóa project
    }
  };

  const handleOpenDialog = () => {
    setOpenDialog(!openDialog);//Hiển thị/ ẩn dialog xác minh khi nhấn vào nút icons/delete.svg bên dropdown trên card project
  };

  const handleControlDialogInfo = () => {
    setOpenDialogInfo(!openDialogInfo);//Hiển thị/ ẩn dialog thông tin project khi nhấn vào nút icons/icon-info.svg bên dropdown trên card project
  };

  const handleOpenPopover = () => {
    setOpenPopover(!openPopover);//Hiển thị/ ẩn dropdown khi nhấn vào nút icons/three-dots.svg bên trên phải trên card project
  };

  return (
    <div
      className={cn(
        "cursor-pointer z-0 transition hover:ring-1 hover:ring-neutral-500  bg-white p-4 relative rounded-lg",
        isAlignVertical && "flex-row w-full items-center"
      )}//Hiển thị card project
    >
      <OCRPopover
        open={openPopover}
        onOpenChange={handleOpenPopover}//Hiển thị/ ẩn dropdown khi nhấn vào nút icons/three-dots.svg bên phải trên card project
        trigger={
          <div
            className={cn(
              "absolute p-1 z-10 top-2 right-2 bg-transparent hover:bg-neutral-300 transition rounded-full",
              isAlignVertical && "top-6"
            )}
          >
            <Image
              width={18}
              height={18}
              alt="icon-dot"
              src={"/icons/three-dots.svg"}
            />
          </div>
        }
      >
        <div className="flex flex-col"> {/* OCR hiển thị các lựa chọn nhỏ loại dropdown khi nhấn vào nút icons/three-dots.svg bên phải trên card project */}
          <div //Nút show thông tin project(metadata)
            onClick={(e) => {
              e.stopPropagation();//Ngăn chặn sự kiện click lan ra ngoài
              handleControlDialogInfo();//Hiển thị/ ẩn dialog thông tin project khi nhấn vào nút icons/icon-info.svg bên dropdown trên card project
            }}// Lệnh hiển thị thông tin project(metadata)
            className="flex items-center gap-2 text-xs py-2 pl-2 pr-4 cursor-pointer font-medium text-neutral-500 hover:text-neutral-700 rounded-sm transition hover:bg-neutral-100"
          >
            <Image
              width={16}
              height={16}
              alt="icon-delete"
              src={"/icons/icon-info.svg"}
            />
            About Project
          </div>
          {!isView && (//Nếu người dùng ko phải admin (chỉ có thể xem)
            <>
              <div
                onClick={handleEdit}//Hiển thị/ ẩn dialog thông tin project khi nhấn vào nút icons/edit.svg bên trái trên card project
                className="flex items-center gap-2 text-xs py-2 pl-2 pr-4 cursor-pointer font-medium text-neutral-500 hover:text-neutral-700 rounded-sm transition hover:bg-neutral-100"
              >
                <Image
                  width={16}
                  height={16}
                  alt="icon-edit"
                  src={"/icons/edit.svg"}
                />
                Edit
              </div>
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenDialog();
                }}
                className="flex items-center gap-2 text-xs py-2 pl-2 pr-4 cursor-pointer font-medium text-neutral-500 hover:text-neutral-700 rounded-sm transition hover:bg-neutral-100"
              >
                <Image
                  width={16}
                  height={16}
                  alt="icon-delete"
                  src={"/icons/delete.svg"}
                />
                Delete
              </div>
            </>
          )}
        </div>
      </OCRPopover>

      <div
        className={cn(
          "flex flex-col gap-2",
          isAlignVertical && "flex-row w-full items-center"
        )}
        onClick={onClick}
      >
        <div className="p-2 bg-neutral-100 rounded-lg w-fit">
          <Image width={32} height={32} alt="item" src={"/icons/item.svg"} />
        </div>
        <div className="flex flex-col gap-2">
          <div className="text-base font-medium text-neutral-950">
            {item?.name}
          </div>
          <div className="text-xs text-neutral-500">
            Last updated: {formatDateTimeVN(item?.updatedAt)}
          </div>
        </div>
      </div>
      <OCRDialog //Hiển thị dialog thông tin project (metadata) khi nhấn vào nút icons/icon-info.svg bên dropdown trên card project
        title="Project detail"
        open={openDialogInfo}
        onOpenChange={handleControlDialogInfo}//Thực thi lệnh hiển thị/ ẩn dialog thông tin project (metadata) khi nhấn vào nút icons/icon-info.svg bên dropdown trên card project
      >
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-4">
            <div className="text-sm text-gray-600">Project name:</div> {/* Hiển thị label tên project */}
            <div className="text-sm text-gray-600">Created at:</div> {/* Hiển thị label ngày tạo project */}
            <div className="text-sm text-gray-600">Updated at:</div> {/* Hiển thị label ngày cập nhật project */}
            <div className="text-sm text-gray-600">Items: </div> {/* Hiển thị label số lượng item trong project */}
            <div className="text-sm text-gray-600">Storage use: </div> {/* Hiển thị label dung lượng sử dụng */}
          </div>{/* Hiển thị các thông tin project (metadata) */}
          <div className="flex flex-col gap-4">
            <div className="text-sm font-semibold text-black">{item.name}</div> {/* Hiển thị value tên project người dùng đã nhập*/}
            <div className="text-sm text-black">
              {formatDateVN(item?.createdAt)}
            </div> {/* Hiển thị value ngày tạo project */}
            <div className="text-sm text-black">
              {formatDateVN(item?.updatedAt)}
            </div> {/* Hiển thị value ngày cập nhật project */}
            <div className="text-sm text-black">{item.totalItems}</div> {/* Hiển thị value số lượng item trong project */}
            <div className="text-sm text-black">
              {formatSizeStorage(item.size)}
            </div> {/* Hiển thị value dung lượng đã sử dụng */}
          </div>{/* Hiển thị các values của các thông tin project (metadata) */}
        </div>
      </OCRDialog>
      <OCRAlertDialog
        open={openDialog}
        onOpenChange={handleOpenDialog}
        onContinue={handleDelete}
      ></OCRAlertDialog>
    </div>
  );
};

export default OCRProjectItem;
