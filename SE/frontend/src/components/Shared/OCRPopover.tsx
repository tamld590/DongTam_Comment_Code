import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { PopoverClose } from "@radix-ui/react-popover";
import { PropsWithChildren } from "react";

interface IProps {
  open: boolean;
  onOpenChange: () => void;
  trigger: React.ReactNode;
}
export function OCRPopover({
  children,
  open,
  onOpenChange,
  trigger,
}: PropsWithChildren<IProps>) {
  return (//OCR hiển thị các lựa chọn nhỏ loại dropdown khi nhấn vào nút
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger onClick={(e) => e.stopPropagation()} asChild>
        {trigger}
      </PopoverTrigger>
      <PopoverContent
        onClick={(e) => e.stopPropagation()}
        align="start"
        className="w-fit p-1.5"
      >
        <PopoverClose asChild>{children}</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
