"use client";
import { getAccountAndProject } from "@/services/admin/dashboard.service";
import { IAccountAndProject } from "@/types/dashboard";
import { useCallback, useEffect, useState } from "react";

// Hook tùy chỉnh để quản lý và lấy dữ liệu tài khoản và dự án
const useAccountAndProject = (days: string) => {
  // State để lưu trữ danh sách dự án (lấy interface IAccountAndProject của types/dashboard)
  const [dataProject, setDataProjects] = useState<IAccountAndProject[]>([]);
  // State để quản lý trạng thái loading
  const [loading, setLoading] = useState<boolean>(true);

  // Hàm fetch dữ liệu từ API
  const fetch = useCallback(async () => {
    try {
      setLoading(true); // Bắt đầu loading
      const data = await getAccountAndProject(days); // Gọi API lấy dữ liệu
      setDataProjects(data); // Cập nhật dữ liệu vào state
    } catch (error) {
      console.log("Something went wrong", error); // Xử lý lỗi nếu có
    } finally {
      setLoading(false); // Kết thúc loading dù có lỗi hay không
    }
  }, [days]); // Phụ thuộc vào tham số days

  // Effect để gọi hàm fetch khi component được mount hoặc khi fetch thay đổi
  useEffect(() => {
    fetch();//Gọi hàm fetch
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  // Trả về dữ liệu và các hàm cần thiết cho component sử dụng
  return {
    dataProject, // Danh sách dự án
    loading,     // Trạng thái loading
    fetch,       // Hàm để gọi lại API khi cần
  };
};

export default useAccountAndProject;