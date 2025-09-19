"use client";
import React, { useEffect } from "react";
import { ITableHeader } from "@/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { cn } from "@/lib/utils";
import Image from "next/image";

export interface IProps<T extends { id: number | string }> {
  headers: ITableHeader<T>[];
  data: T[];
  className?: string;
  hidePagination?: boolean;
  classNameHeader?: string;
  isHideBorder?: boolean;
  onChangeItemsSelected?: (selectedIds: number[]) => void;
  onClickRow?: (id: string, item: T) => void;
}

const OCRTable = <T extends { id: number | string }>({
  headers,
  data,
  className = "",
  classNameHeader,
  isHideBorder,
  onClickRow,
}: IProps<T>) => {
  const handleOnClickRow = (id: number | string, item: T) => {
    if (onClickRow) {
      onClickRow(id.toString(), item);
    }
  };
  return (
    <div className="flex flex-col w-full items-end justify-end gap-4">
      {data?.length === 0 ? (
        <div className="w-full h-full flex flex-col items-center justify-center">
          <Image
            alt="nodata"
            height={180}
            width={180}
            src={"/icons/empty.svg"}
          />
          No data
        </div>
      ) : (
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
                    index === headers.length - 1 && "border-r-0",
                    isHideBorder && "border-r-0"
                  )}
                >
                  {header.renderHeader && header.renderHeader(header.label)}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item, index) => (
              <TableRow
                key={item.id}
                className="cursor-pointer"
                onDoubleClick={() => handleOnClickRow(item.id, item)}
              >
                {headers.map((header, idx) => (
                  <TableCell
                    key={idx}
                    className={cn(
                      "border-neutral/50 p-2 text-center border-r border-b",
                      idx === headers.length - 1 && "border-b border-r-0",
                      index === data.length - 1 && "border-b-0",
                      idx !== 1 && "flex-1 flex-grow",
                      isHideBorder && "border-r-0"
                    )}
                  >
                    {header.renderRow && header.renderRow(item, index)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default OCRTable;
