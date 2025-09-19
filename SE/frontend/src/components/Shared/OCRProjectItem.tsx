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
      );
    } else {
      router.push(
        `/project/${item?._id}?name=${encodeURIComponent(item?.name)}`
      );
    }
  };

  const handleEdit = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (onEdit) {
      onEdit(item._id);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(item._id);
    }
  };

  const handleOpenDialog = () => {
    setOpenDialog(!openDialog);
  };

  const handleControlDialogInfo = () => {
    setOpenDialogInfo(!openDialogInfo);
  };

  const handleOpenPopover = () => {
    setOpenPopover(!openPopover);
  };

  return (
    <div
      className={cn(
        "cursor-pointer z-0 transition hover:ring-1 hover:ring-neutral-500  bg-white p-4 relative rounded-lg",
        isAlignVertical && "flex-row w-full items-center"
      )}
    >
      <OCRPopover
        open={openPopover}
        onOpenChange={handleOpenPopover}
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
        <div className="flex flex-col">
          <div
            onClick={(e) => {
              e.stopPropagation();
              handleControlDialogInfo();
            }}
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
          {!isView && (
            <>
              <div
                onClick={handleEdit}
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
      <OCRDialog
        title="Project detail"
        open={openDialogInfo}
        onOpenChange={handleControlDialogInfo}
      >
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col gap-4">
            <div className="text-sm text-gray-600">Project name:</div>
            <div className="text-sm text-gray-600">Created at:</div>
            <div className="text-sm text-gray-600">Updated at:</div>
            <div className="text-sm text-gray-600">Items: </div>
            <div className="text-sm text-gray-600">Storage use: </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="text-sm font-semibold text-black">{item.name}</div>
            <div className="text-sm text-black">
              {formatDateVN(item?.createdAt)}
            </div>
            <div className="text-sm text-black">
              {formatDateVN(item?.updatedAt)}
            </div>
            <div className="text-sm text-black">{item.totalItems}</div>
            <div className="text-sm text-black">
              {formatSizeStorage(item.size)}
            </div>
          </div>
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
