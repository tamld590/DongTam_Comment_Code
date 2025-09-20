//Hook tùy chỉnh để quản lý và lấy dữ liệu top storage
"use client";
import { getUserTopStorage } from "@/services/admin/dashboard.service";
import { ITopUserStorage } from "@/types/dashboard";
import { useCallback, useEffect, useState } from "react";

export interface ITopUserStorageClient extends ITopUserStorage {
  id: number;
}
//Hook tùy chỉnh để quản lý và lấy dữ liệu top storage mà người dùng sử dụng nhiều nhất
const useAccountTopStorage = () => {
  const [accountTopStorage, setAccountTopStorage] = useState<
    ITopUserStorageClient[]
  >([]);
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getUserTopStorage();//Import từ service để gọi API lấy dữ liệu top storage
      const mappedData = data?.map((user, idx) => {
        return {
          ...user,
          id: idx + 1,
        };
      });//Chuyển đổi dữ liệu từ API thành dạng cần thiết
      setAccountTopStorage(mappedData);//Cập nhật danh sách top storage những người sử dụng nhiều nhất
    } catch (error) {
      console.log("Something went wrong", error);
    } finally {
      setLoading(false);
    }
  }, []);//Khi component được mount thì gọi fetch

  useEffect(() => {
    fetch();//Gọi hàm fetch
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  return {
    accountTopStorage,
    loading,
    fetch,
  };
};

export default useAccountTopStorage;
