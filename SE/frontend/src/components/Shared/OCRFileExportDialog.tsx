import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { IItemMap } from "@/types/item";
import { Button } from "../ui/button";
//Nơi hiển thị dialog export file (download ra tệp csv hoặc xlsx)

interface IProps {
  trigger: React.ReactNode;
  data: IItemMap;
  onContinue: (format: "csv" | "xlsx", data: IItemMap) => void;
}
//Nơi chứa các props của component OCRFileExportDialog
export function OCRFileExportDialog({ trigger, data, onContinue }: IProps) {
  // Định nghĩa hàm handleExport nhận tham số format có kiểu "csv" hoặc "xlsx"
const handleExport = (format: "csv" | "xlsx") => {
  // Kiểm tra xem callback onContinue có tồn tại không
  if (onContinue) {
    // Nếu tồn tại, gọi hàm onContinue với 2 tham số:
    // - format: định dạng file muốn xuất ("csv" hoặc "xlsx")
    // - data: dữ liệu cần xuất (kiểu IItemMap)
    onContinue(format, data); // Xử lý sau khi chọn format để export
  }
};

  return (//Hiển thị dialog (màn hình nhỏ thông báo) export file
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Choose export format</DialogTitle>
          <DialogDescription>
            Select a file format to export your OCR result. You can download the
            data as either CSV or XLSX.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex gap-4 mt-4 justify-start sm:justify-center items-start">
          <Button
            className="bg-transparent border hover:bg-green-600 border-green-600 text-neutral-950 hover:text-white"
            onClick={() => handleExport("csv")}/*Xử lý khi chọn format csv*/
          >{/*Nút export csv*/}
            Export CSV
          </Button> 
          <Button
            className="bg-green-600 hover:bg-green-700"
            onClick={() => handleExport("xlsx")}/*Xử lý khi chọn format xlsx*/
          >{/*Nút export xlsx*/}
            Export XLSX
          </Button> 
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
