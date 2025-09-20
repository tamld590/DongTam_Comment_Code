//Hook để lấy danh sách các item của project
import { getItemsByProjectId } from "@/services/item.service";
import { IItemMap } from "@/types/item";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const useProjectItem = ({
  id,
  page,//Trang hiện tại
  take,//Số item mỗi trang
}: {
  id: string;
  page: number;
  take: number;
}) => {
  const [itemList, setItemList] = useState<IItemMap[]>([]);//Danh sách item
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading
  const [totalPages, setTotalPages] = useState<number>(0);//Tổng số trang

  const fetch = useCallback(
    async (showLoading = true) => {
      try {
        if (showLoading) setLoading(true);//Bật loading
        const response = await getItemsByProjectId({ id, page, take });//Service gọi API lấy danh sách item trong project
        const data = response?.items.map((item) => {
          return {
            ...item,
            id: item._id,
          };//Tạo object item với id là _id
        });
        setTotalPages(response?.totalPages);//Cập nhật tổng số trang
        setItemList(data);//Cập nhật danh sách item
      } catch {
        toast.error("Error when loading file(s)");//Hiển thị thông báo lỗi
      } finally {
        setLoading(false);//Tắt loading
      }
    },
    [id, take, page]//Mảng phụ thuộc
  );

  useEffect(() => {
    fetch();
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  return {
    itemList,//Danh sách item
    totalPages,//Tổng số trang
    loading,//Trạng thái loading
    fetch,//Hàm fetch dữ liệu
  };
};

export default useProjectItem;
