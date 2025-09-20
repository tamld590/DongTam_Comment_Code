/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import OCRTableResult from "./OCRTableResult";
import { IItemMap } from "@/types/item";
import useItemDetail from "@/hooks/useItemDetail";
import OCRImageDisplay from "./OCRImageDisplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  type CarouselApi,
} from "../ui/carousel";
import { BounceLoader } from "react-spinners";
import OCRTable from "./OCRTable";
import { ITableHeader } from "@/types";
import { Button } from "../ui/button";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider } from "react-hook-form";
import { Input } from "../ui/input";
import { isEqual } from "lodash";
import { toast } from "sonner";
import { ResultService } from "@/services/result.service";
//Hiển thị thông tin result (text)
export const resultTextMetadataSchema = z.object({
  id: z.string(),//ID của result
  name: z.string().min(1, { message: "Name is required" }),//Tên result
  value: z.string().min(1, { message: "Value is required" }),//Giá trị result
});
//Hiển thị thông tin result (table)
export const resultTableMetadataSchema = z.object({
  id: z.string(),//ID của result
  name: z.string().min(1, { message: "Table name is required" }),//Tên result
  value: z
    .array(
      z.record(
        z.string().min(1, { message: "Column key is required" }),//Tên cột
        z.string().min(1, { message: "Cell value is required" })//Giá trị ô
      )//Bản ghi result
    )//Giá trị result
    .min(1, { message: "Table must have at least one row" }),//Giá trị result
});
//Hiển thị thông tin result (text và table)
export const resultSchema = z.array(
  z.discriminatedUnion("fieldType", [
    resultTextMetadataSchema.extend({ fieldType: z.literal("TEXT") }),//Loại result (text)
    resultTableMetadataSchema.extend({ fieldType: z.literal("TABLE") }),//Loại result (table)
  ])
);

export type IResultForm = z.infer<typeof resultSchema>;//Loại result (text và table)
//Hiển thị thông tin result (text và table)
interface OCRProjectDetailProps {
  data: IItemMap;
  isAdmin?: boolean;
}
//Hiển thị thông tin result (text và table)
const OCRProjectDetail: React.FC<OCRProjectDetailProps> = ({
  data,
  isAdmin,
}) => {
  const [isEditMode, setIsEditMode] = useState<boolean>(false);//Hiển thị form edit
  const [page, setPage] = useState<number>(0);//Hiển thị trang
  const [carouselApi, setCarouselApi] = useState<CarouselApi | null>(null);//Hiển thị carousel
  const { loading, isPageEdited, resultList, resultTable, fetch } =
    useItemDetail({
      id: data.id,//ID của item
      page,//Hiển thị trang
    });//Lấy dữ liệu result từ API
  const decodeKey = (safeKey: string) => decodeURIComponent(safeKey);//Giải mã key
  const form = useForm<IResultForm>({
    mode: "onChange",
    resolver: zodResolver(resultSchema),//Giải mã schema
    defaultValues: useMemo(
      () =>
        resultList.map((r) =>
          r.fieldType === "TEXT"
            ? {
                fieldType: "TEXT" as const,
                id: String(r.id),
                name: r.name,
                value: r.value as string,//Giá trị result dạng text
              }
            : {
                fieldType: "TABLE" as const,
                id: String(r.id),
                name: r.name,
                value: r.value as Record<string, any>[],//Giá trị result dạng table
              }
        ),//Giá trị result
      [resultList]
    ),
  });//Hiển thị form edit

  // Only reset form if resultList has actually changed
  useEffect(() => {
    const newValues = resultList.map((r) =>
      r.fieldType === "TEXT"
        ? {
            fieldType: "TEXT" as const,
            id: String(r._id),
            name: r.name,
            value: r.value as string,
          }
        : {
            fieldType: "TABLE" as const,
            id: String(r._id),
            name: r.name,
            value: r.value as Record<string, any>[],
          }
    );//Giá trị result
    if (!isEqual(form.getValues(), newValues)) {
      form.reset(newValues);
      console.log(form.getValues());
    }
  }, [resultList, form]);

  const handleChangePage = useCallback((page: number) => {
    setPage(page);
  }, []);

  // Optimize polling
  useEffect(() => {
    if (data.status !== "pending") return;

    const interval = setInterval(() => {
      fetch();
    }, 15000); // Increased interval to 15 seconds

    return () => clearInterval(interval);
  }, [data.status, fetch]);

  const generateHeadersFromData = useMemo(() => {
    return (
      data: Record<string, any>[],
      fieldIndex: number,
      isEditMode: boolean,
      control: any
    ): ITableHeader<any>[] => {
      if (!data || data.length === 0) return [];

      const keys = Object.keys(data[0]);

      return keys.map((key) => {
        return {
          label: key,
          key,
          renderHeader: (label: string) => (
            <span className="font-semibold">{decodeKey(label)}</span>
          ),
          renderRow: (item: Record<string, any>, rowIndex: number) =>
            isEditMode ? (
              <Controller
                name={`${fieldIndex}.value.${rowIndex}.${key}`}
                control={control}
                rules={{
                  required: "Value is required",
                  minLength: {
                    value: 2,
                    message: "Value must be at least 2 characters",
                  },
                }}
                render={({ field, fieldState }) => (
                  <div className="flex flex-col">
                    <Input
                      value={field.value}
                      onChange={field.onChange}
                      className={`w-fit text-left p-2 min-w-[40px] border rounded ${
                        fieldState.error ? "border-red-500" : ""
                      }`}
                    />
                    {fieldState.error && (
                      <p className="text-red-500 text-xs text-left mt-1">
                        {fieldState.error.message}
                      </p>
                    )}
                  </div>
                )}
              />
            ) : (
              <div className="text-left p-2 min-w-[40px]">{item[key]}</div>
            ),
        };
      });
    };
  }, []);

  const onChangeEditMode = useCallback(() => {
    setIsEditMode(true);
  }, []);

  const onExitEditMode = useCallback(() => {
    fetch();
    setIsEditMode(false);
  }, [fetch]);

  const decodeResultList = (data: IResultForm): IResultForm => {
    return data.map((item) => {
      if (item.fieldType === "TABLE") {
        const decodedValue = (item.value as Record<string, any>[]).map(
          (row) => {
            const newRow: Record<string, any> = {};
            Object.entries(row).forEach(([key, value]) => {
              newRow[decodeKey(key)] = value;
            });
            return newRow;
          }
        );

        return {
          ...item,
          value: decodedValue,
        };
      }
      return item;
    });
  };
  const onSubmitEdit = useCallback(async (data: IResultForm) => {
    const decodedData = decodeResultList(data);
    console.log("Submit data:", decodedData);
    try {
      const updateResult = await Promise.all(
        decodedData.map(async (data) => {
          await ResultService.updateUser({
            id: data.id,
            name: data.name,
            value: data.value,
          });
        })
      );
      console.log(updateResult);
      toast.success("Update successfully");
    } catch {
      toast.error("Update failed");
    } finally {
      fetch();
    }
    setIsEditMode(false);
  }, []);

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmitEdit)}
        className="w-full h-full flex flex-col mt-4 mb-6"
      >
        <div className="flex-1 z-0 px-2 pb-4">
          <div className="flex flex-col gap-4">
            {/* Top Thumbnails */}
            <div className="flex gap-2">
              {data?.fileImage.map((image, index) => (
                <OCRImageDisplay
                  key={image}
                  imageUrl={image}
                  page={index}
                  enable={index === page}
                  onClick={handleChangePage}
                />
              ))}
            </div>

            {/* Content Area */}
            <div className="grid grid-cols-2 gap-4 min-h-[800px]">
              {/* Left Side Image */}
              <div className="rounded-xl flex items-start justify-center border border-neutral-200 p-4">
                <Image
                  width={500}
                  height={60}
                  alt="image"
                  src={data?.fileImage[page] ?? "/images/example2.jpg"}
                />
              </div>

              {/* Right Side Final Result (Carousel) */}
              <div className="rounded-xl border border-neutral-200 p-4 flex flex-col justify-between min-h-[350px]">
                {loading || resultList.length === 0 ? (
                  <div className="w-full h-full flex justify-center items-center p-4">
                    <BounceLoader size={60} color="#093FB4">
                      Training
                    </BounceLoader>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <div className="flex gap-2">
                        <h2 className="font-semibold text-blue-700 text-base pb-1 border-b-2 border-blue-700">
                          Final Result
                        </h2>
                      </div>
                      {isPageEdited && (
                        <div className="px-2 py-2 rounded-lg bg-amber-500 text-white">
                          Edited
                        </div>
                      )}
                    </div>
                    <div className="w-full flex items-center justify-center">
                      <div className="relative w-full min-h-[280px]">
                        <Carousel
                          className="w-full"
                          setApi={setCarouselApi}
                          opts={{
                            align: "start",
                            loop: false,
                          }}
                        >
                          <CarouselContent>
                            <CarouselItem className="w-full">
                              <OCRTableResult
                                data={resultList}
                                isEditMode={isEditMode}
                                onView={() => carouselApi?.scrollNext()}
                              />
                            </CarouselItem>
                            {resultTable && (
                              <CarouselItem>
                                <OCRTable
                                  classNameHeader="bg-blue-100"
                                  headers={generateHeadersFromData(
                                    resultTable?.value as Record<string, any>[],
                                    resultList.findIndex(
                                      (r) => r._id === resultTable._id
                                    ),
                                    isEditMode,
                                    form.control
                                  )}
                                  data={(
                                    resultTable?.value as Record<string, any>[]
                                  )?.map((d, index) => ({ id: index, ...d }))}
                                />
                              </CarouselItem>
                            )}
                          </CarouselContent>
                          <CarouselPrevious />
                        </Carousel>
                      </div>
                    </div>
                    {!isAdmin && (
                      <>
                        {isEditMode ? (
                          <div className="w-full gap-2 flex justify-end items-center">
                            <Button
                              type="button"
                              onClick={onExitEditMode}
                              variant="outline"
                            >
                              Cancel
                            </Button>
                            <Button
                              type="submit"
                              className="px-6 bg-blue-700 hover:bg-blue-800"
                            >
                              Submit
                            </Button>
                          </div>
                        ) : (
                          <div className="w-full flex justify-end items-center">
                            <Button
                              type="button"
                              onClick={onChangeEditMode}
                              className="px-6 bg-blue-700 hover:bg-blue-800"
                            >
                              Edit
                            </Button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </FormProvider>
  );
};

export default OCRProjectDetail;
