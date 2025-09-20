"use client";
import { UserService } from "@/services/user.service";
import { IUserResponse } from "@/types/user";
import { useCallback, useEffect, useState } from "react";
//Hook để lấy thông tin người dùng
const useUserInfo = () => {
  const [user, setUser] = useState<IUserResponse>();//Thư viện useState để lưu trữ thông tin người dùng
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading

  const fetch = useCallback(async () => {
    try {
      setLoading(true);//Bật loading
      const data = await UserService.getUserAccount();//import từ service gọi API lấy thông tin người dùng
      setUser(data);//Set thông tin người dùng
    } catch (err) {
      console.log(err);//Hiển thị thông báo lỗi
    } finally {
      setLoading(false);//Tắt loading
    }
  }, []);//Mảng phụ thuộc chứa các tham số
  useEffect(() => {
    fetch();
  }, [fetch]);//Mảng phụ thuộc chứa fetch
  return {
    user,//Thông tin người dùng
    loading,//Trạng thái loading
    fetch,//Hàm fetch thông tin người dùng
  };
};

export default useUserInfo;
