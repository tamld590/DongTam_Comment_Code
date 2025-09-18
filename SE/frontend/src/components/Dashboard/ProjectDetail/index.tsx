"use client";

import OCRContainer from "@/components/Shared/OCRContainer";
import OCRDialog from "@/components/Shared/OCRDialog";
import OCRFileUpload from "@/components/Shared/OCRFileUpload";
import OCRHeaderCellTable from "@/components/Shared/OCRHeaderCellTable";
import OCRProjectDetail from "@/components/Shared/OCRProjectDetail";
import { Button } from "@/components/ui/button";
import useProjectMetaData from "@/hooks/useProjectMetaData";
import useProjectItem from "@/hooks/useProjectItem";
import {
  createItem,
  deleteItemById,
  getResultByItemId,
} from "@/services/item.service";
import { uploadFileService } from "@/services/upload.service";
import { ITableHeader } from "@/types";
import { IItemMap } from "@/types/item";
import { formatDateTimeVN, formatDuration } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation"; // ✅ Dùng hook đúng cho App Router
import React, { useEffect, useState } from "react";
import { BarLoader, FadeLoader } from "react-spinners";
import { toast } from "sonner";
import OCRTablePagination from "@/components/Shared/OCRTablePagination";
import { usePagination } from "@/hooks/usePagination";
import { write, utils } from "xlsx";
import { saveAs } from "file-saver";
import { IResultResponse } from "@/types/result";
import { DialogClose } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
const ProjectDetail = () => {
  const searchParams = useSearchParams();
  const params = useParams();
  const name = searchParams.get("name");
  const id = params.slug as string;
  const [value, setValue] = useState<File[]>();
  const [modalUploadOpen, setModalUploadOpen] = useState<boolean>(false);
  const { page, pageSize, setPageSize, setPage } = usePagination();
  const { loading, itemList, totalPages, fetch } = useProjectItem({
    id,
    page: page,
    take: pageSize,
  });

  const { metadata, fetch: fetchMetadata } = useProjectMetaData({ id });

  const [loadingUploadFile, setLoadingUploadFile] = useState<boolean>(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const hasPending = itemList.some((item) => item.status === "pending");
      if (hasPending) {
        fetch(false);
        fetchMetadata(false);
      } else {
        clearInterval(interval);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [itemList, fetch]);

  const handleOpen = () => {
    setValue([]);
    setModalUploadOpen(!modalUploadOpen);
  };

  const onSubmitFileUpload = async () => {
    if (!value || value.length === 0) return;

    try {
      setLoadingUploadFile(true);// Bật loading khi upload file
      // Nơi thực thi gọi API upload file
      const uploadResults = await Promise.all(
        value.map(async (file) => {
          const response = await uploadFileService(file);// thực thi gọi API upload file

          return {
            name: file.name,
            size: Math.round(file.size / 1024),
            pdfUrl: response.pdfUrl,
            pages: response.pages,
            imageUrls: response.imageUrls,
          };// trả về thông tin file đã upload
        })
      );

      await Promise.all(
        uploadResults.map((fileData) =>
          createItem({
            projectId: id,
            fileUrl: fileData.pdfUrl,
            imageUrls: fileData.imageUrls,
            name: fileData.name,
            pages: fileData.pages,
            size: fileData.size,
          })// thực thi gọi API tạo item
        )
      );// thực thi upload tệp lên rồi tạo item

      toast.success(`File(s) uploaded successfully`, {
        description: `${value.length} file(s) uploaded`,
      });
    } catch {
      toast.error("Error when uploading file(s)");
    } finally {
      fetch();
      fetchMetadata(false);
      setLoadingUploadFile(false);
      setModalUploadOpen(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    try {
      await deleteItemById(id);// thực thi gọi API xóa item
      toast.success("Delete item successfully");
    } catch {
      toast.error("Something went wrong");
    } finally {
      fetch();
    }
  };
  const handlePageSizeChange = (newPage: number) => {
    setPageSize(newPage);// thay đổi số lượng item mỗi trang
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);// thay đổi trang hiện tại
  };

  const handleExportFile = async (data: IItemMap) => {
    const workbook = utils.book_new();

    for (let page = 0; page < data.pages; page++) {
      try {
        const pageData: IResultResponse[] = await getResultByItemId(
          data.id,
          page
        );

        const textFields: Record<string, string>[] = [];
        const tableRows: Record<string, string>[] = [];

        for (const field of pageData) {
          if (field.fieldType === "TEXT") {
            if (data.isEdited) {
              textFields.push({
                Label: field.editedName,
                Value: String(field.editedValue),
              });
            } else {
              textFields.push({
                Label: field.name,
                Value: String(field.value),
              });
            }
          }

          if (field.fieldType === "TABLE" && Array.isArray(field.value)) {
            if (data.isEdited && Array.isArray(field.editedValue)) {
              tableRows.push(...field.editedValue);
            } else {
              tableRows.push(...field.value);
            }
          }
        }

        // Nếu là XLSX, mỗi page là 1 sheet
        if (textFields.length > 0 || tableRows.length > 0) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const sheetRows: any[][] = [];
          // Header "Label - Value"
          sheetRows.push(["Label", "Value"]);
          textFields.forEach((field) => {
            sheetRows.push([field.Label, field.Value]);
          });

          sheetRows.push([]); // Empty row

          if (tableRows.length > 0) {
            // Header từ keys đầu tiên của table
            const tableHeaders = Object.keys(tableRows[0]);
            sheetRows.push(tableHeaders);// Thêm header của table vào sheet

            // Rows
            tableRows.forEach((row) => {
              sheetRows.push(tableHeaders.map((key) => row[key] ?? ""));// Thêm row của table vào sheet
            });
          }

          const sheet = utils.aoa_to_sheet(sheetRows);// Chuyển sheetRows thành sheet
          utils.book_append_sheet(workbook, sheet, `Page ${page + 1}`);// Thêm sheet vào workbook
        }
      } catch (err) {
        console.error(`Error loading page ${page}:`, err);
      }
    }
    const baseName = data.fileName.split(".").slice(0, -1).join(".");// Tách tên file
    const fileName = `${baseName}.xlsx`;// Tạo tên file

    if (workbook.SheetNames.length === 0) {
      console.warn("No data found to export.");
      return;
    }

    const buffer = write(workbook, { type: "array", bookType: "xlsx" });// Chuyển workbook thành buffer
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(blob, fileName);// Lưu file
  };
  // Header row for items(Các header cho items và các row thông tin của items)(Invoice Management Screen)
  const getRows = () => {
    const headers: ITableHeader<IItemMap>[] = [
      {
        label: "Edited",
        renderRow: (data) => <Checkbox checked={data.isEdited} />,
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },

      {
        label: "Name",
        renderRow: (data) => (
          <div className="text-sm max-w-[200px]  w-fit p-2 flex items-center gap-4 text-start font-medium text-neutral-950">
            <span className="truncate block w-full">{data.fileName}</span>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Pages",
        renderRow: (data) => (
          <div className="text-sm p-2 flex flex-1 items-center gap-4 text-start text-neutral-600">
            {data.pages}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },

      {
        label: "Upload At",
        renderRow: (data) => (
          <div className="text-sm p-2 flex items-center gap-4 text-start  text-neutral-600">
            {formatDateTimeVN(data.createdAt)}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Processing Time",
        renderRow: (data) => (
          <div className=" p-2 flex items-center gap-4 ">
            {data.status === "pending" ? (
              <BarLoader color="#000577" height={2} width={70} />
            ) : (
              <div className="text-sm text-start  text-neutral-600">
                {formatDuration(data.updatedAt, data.createdAt)}
              </div>
            )}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Status",
        renderRow: (data) => (
          <div className="text-sm p-2 pr-0 flex items-center gap-2 text-start font-medium text-neutral-600">
            {data.status === "pending" ? (
              <div className="px-2 py-1 flex gap-2 bg-amber-50 border-amber-300 text-amber-400 border rounded-lg items-center">
                <Image
                  src={"/icons/process.svg"}
                  height={16}
                  width={16}
                  alt="eye-icon"
                />
                Processing
              </div>
            ) : data.status === "fail" ? (
              <div className="px-2 py-1 flex gap-2 items-center bg-red-50 border border-red-500 rounded-lg text-red-500">
                <Image
                  src={"/icons/fail.svg"}
                  height={16}
                  width={16}
                  alt="eye-icon"
                />
                Failure
              </div>
            ) : (
              <div className="px-2 py-1 flex gap-2 items-center bg-green-50 border rounded-lg border-green-500 text-green-500">
                <Image
                  src={"/icons/success.svg"}
                  height={16}
                  width={16}
                  alt="eye-icon"
                />
                Successful
              </div>
            )}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Actions",
        renderRow: (data) => (
          <div className="text-sm p-2 flex items-center gap-3 text-start font-medium text-neutral-500">
            <OCRDialog
              title={data.fileName}
              classNameHeader="max-h-[20px]"
              classNameFooter="hidden"
              classNameContainer="min-w-[90vw] max-w-none border h-[90vh]"
              classNameContent="overflow-y-auto"
              trigger={
                <Image
                  src={"/icons/eye.svg"}
                  height={16}
                  width={16}
                  alt="eye-icon"
                  className="cursor-pointer"
                />
              }
            >
              <OCRProjectDetail data={data} />
            </OCRDialog>
            {/* đơn xác thực export */}
            <OCRDialog
              title="Choose export format"
              description="Export your OCR result. You can download the
            data as XLSX."
              trigger={
                <Image
                  src={"/icons/download.svg"}
                  height={16}
                  width={16}
                  alt="download-icon"
                  className="cursor-pointer"
                />
              }
              classNameFooter="flex gap-4 mt-4 justify-start sm:justify-end items-start"
              footer={
                <>
                  <DialogClose className="bg-transparent p-2 px-4 rounded-lg text-neutral-950 border hover:bg-neutral-100 border-neutral-950 ">
                    Cancel
                  </DialogClose>
                  <DialogClose
                    className="bg-green-600 hover:bg-green-700 p-2 px-4 rounded-lg text-white"
                    onClick={() => handleExportFile(data)}
                  >
                    Export
                  </DialogClose>
                </>
              }
            />

            <OCRDialog // Remove Confirm Screen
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

  return (//Trang thông tin về Project (Invoice Management Screen)
    <OCRContainer>
      <div className="flex flex-col gap-4">
        <div className="flex gap-2 text-xl font-medium text-neutral-950 items-center mb-4">
          <Link href={"/project"}>
            <Image
              alt="back-icon"
              width={24}
              height={24}
              src={"/icons/back.svg"}
            />
          </Link>
          {name}
        </div>
      </div>
      {loading ? (
        <div className="w-full flex justify-center p-2">
          <FadeLoader />
        </div>
      ) : (//Trang thông tin về Project (Blue Container at top of Invoice Management Screen)
        <>
          <div className="bg-blue-700 px-10 py-3 pb-10 rounded-t-xl relative">
            <div className="w-full flex items-center gap-4">
              <div className="font-medium text-xs text-neutral-200 rounded-xl">
                Total documents:{" "}
                <span className="text-white">
                  {metadata?.totalDocuments} files
                </span>
              </div>
              <div className="font-medium text-xs text-neutral-200 rounded-xl">
                Total pages:{" "}
                <span className="text-white">{metadata?.totalPages} pages</span>
              </div>
              <div className="font-medium text-xs text-neutral-200 rounded-xl">
                <Image
                  src={"/icons/process.svg"}
                  alt="process"
                  width={16}
                  height={16}
                  className="inline-block"
                />{" "}
                Processing:{" "}
                <span className="text-white">
                  {metadata?.totalPendingPages} pages
                </span>
              </div>
              <div className="font-medium text-xs text-neutral-200 rounded-xl">
                <Image
                  src={"/icons/fail.svg"}
                  alt="process"
                  width={16}
                  height={16}
                  className="inline-block"
                />{" "}
                Failure:{" "}
                <span className="text-white">
                  {metadata?.totalFailurePages} pages
                </span>
              </div>
              <div className="font-medium text-xs text-neutral-200 rounded-xl">
                <Image
                  src={"/icons/success.svg"}
                  alt="process"
                  width={16}
                  height={16}
                  className="inline-block"
                />{" "}
                Successful:{" "}
                <span className="text-white">
                  {metadata?.totalSuccessfulPages} pages
                </span>
              </div>
            </div>
            <div className="absolute left-0 top-10 flex bg-white w-full  rounded-xl">
              <div className=" flex flex-col gap-6 px-2 py-4 items-end w-full">
                <OCRDialog
                  open={modalUploadOpen}
                  onOpenChange={handleOpen}
                  title="Upload file"
                  trigger={
                    <Button className="bg-blue-500 cursor-pointer hover:bg-blue-600 transition">
                      Add files
                    </Button>
                  }
                  classNameFooter="hidden"
                >
                  <OCRFileUpload
                    value={value}
                    loading={loadingUploadFile}
                    onChange={(files) => setValue(files)}
                    onSubmit={onSubmitFileUpload}
                  />
                </OCRDialog>

                <OCRTablePagination
                  headers={getRows()}
                  data={itemList}
                  currentPage={page}
                  pageSize={pageSize}
                  totalPages={totalPages}
                  onChangePage={handlePageChange}
                  onChangePageSize={handlePageSizeChange}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </OCRContainer>
  );
};

export default ProjectDetail;
