/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import React, { PropsWithChildren, useEffect, useState } from "react";
import Sidebar from "../Shared/Sidebar";

const MainLayout = ({ children }: PropsWithChildren) => {
  const [role, setRole] = useState<string>("001");
  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    const role = userInfo ? JSON.parse(userInfo).role : "001";
    setRole(role);
  }, []);
  return (
    <div className="flex min-h-screen">
      <Sidebar role={role} />
      <div className="w-full overflow-y-auto">
        <div className="max-h-[100vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export default MainLayout;
