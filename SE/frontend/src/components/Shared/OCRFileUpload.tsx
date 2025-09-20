import Image from "next/image";
import React, { useRef } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { BounceLoader } from "react-spinners";
import OCRItemFileUpload from "./OCRItemFileUpload";
import { toast } from "sonner";
//Định nghĩa interface IProps chứa các props của component OCRFileUpload
interface IProps {
  maxFileLength?: number;//Số lượng file tối đa
  value?: File[];//Danh sách file đã chọn
  loading: boolean;//Trạng thái loading
  onChange: (files: File[]) => void;//Xử lý khi người dùng chọn file
  onSubmit: () => void;//Xử lý khi người dùng submit file
}
//Khởi tạo component OCRFileUpload
const OCRFileUpload = ({
  maxFileLength = 3,
  loading,
  value = [],
  onChange,
  onSubmit,
}: IProps) => {
  const inputRef = useRef<HTMLInputElement>(null);//Khởi tạo ref cho input file

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Lấy danh sách file từ input
    const files = event.target.files;
    if (!files) return;
    
    // Chuyển FileList thành mảng
    const newFiles = Array.from(files);
    
    // Kiểm tra nếu đã đạt số lượng file tối đa
    if (value?.length === maxFileLength && newFiles.length > 0) {
      toast.warning("Can not upload exceed 3 files");
    } else {
      // Kết hợp file cũ và mới, giới hạn tối đa 3 file
      const updatedFiles = [...(value || []), ...newFiles].slice(0, 3);
      onChange(updatedFiles);
    }
  };//Xử lý khi người dùng chọn file

  const handleRemoveFile = (index: number) => {
    // Lọc ra mảng mới không chứa file tại vị trí index
    const newValue = value?.filter((_, i) => index !== i) || [];
    
    // Reset giá trị input file để cho phép chọn lại file đã xóa
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  
    // Gọi callback để cập nhật danh sách file
    if (onChange) {
      onChange(newValue);
    }
  };//Xử lý khi người dùng muốn remove file khỏi danh sách file đã chọn

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    // Ngăn chặn hành vi mặc định của trình duyệt
    // (thường là mở file trong tab mới)
    event.preventDefault();
    
    // Lấy danh sách các file được thả vào
    const files = event.dataTransfer.files;
    
    // Kiểm tra xem có file nào được thả vào không
    // Nếu không có thì dừng hàm
    if (!files) return;
    
    // Chuyển đổi FileList thành mảng để dễ xử lý
    const newFiles = Array.from(files);
    
    // Gọi hàm onChange (từ props) và truyền vào mảng chứa file đầu tiên
    // Chỉ lấy file đầu tiên ([0]) nếu muốn giới hạn số lượng file
    onChange([newFiles[0]]);
  };//Xử lý khi người dùng kéo và thả file vào vùng quy định

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    // Ngăn chặn hành vi mặc định của trình duyệt
    // (cần thiết để cho phép thả file)
    event.preventDefault();
  };//Xử lý khi người dùng kéo file băng qua vùng quy định từ đó tạo hiệu ứng

  return (//Hiển thị dialog cho người dùng chọn file để upload lên hệ thống
    <div className="flex flex-col gap-4 w-full">
      {value.length === 0 ? (//Hiển thị vùng chọn file nếu không có file nào được chọn
        <div
          className="relative flex flex-col justify-center items-center gap-2 py-4 w-full border border-blue-200 rounded-xl cursor-pointer"
          onDrop={handleDrop}//Xử lý khi người dùng kéo và thả file vào vùng quy định
          onDragOver={handleDragOver}//Xử lý khi người dùng kéo file băng qua vùng quy định từ đó tạo hiệu ứng
        >{/*Vùng chọn file*/}
          <label
            htmlFor="file"
            className="absolute w-full h-full z-10 cursor-pointer"
          ></label>
          <Image width={48} height={48} alt="cloud" src={"/icons/cloud.svg"} />{/*Hiển thị icon cloud*/}
          <Input
            onChange={handleInputChange}//Xử lý khi người dùng muốn chọn file mà họ muốn upload
            id="file"
            ref={inputRef}//Khởi tạo ref cho input file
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
      ) : loading ? (//Hiển thị loader khi đang tải file
        <div className="w-full h-full flex justify-center items-center p-4">
          <BounceLoader size={30}></BounceLoader>
        </div>
      ) : (//Hiển thị danh sách file đã chọn
        <>{/*Display danh sách file đã chọn*/}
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
                  onRemove={handleRemoveFile} /*Xử lý khi người dùng muốn remove file*/
                />
              ))} {/*Hiển thị thông tin của 1 file đã chọn*/}
            </div>

            {value.length < maxFileLength && (//Hiển thị nút chọn thêm file nếu chưa đạt số lượng file tối đa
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
              onChange={handleInputChange}//Xử lý khi người dùng chọn file
              id="file"
              ref={inputRef}
              accept="image/*, .pdf"//Chỉ hiển thị file có định dạng pdf, jpg, png
              type="file"
              className="hidden"
            />
          </div>
          <Button className="" onClick={onSubmit}>{/*Xử lý khi người dùng submit bao nhiêu file đã chọn*/}
            Submit
          </Button>
        </>
      )}
    </div>
  );
};

export default OCRFileUpload;
