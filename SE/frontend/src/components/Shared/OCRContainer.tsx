// OCR Container component
import { cn } from "@/lib/utils";
import React from "react";

interface OCRContainerProps extends React.PropsWithChildren {
  className?: string;
}
// OCR Container component để bao bọc nội dung của màn hình
const OCRContainer = ({ children, className }: OCRContainerProps) => {
  return <section className={cn("w-full h-screen overflow-y-auto p-6 bg-neutral-100", className)}>{children}</section>;
};

export default OCRContainer;
