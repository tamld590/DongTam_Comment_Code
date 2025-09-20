"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

//Hook tùy chỉnh để quản lý và lấy dữ liệu auth redirect
export const useAuthRedirect = ({
  redirectIfFound,
  redirectTo,
}: {
  redirectIfFound?: boolean;//Nếu có token thì chuyển hướng đến trang chủ
  redirectTo: string;//Trang chuyển hướng
}) => {
  const router = useRouter();
  //Khi component được mount(gắn kết) thì gọi useEffect
  useEffect(() => {
    const token = localStorage.getItem("accessToken");//Lấy token từ localStorage

    if (redirectIfFound && token) {
      router.replace(redirectTo);//Chuyển hướng đến trang chủ
    }

    if (!redirectIfFound && !token) {
      router.replace(redirectTo);//Chuyển hướng đến trang đăng nhập
    }
  }, [redirectIfFound, redirectTo, router]);//Khi redirectIfFound hoặc redirectTo hoặc router thay đổi thì gọi lại useEffect
};
