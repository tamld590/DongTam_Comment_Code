"use client";
import { SharedService } from "@/services/shared.service";
import { IItemMap } from "@/types/item";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
//Hook để lấy danh sách item theo storage
export const useItemStorage = (sort: string, type: string) => {
  const [itemList, setItemList] = useState<IItemMap[]>([]);//Danh sách item
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading
  //Hàm fetch dữ liệu từ API
  const fetch = useCallback(
    async (showLoading = true) => {
      try {
        if (showLoading) setLoading(true);//Bắt đầu loading
        const response = await SharedService.getItemStorage(sort, type);//Gọi API lấy dữ liệu
        console.log(response)//In ra response
        const data = response.data.map((item) => {
          return {
            ...item,
            id: item._id,
          };
        });//Chuyển đổi dữ liệu từ API thành dạng cần thiết
        setItemList(data);//Cập nhật danh sách item
      } catch {
        toast.error("Error when loading file(s)");//Hiển thị thông báo lỗi
      } finally {
        setLoading(false);//Kết thúc loading
      }
    },
    [sort, type]
  );

  useEffect(() => {
    fetch();//Gọi hàm fetch
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  return {
    itemList,//Danh sách item
    loading,//Trạng thái loading
    fetch,//Hàm fetch
  };
};
