import Image from "next/image";
import React, { useRef } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { BounceLoader } from "react-spinners";
import OCRItemFileUpload from "./OCRItemFileUpload";
import { toast } from "sonner";

interface IProps {
  maxFileLength?: number;
  value?: File[];
  loading: boolean;
  onChange: (files: File[]) => void;
  onSubmit: () => void; 
}

const OCRFileUpload = ({
  maxFileLength = 3,
  loading,
  value = [],
  onChange,
  onSubmit,
}: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;
    const newFiles = Array.from(files);
    if (value?.length === maxFileLength && newFiles.length > 0) {
      toast.warning("Can not upload exceed 3 files");
    } else {
      const updatedFiles = [...(value || []), ...newFiles].slice(0, maxFileLength);
      onChange(updatedFiles);
    }
  };

  const handleRemoveFile = (index: number) => {
    const newValue = value?.filter((_, i) => index !== i) || [];
    if (inputRef.current) {
      inputRef.current.value = "";
    }

    if (onChange) {
      onChange(newValue);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (!files) return;
    const newFiles = Array.from(files);
    onChange([newFiles[0]]);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  return (//Uploading Screen and Upload Confirm Screen
    <div className="flex flex-col gap-4 w-full">
      {value.length === 0 ? (//Uploading Screen
        <div
          className="relative flex flex-col justify-center items-center gap-2 py-4 w-full border border-blue-200 rounded-xl cursor-pointer"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <label
            htmlFor="file"
            className="absolute w-full h-full z-10 cursor-pointer"
          ></label>
          <Image width={48} height={48} alt="cloud" src={"/icons/cloud.svg"} />
          <Input
            onChange={handleInputChange}
            id="file"
            ref={inputRef}
            accept="application/pdf, image/png, image/jpeg"
            multiple={true}
            type="file"
            className="w-full absolute h-full hidden border-none text-transparent"
          />
          <div className="z-0 text-neutral-950">
            Drag or drop your file here or{" "}
            <span className="text-blue-500 underline">Browse file</span>
          </div>
          <div className="z-0 text-neutral-500">Supported: pdf, jpg, png</div>
        </div>
      ) : loading ? (//Loading Screen
        <div className="w-full h-full flex justify-center items-center p-4">
          <BounceLoader size={30}></BounceLoader>
        </div>
      ) : (//Upload Confirm Screen
        <>
          <div className="flex flex-col gap-2 bg-white p-4 rounded-xl border border-blue-200">
            <h3 className="text-sm font-medium text-neutral-700">
              Selected File
            </h3>
            <div className="flex flex-col gap-2">
              {value.map((file, index) => (
                <OCRItemFileUpload
                  key={index}
                  index={index}
                  fileName={file.name}
                  fileSize={file.size}
                  onRemove={handleRemoveFile}
                />
              ))}
            </div>

            {value.length < maxFileLength && (
              <div className="flex border-dashed justify-center gap-2 items-center border px-3 py-2 h-12 rounded-md cursor-pointer relative">
                <Input
                  onChange={handleInputChange}
                  id="fileAdd"
                  ref={inputRef}
                  accept="image/*, .pdf"
                  type="file"
                  className="w-full absolute h-full hidden border-none text-transparent"
                />
                <label
                  htmlFor="fileAdd"
                  className="absolute w-full h-full z-10 cursor-pointer flex px-3 py-2 justify-center items-center"
                >
                  <Image
                    width={24}
                    height={24}
                    alt="cloud"
                    src={"/icons/icon-add.svg"}
                  />
                </label>
              </div>
            )}

            {/* Hidden file input vẫn hoạt động cho “Change file” */}
            <Input
              onChange={handleInputChange}
              id="file"
              ref={inputRef}
              accept="image/*, .pdf"
              type="file"
              className="hidden"
            />
          </div>
          <Button className="" onClick={onSubmit}>
            Submit
          </Button>
        </>
      )}
    </div>
  );
};

export default OCRFileUpload;
