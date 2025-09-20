import Image from "next/image";
import React, { ReactNode } from "react";
//Interface định nghĩa cấu trúc của sidebar item
export interface ISidebarItem {
  title: string;
  url: string;
  icon: ReactNode;
  iconActive: ReactNode;
}
//Hook để lấy danh sách cấu trúc trong sidebar bên trái màn hình
const useSidebar = ({ role }: { role: string }) => {
  //Danh sách cấu trúc trong sidebar
  const sidebarItems: ISidebarItem[] =
    role === "000"
      ? [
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
                alt="dashboard-icon"
              />
            ),
          },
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
                alt="account-icon"
              />
            ),
          },
        ]
      : [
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
                alt="dashboard-icon"
              />
            ),
          },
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
                alt="account-icon"
              />
            ),
          },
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
                alt="trash-active-icon"
              />
            ),
          },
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
                alt="account-icon"
              />
            ),
          },
        ];
  return {
    sidebarItems,//Trả về danh sách cấu trúc trong sidebar
  };
};

export default useSidebar;
