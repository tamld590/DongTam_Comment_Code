//Hook để lấy danh sách thùng rác
"use client";

import { SharedService } from "@/services/shared.service";
import { useCallback, useEffect, useState } from "react";
import { ITrashItem } from "@/types/shared";
//Interface định nghĩa cấu trúc của thùng rác
export interface IClientTrashItem extends ITrashItem {
  id: string;
}
//Hook để lấy danh sách thùng rác
const useTrashData = ({
  sort,
  type,
  take,
  page,
}: {
  sort?: string;
  type?: string;
  take?: number;
  page?: number;
}) => {
  //Danh sách thùng rác
  const [trashItems, setTrashItems] = useState<IClientTrashItem[]>([]);//Danh sách thùng rác
  const [totalPages, setTotalPages] = useState<number>(0);//Tổng số trang
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading
  //Hàm fetch thùng rác
  const fetch = useCallback(async () => {
    try {
      setLoading(true);//Bật loading
      const response = await SharedService.getTrash(type, sort, take, page);//Gọi API lấy thùng rác
      const data = response.entities.map((d) => {
        return { ...d, id: d._id };//Chuyển đổi dữ liệu từ server sang client
      });//Chuyển đổi dữ liệu từ server sang client
      setTrashItems(data);//Cập nhật danh sách thùng rác (những item đã bị xóa vào thùng rác)
      setTotalPages(response.pagination.totalPages);//Cập nhật tổng số trang
    } catch {
      console.log("Something went wrong");//Hiển thị thông báo lỗi
    } finally {
      setLoading(false);//Tắt loading
    }
  }, [sort, type, take, page]);//Mảng phụ thuộc chứa các tham số

  useEffect(() => {
    fetch();
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  return {
    trashItems,//Danh sách thùng rác
    loading,//Trạng thái loading
    totalPages,//Tổng số trang
    fetch,//Hàm fetch thùng rác
  };
};

export default useTrashData;
