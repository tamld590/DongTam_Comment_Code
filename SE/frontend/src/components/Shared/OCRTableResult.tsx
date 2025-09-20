"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { cn } from "@/lib/utils";
import { IResultResponse } from "@/types/result";
import { Input } from "../ui/input";
import { Controller, useFormContext } from "react-hook-form";

export interface IProps {
  data: IResultResponse[];
  className?: string;
  isEditMode?: boolean;
  onView?: () => void;
}
//Nơi hiển thị kết quả OCR sau khi trích xuất xong
const OCRTableResult = ({
  data,
  isEditMode,
  className = "",
  onView,
}: IProps) => {
  const { control } = useFormContext();
  return (
    <div className="flex flex-col w-full items-end justify-end gap-4">
      <Table
        className={`border-separate border-spacing-0 border h-full overflow-auto ${className}`}
      >
        <TableHeader className="sticky top-0 bg-white border">
          <TableRow>
            <TableHead className={cn("border-b border-r p-2")}>Label</TableHead>
            <TableHead className={cn("border-b p-2")}>Value</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data?.length === 0 ? (
            <tr>
              <td colSpan={2} className="h-full w-full text-center">
                No data found
              </td>
            </tr>
          ) : (
            data.map((item, idx) => (
              <TableRow key={item._id} className="bg-green-50">
                {/* NAME */}
                <TableCell
                  className={cn(
                    "border-neutral/50 w-[200px] text-left border-r border-b"
                  )}
                >
                  {isEditMode ? (
                    <Controller
                      control={control}
                      name={`${idx}.name`}
                      rules={{
                        required: "Name is required",
                        minLength: {
                          value: 2,
                          message: "Name must be at least 2 characters",
                        },
                      }}
                      render={({ field, fieldState }) => (
                        <div className="w-full">
                          <Input
                            value={field.value}
                            onChange={field.onChange}
                            className={`bg-white w-full min-h-[40px] block ${
                              fieldState.error ? "border-red-500" : ""
                            }`}
                          />
                          {fieldState.error && (
                            <p className="text-red-500 text-sm w-[200px] truncate mt-1">
                              {fieldState.error.message}
                            </p>
                          )}
                        </div>
                      )}
                    />
                  ) : (
                    <div className="min-h-[40px] w-full flex items-center">
                      {item.name}
                    </div>
                  )}
                </TableCell>

                {/* VALUE */}
                <TableCell
                  className={cn("border-neutral/50 text-center border-b")}
                >
                  <div className="flex items-center w-full gap-4 font-semibold">
                    {item.fieldType === "TEXT" &&
                      (isEditMode ? (
                        <Controller
                          control={control}
                          name={`${idx}.value`}
                          rules={{
                            required: "This field is required",
                            minLength: {
                              value: 2,
                              message: "Must be at least 2 characters",
                            },
                          }}
                          render={({ field, fieldState }) => (
                            <div className="w-full">
                              <Input
                                value={field.value}
                                onChange={field.onChange}
                                className={`bg-white min-h-[40px] text-left w-full block ${
                                  fieldState.error ? "border-red-500" : ""
                                }`}
                              />
                              {fieldState.error && (
                                <p className="text-red-500 text-sm text-left mt-1 font-normal">
                                  {fieldState.error.message}
                                </p>
                              )}
                            </div>
                          )}
                        />
                      ) : (
                        <div>{item.value as string}</div>
                      ))}

                    {item.fieldType === "TABLE" && (
                      <div
                        onClick={onView}
                        className="bg-white cursor-pointer rounded-sm shadow p-2 text-blue-600 font-medium text-xs"
                      >
                        View
                      </div>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default OCRTableResult;
