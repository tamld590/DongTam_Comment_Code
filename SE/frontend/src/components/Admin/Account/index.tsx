"use client";
import OCRContainer from "@/components/Shared/OCRContainer";
import OCRHeaderCellTable from "@/components/Shared/OCRHeaderCellTable";
import OCRTablePagination from "@/components/Shared/OCRTablePagination";
import useAccountList from "@/hooks/admin/useAccountList";
import { usePagination } from "@/hooks/usePagination";
import { ITableHeader } from "@/types";
import { IUserResponse } from "@/types/user";
import { formatDateTimeVN, formatSizeStorage } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";
//Hiển thị admin account, nơi quản lý thông tin của tất cả người dùng hiện tại
const AdminAccount = () => {
  const { page, pageSize, setPageSize, setPage } = usePagination();//Định nghĩa pagination phân trang

  const { loading, userList, totalPages, fetch } = useAccountList({
    page: page,
    take: pageSize,
  });//Lấy danh sách thông tin user
  const handlePageSizeChange = (newPage: number) => {
    setPageSize(newPage);
  };//Thay đổi số lượng user mỗi trang

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };//Thay đổi trang

  const getRows = () => {//Hiển thị bảng danh sách thông tin user
    const headers: ITableHeader<IUserResponse>[] = [
      {
        label: "Name",
        renderRow: (data) => (
          <div className="text-sm max-w-[200px] w-fit p-2 flex items-center gap-4 text-start font-medium text-neutral-950">
            <span className="truncate block w-full">{data.name}</span>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Email",
        renderRow: (data) => (
          <div className="text-sm p-2 flex flex-1 items-center gap-4 text-start text-neutral-600">
            {data.email}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },

      {
        label: "Created At",
        renderRow: (data) => (
          <div className="text-sm p-2 flex items-center gap-4 text-start  text-neutral-600">
            {formatDateTimeVN(data.createdAt)}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Storage use",
        renderRow: (data) => (
          <div className=" p-2 flex items-center gap-4 ">
            <div className="text-sm text-start  text-neutral-600">
              {formatSizeStorage(data.storageUse)}
            </div>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Projects",
        renderRow: (data) => (
          <div className="text-sm p-2 flex items-center gap-5 text-start font-medium text-neutral-600">
            {data.totalProjects}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Items",
        renderRow: (data) => (
          <div className="text-sm p-2 flex items-center gap-5 text-start font-medium text-neutral-600">
            {data.totalItems}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Actions",
        renderRow: (data) => (
          <div className="text-sm p-2 flex items-center gap-3 text-start font-medium text-neutral-500">
            <Link href={`/admin/account/user/${data._id}`}>
              <Image
                src={"/icons/eye.svg"}
                height={16}
                width={16}
                alt="eye-icon"
                className="cursor-pointer"
              />
            </Link>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
    ];
    return headers;
  };
  return (
    <OCRContainer>
      <div className="w-full h-full flex flex-col space-y-6 pb-12">
        <h1 className="text-2xl font-semibold text-blue-700">
          Account Management
        </h1>
        <div className="border h-fit p-4 flex bg-white w-full  rounded-xl">
          <OCRTablePagination
            headers={getRows()}
            data={userList}
            currentPage={page}
            pageSize={pageSize}
            totalPages={totalPages}
            onChangePage={handlePageChange}
            onChangePageSize={handlePageSizeChange}
          />{" "}
        </div>
      </div>
    </OCRContainer>
  );
};

export default AdminAccount;
