/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { PropsWithChildren, useEffect, useState } from "react";
import Sidebar from "../Shared/Sidebar";
// Toàn diện trang sau khi người dùng đăng nhập hay đăng ký vào
const MainLayout = ({ children }: PropsWithChildren) => {
  const [loading, setLoading] = useState<boolean>(true);//Trạng thái loading
  const [role, setRole] = useState<string>("001");//Vai trò của người dùng
  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");//Lấy thông tin người dùng
    const role = userInfo ? JSON.parse(userInfo).role : "001";//Lấy vai trò của người dùng
    setRole(role);//Gán vai trò vào state
    setLoading(false);//Kết thúc loading
  }, []);
  return (
    <div className="flex min-h-screen">
      <Sidebar role={role} loading={loading}/>{/*Sidebar thanh bên trái màn hình*/}
      <div className="w-full overflow-y-auto">
        <div className="max-h-[100vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export default MainLayout;
