"use client";
import * as React from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IOption } from "@/const/const";

/**
 * Props của component OCRSelect
 * @interface IProps
 * @property {(value: string) => void} onValueChange - Hàm callback được gọi khi giá trị thay đổi
 * @property {string} [defaultValue] - Giá trị mặc định của select
 * @property {string} [value] - Giá trị hiện tại của select (controlled component)
 * @property {IOption[]} options - Danh sách các lựa chọn cho select
 */
interface IProps {
  onValueChange: (value: string) => void;
  defaultValue?: string;
  value?: string;
  options: IOption[];
}

/**
 * Component OCRSelect - Component dropdown tùy chỉnh cho việc chọn giá trị
 * Hỗ trợ cả controlled và uncontrolled component
 * 
 * @param {IProps} props - Props của component
 * @returns {JSX.Element} Component Select được tùy chỉnh
 */
export function OCRSelect({
  onValueChange,
  defaultValue,
  value,
  options,
}: IProps) {
  // State lưu trữ giá trị được chọn
  const [selectedValue, setSelectedValue] = React.useState<string | undefined>(
    defaultValue || value || ""
  );

  // Cập nhật giá trị khi prop value thay đổi (cho controlled component)
  React.useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);//Cập nhật giá trị được chọn
    }
  }, [value]);

  /**
   * Xử lý sự kiện khi giá trị thay đổi
   * @param {string} value - Giá trị mới được chọn
   */
  const handleValueChange = (value: string) => {
    setSelectedValue(value);//Cập nhật giá trị được chọn
    if (onValueChange) {
      onValueChange(value);//Gọi callback khi giá trị thay đổi
    }
  };
  return (
    <Select
      defaultValue={defaultValue}
      value={selectedValue}
      onValueChange={handleValueChange}
    >
      {/* Phần hiển thị giá trị được chọn */}
      <SelectTrigger className="w-[100px] bg-white">
        <SelectValue placeholder={value} />{/*Hiển thị giá trị được chọn*/}
      </SelectTrigger>
      
      {/* Danh sách các lựa chọn */}
      <SelectContent>
        {options?.length > 0 && (
          <SelectGroup>
            {options?.map((item, index) => (
              <SelectItem key={index} value={item.value}>
                {item.label}{/*Hiển thị giá trị của lựa chọn*/}
              </SelectItem>
            ))}
          </SelectGroup>
        )}
      </SelectContent>
    </Select>
  );
}
