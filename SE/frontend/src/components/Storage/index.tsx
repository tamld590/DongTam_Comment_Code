"use client";
import React, { useState } from "react";
import OCRContainer from "../Shared/OCRContainer";
import { OCRSelect } from "../Shared/OCRSelect";
import { IOption } from "@/const/const";
import useUserInfo from "@/hooks/useUserInfo";
import { formatSizeStorage } from "@/utils/utils";
import { useItemStorage } from "@/hooks/useItemStorage";
import { BounceLoader } from "react-spinners";
import OCRTable from "../Shared/OCRTable";
import OCRHeaderCellTable from "../Shared/OCRHeaderCellTable";
import { ITableHeader } from "@/types";
import { IItemMap } from "@/types/item";
import Image from "next/image";
import OCRProjectDetail from "../Shared/OCRProjectDetail";
import OCRDialog from "@/components/Shared/OCRDialog";

const Storage = () => {
  const [type, setType] = useState<string>("all");
  const [sort, setSort] = useState<string>("desc");
  const { user, loading, fetch } = useUserInfo();
  const [id, setId] = useState<string>();
  const [item, setItem] = useState<IItemMap>({} as IItemMap);
  const [open, setOpen] = useState<boolean>(false);
  const {
    loading: loadingItem,
    itemList,
    fetch: fetchItems,
  } = useItemStorage(sort, type);

  const options: IOption[] = [
    {
      label: "All",
      value: "all",
    },
    {
      label: "Pdf",
      value: "pdf",
    },
    {
      label: "Image",
      value: "image",
    },
  ];
  const handleGetType = (name: string) => {
    if (name.split(".").pop() === "pdf") {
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
    const headers: ITableHeader<IItemMap>[] = [
      {
        label: "Name",
        renderRow: (data) => (
          <div className="flex items-center gap-2">
            {handleGetType(data.fileName)}
            <div className="font-semibold text-neutral-700 max-w-[600px] truncate">
              {data.fileName}
            </div>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },

      {
        label: "Storage",
        renderRow: (data) => (
          <div className="text-sm max-w-[200px]  w-fit p-2 flex items-center gap-4 text-start font-medium text-neutral-950">
            <span className="truncate block w-full">
              {formatSizeStorage(data.size)}
            </span>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
    ];
    return headers;
  };

  const handleOnClick = (id: string, item: IItemMap) => {
    setId(id);
    setItem(item);
    setOpen(true);
  };
  return (
    <OCRContainer>
      <div className="flex flex-col space-y-4">
        <h2 className="text-2xl text-blue-700 font-medium">Trash</h2>
        <div className="flex gap-2">
          <OCRSelect
            value={options[0].value}
            options={options}
            defaultValue="all"
            onValueChange={setType}
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-semibold">Storage use</p>
          <div className="text-sm text-gray-700">
            Used{" "}
            <span className="text-2xl text-neutral-950">
              {formatSizeStorage(user?.storageUse ?? 0)}
            </span>{" "}
            / 2GB
          </div>
          <div className="relative w-full h-2 rounded-lg bg-gray-200">
            <div
              style={{
                width: `${Math.min(
                  ((user?.storageUse ?? 0) / (2 * 1024 * 1024)) * 100,
                  100
                )}%`,
              }}
              className="absolute left-0 h-full bg-blue-500 rounded-full"
            ></div>
          </div>
        </div>

        <div className="w-full rounded-xl p-4 bg-white flex items-center">
          {loading || loadingItem ? (
            <div className="w-full flex justify-center items-center min-h-[200px]">
              <BounceLoader />
            </div>
          ) : (
            <OCRTable
              className="bg-white"
              headers={getRows()}
              data={itemList}
              onClickRow={handleOnClick}
            />
          )}
        </div>
      </div>
      <OCRDialog
        title={item?.fileName}
        classNameHeader="max-h-[20px]"
        classNameFooter="hidden"
        classNameContainer="min-w-[90vw] max-w-none border h-[90vh]"
        classNameContent="overflow-y-auto"
        open={open}
        onOpenChange={setOpen}
      >
        <OCRProjectDetail data={item} />
      </OCRDialog>
    </OCRContainer>
  );
};

export default Storage;
