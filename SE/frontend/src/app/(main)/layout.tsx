import MainLayout from "@/components/Layout/MainLayout";
import React, { PropsWithChildren } from "react";
//Hiển thị layout chính lên screen
const Layout = ({ children }: PropsWithChildren) => {
  return <MainLayout>{children}</MainLayout>;//Hiển thị layout chính
};

export default Layout;
