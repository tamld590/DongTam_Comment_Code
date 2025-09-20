import React, { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { cn } from "@/lib/utils";
import { DialogDescription } from "@radix-ui/react-dialog";

interface IProps {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
  trigger?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  hiddenButtonExit?: boolean;
  classNameContainer?: string;
  classNameContent?: string;
  classNameHeader?: string;
  classNameFooter?: string;
}

const OCRDialog = ({
  open,
  footer,
  trigger,
  title,
  description,
  children,
  hiddenButtonExit = false,
  classNameContainer,
  classNameContent,
  classNameFooter,
  classNameHeader,
  onOpenChange,
}: IProps) => {
  return ( // OCR hiển thị thông báo (màn hình nhỏ xuất hiện ở giữa)
    <Dialog modal={true} open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className={classNameContainer} hidden={hiddenButtonExit}>
        <DialogHeader className={classNameHeader}>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div
          className={cn("flex max-h-full flex-grow flex-col", classNameContent)}
        >
          {children}
        </div>
        <DialogFooter className={classNameFooter}>{footer}</DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default OCRDialog;
