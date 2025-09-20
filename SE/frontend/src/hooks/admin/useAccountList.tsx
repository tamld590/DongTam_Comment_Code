//Hook tùy chỉnh để quản lý và lấy dữ liệu tài khoản
"use client";
import { getAccountUser } from "@/services/admin/account.service";
import { IUserResponse } from "@/types/user";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

const useAccountList = ({ page, take }: { page: number; take: number }) => {
  // State để lưu trữ danh sách tài khoản
  const [userList, setUserList] = useState<IUserResponse[]>([]);
  // State để quản lý trạng thái loading
  const [loading, setLoading] = useState<boolean>(true);
  // State để lưu trữ tổng số trang
  const [totalPages, setTotalPages] = useState<number>(1);

  const fetch = useCallback(async () => {
    try {
      setLoading(true); // Bắt đầu loading
      const response = await getAccountUser({ page, take }); // Gọi API lấy dữ liệu
      const mappedUser = response.users.map((user) => {
        return {
          ...user,
          id: user._id,
        };
      });//Chuyển đổi dữ liệu từ API thành dạng cần thiết
      setUserList(mappedUser);//Cập nhật danh sách tài khoản
      setTotalPages(response.totalPages);//Cập nhật tổng số trang
    } catch {
      toast.error("Error when loading file(s)");//Hiển thị thông báo lỗi
    } finally {
      setLoading(false); // Kết thúc loading dù có lỗi hay không
    }
  }, [take, page]);//Khi take hoặc page thay đổi thì gọi lại fetch

  useEffect(() => {
    fetch();//Gọi hàm fetch
  }, [fetch]);//Mảng phụ thuộc chứa fetch

  return {
    userList, // Danh sách tài khoản
    loading,     // Trạng thái loading
    totalPages,  // Tổng số trang
    fetch,       // Hàm để gọi lại API khi cần
  };
};

export default useAccountList;
