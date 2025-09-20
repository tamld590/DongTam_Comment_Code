import { Skeleton } from "@/components/ui/skeleton";
import React from "react";
//Định nghĩa interface các component Statistic
export interface IStatisticData {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}
//Định nghĩa interface chứa các props của component Statistic
interface IProps {
  data: IStatisticData[];
  loading?:boolean;
}
//Hiển thị thống kê
const Statistic = ({ data, loading }: IProps) => {
  return (
    <div className="w-full grid grid-cols-3 gap-4">
      {loading ? (//Hiển thị skeleton khi loading
        <>{Array.from({length: 3}).map((i, idx) => (
          <Skeleton className="w-full h-40 rouned-lg bg-neutral-300"/>
        ))}</>
      ) : (<>
       {data.map((item, index) => (//Vòng lặp qua mảng data
        <div
          key={index}
          className="w-full px-4 py-6 border-[1.5px] bg-white rounded-lg border-gray-200 flex flex-col gap-4 justify-center"
        >{/*Cấu trúc mỗi thẻ thống kê*/}
        
          <div className="text-[#8c8b8b] flex gap-1 items-center">
            {item.icon}
            {item.label}
          </div>{/*Phần tiêu đề thẻ thống kê hiển thị icon và nhãn mô tả*/}

          <div className="font-semibold text-2xl text-blue-700">
            {item.value}
          </div>{/*Phần giá trị thẻ thống kê */}
        </div>
      ))}
      </>)}     
    </div>
  );
};

export default Statistic;
