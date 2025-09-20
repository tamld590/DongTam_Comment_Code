import React from "react";
import { ITableHeader } from "@/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { OCRPagination } from "./OCRPagination";
import { cn } from "@/lib/utils";
import Image from "next/image";

export interface IProps<T extends { id: number | string }> {
  headers: ITableHeader<T>[]; //Các header của table
  data: T[]; //Dữ liệu của table
  className?: string; //Class của table
  classNameHeader?: string; //Class của header
  currentPage: number; //Trang hiện tại
  pageSize: number; //Kích thước của trang
  totalPages: number; //Tổng số trang
  onChangePage: (page: number) => void; //Thay đổi trang
  onChangePageSize: (pageSize: number) => void; //Thay đổi kích thước của trang
  onChangeItemsSelected?: (selectedIds: number[]) => void; //Thay đổi item được chọn
}
//Nơi chứa các item trong project
const OCRTablePagination = <T extends { id: number | string }>({
  headers,//Các header của table
  data,//Dữ liệu của table
  className = "",//Class của table
  classNameHeader,//Class của header
  currentPage,//Trang hiện tại
  pageSize,//Kích thước của trang
  totalPages,//Tổng số trang
  onChangePage,//Thay đổi trang
  onChangePageSize,//Thay đổi kích thước của trang
}: IProps<T>) => {
  return (
    <div className="flex flex-col w-full items-end gap-4">
      {data?.length === 0 ? (//Nếu không có dữ liệu
        <div className="w-full h-full flex flex-col items-center justify-center">
          <Image alt="nodata" height={180} width={180} src={"/icons/empty.svg"} />
          No data {/*Hiện chữ không có dữ liệu ngay giữa trang item trong project*/}
        </div>
      ) : (//Nếu có dữ liệu (Bảng item trong project, bảng item trong trash, bảng item trong storage)
        <>{/*Hiển thị table có thể phân trang của item trong project, bảng item trong trash, bảng item trong storage*/}
          <Table
            className={`border-separate border-spacing-0 border h-full overflow-auto ${className}`}
          >
            <TableHeader
              className={cn("sticky top-0 bg-white border", classNameHeader)}
            >{/*Hiển thị header của table*/}
              <TableRow>
                {headers.map((header, index) => (
                  <TableHead
                    key={index}
                    className={cn(
                      "border-b border-r",
                      index === headers.length - 1 && "border-r-0"
                    )} //Căn chỉnh header của table
                  >
                    {header.renderHeader && header.renderHeader(header.label)}{/*Hiển thị nội dung header của mỗi cell trong table*/}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>{/*Hiển thị body của table*/}
              {data.map((item, index) => (
                <TableRow key={item.id}>
                  {headers.map((header, idx) => (
                    <TableCell
                      key={idx}
                      className={cn(
                        "border-neutral/50 p-2 text-center border-r border-b",
                        index === data.length - 1 && "border-b-0",
                        idx === headers.length - 1 && "border-b border-r-0",
                        idx !== 1 && "flex-1 flex-grow"
                      )}//Căn chỉnh cell của table
                    >
                      {header.renderRow && header.renderRow(item, index)}{/*Hiển thị nội dung dữ liệu của mỗi cell trong table*/}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <OCRPagination
            currentPage={currentPage}
            pageSize={pageSize}
            totalPages={totalPages}
            onChangePage={onChangePage}
            onChangePageSize={onChangePageSize}
          ></OCRPagination> {/*Hiển thị thanh phân trang*/}
        </>
      )}
    </div>
  );
};

export default OCRTablePagination;
