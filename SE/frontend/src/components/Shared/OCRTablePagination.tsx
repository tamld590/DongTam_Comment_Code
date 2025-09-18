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
  headers: ITableHeader<T>[];
  data: T[];
  className?: string;
  classNameHeader?: string;
  currentPage: number;
  pageSize: number;
  totalPages: number;
  onChangePage: (page: number) => void;
  onChangePageSize: (pageSize: number) => void;
  onChangeItemsSelected?: (selectedIds: number[]) => void;
}

const OCRTablePagination = <T extends { id: number | string }>({
  headers,
  data,
  className = "",
  classNameHeader,
  currentPage,
  pageSize,
  totalPages,
  onChangePage,
  onChangePageSize,
}: IProps<T>) => {
  return (
    <div className="flex flex-col w-full items-end gap-4">
      {data?.length === 0 ? (
        <div className="w-full h-full flex flex-col items-center justify-center">
          <Image alt="nodata" height={180} width={180} src={"/icons/empty.svg"} />
          No data
        </div>
      ) : (
        <>
          <Table
            className={`border-separate border-spacing-0 border h-full overflow-auto ${className}`}
          >
            <TableHeader
              className={cn("sticky top-0 bg-white border", classNameHeader)}
            >
              <TableRow>
                {headers.map((header, index) => (
                  <TableHead
                    key={index}
                    className={cn(
                      "border-b border-r",
                      index === headers.length - 1 && "border-r-0"
                    )}
                  >
                    {header.renderHeader && header.renderHeader(header.label)}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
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
                      )}
                    >
                      {header.renderRow && header.renderRow(item, index)}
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
          ></OCRPagination>
        </>
      )}
    </div>
  );
};

export default OCRTablePagination;
