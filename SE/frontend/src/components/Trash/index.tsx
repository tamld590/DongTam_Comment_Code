"use client";
import React, { useState } from "react";
import OCRContainer from "../Shared/OCRContainer";
import { OCRSelect } from "../Shared/OCRSelect";
import { IOption } from "@/const/const";
import OCRDialog from "../Shared/OCRDialog";
import { DialogClose } from "../ui/dialog";
import useTrashData, { IClientTrashItem } from "@/hooks/useTrashData";
import { usePagination } from "@/hooks/usePagination";
import OCRTablePagination from "../Shared/OCRTablePagination";
import { ITableHeader } from "@/types";
import Image from "next/image";
import { formatDateTimeVN } from "@/utils/utils";
import OCRHeaderCellTable from "../Shared/OCRHeaderCellTable";
import { deleteItemById } from "@/services/item.service";
import { toast } from "sonner";
import { SharedService } from "@/services/shared.service";
import { BounceLoader } from "react-spinners";

const Trash = () => {
  const [sort, setSort] = useState<string>("desc");
  const [type, setType] = useState<string>("all");
  const { page, pageSize, setPageSize, setPage } = usePagination();

  const { trashItems, loading, fetch, totalPages } = useTrashData({
    sort,
    type,
    page: page,
    take: pageSize,
  });
  console.log(trashItems);

  const options: IOption[] = [
    {
      label: "All",
      value: "all",
    },
    {
      label: "Project",
      value: "project",
    },
    {
      label: "Item",
      value: "item",
    },
  ];

  const handlePageSizeChange = (newPage: number) => {
    setPageSize(newPage);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handleDeleteItem = async (id: string) => {
    try {
      await deleteItemById(id);
      toast.success("Delete item successfully");
    } catch {
      toast.error("Something went wrong");
    } finally {
      fetch();
    }
  };

  const handleRestore = async (id: string, type: string) => {
    try {
      await SharedService.restoreTrashItem(id, type);
      toast.success("Restore item successfully");
    } catch {
      toast.error("Something went wrong");
    } finally {
      fetch();
    }
  };
  const handleClearTrash = async () => {
    try {
      await SharedService.deleteTrash();
      toast.success("Delete item successfully");
    } catch {
      toast.error("Something went wrong");
    } finally {
      fetch();
    }
  };

  const handleGetType = (type: string, name: string) => {
    if (type === "project") {
      return (
        <Image
          src={"/icons/icon-folder.svg"}
          width={32}
          height={32}
          alt="icon-folder"
        />
      );
    } else if (name.split(".").pop() === "pdf") {
      return (
        <Image
          src={"/icons/icon-pdf.svg"}
          width={32}
          height={32}
          alt="icon-pdf"
        />
      );
    } else {
      return (
        <Image
          src={"/icons/icon-image.svg"}
          width={32}
          height={32}
          alt="icon-image"
        />
      );
    }
  };

  const getRows = () => {
    const headers: ITableHeader<IClientTrashItem>[] = [
      {
        label: "Name",
        renderRow: (data) => (
          <div className="flex items-center gap-2">
            {handleGetType(data.type, data.name)}
            <div className="font-semibold text-neutral-700 max-w-[600px] truncate">
              {data.name}
            </div>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Delete date",
        renderRow: (data) => (
          <div className="flex items-center gap-2">
            {formatDateTimeVN(data.deleteDate)}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Actions",
        renderRow: (data) => (
          <div className="text-sm p-2 flex items-center gap-3 text-start font-medium text-neutral-500">
            <button onClick={() => handleRestore(data._id, data.type)}>
              <Image
                src={"/icons/icon-restore.svg"}
                height={16}
                width={16}
                alt="download-icon"
                className="cursor-pointer"
              />
            </button>

            <OCRDialog
              title="Are you absolutely sure?"
              description="This action cannot be undone. This will permanently delete your item and remove your data from our servers."
              trigger={
                <Image
                  src={"/icons/delete.svg"}
                  height={16}
                  width={16}
                  alt="delete-icon"
                  className="cursor-pointer"
                />
              }
              classNameFooter="flex justify-end sm:justify-end items-start"
              footer={
                <>
                  <DialogClose className="p-2 px-4 border rounded-lg border-neutral-950 hover:bg-neutral-100 transition">
                    Cancel
                  </DialogClose>
                  <DialogClose
                    className="p-2 px-4 bg-neutral-950 text-white hover:bg-neutral-800 transition rounded-lg"
                    onClick={() => handleDeleteItem(data._id)}
                  >
                    Continue
                  </DialogClose>
                </>
              }
            />
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
    ];
    return headers;
  };

  return (
    <OCRContainer>
      <div className="flex flex-col space-y-4">
        <h2 className="text-2xl text-blue-700 font-medium">Trash</h2>
        <div className="flex gap-2">
          <OCRSelect
            value={options[0].value}
            options={options}
            defaultValue="Loaị"
            onValueChange={setType}
          />
        </div>
        <div className="w-full h-full p-4 bg-neutral-200 rounded-lg flex items-center justify-between">
          <p className="text-neutral-800">
            All item in trash will be deleted after 30 days.
          </p>
          <OCRDialog
            title="Are you absolutely sure?"
            description="This action cannot be undone. This will permanently delete all item and remove your data from our servers."
            trigger={
              <button
                onClick={handleClearTrash}
                className="border-none bg-none cursor-pointer hover:text-blue-700 hover:underline text-blue-500 font-semibold"
              >
                Clear trash
              </button>
            }
            classNameFooter="flex justify-end sm:justify-end items-start"
            footer={
              <>
                <DialogClose className="p-2 px-4 border rounded-lg border-neutral-950 hover:bg-neutral-100 transition">
                  Cancel
                </DialogClose>
                <DialogClose
                  className="p-2 px-4 bg-neutral-950 text-white hover:bg-neutral-800 transition rounded-lg"
                  onClick={handleClearTrash}
                >
                  Continue
                </DialogClose>
              </>
            }
          ></OCRDialog>
        </div>

        <div className="w-full rounded-xl p-4 bg-white flex items-center">
          {loading ? (
            <div className="w-full flex justify-center items-center min-h-[200px]">
              <BounceLoader />
            </div>
          ) : (
            <OCRTablePagination
              className="bg-white"
              headers={getRows()}
              data={trashItems}
              currentPage={page}
              pageSize={pageSize}
              totalPages={totalPages}
              onChangePage={handlePageChange}
              onChangePageSize={handlePageSizeChange}
            />
          )}
        </div>
      </div>
    </OCRContainer>
  );
};

export default Trash;
