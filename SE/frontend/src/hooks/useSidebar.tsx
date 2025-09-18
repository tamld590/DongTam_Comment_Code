import Image from "next/image";
import React, { ReactNode } from "react";

/**
 * Interface định nghĩa cấu trúc của một mục trong thanh sidebar
 */
export interface ISidebarItem {
  title: string;         // Tiêu đề hiển thị của mục
  url: string;           // Đường dẫn URL khi click vào mục
  icon: ReactNode;       // Biểu tượng mặc định
  iconActive: ReactNode; // Biểu tượng khi mục được chọn
}

/**
 * Custom hook để quản lý dữ liệu hiển thị trên thanh sidebar
 * @param role - Vai trò của người dùng để xác định các mục hiển thị phù hợp
 * @returns Đối tượng chứa danh sách các mục sidebar
 */
const useSidebar = ({ role }: { role: string }) => {
  // Danh sách các mục trong sidebar, thay đổi dựa trên vai trò người dùng
  const sidebarItems: ISidebarItem[] =
    // Nếu là admin (role = "000"), hiển thị menu admin
    role === "000"
      ? [
          // Mục Dashboard dành cho admin
          {
            title: "Dashboard Admin",
            url: "/admin/dashboard",
            icon: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-dashboard.svg"}
                alt="dashboard-icon"
              />
            ),
            iconActive: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-dashboard-active.svg"}
                alt="dashboard-icon-active"
              />
            ),
          },
          // Mục quản lý tài khoản admin
          {
            title: "Account Admin",
            url: "/admin/account",
            icon: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-account.svg"}
                alt="account-icon"
              />
            ),
            iconActive: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-account-active.svg"}
                alt="account-icon-active"
              />
            ),
          },
        ]
      : // Nếu không phải admin, hiển thị menu thông thường
        [
          // Mục Dashboard cho người dùng thông thường
          {
            title: "Dashboard",
            url: "/project",
            icon: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-dashboard.svg"}
                alt="dashboard-icon"
              />
            ),
            iconActive: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-dashboard-active.svg"}
                alt="dashboard-icon-active"
              />
            ),
          },
          // Mục tài khoản cá nhân
          {
            title: "Account",
            url: "/account",
            icon: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-account.svg"}
                alt="account-icon"
              />
            ),
            iconActive: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-account-active.svg"}
                alt="account-icon-active"
              />
            ),
          },
          // Mục thùng rác
          {
            title: "Trash",
            url: "/trash",
            icon: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-trash.svg"}
                alt="trash-icon"
              />
            ),
            iconActive: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-trash-active.svg"}
                alt="trash-icon-active"
              />
            ),
          },
          // Mục lưu trữ
          {
            title: "Storage",
            url: "/storage",
            icon: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-storage.svg"}
                alt="storage-icon"
              />
            ),
            iconActive: (
              <Image
                height={24}
                width={24}
                src={"/icons/icon-storage-active.svg"}
                alt="storage-icon-active"
              />
            ),
          },
        ];

  // Trả về danh sách các mục sidebar để sử dụng trong component
  return {
    sidebarItems,
  };
};

export default useSidebar;
