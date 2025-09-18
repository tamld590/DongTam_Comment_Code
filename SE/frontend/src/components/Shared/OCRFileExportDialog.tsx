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

interface IProps {
  trigger: React.ReactNode;
  data: IItemMap;
  onContinue: (format: "csv" | "xlsx", data: IItemMap) => void;
}

export function OCRFileExportDialog({ trigger, data, onContinue }: IProps) {
  const handleExport = (format: "csv" | "xlsx") => {
    if (onContinue) {
      onContinue(format, data);
    }
  };

  return (// Download Confirm Screen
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
            onClick={() => handleExport("csv")}
          >
            Export CSV
          </Button>
          <Button
            className="bg-green-600 hover:bg-green-700"
            onClick={() => handleExport("xlsx")}
          >
            Export XLSX
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
