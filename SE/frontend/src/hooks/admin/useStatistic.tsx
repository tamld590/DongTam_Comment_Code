"use client";
import { getStatistic } from "@/services/admin/dashboard.service";
import { IStatistic } from "@/types/dashboard";
import { useCallback, useEffect, useState } from "react";

//Hook tùy chỉnh để quản lý và lấy dữ liệu statistic(Bảng thống kê)
const useStatistic = () => {
  const [statistic, setStatistic] = useState<IStatistic>({} as IStatistic);//Trạng thái statistic
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading

  const fetch = useCallback(async () => {
    try {
      setLoading(true);//Bật loading
      const data = await getStatistic();//Import từ service để gọi API lấy dữ liệu statistic
      setStatistic(data);//Cập nhật trạng thái statistic
    } catch (error) {
      console.log("Something went wrong", error);//In ra lỗi lên console
    } finally {
      setLoading(false);//Tắt loading
    }
  }, []);//Khi component được mount thì gọi fetch

  useEffect(() => {
    fetch();//Gọi hàm fetch
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  return {
    statistic,//Trạng thái statistic
    loading,//Trạng thái loading
    fetch,//Hàm fetch
  };
};

export default useStatistic;
