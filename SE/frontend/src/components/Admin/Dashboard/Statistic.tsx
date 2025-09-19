import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

export interface IStatisticData {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}

interface IProps {
  data: IStatisticData[];
  loading?:boolean;
}

const Statistic = ({ data, loading }: IProps) => {
  return (
    <div className="w-full grid grid-cols-3 gap-4">
      {loading ? (
        <>{Array.from({length: 3}).map((i, idx) => (
          <Skeleton className="w-full h-40 rouned-lg bg-neutral-300"/>
        ))}</>
      ) : (<>
       {data.map((item, index) => (
        <div
          key={index}
          className="w-full px-4 py-6 border-[1.5px] bg-white rounded-lg border-gray-200 flex flex-col gap-4 justify-center"
        >
          <div className="text-[#8c8b8b] flex gap-1 items-center">
            {item.icon}
            {item.label}
          </div>

          <div className="font-semibold text-2xl text-blue-700">
            {item.value}
          </div>
        </div>
      ))}
      </>)}
     
    </div>
  );
};

export default Statistic;
