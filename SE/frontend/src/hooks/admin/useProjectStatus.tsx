"use client";
import { getProjectStatus } from "@/services/admin/dashboard.service";
import { IProjectStatus } from "@/types/dashboard";
import { useCallback, useEffect, useState } from "react";
//Hook tùy chỉnh để quản lý và lấy dữ liệu project status
const useProjectStatus = (range: string) => {
  const [projectStatus, setProjectStatus] = useState<IProjectStatus[]>([]);//Trạng thái project status
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading

  const fetch = useCallback(async () => {
    try {
      setLoading(true);//Bật loading
      const data = await getProjectStatus(range);//Import từ service để gọi API lấy dữ liệu project status
      setProjectStatus(data);//Cập nhật trạng thái project status
    } catch (error) {
      console.log("Something went wrong", error);//In ra lỗi lên console
    } finally {
      setLoading(false);//Tắt loading
    }
  }, [range]);//Khi range thay đổi thì gọi lại fetch

  useEffect(() => {
    fetch();//Gọi hàm fetch
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  return {
    projectStatus,//Trạng thái project status
    loading,//Trạng thái loading
    fetch,//Hàm fetch
  };
};

export default useProjectStatus;
