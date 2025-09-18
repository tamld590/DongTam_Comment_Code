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
//Dialog component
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
  return (
    <Dialog modal={true} open={open} onOpenChange={onOpenChange}>{/*to show dialog*/}
      <DialogTrigger asChild>{trigger}</DialogTrigger>{/*to show trigger button*/}
      <DialogContent className={classNameContainer} hidden={hiddenButtonExit}>{/*to show dialog content*/}
        <DialogHeader className={classNameHeader}>{/*to show dialog header*/}
          <DialogTitle>{title}</DialogTitle>{/*to show dialog title*/}
          <DialogDescription>{description}</DialogDescription>{/*to show dialog description*/}
        </DialogHeader>
        <div
          className={cn("flex max-h-full flex-grow flex-col", classNameContent)}
        >
          {children}
        </div>
        <DialogFooter className={classNameFooter}>{footer}</DialogFooter>{/*to show dialog footer*/}
      </DialogContent>
    </Dialog>
  );
};

export default OCRDialog;
