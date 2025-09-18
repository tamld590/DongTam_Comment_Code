import Image from "next/image";
import React, { ReactNode } from "react";

export interface ISidebarItem {
  title: string;
  url: string;
  icon: ReactNode;
  iconActive: ReactNode;
}
const useSidebar = ({ role }: { role: string }) => {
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
    sidebarItems,
  };
};

export default useSidebar;
