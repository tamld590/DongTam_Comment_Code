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

export interface IProps<T extends { id: number | string }> {
  headers: ITableHeader<T>[];
  data: T[];
  className?: string;
  hidePagination?: boolean;
  classNameHeader?: string;
  isHideBorder?: boolean;
  onChangeItemsSelected?: (selectedIds: number[]) => void;
}

const OCRTable = <T extends { id: number | string }>({
  headers,
  data,
  className = "",
  classNameHeader,
  isHideBorder,
}: IProps<T>) => {
  return (
    <div className="flex flex-col w-full items-end justify-end gap-4">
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
            <TableRow key={item.id}>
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
    </div>
  );
};

export default OCRTable;
