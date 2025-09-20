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

// Component màn hình Thùng rác
const Trash = () => {
  // State cho sắp xếp và lọc
  const [sort, setSort] = useState<string>("desc"); // Mặc định sắp xếp giảm dần
  const [type, setType] = useState<string>("all");   // Loại dữ liệu (tất cả/dự án/mục)
  const { page, pageSize, setPageSize, setPage } = usePagination(); // Quản lý phân trang

  // Lấy dữ liệu thùng rác từ API
  const { trashItems, loading, fetch, totalPages } = useTrashData({
    sort,
    type,
    page: page,
    take: pageSize,
  });
  console.log(trashItems);

  // Các tùy chọn lọc dữ liệu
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

  // Xử lý thay đổi số lượng item mỗi trang
  const handlePageSizeChange = (newPage: number) => {
    setPageSize(newPage);//Thay đổi số lượng item mỗi trang
  };

  // Xử lý chuyển trang
  const handlePageChange = (newPage: number) => {
    setPage(newPage);//Thay đổi trang hiện tại
  };

  // Xóa vĩnh viễn một mục
  const handleDeleteItem = async (id: string) => {
    try {
      await deleteItemById(id);//Xóa vĩnh viễn một mục
      toast.success("Delete item successfully");//Hiển thị thông báo khi xóa thành công
    } catch {
      toast.error("Something went wrong");//Hiển thị thông báo khi xóa thất bại
    } finally {
      fetch(); // Làm mới dữ liệu sau khi xóa
    }
  };

  // Khôi phục mục từ thùng rác
  const handleRestore = async (id: string, type: string) => {
    try {
      await SharedService.restoreTrashItem(id, type);//Khôi phục mục từ thùng rác
      toast.success("Restore item successfully");//Hiển thị thông báo khi khôi phục thành công
    } catch {
      toast.error("Something went wrong");//Hiển thị thông báo khi khôi phục thất bại
    } finally {
      fetch(); // Làm mới dữ liệu sau khi khôi phục
    }
  };

  // Xóa toàn bộ thùng rác
  const handleClearTrash = async () => {
    try {
      await SharedService.deleteTrash();//Xóa toàn bộ thùng rác
      toast.success("Delete item successfully");//Hiển thị thông báo khi xóa thành công
    } catch {
      toast.error("Something went wrong");//Hiển thị thông báo khi xóa thất bại
    } finally {
      fetch(); // Làm mới dữ liệu sau khi xóa
    }
  };

  // Xác định icon hiển thị dựa trên loại file
  const handleGetType = (type: string, name: string) => {
    if (type === "project") {
      return (//Hiển thị icon của dự án
        <Image
          src={"/icons/icon-folder.svg"}
          width={32}
          height={32}
          alt="icon-folder"
        />
      );
    } else if (name.split(".").pop() === "pdf") {
      return (//Hiển thị icon của file pdf
        <Image
          src={"/icons/icon-pdf.svg"}
          width={32}
          height={32}
          alt="icon-pdf"
        />
      );
    } else {
      return (//Hiển thị icon của file ảnh (jpg, png, jpeg)
        <Image
          src={"/icons/icon-image.svg"}
          width={32}
          height={32}
          alt="icon-image"
        />
      );
    }
  };

  // Cấu hình các cột cho mỗi cột header trong bảng dữ liệu 
  const getRows = () => {
    const headers: ITableHeader<IClientTrashItem>[] = [
      {
        label: "Name",
        renderRow: (data) => (
          <div className="flex items-center gap-2">
            {handleGetType(data.type, data.name)/*Hiển thị icon dựa trên loại file */}
            <div className="font-semibold text-neutral-700 max-w-[600px] truncate">
              {data.name}
            </div>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,//Hiển thị header
      },
      {
        label: "Delete date",
        renderRow: (data) => (
          <div className="flex items-center gap-2">
            {formatDateTimeVN(data.deleteDate)/*Hiển thị ngày xóa */}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,//Hiển thị header 
      },
      {
        label: "Actions",
        renderRow: (data) => (
          <div className="text-sm p-2 flex items-center gap-3 text-start font-medium text-neutral-500">
            {/* Nút khôi phục */}
            <button onClick={() => handleRestore(data._id, data.type)}/*Xử lý khi nhấn nút khôi phục*/>
              <Image
                src={"/icons/icon-restore.svg"}
                height={16}
                width={16}
                alt="download-icon"
                className="cursor-pointer"
              />
            </button>

            {/* Hộp thoại xác nhận xóa */}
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
                    Cancel{/*Xử lý khi nhấn nút hủy*/}
                  </DialogClose>
                  <DialogClose
                    className="p-2 px-4 bg-neutral-950 text-white hover:bg-neutral-800 transition rounded-lg"
                    onClick={() => handleDeleteItem(data._id)}/*Xử lý khi nhấn nút xóa vĩnh viễn*/
                  >
                    Continue{/*Xử lý khi nhấn nút tiếp tục*/}
                  </DialogClose>
                </>
              }
            />
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,//Hiển thị header
      },
    ];
    return headers;
  };

  return (//Trash Screen
    <OCRContainer>
      <div className="flex flex-col space-y-4">
        <h2 className="text-2xl text-blue-700 font-medium">Trash</h2>
        <div className="flex gap-2">
          <OCRSelect
            value={options[0].value}
            options={options}
            defaultValue="Loaị"
            onValueChange={setType}
          />{/*Thanh chọn loại dữ liệu(bên trái trên ở trang Trash)*/}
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
                onClick={handleClearTrash}//Xử lý khi nhấn nút Clear trash
                className="border-none bg-none cursor-pointer hover:text-blue-700 hover:underline text-blue-500 font-semibold"
              >
                Clear trash{/*Nút Clear trash*/}
              </button>
            }
            classNameFooter="flex justify-end sm:justify-end items-start"
            footer={
              <>
                <DialogClose className="p-2 px-4 border rounded-lg border-neutral-950 hover:bg-neutral-100 transition">
                  Cancel{/*Xử lý khi nhấn nút hủy*/}
                </DialogClose>
                <DialogClose
                  className="p-2 px-4 bg-neutral-950 text-white hover:bg-neutral-800 transition rounded-lg"
                  onClick={handleClearTrash}//Xử lý sau khi nhấn nút tiếp tục
                >
                  Continue{/*Xử lý khi nhấn nút tiếp tục*/}
                </DialogClose>
              </>
            }
          ></OCRDialog>
        </div>

        <div className="w-full rounded-xl p-4 bg-white flex items-center">
          {loading ? (
            <div className="w-full flex justify-center items-center min-h-[200px]">
              <BounceLoader />{/*Hiển thị loader(ảnh nhấp nháy đợi) khi đang tải dữ liệu*/}
            </div>
          ) : (
            <OCRTablePagination//Hiển thị bảng dữ liệu
              className="bg-white"
              headers={getRows()}/*Cấu hình các cột cho mỗi cột header trong bảng dữ liệu */
              data={trashItems}/*Dữ liệu để hiển thị trong bảng */
              currentPage={page}/*Trang hiện tại*/
              pageSize={pageSize}/*Số lượng item hiển thị trên mỗi trang*/
              totalPages={totalPages}/*Tổng số trang*/
              onChangePage={handlePageChange}/*Xử lý khi thay đổi trang*/
              onChangePageSize={handlePageSizeChange}/*Xử lý khi thay đổi số lượng item trên mỗi trang*/
            />
          )}
        </div>
      </div>
    </OCRContainer>
  );
};

export default Trash;
