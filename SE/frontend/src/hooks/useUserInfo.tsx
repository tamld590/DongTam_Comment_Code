"use client";
import { UserService } from "@/services/user.service";
import { IUserResponse } from "@/types/user";
import { useCallback, useEffect, useState } from "react";
//tái sử dụng ở bất kỳ component nào cần thông tin user
const useUserInfo = () => {
  //khởi tạo và quản lý state trong function component để lưu trữ thông tin người dùng
  const [user, setUser] = useState<IUserResponse>();
  //khởi tạo và quản lý state trong function component để lưu trữ trạng thái loading
  const [loading, setLoading] = useState<boolean>(true);

  const fetch = useCallback(async () => {
    try {
      setLoading(true);
      const data = await UserService.getUserAccount();//gọi API lấy thông tin user
      setUser(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }, []);//khởi tạo và quản lý callback trong function component để tránh tạo lại hàm mới mỗi lần component re-render
  useEffect(() => {
    fetch();
  }, [fetch]);//gọi API lấy thông tin user khi component được mount
  return {
    user,
    loading,
    fetch,
  };//trả về thông tin user, trạng thái loading và hàm fetch
};

export default useUserInfo;
