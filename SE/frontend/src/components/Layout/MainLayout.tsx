/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { PropsWithChildren, useEffect, useState } from "react";
import Sidebar from "../Shared/Sidebar";
// Bố cục trang layout chính sau khi người dùng đăng nhập (Dashboard and Sidebar)
const MainLayout = ({ children }: PropsWithChildren) => {
  const [role, setRole] = useState<string>("001");// Khai báo state role
  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");// Lấy thông tin user từ localStorage
    const role = userInfo ? JSON.parse(userInfo).role : "001";// Lấy role từ thông tin user
    setRole(role);// Set role vào state
  }, []);
  return (
    <div className="flex min-h-screen">
      <Sidebar role={role} />{/*Truyền role vào Sidebar*/}
      <div className="w-full overflow-y-auto">
        <div className="max-h-[100vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export default MainLayout;
